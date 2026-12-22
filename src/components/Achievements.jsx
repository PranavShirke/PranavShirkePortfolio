import React, { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import { motion } from 'framer-motion'
import './Achievements.css'

const achievements = [
    {
        title: 'Winning Code-a-thon at DMCE',
        image: './images/DMCE.jpeg',
        description: 'Overall 2nd Prize and first in our domain',
        rotation: -6
    },
    {
        title: 'Winners at E-cell Idea Competition',
        image: './images/E-cell.jpeg',
        description: 'Overall 1st Prize',
        rotation: 4
    },
    {
        title: 'Winners at Game Dev Jam',
        image: './images/Gda.jpeg',
        description: 'Overall 1st Prize',
        rotation: -3
    },
    {
        title: 'Campus Ambassador at C-DAC Mumbai',
        image: './images/cdac.jpeg',
        description: 'Momento from C-DAC Mumbai',
        rotation: 5
    },
    {
        title: 'AMD National Grand Finale',
        image: './1780374884816.jpg',
        description: 'AMD Slingshot National Finalist',
        link: 'https://www.linkedin.com/posts/pranavshirke1001_amdslingshot-grandfinale-nationalfinals-ugcPost-7471243773742796800-RO7I/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFN29HYBhSL5Wzwks-8Jxb9WBjDrWZVAwb8',
        rotation: -4
    }
]

export default function Achievements() {
    const [hoveredIndex, setHoveredIndex] = useState(null)

    return (
        <section id="achievements" className="achievements section-padding">
            <ScrollReveal>
                <h2 className="section-title">Image Gallery</h2>
            </ScrollReveal>

            <div className="gallery-container">
                {achievements.map((item, index) => (
                    <motion.div
                        key={index}
                        className="gallery-item"
                        initial={{ rotate: item.rotation, y: 50, opacity: 0 }}
                        whileInView={{ rotate: item.rotation, y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        style={{
                            zIndex: hoveredIndex === index ? 100 : 1,
                        }}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        whileHover={{
                            scale: 1.2,
                            rotate: 0,
                            zIndex: 100,
                            transition: { duration: 0.3 }
                        }}
                    >
                        <div className="gallery-polaroid">
                            <div className="gallery-image-wrapper">
                                <img src={item.image} alt={item.title} className="gallery-image" />
                            </div>
                            <div className="gallery-caption">
                                <h3 className="gallery-title">{item.title}</h3>
                                <p className="gallery-desc">{item.description}</p>
                                {item.link && (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#444', textDecoration: 'underline', marginTop: '5px', display: 'inline-block', fontWeight: 'bold' }}>
                                        View Post ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
