import type { ComponentType } from 'react'

declare const MicroSlats: ComponentType<{
    preset?: 'swell'
    color?: string
    glintColor?: string
    backgroundColor?: string
    speed?: number
    slatWidth?: number
    slatHeight?: number
    gap?: number
    interactive?: boolean
    intro?: boolean
}>

export default MicroSlats
