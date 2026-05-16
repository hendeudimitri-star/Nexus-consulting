import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Manifeste from './components/Manifeste'
import CasClients from './components/CasClients'
import Equipe from './components/Equipe'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-bg text-text-primary min-h-screen antialiased">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Manifeste />
        <CasClients />
        <Equipe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
