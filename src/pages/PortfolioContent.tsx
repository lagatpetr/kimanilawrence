import { PageHeading } from './PortfolioPages'

export function AboutProfile() {
    return (
        <section className="portfolio-page portfolio-content" aria-labelledby="professional-profile">
            <h2 id="professional-profile">Teaching and professional background</h2>
            <div className="portfolio-content-grid">
                <article className="portfolio-contact-card">
                    <h3>Qualifications</h3>
                    <ul>
                        <li>Bachelor’s degree in Early Childhood Education, Mount Kenya University</li>
                        <li>Diploma in Information and Communication Technology, Jomo Kenyatta University of Agriculture and Technology (JKUAT)</li>
                    </ul>
                </article>
                <article className="portfolio-contact-card">
                    <h3>Classroom experience</h3>
                    <p>I’ve taught since 2015 in primary and Junior School settings. My subjects have included English, Christian Religious Education, Pre-Technical Studies and Kiswahili on a part-time basis.</p>
                    <p>Since 2024, I’ve expanded my work into technical support, digital learning and teacher training.</p>
                </article>
                <article className="portfolio-contact-card">
                    <h3>Professional roles</h3>
                    <ul>
                        <li>CBE Champion in Nakuru East and ICT Champion in Nakuru East Sub-County</li>
                        <li>Raspberry Pi Foundation Community Trainer and Experience AI trainer</li>
                        <li>Technical Support Specialist with Tech Kidz Africa in the Rift Valley</li>
                        <li>Microsoft training facilitator for Curriculum Support Officers and ICT integration facilitator with So They Can</li>
                        <li>Co-founder of CBC Zuru App, 2024–2025</li>
                    </ul>
                    <a className="portfolio-inline-link" href="/projects">Explore the projects</a>
                </article>
                <article className="portfolio-contact-card">
                    <h3>Competency-based teaching</h3>
                    <p>I plan lessons around competencies and use classroom activities, learner work and feedback to see how learners apply what they know. That evidence helps me adapt instruction, support different learner needs and plan the next lesson.</p>
                    <p>My curriculum work includes lesson plans, schemes of work, assessment tasks, revision materials and digital teaching resources.</p>
                    <a className="portfolio-inline-link" href="/resources">Browse teacher resources</a>
                </article>
            </div>
        </section>
    )
}

export function ClassroomPractice() {
    return (
        <section className="portfolio-page portfolio-content" aria-labelledby="classroom-practice">
            <h2 id="classroom-practice">ICT and digital education in practice</h2>
            <div className="portfolio-content-grid">
                <article className="portfolio-contact-card">
                    <h3>Digital evidence and lesson observation</h3>
                    <p>At the KPEEL Trainers of Trainers programme, we covered TPAD 3.0 and the revised Lesson Observation Tool. The POPI approach moves from pre-conference to observation, post-conference feedback and improvement.</p>
                    <a className="portfolio-inline-link" href="/projects/kpeel-trainers-of-trainers">Read about the KPEEL training</a>
                </article>
                <article className="portfolio-contact-card">
                    <h3>Classroom collaboration and assessment</h3>
                    <p>I use Teams and OneNote Class Notebook to organise materials, Canva to create teaching aids, and Kahoot and Padlet for assessment and participation. Moodle and T-LEARN support online activities, resource sharing and teacher professional development.</p>
                    <a className="portfolio-inline-link" href="/projects/remote-learning-and-digital-education">Explore remote learning practice</a>
                </article>
            </div>
        </section>
    )
}

export function TrainingApproach() {
    return (
        <section className="portfolio-page portfolio-content" aria-labelledby="how-i-train">
            <div className="portfolio-content-grid">
                <article className="portfolio-contact-card">
                    <h2 id="how-i-train">How I train</h2>
                    <ol>
                        <li><strong>Explain</strong> the concept in plain language.</li>
                        <li><strong>Demonstrate</strong> it with an example from teaching practice.</li>
                        <li><strong>Explore</strong> the tool and its features together.</li>
                        <li><strong>Practise</strong> with a task teachers can adapt for class.</li>
                        <li><strong>Reflect</strong> on the outcomes, risks and classroom fit.</li>
                        <li><strong>Apply</strong> the approach in teachers’ own schools.</li>
                    </ol>
                    <p>In AI workshops, teachers use prompts to draft lesson activities, rubrics and differentiated materials. They review accuracy and bias, protect learner information, and adapt outputs using their professional judgement.</p>
                </article>
                <article className="portfolio-contact-card">
                    <h2>Selected training and impact</h2>
                    <ul>
                        <li><a href="/projects/experience-ai-kwale">Experience AI workshop, Kwale</a> · 20–21 April 2026. The workshop reached 97 Junior School teachers.</li>
                        <li><a href="/projects/experience-ai-kwale#kwale-launch">Experience AI launch, Kwale</a> · 20–21 September 2026.</li>
                        <li><a href="/projects/kpeel-trainers-of-trainers">KPEEL Trainers of Trainers, Nakuru</a> · 8–10 June 2026. I served as rapporteur.</li>
                        <li>ICT Integration in Teaching and Learning Facilitator Training, Nakuru County · 15–16 April 2025. The training involved 36 participants.</li>
                    </ul>
                    <p>I use assessments, feedback and examples of classroom implementation to track what teachers can do after a session.</p>
                    <a className="portfolio-inline-link" href="/awards-and-evidence">See reports and evidence</a>
                </article>
            </div>
        </section>
    )
}

const resourceTopics = [
    {
        title: 'CBE and CBC',
        topics: 'Curriculum designs, learning outcomes and competency-based activities for different grade levels.',
        links: [{ label: 'KICD curriculum materials', href: 'https://kicd.ac.ke/cbc-materials/' }],
    },
    {
        title: 'Lesson planning',
        topics: 'Lesson sequences, differentiated activities, teaching strategies and sample plans.',
        links: [{ label: 'Experience AI lesson plans and materials', href: 'https://experience-ai.org/en/' }],
    },
    {
        title: 'Schemes of work',
        topics: 'Organise strands, learning outcomes, activities and assessment across a term.',
        links: [
            { label: 'KICD curriculum designs by level', href: 'https://kicd.ac.ke/cbc-materials/curriculum-designs/regular-curriculum-designs/' },
            { label: 'See the CBC Zuru App project', href: '/projects/cbc-zuru-app' },
        ],
    },
    {
        title: 'AI for teachers',
        topics: 'AI literacy, machine learning, prompting, lesson preparation and responsible classroom use.',
        links: [{ label: 'Experience AI lessons and educator training', href: 'https://experience-ai.org/en/' }],
    },
    {
        title: 'Digital teaching and ICT',
        topics: 'Digital collaboration, online learning, presentations and everyday classroom productivity.',
        links: [
            { label: 'Microsoft Learn Educator Center', href: 'https://learn.microsoft.com/en-us/training/educator-center/' },
            { label: 'Google for Education Learning Center', href: 'https://edu.google.com/intl/en/learning-center/' },
        ],
    },
    {
        title: 'Computing and coding',
        topics: 'Scratch projects, computational thinking, programming and digital creativity.',
        links: [
            { label: 'Scratch Foundation resources for educators', href: 'https://www.scratchfoundation.org/learn/for-educators' },
            { label: 'Raspberry Pi Foundation projects', href: 'https://projects.raspberrypi.org/en/' },
        ],
    },
    {
        title: 'Assessment',
        topics: 'Formative tasks, rubrics, feedback and digital evidence to guide classroom decisions.',
        links: [{ label: 'Create assessments with Microsoft Forms', href: 'https://learn.microsoft.com/en-us/training/modules/create-authentic-assessments-microsoft-forms/' }],
    },
    {
        title: 'Teacher professional development',
        topics: 'Professional learning in digital literacy, ICT integration, remote learning and responsible AI.',
        links: [{ label: 'See training and professional development', href: '/training' }],
    },
]

export function TeacherResources() {
    return (
        <section className="portfolio-page portfolio-content">
            <PageHeading title="Teacher Resources">
                Find curriculum guidance, lesson materials and professional learning for classroom practice.
            </PageHeading>
            <div className="portfolio-content-grid">
                {resourceTopics.map(({ title, topics, links }) => (
                    <article className="portfolio-contact-card" key={title}>
                        <h2>{title}</h2>
                        <p>{topics}</p>
                        <ul>
                            {links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    )
}
