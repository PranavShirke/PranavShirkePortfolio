import React from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import Timeline from './Timeline'
import Marquee from './Marquee'
import './About.css'


export default function About() {
    const campusExperienceData = [
        {
            date: 'Jan 2026 - Present',
            title: 'Campus Ambassador',
            subtitle: 'C-DAC Mumbai',
            description: 'Bridging the gap between academia and industry by organizing technical workshops and promoting advanced computing initiatives.',
            link: 'https://www.linkedin.com/posts/cdac-mumbai-training_campusambassadors-changemakers-campuslife-activity-7420735773433450497-9dlv',
            color: 'var(--pink)'
        },
        {
            date: 'July 2025 - Present',
            title: 'Design Head',
            subtitle: "ACM Student's Chapter Fr.CRCE",
            description: 'Leading design initiatives, overseeing visual branding, and creating engaging assets for events and social media.',
            link: 'https://www.linkedin.com/posts/pranavshirke1001_im-happy-to-share-that-im-starting-a-new-activity-7364667574028066816-_ERc?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFN29HYBhSL5Wzwks-8Jxb9WBjDrWZVAwb8',
            color: 'var(--blue)'
        },
        {
            date: 'July 2025 - Present',
            title: 'Student Placement and Training Co-ordinator',
            subtitle: 'Fr.CRCE, Mumbai',
            description: 'Managed end-to-end training and placement operations, collaborating with industry partners to align skill development programs with market needs.',
            color: 'var(--purple)'
        }
    ]

    const educationData = [
        {
            date: '2023 - 2027',
            title: 'B.E. in Artificial Intelligence & Data Science',
            subtitle: 'Fr. Conceicao Rodrigues College of Engineering (Honors in Cybersecurity)',
            description: 'CGPA: 8.99/10. Focusing on AI, Data Science, Cybersecurity, and product engineering.',
            color: 'var(--cyan)'
        },
        {
            date: '2021 - 2023',
            title: 'Higher Secondary Certificate (Science)',
            subtitle: 'Nirmala Memorial Foundation College',
            description: 'Secured 75.33% with a strong foundation in Mathematics and Physics.',
            color: 'var(--lime)'
        }
    ]

    return (
        <section id="about" className="about">
            <Marquee text="product • strategy • execution • leadership •" speed={25} />

            <div className="section-padding">
                <ScrollReveal>
                    <h2 className="section-title">About Me</h2>
                </ScrollReveal>

                <div className="about__content">
                    <div className="about__text-column">
                        <motion.div
                            className="about__bio brutal-card"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <p>
                                I am a <strong>Final Year Artificial Intelligence & Data Science student</strong> at
                                Fr. Conceicao Rodrigues College of Engineering (CGPA 8.99/10, Honors in Cybersecurity),
                                recently completing my 6-month <strong>Technical Product Manager Internship at FactWise</strong>.
                            </p>
                            <p>
                                I bridge B2B SaaS product strategy and hands-on AI/full-stack execution—owning multi-module
                                features from discovery and PRDs through Open API specs, edge-case QA, and production release.
                            </p>
                            <p>
                                Outside of shipping products, I lead campus tech & placement initiatives and build
                                AI-first prototypes across healthcare, analytics, and consumer tools.
                            </p>
                            <div style={{ marginTop: '20px', padding: '15px', background: '#f5f5f5', borderLeft: '4px solid var(--pink)' }}>
                                <p style={{ fontSize: '14px', marginBottom: '8px' }}><strong>🏆 Key Achievements:</strong></p>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', lineHeight: '1.6' }}>
                                    <li style={{ marginBottom: '6px' }}>
                                        <strong>AMD Slingshot National Finalist & 3x Hackathon Winner/Runner-Up:</strong> 2nd/35 at DMCE Code-A-Thon; 1st/20 at Game Dev Jam; Runner-Up at FullStack.AI (Top 5%).
                                    </li>
                                    <li style={{ marginBottom: '6px' }}>
                                        <strong>1x Business Idea Winner:</strong> Ranked 1st/30 at E-Cell Idea Competition for a scalable eco-tech model.
                                    </li>
                                    <li>
                                        <strong>1x Best Technical Blog:</strong> Awarded #1/180+ entries at HackXios (IIIT Bhopal × AWS) for "Bhoj-ki-Khoj".
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <div className="about__timeline-section">
                    <ScrollReveal>
                        <h3 className="section-title">Leadership & Education</h3>
                    </ScrollReveal>
                    
                    <div className="about__timelines-grid" style={{ marginTop: '40px' }}>
                        <div className="about__timeline-column">
                            <ScrollReveal>
                                <h4 className="timeline-column-title">Campus & Leadership</h4>
                            </ScrollReveal>
                            <Timeline items={campusExperienceData} />
                        </div>

                        <div className="about__timeline-column">
                            <ScrollReveal delay={0.2}>
                                <h4 className="timeline-column-title">Education</h4>
                            </ScrollReveal>
                            <Timeline items={educationData} />
                        </div>
                    </div>
                </div>

                <div className="about__awards-section">
                    <ScrollReveal>
                        <h3 className="section-title section-title--small">Awards & Certifications</h3>
                    </ScrollReveal>
                    <div className="about__awards-grid">
                        <div className="brutal-card about__award-card" style={{ '--accent': 'var(--cyan)' }}>
                            <h3 style={{ marginLeft: '5px' }}> Competitions & Honors</h3>
                            <ul className="about__list">
                                <li>
                                    <strong>Code-a-thon</strong>
                                    <a href="https://www.linkedin.com/posts/pranavshirke1001_hackathon-socialsense-creatoreconomy-activity-7426644060536434688-88hy?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFN29HYBhSL5Wzwks-8Jxb9WBjDrWZVAwb8" target="_blank" rel="noopener noreferrer" className="about__view-link"> View Post ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>Datta Meghe College of Engg.</span>
                                </li>
                                <li>
                                    <strong>Full-Stack.AI Hackathon</strong>
                                    <a href="https://www.linkedin.com/posts/pranavshirke1001_hackathon-hackathonwinners-persistence-activity-7355811651960332289-QUPv?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFN29HYBhSL5Wzwks-8Jxb9WBjDrWZVAwb8" target="_blank" rel="noopener noreferrer" className="about__view-link"> View Post ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>CertifyO</span>
                                </li>
                                <li>
                                    <strong>Game Development Jam</strong>
                                    <a href="https://lostinthestars.netlify.app/" target="_blank" rel="noopener noreferrer" className="about__view-link"> Play Game ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>Fr. Conceicao Rodrigues College of Engineering</span>
                                </li>
                                <li>
                                    <strong>E-Cell Idea Competition</strong>
                                    <a href="https://www.linkedin.com/posts/entrepreneurship-cell-fr-crce-b7879220a_ideacompetition-innovation-teamwork-ugcPost-7367243159262638080-MNsM?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFN29HYBhSL5Wzwks-8Jxb9WBjDrWZVAwb8" target="_blank" rel="noopener noreferrer" className="about__view-link"> View Post ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>Ranked 1st/30 for a scalable eco-tech model. (Business Idea Winner)</span>
                                </li>
                                <li>
                                    <strong>HackXios</strong>
                                    <a href="https://www.dropbox.com/scl/fi/iidq5gh1mlxr44q07jv97/HackXios.jpeg?rlkey=hiqjbwfpxoiz11o98d2bkksja&st=k8fkudp8&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link"> View Certificate ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>Awarded #1/180+ entries at IIIT Bhopal × AWS for "Bhoj-ki-Khoj". (Best Technical Blog)</span>
                                </li>
                                <li>
                                    <strong>AMD Slingshot National Finalist</strong>
                                    <a href="https://www.dropbox.com/scl/fi/g31w5fhgedryaf3w719lp/2026H2SAMDMMB-RW00001.pdf?rlkey=cdf46bifhqngsf5q4rrq29yi1&st=qorzxeps&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link"> View Certificate ↗</a>
                                    <br />
                                    <span style={{ fontSize: '13px', color: '#666' }}>Certificate of Excellence</span>
                                </li>
                            </ul>
                        </div>
                        <div className="brutal-card about__award-card" style={{ '--accent': 'var(--purple)' }}>
                            <h3 style={{ marginLeft: '5px' }}>  Certifications</h3>
                            <ul className="about__list">
                                <li>
                                    <strong>Udemy</strong>
                                    <ul style={{ paddingLeft: '20px', marginTop: '10px', listStyleType: 'disc', color: '#555' }}>
                                        <li style={{ marginBottom: '8px', paddingBottom: 0, borderBottom: 'none' }}>
                                            Full-Stack Web Development{' '}
                                            <a href="https://www.dropbox.com/scl/fi/edzbklfnejfmj7i2visgq/Udemy-certificate.pdf-1.pdf?rlkey=adkne1m2urz27bl6eq0r0eu7t&st=euxspcvc&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                        <li style={{ marginBottom: '0', paddingBottom: 0, borderBottom: 'none' }}>
                                            Nutrition, Wellness & Health Coach{' '}
                                            <a href="https://www.dropbox.com/scl/fi/aagpgu3vl9ijmuj5yq4x4/Nutrition-Health-and-Wellness-Coach-Certificate.pdf?rlkey=3euw3fq3mai249azow2qi92qh&st=2kvh4hw8&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    <strong>Job Simulations</strong>
                                    <ul style={{ paddingLeft: '20px', marginTop: '10px', listStyleType: 'disc', color: '#555' }}>
                                        <li style={{ marginBottom: '8px', paddingBottom: 0, borderBottom: 'none' }}>
                                            Data Analytics (Deloitte) {' '}
                                            <a href="https://www.dropbox.com/scl/fi/t7ia3gmt1wmackskrrute/Data-Analytics-Job-Simulation.pdf?rlkey=6nild0z2e0ekqrjytvvao9jde&st=q6kuxa9b&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                        <li style={{ marginBottom: '0', paddingBottom: 0, borderBottom: 'none' }}>
                                            Software Engineering (JPMC) {' '}
                                            <a href="https://www.dropbox.com/scl/fi/6t23nnwcnc4i7iqf77jj6/JP-Morgan-certificate.pdf?rlkey=na3fdsy0ynyxi0narumkrnyuz&st=huldsk7j&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    <strong>NPTEL</strong>
                                    <ul style={{ paddingLeft: '20px', marginTop: '10px', listStyleType: 'disc', color: '#555' }}>
                                        <li style={{ marginBottom: '8px', paddingBottom: 0, borderBottom: 'none' }}>
                                            Corporate Social Responsibility{' '}
                                            <a href="https://www.dropbox.com/scl/fi/x0066zf6r7m9hi2pv1vy8/Corporate-Social-Responsibility.pdf?rlkey=5fva2klskkt3er7mm57bts3jg&st=3optjmib&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                        <li style={{ marginBottom: '8px', paddingBottom: 0, borderBottom: 'none' }}>
                                            Business Marketing — Technology Focus{' '}
                                            <a href="https://www.dropbox.com/scl/fi/n954ev7nlhgeu88e9ma5j/Business-Marketing-Technology-Focus.pdf?rlkey=pjdvuejxrlv2kpzt6ysb04emn&st=2gimuab1&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                        <li style={{ marginBottom: '8px', paddingBottom: 0, borderBottom: 'none' }}>
                                            Project Management{' '}
                                            <a href="https://www.dropbox.com/scl/fi/8fcmqzqs7u4wo9buqy0yk/project-management-nptel.pdf?rlkey=ies7f7mfbg0iitxjqpj760iel&st=8s02zuad&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                        <li style={{ marginBottom: '0', paddingBottom: 0, borderBottom: 'none' }}>
                                            Research Methodology{' '}
                                            <a href="https://www.dropbox.com/scl/fi/gzevok24u85spolqb7e97/Research-Methodology-NPtel.pdf?rlkey=qvu366cg01g5944i774ec05h8&st=mdoefxi6&dl=0" target="_blank" rel="noopener noreferrer" className="about__view-link">View</a>
                                        </li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
