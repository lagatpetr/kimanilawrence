import type { ReactNode } from 'react'

/** Fallback for a slug that is not in the CMS. */
export function NotFoundNotice({ what, backHref }: { what: string; backHref: string }) {
    return (
        <section style={{ width: '100%' }}>
            <div style={{ maxWidth: 1140, margin: '0 auto', padding: 'clamp(48px, 7vw, 110px) 24px' }}>
                <h1 style={{ fontSize: 'clamp(30px, 5vw, 48px)', margin: 0 }}>{what} not found</h1>
                <p style={{ marginTop: 14, opacity: 0.7 }}>The page you’re looking for could not be found.</p>
                <div style={{ marginTop: 26 }}>
                    <BackLink href={backHref}>Go back</BackLink>
                </div>
            </div>
        </section>
    )
}

function BackLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} style={{ fontSize: 15, textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: 2 }}>
            {children}
        </a>
    )
}
