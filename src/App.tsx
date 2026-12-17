import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Home from './sections/Home'
import About from './sections/About'
import Memories from './sections/Memories'
import Finale from './sections/Finale'
import Footer from './components/Footer'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export default function App() {
  const reduced = usePrefersReducedMotion()

  return (
    <div className="app">
      <a className="skip-link" href="#home">Skip to content</a>
      <ScrollProgress reduced={reduced} />
      <Navbar />
      <main>
        <Home ready={true} reduced={reduced} />
        <About reduced={reduced} />
        <Memories reduced={reduced} />
        <Finale reduced={reduced} />
      </main>
      <Footer />
    </div>
  )
}
