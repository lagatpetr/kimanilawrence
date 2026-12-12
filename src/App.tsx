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

import TopNav from './framer/top-nav'
import HeroSection from './framer/home-section-1-hero'
import AboutSection from './framer/home-section-2-about'
import TestimonialsSection from './framer/home-section-3-testimonials'
import StackSection from './framer/home-section-4-stack'
import ServicesSection from './framer/home-section-5-services'
import PricingSection from './framer/home-section-6-pricing'
import ProjectsSection from './framer/home-section-7-projects'
import Footer from './framer/footer'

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
 * Footer and Top Nav only have Desktop/Mobile variants, and the layout template
 * assigns Desktop to BOTH the Desktop and Tablet breakpoints -- so they switch
 * at 810, not 1200. Getting this wrong renders the phone footer stretched to
 * tablet width with its padding collapsed, and a hamburger where the live site
 * shows the full pill nav.
 */
const CHROME_RESPONSIVE: Record<UnframerBreakpoint, string> = {
    base: 'Mobile',
    sm: 'Mobile',
    md: 'Desktop',
    lg: 'Desktop',
    xl: 'Desktop',
    '2xl': 'Desktop',
}

/**
 * Top Nav variants are compound: "<breakpoint> - <active page>[ - Closed]".
 *
 * Framer serves the detail pages from a different layout template ("Secondary"),
 * which uses the Back variants -- that is why the live project page shows
 * "Back to Projects" rather than the home pill nav.
 */
const NAV_HOME: Record<UnframerBreakpoint, string> = {
    base: 'Mobile - Home - Closed',
    sm: 'Mobile - Home - Closed',
    md: 'Desktop - Home',
    lg: 'Desktop - Home',
    xl: 'Desktop - Home',
    '2xl': 'Desktop - Home',
}

const NAV_BACK: Record<UnframerBreakpoint, string> = {
    base: 'Mobile Back',
    sm: 'Mobile Back',
    md: 'Back - Desktop',
    lg: 'Back - Desktop',
    xl: 'Back - Desktop',
    '2xl': 'Back - Desktop',
}

function Home() {
    return (
        <>
            <HeroSection.Responsive variants={RESPONSIVE} />
            <AboutSection.Responsive variants={RESPONSIVE} />
            <TestimonialsSection.Responsive variants={RESPONSIVE} />
            <StackSection.Responsive variants={RESPONSIVE} />
            <ServicesSection.Responsive variants={RESPONSIVE} />
            <PricingSection.Responsive variants={RESPONSIVE} />
            <ProjectsSection.Responsive variants={RESPONSIVE} />
            <PortfolioGallery />
        </>
    )
}

/**
 * Routes mirror the table unframer generates (`routes` in
 * src/framer/chunks/chunk-*.js). Framer's own links point at these exact paths:
 * a project card links to "/<slug>", so without the "/:slug" route every card
 * fell through to the home page.
 */
function renderRoute(pathname: string): ReactNode {
    const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean)
    if (parts.length === 0) return <Home />

    // "/:slug" is the project detail route, but it shares that shape with the
    // template's static pages (/sign-in, /licensing, ...). Those pages exist in
    // Framer but their sections are not componentised, so there is nothing to
    // render for them yet -- resolve against the CMS to tell the two apart.
    if (parts.length === 1 && findProject(parts[0])) {
        return <ProjectDetail slug={parts[0]} responsive={RESPONSIVE} />
    }
    return <NotFoundNotice what='Page' backHref='/' />
}

export default function App() {
    const { pathname, navigate } = usePathRoute()
    useLinkInterception(navigate)

    const isHome = pathname.replace(/\/+$/, '') === ''
    const navVariants = isHome ? NAV_HOME : NAV_BACK

    return (
        <UnframerProvider navigate={navigate}>
            <div className='unframer-page' style={{ background: 'white' }}>
                {/*
                  * The nav bar spans the full viewport: on the live site the
                  * "Back - Desktop" element is viewport-wide with backdrop-filter
                  * blur(10px), so the blur band runs edge to edge as content
                  * scrolls under it. Centring or padding this wrapper shrink-wraps
                  * the nav and the blur collapses to the width of the pill.
                  */}
                <div
                    className='unframer-section'
                    style={{ position: 'sticky', top: 0, zIndex: 50, width: '100%' }}
                >
                    <TopNav.Responsive variants={navVariants} />
                </div>

                {renderRoute(pathname)}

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
