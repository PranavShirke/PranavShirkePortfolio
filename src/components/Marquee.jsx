import React from 'react'
import { motion } from 'framer-motion'
import './Marquee.css'

export default function Marquee({ text, speed = 20, direction = 'left' }) {
    return (
        <div className="marquee-container">
            <motion.div
                className="marquee-content"
                animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
                transition={{ repeat: Infinity, ease: 'linear', duration: speed }}
            >
                <div className="marquee-item">
                    <span className="marquee-text">{text}</span>
                    <svg className="marquee-car" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.53-.88l-2.5-1.37a2 2 0 0 1-1-.1.9.9 0 0 0-.17-.06L14 10.1c-1-1-1-2.44-3.13-2.9-2.06-.45-2.85-.45-4.13.2-1.28.65-2.6 3.12-3.1 3.55a1 1 0 0 1-.22.15l-1.6 1a1 1 0 0 0-.42.85V16h2" />
                        <circle cx="6" cy="16" r="2" />
                        <circle cx="17" cy="16" r="2" />
                    </svg>
                </div>
                <div className="marquee-item">
                    <span className="marquee-text">{text}</span>
                    <svg className="marquee-car" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.53-.88l-2.5-1.37a2 2 0 0 1-1-.1.9.9 0 0 0-.17-.06L14 10.1c-1-1-1-2.44-3.13-2.9-2.06-.45-2.85-.45-4.13.2-1.28.65-2.6 3.12-3.1 3.55a1 1 0 0 1-.22.15l-1.6 1a1 1 0 0 0-.42.85V16h2" />
                        <circle cx="6" cy="16" r="2" />
                        <circle cx="17" cy="16" r="2" />
                    </svg>
                </div>
                <div className="marquee-item">
                    <span className="marquee-text">{text}</span>
                    <svg className="marquee-car" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.53-.88l-2.5-1.37a2 2 0 0 1-1-.1.9.9 0 0 0-.17-.06L14 10.1c-1-1-1-2.44-3.13-2.9-2.06-.45-2.85-.45-4.13.2-1.28.65-2.6 3.12-3.1 3.55a1 1 0 0 1-.22.15l-1.6 1a1 1 0 0 0-.42.85V16h2" />
                        <circle cx="6" cy="16" r="2" />
                        <circle cx="17" cy="16" r="2" />
                    </svg>
                </div>
                <div className="marquee-item">
                    <span className="marquee-text">{text}</span>
                    <svg className="marquee-car" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.53-.88l-2.5-1.37a2 2 0 0 1-1-.1.9.9 0 0 0-.17-.06L14 10.1c-1-1-1-2.44-3.13-2.9-2.06-.45-2.85-.45-4.13.2-1.28.65-2.6 3.12-3.1 3.55a1 1 0 0 1-.22.15l-1.6 1a1 1 0 0 0-.42.85V16h2" />
                        <circle cx="6" cy="16" r="2" />
                        <circle cx="17" cy="16" r="2" />
                    </svg>
                </div>
            </motion.div>
        </div>
    )
}
