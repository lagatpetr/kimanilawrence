// The Aceternity UI demo layout with the portfolio's actual tool content.
import { useId, useState } from 'react'
import { ToolMark } from '../pages/ToolMark'
import { CardBody, CardContainer, CardItem } from './ui/3d-card'

export default function ThreeDCardDemo({ code, title, description }: {
    code: string
    title: string
    description: string
}) {
    const [expanded, setExpanded] = useState(false)
    const descriptionId = useId()

    return (
        <CardContainer>
            <CardBody>
                <h3>
                    <button
                        className="tool-card-button"
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={descriptionId}
                        onClick={() => setExpanded(!expanded)}
                    >
                        <CardItem translateZ={28}><ToolMark code={code} /></CardItem>
                        <CardItem translateZ={18}>{title}</CardItem>
                        <span className="tool-card-chevron" aria-hidden="true" />
                    </button>
                </h3>
                <p className="tool-card-description" id={descriptionId} hidden={!expanded}>{description}</p>
            </CardBody>
        </CardContainer>
    )
}
