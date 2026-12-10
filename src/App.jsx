import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import QAApproach from './components/QAApproach'
import TestPlan from './components/TestPlan'
import BugReporting from './components/BugReporting'
import Automation from './components/Automation'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { BoilFilter, ClickDoodles, StickOnScroll } from './components/doodle'

export default function App() {
  return (
    <>
      <BoilFilter />
      <ClickDoodles />
      <StickOnScroll />
      <Navbar />
      <Hero />
      <main>
        <About />
        <Experience />
        <Testimonials />
        <QAApproach />
        <TestPlan />
        <BugReporting />
        <Automation />
        <Skills />
        {/* Projects is hidden until there is a real project to show; re-add <Projects /> here and in navLinks */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
