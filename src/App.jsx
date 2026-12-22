import React from 'react'
import ThreeBackground from './components/ThreeBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import ClickSpark from './components/ClickSpark'
import Services from './components/Services'
import Approach from './components/Approach'
import Achievements from './components/Achievements'

import CustomCursor from './components/CustomCursor'

import SectionDivider from './components/SectionDivider'
import SpiderWeb from './components/SpiderWeb'

export default function App() {
    return (
        <ClickSpark>
            <CustomCursor />
            <ThreeBackground />
            <Navbar />
            <main>
                <Hero />
                <SectionDivider type="jagged" />
                <Work />
                <SectionDivider type="wave" flip />
                <Services />
                <SectionDivider type="jagged" />
                <Projects />
                <SectionDivider type="jagged" />
                <Approach />
                <SectionDivider type="wave" flip />
                <Skills />
                <SectionDivider type="jagged" />
                <About />
                <SectionDivider type="wave" flip />
                <Achievements />
                <SectionDivider type="jagged" />
                <SpiderWeb position="bottom-left" size={130} color="#253B8030" />
                <Contact />
            </main>
        </ClickSpark>
    )
}
