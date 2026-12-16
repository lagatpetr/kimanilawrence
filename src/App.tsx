import './framer/styles.css'
import './index.css'

import type { ReactNode } from 'react'
import type { UnframerBreakpoint } from 'unframer'
import { UnframerProvider } from 'unframer'

import { usePathRoute, useLinkInterception } from './router'
import CustomCursor from './CustomCursor'
import ProjectDetail from './pages/ProjectDetail'
import PortfolioGallery from './pages/PortfolioGallery'
import { NotFoundNotice } from './pages/shared'
import { findProject } from './cms'
import { SiteNavigation } from './site-navigation'
import { AboutProfile, ClassroomPractice, TeacherResources, TrainingApproach } from './pages/PortfolioContent'
import { AwardsPage, ContactPage, PageHeading, ProjectsPage, TrainingHeading } from './pages/PortfolioPages'

import HeroSection from './framer/home-section-1-hero.jsx'
import AboutSection from './framer/home-section-2-about.jsx'
import TestimonialsSection from './framer/home-section-3-testimonials.jsx'
import ToolsAndPractices from './pages/ToolsAndPractices'
import ServicesSection from './framer/home-section-5-services.jsx'
import PricingSection from './framer/home-section-6-pricing.jsx'
import ProjectsSection from './framer/home-section-7-projects.jsx'
import Footer from './framer/footer.jsx'

/**
 * Section components carry real Desktop/Tablet/Phone variants, matching the
 * Framer page breakpoints: Desktop >=1200, Tablet 810-1199, Phone <=809.
 */
const RESPONSIVE: Record<UnframerBreakpoint, string> = {
    base: 'Phone',
    sm: 'Phone',
    md: 'Tablet',
    lg: 'Tablet',
    xl: 'Desktop',
    '2xl': 'Desktop',
}

/**
 * The footer has Desktop/Mobile variants, and the layout template
 * assigns Desktop to BOTH the Desktop and Tablet breakpoints -- so they switch
 * at 810, not 1200. Getting this wrong renders the phone footer stretched to
 * tablet width with its padding collapsed.
 */
const CHROME_RESPONSIVE: Record<UnframerBreakpoint, string> = {
    base: 'Mobile',
    sm: 'Mobile',
    md: 'Desktop',
    lg: 'Desktop',
    xl: 'Desktop',
    '2xl': 'Desktop',
}

function Home() {
    return (
        <>
            <HeroSection.Responsive variants={RESPONSIVE} />
            <div className="home-about unframer-section">
                <AboutSection.Responsive variants={RESPONSIVE} />
            </div>
            <div className="home-philosophy unframer-section">
                <TestimonialsSection.Responsive variants={RESPONSIVE} />
            </div>
            <ProjectsSection.Responsive variants={RESPONSIVE} />
            <ToolsAndPractices />
            <PricingSection.Responsive variants={RESPONSIVE} />
            <ServicesSection.Responsive variants={RESPONSIVE} />
            <PortfolioGallery />
        </>
    )
}

const aliases = new Map([
    ['/about-me', '/about'],
    ['/ict-and-digital-education', '/tools'],
    ['/ict-digital-education', '/tools'],
    ['/awards-evidence', '/awards-and-evidence'],
    ['/projects-innovations', '/projects'],
    ['/ai-and-teacher-training', '/training'],
    ['/training-and-impact', '/training'],
    ['/teacher-education', '/about'],
    ['/projects-and-innovations', '/projects'],
])

function getProjectSlug(path: string) {
    const [, first, second, extra] = path.split('/')
    if (!first || extra !== undefined) return undefined
    if (second === undefined && findProject(first)) return first
    if (['projects', 'projects-and-innovations'].includes(first) && findProject(second)) return second
    return undefined
}

function renderRoute(path: string, projectSlug: string | undefined): ReactNode {
    if (projectSlug) return <ProjectDetail slug={projectSlug} responsive={RESPONSIVE} />

    switch (path) {
        case '/': return <Home />
        case '/about': return <>
            <div className="portfolio-page">
                <PageHeading title="About Lawrence Kimani">Educator and AI &amp; Digital Learning Trainer in Nakuru, Kenya.</PageHeading>
                <a className="portfolio-inline-link" href="#professional-profile">Teaching background and qualifications</a>
            </div>
            <AboutSection.Responsive variants={RESPONSIVE} />
            <AboutProfile />
        </>
        case '/tools': return <>
            <div className="portfolio-page">
                <PageHeading title="Tools for educators">Explore the digital tools I use for training and classroom practice.</PageHeading>
                <a className="portfolio-primary-link" href="/resources">Browse Teacher Resources</a>
            </div>
            <ToolsAndPractices />
            <ClassroomPractice />
        </>
        case '/resources': return <TeacherResources />
        case '/training': return <>
            <TrainingHeading />
            <TrainingApproach />
            <ServicesSection.Responsive variants={RESPONSIVE} />
            <PricingSection.Responsive variants={RESPONSIVE} />
        </>
        case '/projects': return <ProjectsPage />
        case '/contact': return <ContactPage />
        case '/gallery': return <PortfolioGallery showAlbums />
        case '/awards-and-evidence': return <AwardsPage />
        default: return <NotFoundNotice what='Page' backHref='/' />
    }
}

export default function App() {
    const { pathname, navigate } = usePathRoute()
    useLinkInterception(navigate)

    const path = pathname.replace(/\/+$/, '') || '/'
    const canonicalPath = aliases.get(path) ?? path
    const projectSlug = getProjectSlug(canonicalPath)

    return (
        <UnframerProvider navigate={navigate}>
            <div className='unframer-page' style={{ background: 'white' }}>
                <SiteNavigation activePath={projectSlug ? '/projects' : canonicalPath} />
                <main id="main-content" className="unframer-section">{renderRoute(canonicalPath, projectSlug)}</main>

                {/*
                  * Framer wraps the footer in a "Footer Section" whose padding is
                  * 192px 24px 0 -- that top space is what separates the footer from
                  * the page content, and the 24px gutter keeps it off the edges.
                  * Section frames are not exportable, so the padding lives here.
                  */}
                <div
                    className='unframer-section'
                    style={{
                        width: '100%',
                        padding: '192px 24px 0',
                        boxSizing: 'border-box',
                        // The footer caps at its authored 1200 frame, and Framer
                        // centres that in the wider section rather than letting it
                        // hug the left edge.
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <Footer.Responsive variants={CHROME_RESPONSIVE} />
                </div>

            </div>

            {/* Outside .unframer-page: that container's `> * { width: 100% }` rule
              * would stretch the fixed cursor into a layout block. */}
            <CustomCursor />
        </UnframerProvider>
    )
}
