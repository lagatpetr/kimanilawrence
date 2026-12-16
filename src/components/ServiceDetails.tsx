import type { ReactNode } from 'react'

type ServiceDetailsProps = {
    compact: boolean
    number: string
    title: string
    children: ReactNode
}

export default function ServiceDetails({ compact, number, title, children }: ServiceDetailsProps) {
    if (!compact) return children

    return (
        <details className="portfolio-service-details">
            <summary>
                <span className="portfolio-service-number">{number}</span>
                <span>{title}</span>
                <span className="portfolio-service-toggle" aria-hidden="true" />
            </summary>
            <div className="portfolio-service-description">{children}</div>
        </details>
    )
}
