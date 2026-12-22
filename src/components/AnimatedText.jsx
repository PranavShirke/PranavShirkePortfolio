import React, { useState, useEffect, useRef } from 'react'

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'

export function ScrambleText({ text, delay = 0, speed = 30 }) {
    const [displayed, setDisplayed] = useState('')
    const [started, setStarted] = useState(false)

    useEffect(() => {
        const timeout = setTimeout(() => setStarted(true), delay)
        return () => clearTimeout(timeout)
    }, [delay])

    useEffect(() => {
        if (!started) return

        let iteration = 0
        const interval = setInterval(() => {
            setDisplayed(
                text.split('').map((char, idx) => {
                    if (char === ' ') return ' '
                    if (idx < iteration) return text[idx]
                    return chars[Math.floor(Math.random() * chars.length)]
                }).join('')
            )

            if (iteration >= text.length) {
                clearInterval(interval)
            }
            iteration += 1 / 2
        }, speed)

        return () => clearInterval(interval)
    }, [text, speed, started])

    return <span>{displayed}</span>
}

export function GlitchText({ text, className = '' }) {
    return (
        <span className={`glitch-text ${className}`} data-text={text}>
            {text}
            <style>{`
        .glitch-text {
          position: relative;
          display: inline-block;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        .glitch-text::before {
          animation: glitch-1 2s infinite linear alternate-reverse;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          color: #FF6384;
          left: 2px;
        }
        .glitch-text::after {
          animation: glitch-2 3s infinite linear alternate-reverse;
          clip-path: polygon(0 60%, 100% 60%, 100% 100%, 0 100%);
          color: #4D96FF;
          left: -2px;
        }
        @keyframes glitch-1 {
          0% { transform: translate(0); }
          20% { transform: translate(-3px, 3px); }
          40% { transform: translate(-3px, -3px); }
          60% { transform: translate(3px, 3px); }
          80% { transform: translate(3px, -3px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(0); }
          20% { transform: translate(3px, -3px); }
          40% { transform: translate(3px, 3px); }
          60% { transform: translate(-3px, -3px); }
          80% { transform: translate(-3px, 3px); }
          100% { transform: translate(0); }
        }
      `}</style>
        </span>
    )
}

export function TypewriterText({ text, speed = 60, delay = 0, className = '' }) {
    const [displayed, setDisplayed] = useState('')
    const [showCursor, setShowCursor] = useState(true)

    useEffect(() => {
        const timeout = setTimeout(() => {
            let i = 0
            const interval = setInterval(() => {
                if (i <= text.length) {
                    setDisplayed(text.slice(0, i))
                    i++
                } else {
                    clearInterval(interval)
                }
            }, speed)
            return () => clearInterval(interval)
        }, delay)
        return () => clearTimeout(timeout)
    }, [text, speed, delay])

    useEffect(() => {
        const cursor = setInterval(() => setShowCursor(c => !c), 530)
        return () => clearInterval(cursor)
    }, [])

    return (
        <span className={className}>
            {displayed}
            <span style={{ opacity: showCursor ? 1 : 0, transition: 'opacity 0.1s' }}>▌</span>
        </span>
    )
}
