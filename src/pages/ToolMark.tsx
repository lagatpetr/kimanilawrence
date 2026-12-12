const marks = {
    AI: ['openai.svg', 'ChatGPT'],
    '365': ['word.png', 'Microsoft Word'],
    SC: ['scratch-cat.svg', 'Scratch Cat'],
    ICT: ['presentation.svg', ''],
    SO: ['school.svg', ''],
    DC: ['laptop.svg', ''],
    COM: ['megaphone.svg', ''],
    CBE: ['book-open.svg', ''],
    AS: ['clipboard-check.svg', ''],
    PL: ['users-round.svg', ''],
    ECE: ['blocks.svg', ''],
    TD: ['graduation-cap.svg', ''],
} as const

export function ToolMark({ code }: { code: string }) {
    const mark = marks[code as keyof typeof marks]
    if (!mark) return <span aria-hidden="true">{code}</span>

    const [file, alt] = mark
    return <img className="portfolio-tool-mark" src={`/images/tools/${file}`} alt={alt} width={48} height={48} loading="lazy" decoding="async" />
}
