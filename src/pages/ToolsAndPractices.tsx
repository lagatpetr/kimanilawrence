import HoloCard from '../components/HoloCard'
import { ToolMark } from './ToolMark'

const tools = [
    { code: "AI", title: "AI Literacy", description: "Build AI literacy with examples of machine learning and generative AI, practise writing prompts, and check outputs for bias, accuracy and classroom suitability." },
    { code: "365", title: "Microsoft 365", description: "Use Teams, Outlook, OneDrive and Forms for everyday work, explore Copilot, and practise multifactor authentication." },
    { code: "SC", title: "Scratch", description: "Build a Scratch project and practise computational thinking through sequencing, testing and debugging." },
    { code: "ICT", title: "Classroom ICT", description: "Plan a CBE lesson that uses digital tools for instruction, feedback or assessment, with a fallback for limited devices or connectivity." },
    { code: "SO", title: "School Operations", description: "Digital learner onboarding through KEMIS and school scheduling with ASC Timetables." },
    { code: "DC", title: "Digital Classrooms", description: "Digital content, assessment tools and remote learning across the Kenyan CBE environment." },
    { code: "COM", title: "School Communication", description: "School websites and livestreaming to help families and communities follow school activity." },
    { code: "CBE", title: "Curriculum Planning", description: "Prepare schemes of work and lesson plans with specific competencies, learning outcomes and classroom evidence." },
    { code: "AS", title: "Assessment", description: "Use observation, learner work and feedback to adjust instruction and plan targeted support." },
    { code: "PL", title: "Peer Learning", description: "Share practical examples, digital tools and classroom reflections through professional communities." },
    { code: "ECE", title: "Early Childhood Education", description: "Degree in Early Childhood Education" },
    { code: "TD", title: "Teacher Development", description: "I want every teacher to have the confidence, skills and support to use technology meaningfully. I also want teachers to learn from one another through digital communities." },
]

export default function ToolsAndPractices() {
    return (
        <section className="tools-and-practices" aria-labelledby="tools-and-practices-title">
            <h2 id="tools-and-practices-title">Tools and practices</h2>
            <div className="tool-card-grid">
                {tools.map(({ code, title, description }) => (
                    <HoloCard key={code} title={title} description={description} icon={<ToolMark code={code} />} />
                ))}
            </div>
        </section>
    )
}
