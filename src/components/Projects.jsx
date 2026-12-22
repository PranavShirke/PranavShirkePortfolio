import React from 'react'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import './Projects.css'

const mainProjects = [
    {
        title: 'Memora',
        description: 'Agentic AI & multimodal RAG dementia-care companion with a LangGraph Planner-Retriever-Critic loop and 90-day mood analytics.',
        technologies: ['Next.js', 'FastAPI', 'LangGraph', 'Qdrant'],
        link: 'https://lifelens-cloud9.netlify.app/',
        image: '/images/memora.jpg',
        color: 'var(--yellow)',
        number: '01'
    },
    {
        title: 'PlanMyTrip',
        description: 'AI-powered travel planner generating custom daily itineraries with integrated weather data and interactive maps.',
        technologies: ['React', 'Leaflet.js', 'OpenWeatherMap', 'Gemini API'],
        link: 'https://plannmyptripp.netlify.app/',
        color: 'var(--pink)',
        number: '02'
    },
    {
        title: 'FitPulse AI',
        description: 'A comprehensive AI-powered fitness application for tracking workouts and health metrics.',
        technologies: ['React', 'Python', 'Node.js', 'PostgreSQL', 'Google Mediapipe'],
        link: 'https://fitpulseai07.netlify.app',
        color: 'var(--blue)',
        number: '03'
    },
    {
        title: 'Sach Jaano',
        description: 'Real-time fake news verification tool using ML models to detect misinformation with high accuracy.',
        technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'React'],
        link: 'https://sachjaano.netlify.app/',
        color: 'var(--lime)',
        number: '04'
    }
]

const frontendDesigns = [
    {
        title: 'Legacy Game Website',
        description: 'Classic gaming feel with a modern website experience and responsive design.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        link: 'https://legacygamedes.netlify.app/',
        color: 'var(--purple)',
        number: '05'
    },
    {
        title: 'TurfKaro',
        description: 'A modern turf booking platform with sleek UI and seamless booking experience.',
        technologies: ['Next.js', 'React.js', 'Three.js 3D Models', 'JavaScript'],
        link: 'https://turfkaro.netlify.app/',
        color: 'var(--cyan)',
        number: '06'
    }
]

function ProjectCard({ project, index }) {
    return (
        <StaggerItem>
            <motion.div
                className="project-card brutal-card"
                style={{ '--accent': project.color }}
                whileHover={{ x: -4, y: -4 }}
                transition={{ duration: 0.15 }}
            >
                <div className="project-card__header">
                    <span className="project-card__number" style={{ background: project.color }}>
                        {project.number}
                    </span>
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__arrow"
                    >
                        ↗
                    </a>
                </div>

                <div className="project-card__preview">
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="project-card__image"
                            loading="lazy"
                        />
                    ) : project.previewHighlights ? (
                        <div className="project-card__showcase" style={{ '--accent': project.color }}>
                            <div className="project-card__showcase-badge" style={{ background: project.color }}>
                                {project.subtitle || project.title}
                            </div>
                            <div className="project-card__showcase-grid">
                                {project.previewHighlights.map((item) => (
                                    <div key={item.label} className="project-card__showcase-item">
                                        <span className="project-card__showcase-label">{item.label}</span>
                                        <span className="project-card__showcase-value">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <iframe
                            src={project.link}
                            title={project.title}
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin"
                        />
                    )}
                </div>

                <div className="project-card__body">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>
                    <div className="project-card__tech">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="project-card__tech-tag" style={{ borderColor: project.color }}>
                                {tech}
                            </span>
                        ))}
                    </div>
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-btn project-card__link"
                        style={{ background: project.color }}
                    >
                        {project.ctaLabel || 'View Live →'}
                    </a>

                    {!project.previewHighlights && (
                        <div className="project-card__warning">
                            ⚠️ Note: Initial load may act slow due to server spin-up or API limits.
                        </div>
                    )}
                </div>
            </motion.div>
        </StaggerItem>
    )
}

export default function Projects() {
    return (
        <section id="projects" className="projects section-padding">
            <h2 className="section-title">My Projects</h2>

            <StaggerContainer stagger={0.15} className="projects__grid">
                {mainProjects.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                ))}
            </StaggerContainer>

            <ScrollReveal delay={0.2}>
                <h2 className="section-title" style={{ marginTop: 80 }}>Frontend Designs</h2>
            </ScrollReveal>

            <StaggerContainer stagger={0.15} className="projects__grid projects__grid--two">
                {frontendDesigns.map((project, index) => (
                    <ProjectCard key={project.title} project={project} index={index} />
                ))}
            </StaggerContainer>

            <ScrollReveal delay={0.3}>
                <div className="projects__canva brutal-card">
                    <p className="projects__canva-text">More designs on Canva →</p>
                    <a
                        href="https://voyagevista07.my.canva.site/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-btn brutal-btn--pink"
                    >
                        View Designs
                    </a>
                </div>
            </ScrollReveal>
        </section>
    )
}
