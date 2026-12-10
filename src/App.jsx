import { useEffect, useLayoutEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Discovery from './components/Discovery.jsx'
import Moments from './components/Moments.jsx'
import MealBuilder from './components/MealBuilder.jsx'
import MeetHS5 from './components/MeetHS5.jsx'
import About from './components/About.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const view = ['#menu', '#build-your-meal', '#moments'].includes(hash) ? hash : '#top'

  useEffect(() => {
    function updateHash() { setHash(window.location.hash) }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1) || 'top')
    target?.scrollIntoView({ behavior: 'instant' })
  }, [hash])

  return (
    <div>
      <Header view={view} />
      <main>
        {view === '#menu' && <Discovery />}
        {view === '#moments' && <Moments />}
        {view === '#build-your-meal' && <MealBuilder />}
        {view === '#top' && <>
          <Hero />
          <Discovery preview />
          <MeetHS5 />
          <About />
          <Location />
        </>}
      </main>
      <Footer />
    </div>
  )
}
