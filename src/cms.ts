import data from './cms.json'

export type CmsImage = { url: string; alt: string }

/** Raw CMS values keyed by Framer field id, fed to a component's __bindCmsFields. */
export type ById = Record<string, unknown>

export type Project = {
    id: string
    slug: string
    byId: ById
    Title: string
    relatedPhotos?: boolean
    'Meta Description'?: string
    Date?: string
    'Image 1'?: CmsImage
    'Image 2'?: CmsImage
    'Image 3'?: CmsImage
    Category?: string
    Client?: string
    Duration?: string
    'Live Website'?: string
    'Buy Link'?: string
    'Buy Button Text'?: string
    Content?: string
}

export type LegalPage = {
    id: string
    slug: string
    byId: ById
    Title: string
    Content?: string
}

const cms = data as unknown as { Projects: Project[]; Legal: LegalPage[] }

export const projects = cms.Projects
export const legalPages = cms.Legal

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug)
export const findLegalPage = (slug?: string) => legalPages.find((l) => l.slug === slug)
