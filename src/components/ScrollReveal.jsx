import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.6,
    distance = 60,
    once = true,
    className = '',
    style = {}
}) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once, margin: '-50px' })

    const directionMap = {
        up: { y: distance, x: 0 },
        down: { y: -distance, x: 0 },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 }
    }

    const initial = {
        opacity: 0,
        ...directionMap[direction]
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            style={style}
            initial={initial}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : initial}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
        >
            {children}
        </motion.div>
    )
}

export function StaggerContainer({ children, stagger = 0.1, className = '', style = {} }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            className={className}
            style={style}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: stagger
                    }
                }
            }}
        >
            {children}
        </motion.div>
    )
}

export function StaggerItem({ children, className = '', style = {} }) {
    return (
        <motion.div
            className={className}
            style={style}
            variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
                }
            }}
        >
            {children}
        </motion.div>
    )
}
