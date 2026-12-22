import React from 'react'
import ScrollReveal from './ScrollReveal'
import './Approach.css'

export default function Approach() {
    return (
        <section className="approach section-padding">
            <ScrollReveal>
                <h2 className="section-title">My Approach</h2>
            </ScrollReveal>

            <div className="approach__grid">
                <ScrollReveal delay={0.1}>
                    <div className="approach__item">
                        <span className="approach__number">01</span>
                        <h3 className="approach__label">Discovery &<br />Problem Framing</h3>
                        <p className="approach__text">
                            Aligning with users, enterprise clients, and business metrics first—turning
                            ambiguous requirements into crisp PRDs and acceptance criteria.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <div className="approach__item">
                        <span className="approach__number">02</span>
                        <h3 className="approach__label">Specs, APIs &<br />Architecture</h3>
                        <p className="approach__text">
                            Defining unambiguous data schemas, conditional logic, and Open API
                            contracts so engineering and design ship without guesswork.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <div className="approach__item">
                        <span className="approach__number">03</span>
                        <h3 className="approach__label">Scale, QA &<br />Measurable Impact</h3>
                        <p className="approach__text">
                            Stress-testing edge cases and 3,000+ item async loads before sign-off,
                            then tracking adoption, latency, and ROI post-launch.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
