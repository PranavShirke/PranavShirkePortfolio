import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Timeline.css'

function TimelineItem({ item, index }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            className="timeline__item"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <div className="timeline__dot" style={{ background: item.color, borderColor: 'var(--text-dark)' }} />
            <div className="timeline__content brutal-card" style={{ '--accent': item.color }}>
                <div className="timeline__header">
                    <h3 className="timeline__title">{item.title}</h3>
                    <span className="timeline__date-badge" style={{ backgroundColor: item.color }}>{item.date}</span>
                </div>
                <p className="timeline__subtitle">{item.subtitle}</p>
                <p className="timeline__desc">{item.description}</p>
                {item.link && (
                    <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="timeline__link"
                        style={{ borderBottomColor: item.color }}
                    >
                        View Details →
                    </a>
                )}
            </div>
        </motion.div>
    )
}

export default function Timeline({ items }) {
    return (
        <div className="timeline">
            <div className="timeline__line" />
            <div className="timeline__items">
                {items.map((item, index) => (
                    <TimelineItem
                        key={index}
                        item={item}
                        index={index}
                    />
                ))}
            </div>
        </div>
    )
}
