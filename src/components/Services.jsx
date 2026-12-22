import React from 'react'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import { motion } from 'framer-motion'
import './Services.css'

const services = [
    {
        title: 'Product Strategy & PRDs',
        icon: '🧭',
        description: 'Translating ambiguous enterprise and user problems into clear PRDs, edge-case matrices, prioritized roadmaps, and multi-tier QA sign-offs.',
        tags: ['PRDs', 'Roadmapping', 'Discovery', 'Prioritization', 'UAT & Sign-Off']
    },
    {
        title: 'AI Systems & Open APIs',
        icon: '🤖',
        description: 'Designing agentic RAG pipelines, conditional calculation engines, and bulk REST/Open API contracts for reliable enterprise ERP interoperability.',
        tags: ['LangGraph', 'Qdrant RAG', 'Open APIs', 'Postman', 'Formula Logic']
    },
    {
        title: 'Full-Stack & Data Execution',
        icon: '⚡',
        description: 'Rapidly prototyping and shipping production web apps, PostgreSQL workflows, and Power BI analytics to validate product hypotheses with real users.',
        tags: ['React / Next.js', 'FastAPI', 'PostgreSQL', 'Python', 'Power BI']
    }
]

export default function Services() {
    return (
        <section id="services" className="services section-padding">
            <ScrollReveal>
                <h2 className="section-title">What I Do</h2>
            </ScrollReveal>

            <StaggerContainer stagger={0.15} className="services__grid">
                {services.map((service, index) => (
                    <StaggerItem key={index}>
                        <motion.div
                            className="service-card brutal-card"
                            whileHover={{ y: -8, boxShadow: '8px 8px 0 var(--pink)' }}
                        >
                            <div className="service-card__icon">{service.icon}</div>
                            <h3 className="service-card__title">{service.title}</h3>
                            <p className="service-card__desc">{service.description}</p>
                            <div className="service-card__tags">
                                {service.tags.map(tag => (
                                    <span key={tag} className="service-card__tag">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    </StaggerItem>
                ))}
            </StaggerContainer>
        </section>
    )
}
