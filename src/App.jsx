import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Placeholder pages
import Services from './pages/Services'

import Capabilities from './pages/Capabilities'
import CaseStudies from './pages/CaseStudies'
import About from './pages/About'
import Resources from './pages/Resources'
import Careers from './pages/Careers'
import Projects from './pages/Projects'
import Contact from './pages/Contact'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="capabilities" element={<Capabilities />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="about" element={<About />} />
        <Route path="resources" element={<Resources />} />
        <Route path="careers" element={<Careers />} />
        <Route path="projects" element={<Projects />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
