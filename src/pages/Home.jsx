import { lazy, Suspense } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/layout/ScrollProgress'
import CustomCursor from '../components/layout/CustomCursor'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'

const Skills = lazy(() => import('../components/sections/Skills'))
const Services = lazy(() => import('../components/sections/Services'))
const Projects = lazy(() => import('../components/sections/Projects'))
const Experience = lazy(() => import('../components/sections/Experience'))
const Testimonials = lazy(() => import('../components/sections/Testimonials'))
const Contact = lazy(() => import('../components/sections/Contact'))

function SectionFallback() {
  return <div className="section-padding" aria-hidden="true" />
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<SectionFallback />}>
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
