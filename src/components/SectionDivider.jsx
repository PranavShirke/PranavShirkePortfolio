import React from 'react'
import './SectionDivider.css'

export default function SectionDivider({ type = 'jagged', flip = false }) {
    return (
        <div className={`section-divider ${flip ? 'section-divider--flip' : ''}`}>
            {type === 'jagged' && (
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M1200 120L0 16.48V0h1200v120z" fill="var(--bg-primary)" />
                </svg>
            )}
            {type === 'wave' && (
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="var(--bg-primary)"></path>
                </svg>
            )}
        </div>
    )
}
