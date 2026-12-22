import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import './Contact.css'

export default function Contact() {
    const [status, setStatus] = useState('idle') // idle | sending | sent | error

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('sending')

        const form = e.target
        const data = new FormData(form)

        try {
            const response = await fetch('https://formspree.io/f/mqeawpry', {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' }
            })

            if (response.ok) {
                setStatus('sent')
                form.reset()
                setTimeout(() => setStatus('idle'), 3000)
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
    }

    return (
        <section id="contact" className="contact section-padding">
            <ScrollReveal>
                <h2 className="section-title">Get In Touch</h2>
            </ScrollReveal>

            <div className="contact__grid">
                <ScrollReveal direction="left" delay={0.1}>
                    <div className="contact__info brutal-card">
                        <div className="contact__info-header" style={{ background: 'var(--yellow)' }}>
                            Let's Chat
                        </div>
                        <div className="contact__info-body">
                            <p>
                                I'm open to new opportunities and collaborations. Feel free to reach
                                out via email or phone, or send a message directly!
                            </p>

                            <div className="contact__details">
                                <div className="contact__detail-row">
                                    <span className="contact__label">Email</span>
                                    <a href="mailto:pranavshirke1001@gmail.com" className="contact__value">
                                        pranavshirke1001@gmail.com
                                    </a>
                                </div>
                                <div className="contact__detail-row">
                                    <span className="contact__label">Phone</span>
                                    <a href="tel:+919820218497" className="contact__value">
                                        +91 9820218497
                                    </a>
                                </div>
                                <div className="contact__detail-row">
                                    <span className="contact__label">Location</span>
                                    <span className="contact__value">Borivali, Mumbai</span>
                                </div>
                            </div>

                            <div className="contact__socials">
                                <a
                                    href="https://github.com/PranavShirke"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="brutal-btn"
                                    style={{ background: 'var(--text-dark)', color: 'var(--text-light)', fontSize: 13 }}
                                >
                                    GitHub ↗
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/pranavshirke1001"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="brutal-btn brutal-btn--blue"
                                    style={{ fontSize: 13 }}
                                >
                                    LinkedIn ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal direction="right" delay={0.2}>
                    <form className="contact__form brutal-card" onSubmit={handleSubmit}>
                        <div className="contact__form-header" style={{ background: 'var(--pink)' }}>
                            Send a Message
                        </div>
                        <div className="contact__form-body">
                            <div className="contact__field">
                                <label className="contact__field-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="contact__input"
                                    placeholder="Your name"
                                />
                            </div>
                            <div className="contact__field">
                                <label className="contact__field-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="contact__input"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div className="contact__field">
                                <label className="contact__field-label">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    className="contact__input contact__textarea"
                                    placeholder="What's on your mind?"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="brutal-btn contact__submit"
                                style={{
                                    background: status === 'sent' ? 'var(--lime)' : 'var(--pink)',
                                    color: status === 'sent' ? 'var(--text-dark)' : 'white',
                                    width: '100%'
                                }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={status === 'sending'}
                            >
                                {status === 'idle' && 'Send Message →'}
                                {status === 'sending' && 'Sending...'}
                                {status === 'sent' && '✓ Message Sent!'}
                                {status === 'error' && 'Error! Try Again'}
                            </motion.button>
                        </div>
                    </form>
                </ScrollReveal>
            </div>

            <div className="contact__footer">
                <p>© 2026 Pranav Shirke. Built with React + Neo-Brutalism ♦</p>
            </div>
        </section>
    )
}
