import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Sustainable from './pages/Sustainable'
import About from './pages/About'
import Produce from './pages/Produce'
import Contact from './pages/Contact'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sustainable-farming" element={<Sustainable />} />
          <Route path="/about" element={<About />} />
          <Route path="/produce" element={<Produce />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
