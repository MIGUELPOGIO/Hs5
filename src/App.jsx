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
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <MeetHS5 />
        <Discovery />
        <Moments />
        <MealBuilder />
        <About />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
