import { useEffect, useRef } from 'react'
import { findProject } from './cms'
import CursorsFramerComponent from './framer/cursors.jsx'

const SMOOTHING = 0.22

function isProjectLink(target: EventTarget | null) {
    const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null
    if (!link) return false
    const url = new URL(link.href, window.location.href)
    if (url.origin !== window.location.origin) return false
    const match = /^\/(?:projects(?:-and-innovations)?\/)?([a-z0-9-]+)\/?$/i.exec(url.pathname)
    return Boolean(match && findProject(match[1]))
}

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const dot = dotRef.current
        if (!dot) return

        const smoothing = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : SMOOTHING
        let frame = 0
        let over = false
        let x = 0
        let y = 0
        let targetX = 0
        let targetY = 0

        function tick() {
            frame = 0
            x += (targetX - x) * smoothing
            y += (targetY - y) * smoothing
            dot!.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
            if (Math.abs(targetX - x) > .25 || Math.abs(targetY - y) > .25) {
                frame = requestAnimationFrame(tick)
            }
        }

        function hide() {
            over = false
            dot!.style.opacity = '0'
            cancelAnimationFrame(frame)
            frame = 0
        }

        function onMove(event: PointerEvent) {
            if (event.pointerType !== 'mouse' || !isProjectLink(event.target)) {
                if (over) hide()
                return
            }

            targetX = event.clientX
            targetY = event.clientY
            if (!over) {
                x = targetX
                y = targetY
                over = true
                dot!.style.opacity = '1'
            }
            if (!frame) tick()
        }

        window.addEventListener('pointermove', onMove, { passive: true })
        window.addEventListener('blur', hide)
        document.addEventListener('mouseleave', hide)
        document.addEventListener('click', hide)
        return () => {
            hide()
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('blur', hide)
            document.removeEventListener('mouseleave', hide)
            document.removeEventListener('click', hide)
        }
    }, [])

    return (
        <div
            ref={dotRef}
            aria-hidden="true"
            data-project-cursor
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
            <CursorsFramerComponent.Responsive variant="Project Default" />
        </div>
    )
}
