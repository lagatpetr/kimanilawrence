import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

function readRoute() {
    return { pathname: window.location.pathname, hash: window.location.hash }
}

export function usePathRoute() {
    const [route, setRoute] = useState(readRoute)

    useEffect(() => {
        const syncLocation = () => setRoute(readRoute())
        window.addEventListener('popstate', syncLocation)
        window.addEventListener('hashchange', syncLocation)
        return () => {
            window.removeEventListener('popstate', syncLocation)
            window.removeEventListener('hashchange', syncLocation)
        }
    }, [])

    useLayoutEffect(() => {
        if (!route.hash) {
            window.scrollTo(0, 0)
            return
        }

        const findAnchor = () => {
            const target = document.getElementById(route.hash.slice(1))
            target?.scrollIntoView({ block: 'start' })
            return Boolean(target)
        }
        if (!findAnchor()) {
            const frame = window.requestAnimationFrame(findAnchor)
            return () => window.cancelAnimationFrame(frame)
        }
    }, [route])

    const navigate = useCallback((url: string) => {
        const target = new URL(url, window.location.href)
        if (target.origin !== window.location.origin) {
            window.location.assign(target.href)
            return
        }
        if (target.href !== window.location.href) {
            window.history.pushState({}, '', target.pathname + target.search + target.hash)
        }
        setRoute(readRoute())
    }, [])

    return { ...route, navigate }
}

export function useLinkInterception(navigate: (url: string) => void) {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            const anchor = (event.target as HTMLElement | null)?.closest?.('a')
            const href = anchor?.getAttribute('href')
            if (!anchor || !href || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return
            const target = new URL(href, window.location.href)
            if (target.origin !== window.location.origin) return
            event.preventDefault()
            navigate(target.href)
        }
        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [navigate])
}
