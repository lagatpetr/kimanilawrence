/**
 * Restores Framer's scroll-driven variant switching in generated components.
 *
 * Framer drives some sections with a "scrollVariantEffect": a component instance
 * switches variant as each of a list of scroll target elements crosses a
 * threshold. The Services section uses it to step 01 -> 02 -> ... as you scroll.
 *
 * unframer exports the *metadata* for this -- the target list arrives as
 * `__framer__targets` and the variant is read through `matchVariant(...)` -- but
 * its `matchVariant` is a stub:
 *
 *     var matchVariant = (...args) => {
 *         for (const arg of args) if (arg && typeof arg === "string") return arg;
 *         return void 0;
 *     };
 *
 * It returns the FIRST id every time, so the instance is pinned to variant one
 * and the section appears frozen on "01".
 *
 * This script swaps that stub for a store-backed lookup and tracks the scroll
 * targets on scroll, reproducing Framer's own threshold/replay semantics. It is a patch on generated code, so it depends on
 * unframer's current output shape -- if the stub or the `__framer__targets`
 * spelling changes, the patch stops applying and the section silently pins to
 * "01" again.
 *
 * Chained onto `npm run framer`, after the CMS binder.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const framerDir = join(here, '..', 'src', 'framer')

const MARKER = '__scrollVariantRuntime'

const STUB = `var matchVariant = (...args) => {
	for (const arg of args) {
		if (arg && typeof arg === "string") return arg;
	}
	return void 0;
};`

/** Reads the ordered target variant ids out of a `__framer__targets` block. */
function readTargets(source) {
	const block = source.match(/__framer__targets=\{\[([\s\S]*?)\]\}/)
	if (!block) return null
	const ids = [...block[1].matchAll(/target:\s*"([^"]+)"/g)].map((m) => m[1])
	return ids.length ? ids : null
}

/**
 * The scroll targets keep their Framer layer names in the DOM
 * (data-framer-name="Services-Scroll-Section-01"), which is what lets the
 * observer find them and pair them with the target ids in source order.
 */
function runtime(targets, namePrefix) {
	return `
// ${MARKER}: added by scripts/patch-scroll-variants.mjs -- see that file.
var __scrollVariantTargets = ${JSON.stringify(targets)};
var __scrollVariantNamePrefix = ${JSON.stringify(namePrefix)};
var __scrollVariantActive = null;
var __scrollVariantListeners = new Set();
var __subscribeScrollVariant = (cb) => {
	__scrollVariantListeners.add(cb);
	return () => __scrollVariantListeners.delete(cb);
};
var __scrollVariantSnapshot = () => __scrollVariantActive;
var __setScrollVariant = (value) => {
	if (value === __scrollVariantActive) return;
	__scrollVariantActive = value;
	for (const cb of __scrollVariantListeners) cb();
};
function __useScrollVariants() {
	React.useSyncExternalStore(
		__subscribeScrollVariant,
		__scrollVariantSnapshot,
		() => null,
	);
	React.useEffect(() => {
		const els = Array.from(
			document.querySelectorAll(
				'[data-framer-name^="' + __scrollVariantNamePrefix + '"]',
			),
		).sort((a, b) =>
			(a.getAttribute("data-framer-name") || "").localeCompare(
				b.getAttribute("data-framer-name") || "",
			),
		);
		if (!els.length) return;
		// Framer's own settings for this effect are threshold 0.5 / replay true.
		// The ratio is computed directly rather than with an IntersectionObserver:
		// a hidden or background document delivers no observer callbacks, which
		// leaves the section pinned to its first variant.
		const compute = () => {
			const viewport = window.innerHeight;
			let active = -1;
			for (let i = 0; i < els.length; i++) {
				const rect = els[i].getBoundingClientRect();
				if (rect.height <= 0) continue;
				const visible =
					Math.max(0, Math.min(rect.bottom, viewport) - Math.max(rect.top, 0));
				// Taking the last match makes this reverse on the way back up,
				// which is what replay: true does.
				if (visible / rect.height >= 0.5) active = i;
			}
			const target = __scrollVariantTargets[active];
			if (target) __setScrollVariant(target);
		};
		// Called straight from the scroll handler rather than through
		// requestAnimationFrame: a hidden or background document runs no rAF
		// callbacks, so the section would stay on its first variant. Browsers
		// already coalesce scroll events to one per frame, so this costs the same.
		compute();
		window.addEventListener("scroll", compute, { passive: true });
		window.addEventListener("resize", compute);
		// Also caught in the capture phase on the document, so a scroll container
		// (a smooth-scroll wrapper, say) still drives the effect when the window
		// itself never scrolls.
		document.addEventListener("scroll", compute, {
			passive: true,
			capture: true,
		});
		return () => {
			window.removeEventListener("scroll", compute);
			window.removeEventListener("resize", compute);
			document.removeEventListener("scroll", compute, { capture: true });
		};
	}, []);
}
`
}

const PATCHED_MATCH = `var matchVariant = (...args) => {
	for (const arg of args) {
		if (arg && typeof arg === "string") {
			// A scroll-driven instance is called with its first target id; hand back
			// whichever target is currently active instead of always the first.
			if (__scrollVariantTargets.includes(arg))
				return __scrollVariantActive ?? arg;
			return arg;
		}
	}
	return void 0;
};`

let patched = 0
for (const file of readdirSync(framerDir).filter((f) => f.endsWith('.jsx'))) {
	const path = join(framerDir, file)
	let source = readFileSync(path, 'utf8')
	if (source.includes(MARKER)) continue
	if (!source.includes('__framer__targets') || !source.includes(STUB)) continue

	const targets = readTargets(source)
	if (!targets) {
		console.warn(`  ${file}: __framer__targets found but no ids parsed -- skipped`)
		continue
	}

	// Every scroll target in a section shares a layer-name prefix
	// ("Services-Scroll-Section-01" ...); derive it from the generated markup.
	const names = [...source.matchAll(/"([A-Za-z][\w-]*?-)\d{2}"/g)].map((m) => m[1])
	const prefix = names.find((n) => /scroll/i.test(n))
	if (!prefix) {
		console.warn(`  ${file}: no scroll-section layer-name prefix found -- skipped`)
		continue
	}

	source = source.replace(STUB, PATCHED_MATCH)

	// The hook must run inside whatever actually renders, and this app renders
	// through `.Responsive`, which bypasses the root wrapper entirely.
	const tail = `
var __ResponsiveWithScrollVariants = ComponentWithRoot.Responsive;
if (__ResponsiveWithScrollVariants) {
	const Wrapped = (props) => {
		__useScrollVariants();
		return <__ResponsiveWithScrollVariants {...props} />;
	};
	Object.assign(Wrapped, __ResponsiveWithScrollVariants);
	ComponentWithRoot.Responsive = Wrapped;
}
`
	source = source.replace(
		/(Object\.assign\(ComponentWithRoot, \w+\);)/,
		`$1\n${runtime(targets, prefix)}${tail}`,
	)

	writeFileSync(path, source)
	console.log(`  ${file}: ${targets.length} scroll targets wired ("${prefix}NN")`)
	patched++
}

console.log(patched ? `patched ${patched} file(s)` : 'no scroll-variant sections to patch')
