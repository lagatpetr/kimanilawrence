import type { ReactNode } from 'react'
import { projects } from '../cms'
import { bookingPath } from '../site-navigation'

const message = 'Hello Lawrence, I found your portfolio and would like to talk about a training.'
const whatsapp = `https://wa.me/254723576492?text=${encodeURIComponent(message)}`
const linkedIn = 'https://www.linkedin.com/in/lawrence-kimani-82b83a391'
const facebook = 'https://www.facebook.com/cellebu'
const email = ['lawrence.kamau3', 'gmail.com'].join('@')

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <header className="portfolio-page-heading">
            <h1>{title}</h1>
            {children && <p>{children}</p>}
        </header>
    )
}

export function ProjectsPage() {
    return (
        <section className="portfolio-page">
            <PageHeading title="Projects & Innovations">Explore work in AI education, teacher development, and school technology.</PageHeading>
            <div className="portfolio-project-grid">
                {projects.map((project) => {
                    const photo = project.byId.oAkc35LNs as { src: string; alt: string; pixelWidth: number; pixelHeight: number }
                    return (
                        <article key={project.slug} className="portfolio-project-card">
                            <a href={`/projects/${project.slug}`}>
                                <img src={photo.src} alt={photo.alt} loading="lazy" width={photo.pixelWidth} height={photo.pixelHeight} />
                                <div>
                                    <p className="portfolio-project-category">{project.Category}</p>
                                    <h2>{project.Title}</h2>
                                    <p>{project['Meta Description']}</p>
                                </div>
                            </a>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}

export function ContactPage() {
    return (
        <section className="portfolio-page">
            <PageHeading title="Contact Lawrence">Get in touch to book a teacher training session or discuss a collaboration.</PageHeading>
            <div className="portfolio-contact-grid">
                <section id="book-a-training" className="portfolio-contact-card">
                    <h2>Book a Training</h2>
                    <p>Tell me about your school or organisation, the training you need, and any dates you have in mind.</p>
                    <a href={whatsapp} className="portfolio-primary-link">Book on WhatsApp</a>
                    <a href={`mailto:${email}?subject=Training%20enquiry`} className="portfolio-inline-link">Send a booking email</a>
                </section>
                <section className="portfolio-contact-card">
                    <h2>Contact details</h2>
                    <ul className="portfolio-contact-links">
                        <li><a href="tel:+254723576492">Call 0723 576 492</a></li>
                        <li><a href={whatsapp}>WhatsApp 0723 576 492</a></li>
                        <li><a href={`mailto:${email}`}>{email}</a></li>
                        <li><a href={linkedIn}>LinkedIn</a></li>
                        <li><a href={facebook}>Facebook</a></li>
                    </ul>
                </section>
            </div>
            <section className="portfolio-content portfolio-content-section" aria-labelledby="collaboration">
                <h2 id="collaboration">Open to Collaboration</h2>
                <ul className="portfolio-contact-card portfolio-topic-list">
                    <li>AI in education and AI literacy</li>
                    <li>Teacher professional development</li>
                    <li>ICT integration and digital literacy</li>
                    <li>Educational technology</li>
                    <li>Training and facilitation</li>
                    <li>Curriculum innovation</li>
                    <li>Capacity building</li>
                </ul>
            </section>
        </section>
    )
}

export function TrainingHeading() {
    return (
        <div className="portfolio-page">
            <PageHeading title="Training">Practical workshops on AI literacy, Microsoft 365 and Copilot, Scratch and coding, and ICT integration.</PageHeading>
            <a href={bookingPath} className="portfolio-primary-link">Book a Training</a>
        </div>
    )
}

export function AwardsPage() {
    return (
        <section className="portfolio-page">
            <PageHeading title="Awards & Evidence">Recognition and supporting records from my work in teacher training.</PageHeading>
            <article className="portfolio-contact-card portfolio-award">
                <img src="/images/portfolio/trainer-recognition.webp" alt="Lawrence Kimani holding his Master Trainer Award" width={1024} height={1024} />
                <div>
                    <h2>Master Trainer Award</h2>
                    <p>Tech Kidz Africa recognised Lawrence for implementing the Computing Curriculum across schools in Kenya in 2025–2026.</p>
                    <a className="portfolio-inline-link" href="/projects/tech-kidz-africa-programmes">See the Tech Kidz Africa project</a>
                </div>
            </article>
            <section className="portfolio-content portfolio-content-section" aria-labelledby="portfolio-evidence">
                <h2 id="portfolio-evidence">Reports and evidence</h2>
                <div className="portfolio-content-grid">
                    <article className="portfolio-contact-card">
                        <h3>Experience AI</h3>
                        <ul>
                            <li>Experience AI Pre &amp; Post Assessment Analysis Report, April 2026</li>
                            <li>Experience AI Launch Report, Kwale, September 2026</li>
                        </ul>
                        <a className="portfolio-inline-link" href="/projects/experience-ai-kwale">View the Kwale project</a>
                    </article>
                    <article className="portfolio-contact-card">
                        <h3>Teacher capacity building</h3>
                        <ul>
                            <li>National Capacity Building Training for Trainers of Trainers Report</li>
                            <li>ICT Integration in Teaching and Learning Facilitator Training documentation</li>
                        </ul>
                        <a className="portfolio-inline-link" href="/projects/kpeel-trainers-of-trainers">View the KPEEL project</a>
                    </article>
                    <article className="portfolio-contact-card">
                        <h3>Certificates and teaching materials</h3>
                        <p>My professional record includes certificates in AI education, digital learning and ICT integration. My teaching evidence includes curriculum materials, lesson plans and assessments.</p>
                        <a className="portfolio-inline-link" href="/contact">Ask about reports or certificates</a>
                    </article>
                    <article className="portfolio-contact-card">
                        <h3>Photographic evidence</h3>
                        <p>Workshop photographs document sessions in AI, computing and teacher professional development.</p>
                        <a className="portfolio-inline-link" href="/gallery#training-albums">Browse the training albums</a>
                    </article>
                </div>
            </section>
        </section>
    )
}
