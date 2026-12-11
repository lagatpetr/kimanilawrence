import { useCallback, useEffect, useState } from 'react'

/**
 * Path routing over the History API -- not hash routing.
 *
 * The route patterns must mirror the table unframer generates (`routes` in
 * src/framer/chunks/chunk-*.js): "/", "/404", "/licensing", "/legal/:slug",
 * "/:slug" and the auth pages. Framer's own links point at those exact paths,
 * so a mismatch silently renders the wrong page -- which is why every project
 * card used to land back on the home page.
 */
export function usePathRoute() {
    const [pathname, setPathname] = useState(() => window.location.pathname)

    useEffect(() => {
        const onPop = () => setPathname(window.location.pathname)
        window.addEventListener('popstate', onPop)
        return () => window.removeEventListener('popstate', onPop)
    }, [])

    const navigate = useCallback((url: string) => {
        // Leave external links and non-http schemes to the browser.
        if (/^([a-z]+:)?\/\//i.test(url) || /^(mailto|tel):/i.test(url)) {
            window.location.href = url
            return
        }
        const target = new URL(url, window.location.origin)
        if (target.origin !== window.location.origin) {
            window.location.href = url
            return
        }
        window.history.pushState({}, '', target.pathname + target.search + target.hash)
        setPathname(target.pathname)
        window.scrollTo(0, 0)
    }, [])

    return { pathname, navigate }
}

/**
 * Not every link inside the Framer components goes through unframer's navigate
 * hook, so catch same-origin anchor clicks that reach the document and route
 * them client-side instead of triggering a full page load.
 */
export function useLinkInterception(navigate: (url: string) => void) {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            const anchor = (event.target as HTMLElement | null)?.closest?.('a')
            const href = anchor?.getAttribute('href')
            if (!anchor || !href || anchor.target === '_blank') return
            if (href.startsWith('#') || /^(mailto|tel):/i.test(href)) return
            const url = new URL(href, window.location.origin)
            if (url.origin !== window.location.origin) return
            event.preventDefault()
            navigate(url.pathname + url.search)
        }
        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [navigate])
}
