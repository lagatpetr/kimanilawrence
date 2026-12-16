// Adapted from the Aceternity UI 3D Card registry for pointer and touch input.
import { useRef } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'

export function CardContainer({ children }: { children: ReactNode }) {
    const surface = useRef<HTMLDivElement>(null)

    function tilt(event: PointerEvent<HTMLDivElement>) {
        if (event.pointerType !== 'mouse' || !surface.current) return
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        const x = Math.max(-1, Math.min(1, (event.clientX - left) / width * 2 - 1))
        const y = Math.max(-1, Math.min(1, (event.clientY - top) / height * 2 - 1))
        surface.current.style.setProperty('--card-rotate-x', `${-y * 8}deg`)
        surface.current.style.setProperty('--card-rotate-y', `${x * 8}deg`)
    }

    function reset() {
        surface.current?.style.removeProperty('--card-rotate-x')
        surface.current?.style.removeProperty('--card-rotate-y')
    }

    return (
        <div className="tool-card-scene" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
            <div className="tool-card-surface" ref={surface}>{children}</div>
        </div>
    )
}

export function CardBody({ children }: { children: ReactNode }) {
    return <article className="tool-card-body">{children}</article>
}

export function CardItem({ children, translateZ = 0 }: { children: ReactNode; translateZ?: number }) {
    const style = { '--card-item-depth': `${translateZ}px` } as CSSProperties
    return <span className="tool-card-item" style={style}>{children}</span>
}
