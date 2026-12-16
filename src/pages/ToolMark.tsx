const marks = {
    AI: ['openai.svg', 'ChatGPT'],
    '365': ['word.png', 'Microsoft Word'],
    SC: ['scratch-cat.svg', 'Scratch Cat'],
    ICT: ['projector.svg', ''],
    SO: ['calendar-clock.svg', ''],
    DC: ['panels-top-left.svg', ''],
    COM: ['messages-square.svg', ''],
    CBE: ['notebook-pen.svg', ''],
    AS: ['list-checks.svg', ''],
    PL: ['handshake.svg', ''],
    ECE: ['puzzle.svg', ''],
    TD: ['book-open-check.svg', ''],
} as const

export function ToolMark({ code }: { code: string }) {
    const mark = marks[code as keyof typeof marks]
    if (!mark) return <span aria-hidden="true">{code}</span>

    const [file, alt] = mark
    return <img className="portfolio-tool-mark" src={`/images/tools/${file}`} alt={alt} width={48} height={48} loading="lazy" decoding="async" />
}
