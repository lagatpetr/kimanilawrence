import { useRef } from 'react'

export const bookingPath = '/contact#book-a-training'

const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Tools', '/tools'],
    ['Training', '/training'],
    ['Projects', '/projects'],
    ['Contact', '/contact'],
] as const

export function SiteNavigation({ activePath }: { activePath: string }) {
    const menu = useRef<HTMLDetailsElement>(null)

    const navLinks = () => links.map(([label, href]) => (
        <a key={href} href={href} aria-current={href === activePath ? 'page' : undefined} onClick={() => {
            if (menu.current) menu.current.open = false
        }}>{label}</a>
    ))

    return (
        <header className="portfolio-nav">
            <nav aria-label="Main navigation" className="portfolio-nav-desktop">
                <div className="portfolio-nav-links">{navLinks()}</div>
                <a className="portfolio-nav-book" href={bookingPath}>Book a Training</a>
            </nav>
            <nav aria-label="Mobile navigation" className="portfolio-nav-mobile">
                <details ref={menu} onKeyDown={(event) => {
                    if (event.key === 'Escape' && menu.current?.open) {
                        menu.current.open = false
                        menu.current.querySelector('summary')?.focus()
                    }
                }}>
                    <summary aria-label="Open navigation menu"><span /><span /></summary>
                    <div className="portfolio-nav-panel">
                        {navLinks()}
                        <a href={bookingPath} onClick={() => { if (menu.current) menu.current.open = false }}>Book a Training</a>
                    </div>
                </details>
            </nav>
        </header>
    )
}
