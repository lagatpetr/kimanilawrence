import type { UnframerBreakpoint } from 'unframer'

import { findProject } from '../cms'
import { NotFoundNotice } from './shared'
import { kwaleTrainingAlbum } from './training-albums'

import TitleAndPhotos, {
    __bindCmsFields as bindTitle,
} from '../framer/project-detail-section-1-title-and-photos.jsx'
import LeftStack, {
    __bindCmsFields as bindLeft,
} from '../framer/project-detail-section-2-left-stack.jsx'
import MoreProjects, {
    __bindCmsFields as bindMore,
} from '../framer/project-detail-section-4-projects.jsx'

/**
 * unframer stubs every CMS binding as a module-level `var X = void 0`, so
 * `__bindCmsFields` must run during this render pass -- not in an effect, or the
 * component renders once with blank values.
 */
export default function ProjectDetail({
    slug,
    responsive,
}: {
    slug?: string
    responsive: Record<UnframerBreakpoint, string>
}) {
    const project = findProject(slug)
    if (!project) return <NotFoundNotice what='Project' backHref='/' />

    bindTitle(project.byId)
    bindLeft(project.byId)
    bindMore(project.byId)

    // The live page keeps a 24px gutter; these sections are authored at the 1200
    // frame and the .unframer-page width rule stretches them, so content would
    // otherwise run to the viewport edge.
    return (
        <div
            className='unframer-section'
            style={{ width: '100%', padding: '0 24px', boxSizing: 'border-box' }}
        >
            <div className="portfolio-project-back"><a href="/projects">Back to projects</a></div>
            <TitleAndPhotos.Responsive variants={responsive} />
            {project.relatedPhotos && <p className="project-photo-note">Photos from related training sessions.</p>}
            <LeftStack.Responsive variants={responsive} />
            {project.slug === 'experience-ai-kwale' && (
                <section className="portfolio-page portfolio-content" aria-label="Kwale workshop and launch">
                    <div className="portfolio-content-grid">
                        <article className="portfolio-contact-card">
                            <h2>April workshop photos</h2>
                            <p>20–21 April 2026 · Waa Comprehensive School, Kwale County</p>
                            <a className="portfolio-inline-link" href={kwaleTrainingAlbum}>Open the Kwale Google Photos album</a>
                        </article>
                        <article className="portfolio-contact-card">
                            <h2 id="kwale-launch">September Experience AI launch</h2>
                            <p>20–21 September 2026 · Kwale County</p>
                            <p>I supported launch activities that connected AI education resources with classroom implementation.</p>
                            <a className="portfolio-inline-link" href="/awards-and-evidence#portfolio-evidence">See the Experience AI reports</a>
                        </article>
                    </div>
                </section>
            )}
            {/*
              * "CTA Buttons" is deliberately hidden on the Framer page
              * (visible: false) -- its buttons live inside the Left Stack. It was
              * componentised along with the other frames and rendered 200px of
              * blank space, so it is not rendered here.
              */}
            <MoreProjects.Responsive variants={responsive} />
        </div>
    )
}
