import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const MicroSlats = lazy(() => import('./MicroSlats.jsx'))

function AboutBackground() {
    const background = useRef<HTMLDivElement>(null)
    const [animate, setAnimate] = useState(false)

    useEffect(() => {
        const element = background.current
        if (!element || !('IntersectionObserver' in window)) return

        const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let nearViewport = false
        const updateAnimation = () => setAnimate(nearViewport && !motion.matches)
        const observer = new IntersectionObserver(([entry]) => {
            nearViewport = entry.isIntersecting
            updateAnimation()
        }, { rootMargin: '160px 0px' })

        observer.observe(element)
        motion.addEventListener('change', updateAnimation)
        return () => {
            observer.disconnect()
            motion.removeEventListener('change', updateAnimation)
        }
    }, [])

    return (
        <div ref={background} className="about-background" aria-hidden="true">
            {animate && (
                <Suspense fallback={null}>
                    <MicroSlats
                        preset="swell"
                        color="#c83310"
                        glintColor="#f7f2ff"
                        backgroundColor="#fff8f4"
                        speed={0.25}
                        slatWidth={15}
                        slatHeight={27}
                        gap={4}
                        interactive={false}
                        intro={false}
                    />
                </Suspense>
            )}
        </div>
    )
}

export default function AboutSection({ standalone = false }: { standalone?: boolean }) {
    return (
        <section className="portfolio-about" aria-labelledby="portfolio-about-title">
            <AboutBackground />
            <div className="portfolio-about-content">
                <h2 id="portfolio-about-title">About Me</h2>
                <div className="portfolio-about-grid">
                    <article>
                        <h3>Who I am</h3>
                        <p>Lawrence Kimani is an educator and trainer in Nakuru, Kenya, working with teachers on AI, digital learning, ICT integration and computing education.</p>
                    </article>
                    <article>
                        <h3>My experience</h3>
                        <p>I’ve worked in education in Kenya since 2015. Since 2024, my work has expanded into technical support, ICT integration and teacher technology training.</p>
                    </article>
                    <article>
                        <h3>My focus</h3>
                        <p>I want every teacher to have the confidence, skills and support to use technology meaningfully. I also want teachers to learn from one another through digital communities.</p>
                        <p><strong>No Teacher Left Behind.</strong></p>
                    </article>
                </div>
                {!standalone && <a className="portfolio-about-link" href="/about">More About Me <span aria-hidden="true">↗</span></a>}
            </div>
        </section>
    )
}
