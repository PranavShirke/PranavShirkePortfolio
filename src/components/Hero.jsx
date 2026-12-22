import React from 'react'
import { motion } from 'framer-motion'
import { ScrambleText } from './AnimatedText'
import './Hero.css'

export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero__content">
                <motion.div
                    className="hero__avatar-wrapper"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 3 }}
                    whileHover={{
                        scale: 1.1,
                        rotate: [3, -5, 5, -3, 3],
                        transition: { duration: 0.4 }
                    }}
                    transition={{ type: 'spring', damping: 12, stiffness: 100, delay: 0.2 }}
                >
                    <div className="hero__avatar" />
                    <div className="hero__avatar-stickers">
                        <motion.div
                            className="spidey-eyes"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                        >
                            👀
                        </motion.div>
                    </div>
                    <div className="hero__avatar-badge">👋</div>
                </motion.div>

                <motion.div
                    className="hero__sticker"
                    initial={{ opacity: 0, y: -20, rotate: 0 }}
                    animate={{ opacity: 1, y: 0, rotate: -3 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                >
                    TECHNICAL PRODUCT MANAGER & AI BUILDER
                </motion.div>

                <h1 className="hero__name">
                    <ScrambleText text="Pranav Shirke" delay={600} speed={35} />
                </h1>

                <motion.p
                    className="hero__tagline"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                >
                    Turning complex enterprise workflows and AI systems into shipped products
                    <br />— from PRDs and Open API specs to production.
                </motion.p>

                <motion.div
                    className="hero__actions"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                >
                    <button
                        className="brutal-btn"
                        onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View My Work ↓
                    </button>
                    <a
                        className="brutal-btn brutal-btn--outline"
                        href="https://www.dropbox.com/scl/fi/1mt9uvzl0t6ep5mcup8yn/Pranav-Shirke-Resume-PM.pdf?rlkey=0cy727fhbdwxgglnm4gey12m1&st=6rsqq58x&dl=0"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Resume →
                    </a>
                </motion.div>
            </div>

            <div className="hero__scroll-indicator">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                >
                    ↓
                </motion.div>
            </div>
        </section>
    )
}
