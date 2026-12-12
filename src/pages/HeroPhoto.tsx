import { useState } from 'react'

export default function HeroPhoto() {
    const [flipped, setFlipped] = useState(false)

    return (
        <button
            type="button"
            className="hero-photo"
            aria-label={flipped ? 'Show award portrait' : 'Show speaking photo'}
            data-flipped={flipped}
            onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setFlipped(true)
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setFlipped(false)
            }}
            onClick={() => setFlipped((current) => !current)}
        >
            <span className="hero-photo-faces">
                <img
                    className="hero-photo-front"
                    src="/images/portfolio/trainer-recognition.webp"
                    alt="Lawrence Kimani holding his Master Trainer Award"
                    width={1024}
                    height={1024}
                    aria-hidden={flipped}
                />
                <img
                    className="hero-photo-back"
                    src="/images/portfolio/lawrence-lectern.webp"
                    alt="Lawrence Kimani speaking at a lectern beside a laptop and microphone"
                    width={1264}
                    height={842}
                    aria-hidden={!flipped}
                />
            </span>
        </button>
    )
}
