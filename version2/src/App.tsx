import './emergency-fix.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import Team from './components/Team'
import Focus from './components/Focus'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AnimationProvider from './components/AnimationProvider'

function App() {
  return (
    <AnimationProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <Products />
        <Team />
        <Focus />
        <Contact />
      </main>
      <Footer />
    </AnimationProvider>
  )
}

export default App