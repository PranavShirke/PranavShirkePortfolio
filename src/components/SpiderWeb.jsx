import React from 'react'
import { motion } from 'framer-motion'

export default function SpiderWeb({ position = 'top-left', size = 120, color = '#E6242920' }) {
    const positionStyles = {
        'top-left': { top: 0, left: 0, transform: 'rotate(0deg)' },
        'top-right': { top: 0, right: 0, transform: 'rotate(90deg)' },
        'bottom-left': { bottom: 0, left: 0, transform: 'rotate(-90deg)' },
        'bottom-right': { bottom: 0, right: 0, transform: 'rotate(180deg)' }
    }

    return (
        <motion.svg
            width={size}
            height={size}
            viewBox="0 0 120 120"
            fill="none"
            style={{
                position: 'absolute',
                ...positionStyles[position],
                zIndex: 0,
                pointerEvents: 'none',
                opacity: 0.4
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 0.4, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
        >
            {/* Radial strands from corner */}
            <line x1="0" y1="0" x2="120" y2="0" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="120" y2="40" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="120" y2="80" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="120" y2="120" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="80" y2="120" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="40" y2="120" stroke={color} strokeWidth="1" />
            <line x1="0" y1="0" x2="0" y2="120" stroke={color} strokeWidth="1" />

            {/* Concentric web arcs */}
            <path d="M 30 0 Q 25 25 0 30" stroke={color} strokeWidth="0.8" fill="none" />
            <path d="M 60 0 Q 50 50 0 60" stroke={color} strokeWidth="0.8" fill="none" />
            <path d="M 90 0 Q 75 75 0 90" stroke={color} strokeWidth="0.8" fill="none" />
            <path d="M 120 0 Q 100 100 0 120" stroke={color} strokeWidth="0.8" fill="none" />

            {/* Small spider silhouette */}
            <g transform="translate(35, 35) scale(0.7)">
                <circle cx="0" cy="0" r="3" fill={color} />
                <circle cx="0" cy="-5" r="2" fill={color} />
                {/* Legs */}
                <line x1="-2" y1="-1" x2="-8" y2="-7" stroke={color} strokeWidth="1" />
                <line x1="2" y1="-1" x2="8" y2="-7" stroke={color} strokeWidth="1" />
                <line x1="-3" y1="0" x2="-9" y2="3" stroke={color} strokeWidth="1" />
                <line x1="3" y1="0" x2="9" y2="3" stroke={color} strokeWidth="1" />
                <line x1="-2" y1="2" x2="-7" y2="8" stroke={color} strokeWidth="1" />
                <line x1="2" y1="2" x2="7" y2="8" stroke={color} strokeWidth="1" />
                <line x1="-3" y1="-3" x2="-9" y2="-3" stroke={color} strokeWidth="1" />
                <line x1="3" y1="-3" x2="9" y2="-3" stroke={color} strokeWidth="1" />
            </g>
        </motion.svg>
    )
}
