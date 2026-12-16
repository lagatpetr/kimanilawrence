// Adapted from the React Bits HoloCard brief for HTML content on both faces.
import { useId, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'

export default function HoloCard({ title, icon, description }: {
    title: string
    icon: ReactNode
    description: string
}) {
    const [flipped, setFlipped] = useState(false)
    const card = useRef<HTMLButtonElement>(null)
    const descriptionId = useId()

    function track(event: PointerEvent<HTMLButtonElement>) {
        if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        const x = Math.max(0, Math.min(1, (event.clientX - left) / width))
        const y = Math.max(0, Math.min(1, (event.clientY - top) / height))
        const { style } = event.currentTarget
        style.setProperty('--holo-x', `${x * 100}%`)
        style.setProperty('--holo-y', `${y * 100}%`)
        style.setProperty('--holo-tilt-x', `${(0.5 - y) * 15}deg`)
        style.setProperty('--holo-tilt-y', `${(x - 0.5) * 15}deg`)
    }

    function reset() {
        card.current?.style.removeProperty('--holo-tilt-x')
        card.current?.style.removeProperty('--holo-tilt-y')
    }

    return (
        <h3 className="tool-holo-heading">
            <button
                ref={card}
                type="button"
                className="tool-holo"
                data-flipped={flipped}
                aria-label={title}
                aria-pressed={flipped}
                aria-describedby={flipped ? descriptionId : undefined}
                onClick={() => setFlipped(value => !value)}
                onPointerMove={track}
                onPointerLeave={reset}
                onPointerCancel={reset}
            >
                <span className="tool-holo-tilt">
                    <span className="tool-holo-rotor">
                        <span className="tool-holo-face tool-holo-front" aria-hidden={flipped}>
                            {icon}
                            <span className="tool-holo-title">{title}</span>
                        </span>
                        <span className="tool-holo-face tool-holo-back" aria-hidden={!flipped}>
                            <span id={descriptionId}>{description}</span>
                        </span>
                    </span>
                </span>
            </button>
        </h3>
    )
}
