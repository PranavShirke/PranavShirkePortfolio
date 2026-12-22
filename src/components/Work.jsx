import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal'
import './Work.css'

const headlineMetrics = [
    {
        value: '10+',
        label: 'Features owned end-to-end as PM1 across 3+ enterprise clients',
        color: 'var(--cyan)'
    },
    {
        value: '3,000+',
        label: 'Line-item async scale benchmarks validated for Quotes 4.0',
        color: 'var(--yellow)'
    },
    {
        value: '6',
        label: 'Core modules standardized with Bulk PATCH & Disable Open APIs',
        color: 'var(--pink)'
    },
    {
        value: '50K+',
        label: 'Client records supported across FactWise 3.0 → 4.0 DB migrations',
        color: 'var(--lime)'
    }
]

const workExperiences = [
    {
        id: 'factwise',
        role: 'Technical Product Manager Intern',
        company: 'FactWise',
        companyTag: 'B2B Enterprise SaaS • Source-to-Pay',
        companyUrl: 'https://factwise.io/',
        period: 'June 2026 – Now',
        location: 'Mumbai, India (On-site)',
        accent: 'var(--cyan)',
        summary:
            'Owned product definition, PRDs, API contracts, and multi-tier QA sign-offs across FactWise 3.0 and the next-generation FactWise 4.0 platform for manufacturing clients including Cyient DLM, Syrma SGS, and BKT.',
        highlights: [
            {
                lead: 'PM1 Ownership — Quote 4.0, Quote Calculator & Export-to-Quote:',
                text: 'Authored PRDs, user flows, and edge-case matrices for multi-BOM selection, project-to-quote item ordering parity, customer quote templates, Document Designer, and conditional (if/else) cost-formula engines across UI calculators and Excel exports.'
            },
            {
                lead: 'Quote Agent & AI Agent APIs:',
                text: 'Defined and validated Quote Agent workflows and AI agent API modifications with RBAC permission enforcement, enabling conversational quote actions and automated procurement data retrieval.'
            },
            {
                lead: 'Dynamic, Vendor & Historical Analytics 4.0:',
                text: 'Defined functional specs and shipped Pricing Repository automation scripts to surface cheapest historical rates and auto-fill pricing across procurement workflows.'
            },
            {
                lead: 'Open APIs, Scale Testing & 3.0 → 4.0 Migration:',
                text: 'Designed bulk PATCH/disable Open APIs across 6+ modules (including POs & ERP code updates), ran 3,000+ item async load tests for 50K+ client records, and built JDBC/PostgreSQL migration scripts.'
            }
        ],
        deepDive: [
            'Enforced a two-tier PM1/PM2 release sign-off protocol covering permissions across all backbone modules, dashboard sorting/filters, synonym-mapped bulk imports, approvals, revisions, audit logs, and multi-currency/UoM parity.',
            'Validated client-specific pricing rules (such as Syrma SGS quote formulas), Incoterms, Event Revisions, and 3.0 vs. 4.0 Open API field parity across Item Directory, BOM Directory, and Seller Events exports.',
            'Standardized in-app Help guidelines (migrating static panels to DB-backed video upload workflows) and built Python (Pandas, OpenPyXL) + Postman validation suites to eliminate UI-to-Excel formula discrepancies.'
        ],
        tags: [
            'Product Strategy & PRDs',
            'PM1 Ownership',
            'Quote 4.0 & Quote Agent',
            'Open APIs & ERP Sync',
            'Dynamic Analytics',
            'Conditional Formulas',
            'PostgreSQL & JDBC',
            'Scale & UAT Sign-Off'
        ]
    },
    {
        id: 'xircls',
        role: 'Full-Stack Developer Intern',
        company: 'XIRCLS (Axentra OS)',
        companyTag: 'AltissAdvance Tech Pvt Ltd • Shopify SaaS',
        period: 'Dec 2025 – April 2026',
        location: 'Mumbai, India',
        accent: 'var(--yellow)',
        summary:
            'Built end-to-end Shopify SaaS merchant tools—including a Referral Marketing System and a Custom Discount & Offer Management App—spanning React/TypeScript dashboards, FastAPI & Express backends, and Liquid storefront widgets.',
        highlights: [
            {
                lead: 'Referral Axentra (Shopify Referral Platform):',
                text: 'Built the React admin dashboard, FastAPI + PostgreSQL/SQLAlchemy backend, and Liquid tracking scripts to handle orders/paid webhook attribution, referral code validation, and automated Shopify PriceRule/DiscountCode rewards.'
            },
            {
                lead: 'Custom Discount & Offer Management App:',
                text: 'Developed a unified React + TypeScript + shadcn/ui merchant builder (Buy X Get Y, tiered & segment-specific offers) backed by Node.js/Express OAuth middleware, Shopify REST/GraphQL proxies, and a Liquid/Alpine.js storefront widget.'
            },
            {
                lead: 'Performance, Engagement & Reliability:',
                text: 'Integrated 10+ full-stack features (+35% user engagement), optimized DB schemas (-20% server latency), and resolved 15+ production bugs across merchant and storefront workflows.'
            }
        ],
        deepDive: [
            'Implemented Shopify OAuth authentication, token persistence, and GraphQL/REST proxies for products, collections, and Protected Customer Data (PCD) segment filtering.',
            'Built public storefront APIs (/api/public/active-offers) and theme-embeddable Liquid snippets (active-offers.liquid, referral_tracking.liquid) for real-time shopper popups and offer cards.'
        ],
        tags: ['React & TypeScript', 'FastAPI', 'Node.js & Express', 'PostgreSQL', 'Shopify Admin API & Liquid', 'Webhooks & OAuth']
    }
]

function WorkCard({ job }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <motion.article
            className="work-card brutal-card"
            style={{ '--accent': job.accent }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
        >
            <div className="work-card__topbar">
                <div className="work-card__header-left">
                    <div className="work-card__company-row">
                        {job.companyUrl ? (
                            <a
                                href={job.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="work-card__company"
                            >
                                {job.company} ↗
                            </a>
                        ) : (
                            <span className="work-card__company">{job.company}</span>
                        )}
                        <span className="work-card__company-tag" style={{ background: job.accent }}>
                            {job.companyTag}
                        </span>
                    </div>
                    <h3 className="work-card__role">{job.role}</h3>
                </div>

                <div className="work-card__meta">
                    <span className="work-card__period">{job.period}</span>
                    <span className="work-card__location">{job.location}</span>
                </div>
            </div>

            <div className="work-card__body">
                <p className="work-card__summary">{job.summary}</p>

                <ul className="work-card__bullets">
                    {job.highlights.map((item, idx) => (
                        <li key={idx} className="work-card__bullet">
                            <strong>{item.lead}</strong> {item.text}
                        </li>
                    ))}
                </ul>

                {job.deepDive.length > 0 && (
                    <div className="work-card__deepdive">
                        <button
                            type="button"
                            className="work-card__toggle"
                            onClick={() => setExpanded((prev) => !prev)}
                            aria-expanded={expanded}
                        >
                            {expanded ? 'Hide Technical & QA Deep Dive ↑' : 'View Technical & QA Deep Dive ↓'}
                        </button>

                        <AnimatePresence initial={false}>
                            {expanded && (
                                <motion.ul
                                    className="work-card__deepdive-list"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {job.deepDive.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                    ))}
                                </motion.ul>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                <div className="work-card__tags">
                    {job.tags.map((tag) => (
                        <span key={tag} className="work-card__tag">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.article>
    )
}

export default function Work() {
    return (
        <section id="work" className="work section-padding">
            <ScrollReveal>
                <h2 className="section-title">Work Experience</h2>
            </ScrollReveal>

            <StaggerContainer stagger={0.1} className="work__metrics">
                {headlineMetrics.map((metric) => (
                    <StaggerItem key={metric.value + metric.label}>
                        <div className="work-metric brutal-card" style={{ '--metric-accent': metric.color }}>
                            <div className="work-metric__accent" style={{ background: metric.color }} />
                            <div className="work-metric__content">
                                <div className="work-metric__value">{metric.value}</div>
                                <p className="work-metric__label">{metric.label}</p>
                            </div>
                        </div>
                    </StaggerItem>
                ))}
            </StaggerContainer>

            <div className="work__list">
                {workExperiences.map((job) => (
                    <WorkCard key={job.id} job={job} />
                ))}
            </div>
        </section>
    )
}
