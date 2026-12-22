import React, { useRef, useCallback, useEffect, useState } from 'react'

export default function ClickSpark({ children }) {
    const canvasRef = useRef(null)
    const [sparks, setSparks] = useState([])
    const animFrameRef = useRef(null)

    const createSpark = useCallback((x, y) => {
        const particles = []
        // Spidey web strands — lines that shoot outward
        const strandCount = 8
        const webColors = ['#E62429', '#253B80', '#FFFFFF', '#E62429', '#253B80']

        for (let i = 0; i < strandCount; i++) {
            const angle = (Math.PI * 2 * i) / strandCount + (Math.random() * 0.3 - 0.15)
            const length = 40 + Math.random() * 60
            particles.push({
                type: 'strand',
                x,
                y,
                angle,
                length: 0,
                maxLength: length,
                life: 1,
                width: 1.5 + Math.random() * 1.5,
                color: webColors[Math.floor(Math.random() * webColors.length)],
                speed: 8 + Math.random() * 4
            })
        }

        // Small web node particles at intersections
        for (let i = 0; i < 6; i++) {
            const angle = Math.random() * Math.PI * 2
            const dist = 15 + Math.random() * 35
            particles.push({
                type: 'node',
                x: x + Math.cos(angle) * dist,
                y: y + Math.sin(angle) * dist,
                vx: Math.cos(angle) * 0.5,
                vy: Math.sin(angle) * 0.5,
                life: 1,
                size: 2 + Math.random() * 3,
                color: webColors[Math.floor(Math.random() * webColors.length)]
            })
        }

        // "THWIP!" text particle
        particles.push({
            type: 'text',
            x: x + 20,
            y: y - 20,
            life: 1,
            vy: -1.5,
            color: '#E62429'
        })

        setSparks(prev => [...prev, ...particles])
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        window.addEventListener('resize', resize)

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            setSparks(prev => {
                const next = []
                for (const p of prev) {
                    if (p.type === 'strand') {
                        // Grow the strand outward
                        if (p.length < p.maxLength) {
                            p.length += p.speed
                        }
                        p.life -= 0.018

                        if (p.life > 0) {
                            const endX = p.x + Math.cos(p.angle) * p.length
                            const endY = p.y + Math.sin(p.angle) * p.length
                            ctx.beginPath()
                            ctx.strokeStyle = p.color
                            ctx.globalAlpha = p.life
                            ctx.lineWidth = p.width
                            ctx.moveTo(p.x, p.y)
                            ctx.lineTo(endX, endY)
                            ctx.stroke()
                            ctx.globalAlpha = 1

                            // Draw a small dot at the end
                            ctx.beginPath()
                            ctx.fillStyle = p.color
                            ctx.globalAlpha = p.life
                            ctx.arc(endX, endY, p.width, 0, Math.PI * 2)
                            ctx.fill()
                            ctx.globalAlpha = 1

                            next.push(p)
                        }
                    } else if (p.type === 'node') {
                        p.x += p.vx
                        p.y += p.vy
                        p.life -= 0.025
                        p.size *= 0.98

                        if (p.life > 0) {
                            ctx.beginPath()
                            ctx.fillStyle = p.color
                            ctx.globalAlpha = p.life
                            // Diamond shape for brutalist feel
                            ctx.save()
                            ctx.translate(p.x, p.y)
                            ctx.rotate(Math.PI / 4)
                            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
                            ctx.restore()
                            ctx.globalAlpha = 1
                            next.push(p)
                        }
                    } else if (p.type === 'text') {
                        p.y += p.vy
                        p.life -= 0.03

                        if (p.life > 0) {
                            ctx.font = 'bold 14px "Space Mono", monospace'
                            ctx.fillStyle = p.color
                            ctx.globalAlpha = p.life
                            ctx.fillText('THWIP!', p.x, p.y)
                            ctx.globalAlpha = 1
                            next.push(p)
                        }
                    }
                }
                return next
            })

            animFrameRef.current = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resize)
            cancelAnimationFrame(animFrameRef.current)
        }
    }, [])

    const handleClick = useCallback((e) => {
        createSpark(e.clientX, e.clientY)
    }, [createSpark])

    return (
        <div onClick={handleClick} style={{ position: 'relative' }}>
            <canvas
                ref={canvasRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 9999
                }}
            />
            {children}
        </div>
    )
}
