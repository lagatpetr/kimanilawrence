import { useEffect, useRef, useState } from 'react'

import CursorsFramerComponent from './framer/cursors'

/**
 * Framer's per-element custom cursor.
 *
 * This is NOT a cursor that follows the pointer everywhere. On the published
 * site the badge only appears over the things that opt into it -- hovering a
 * project card shows "View Project" -- and there is no fixed cursor element on
 * the page otherwise. An always-visible badge trailing the pointer across body
 * copy is wrong, and looks it.
 *
 * Framer's custom cursor is a site-level feature, so the exported `Cursors`
 * component renders as an inert div with no tracking and no hover scoping.
 * This supplies both, and leaves the native pointer alone -- the published site
 * keeps `cursor: auto` on the body.
 */

/** Per-frame catch-up factor. Lower = longer, softer trail behind the pointer. */
const SMOOTHING = 0.22

/** A link is "a project" when it points at a single-segment path. */
const PROJECT_HREF = /^\/[a-z0-9][a-z0-9-]*$/i
const NOT_PROJECTS = new Set([
    '/404',
    '/licensing',
    '/sign-in',
    '/sign-up',
    '/forgot-password',
    '/reset-password',
    '/account',
])

function isProjectLink(el: Element | null) {
    const anchor = el?.closest?.('a')
    const href = anchor?.getAttribute('href')
    if (!href) return false
    return PROJECT_HREF.test(href) && !NOT_PROJECTS.has(href)
}

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const [enabled, setEnabled] = useState(false)

    // Framer only shows a custom cursor on hover-capable pointers.
    useEffect(() => {
        const noHover = window.matchMedia('(any-hover: none)')
        const sync = () => setEnabled(!noHover.matches)
        sync()
        noHover.addEventListener('change', sync)
        return () => noHover.removeEventListener('change', sync)
    }, [])

    useEffect(() => {
        const dot = dotRef.current
        if (!enabled || !dot) return

        const smoothing = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : SMOOTHING

        let targetX = 0
        let targetY = 0
        let x = 0
        let y = 0
        let seen = false
        let over = false

        const onMove = (event: PointerEvent) => {
            targetX = event.clientX
            targetY = event.clientY
            if (!seen) {
                x = targetX
                y = targetY
                seen = true
            }
            const nowOver = isProjectLink(event.target as Element | null)
            if (nowOver !== over) {
                over = nowOver
                dot.style.opacity = over ? '1' : '0'
            }
        }
        const hide = () => {
            over = false
            dot.style.opacity = '0'
        }

        let frame = requestAnimationFrame(function tick() {
            x += (targetX - x) * smoothing
            y += (targetY - y) * smoothing
            dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
            frame = requestAnimationFrame(tick)
        })

        window.addEventListener('pointermove', onMove, { passive: true })
        document.addEventListener('mouseleave', hide)
        window.addEventListener('blur', hide)

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('pointermove', onMove)
            document.removeEventListener('mouseleave', hide)
            window.removeEventListener('blur', hide)
        }
    }, [enabled])

    if (!enabled) return null

    return (
        <div
            ref={dotRef}
            aria-hidden='true'
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 9999,
                pointerEvents: 'none',
                opacity: 0,
                transition: 'opacity 150ms ease',
                willChange: 'transform',
            }}
        >
            <CursorsFramerComponent.Responsive variant='Project Default' />
        </div>
    )
}
