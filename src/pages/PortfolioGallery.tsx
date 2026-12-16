import { useRef, useState } from 'react'
import { trainingAlbums } from './training-albums'

const photos = [
    {
        file: 'lawrence-presenting',
        caption: 'Speaking at a teacher training event',
        alt: 'A presenter speaking into a microphone in front of a Raspberry Pi Foundation and Tech Kidz Africa banner',
        position: '50% 36%',
    },
    {
        file: 'experience-ai-workshop',
        caption: 'Experience AI workshop',
        alt: 'Teachers gathered around tables during a workshop with an Experience AI banner',
        position: '50% 60%',
    },
    {
        file: 'computing-demonstration',
        caption: 'Hands-on computing demonstration',
        alt: 'Adult participants trying a small device during a computing demonstration',
        position: '50% 50%',
    },
    {
        file: 'tech-kidz-panel',
        caption: 'Tech Kidz Africa event',
        alt: 'Four speakers on stage beside a Tech Kidz Africa banner',
        position: '50% 40%',
    },
    {
        file: 'digital-tools-session',
        caption: 'Digital tools training',
        alt: 'Participants facing a presenter and a large display during a training session',
        position: '50% 48%',
    },
    {
        file: 'trainer-recognition',
        caption: 'Trainer recognition',
        alt: 'A trainer holding an award in front of a Raspberry Pi Foundation and Tech Kidz Africa backdrop',
        position: '50% 14%',
    },
]

type Photo = (typeof photos)[number]

function photoUrl(photo: Photo) {
    return `/images/portfolio/${photo.file}.webp`
}

export default function PortfolioGallery({ showAlbums = false }: { showAlbums?: boolean }) {
    const [active, setActive] = useState<Photo>()
    const dialog = useRef<HTMLDialogElement>(null)
    const trigger = useRef<HTMLButtonElement>(null)

    return (
        <section id="gallery" className="portfolio-gallery" aria-labelledby="portfolio-gallery-title">
            <div className="portfolio-gallery-inner">
                <h2 id="portfolio-gallery-title">Training in pictures</h2>
                <div className="portfolio-photo-grid">
                    {photos.map((photo) => (
                        <button
                            key={photo.file}
                            type="button"
                            className="portfolio-photo"
                            aria-label={`Enlarge photo: ${photo.caption}`}
                            onClick={(event) => {
                                trigger.current = event.currentTarget
                                setActive(photo)
                                dialog.current?.showModal()
                            }}
                        >
                            <img
                                src={`/images/portfolio/${photo.file}-thumb.webp`}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                style={{ objectPosition: photo.position }}
                            />
                            <span>{photo.caption}</span>
                        </button>
                    ))}
                </div>
                {showAlbums ? (
                    <section className="portfolio-content" aria-labelledby="training-albums">
                        <h2 id="training-albums">Training photo albums</h2>
                        <ul className="portfolio-content-grid portfolio-album-grid">
                            {trainingAlbums.map(({ title, date, href }) => (
                                <li className="portfolio-contact-card" key={href}>
                                    <a href={href}>{title}</a>
                                    <p>{date} · Google Photos</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : (
                    <a className="portfolio-inline-link" href="/gallery#training-albums">Browse training photo albums</a>
                )}
                <dialog
                    ref={dialog}
                    className="portfolio-photo-dialog"
                    aria-labelledby="portfolio-photo-title"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) dialog.current?.close()
                    }}
                    onClose={() => {
                        setActive(undefined)
                        trigger.current?.focus()
                    }}
                >
                    <div className="portfolio-photo-modal">
                        <header>
                            <h3 id="portfolio-photo-title">{active?.caption}</h3>
                            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
                        </header>
                        {active && <img src={photoUrl(active)} alt={active.alt} />}
                    </div>
                </dialog>
            </div>
        </section>
    )
}
