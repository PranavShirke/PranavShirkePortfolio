import React from 'react'
import { motion } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import './Skills.css'

const skills = [
    { name: 'PRDs & Roadmapping', color: 'var(--yellow)' },
    { name: 'Product Discovery', color: 'var(--pink)' },
    { name: 'Stakeholder Alignment', color: 'var(--cyan)' },
    { name: 'KPI & Metrics', color: 'var(--lime)' },
    { name: 'Open APIs & Postman', color: 'var(--orange)' },
    { name: 'LangGraph & RAG', color: 'var(--purple)' },
    { name: 'SQL & PostgreSQL', color: 'var(--blue)' },
    { name: 'Power BI & Excel', color: 'var(--yellow)' },
    { name: 'Python (Pandas, NumPy)', color: 'var(--cyan)' },
    { name: 'React & Next.js', color: 'var(--lime)' },
    { name: 'FastAPI & Node.js', color: 'var(--pink)' },
    { name: 'JavaScript', color: 'var(--orange)' },
    { name: 'Git', color: 'var(--purple)' },
    { name: 'UI/UX', color: 'var(--blue)' },
]

export default function Skills() {
    return (
        <section id="skills" className="skills section-padding">
            <ScrollReveal>
                <h2 className="section-title">Skills & Tech</h2>
            </ScrollReveal>

            <StaggerContainer stagger={0.06} className="skills__grid">
                {skills.map((skill) => (
                    <StaggerItem key={skill.name}>
                        <motion.div
                            className="skill-tag"
                            style={{ '--tag-color': skill.color }}
                            whileHover={{
                                scale: 1.05,
                                rotate: Math.random() > 0.5 ? 2 : -2,
                                transition: { duration: 0.15 }
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {skill.name}
                        </motion.div>
                    </StaggerItem>
                ))}
            </StaggerContainer>
        </section>
    )
}
