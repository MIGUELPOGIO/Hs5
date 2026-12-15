import './Moments.css'
import MenuBoards from './MenuBoards.jsx'

const moments = [
  { image:import.meta.env.BASE_URL + "images/balanced3.jpg", label:'SLOW 5', text:'Smoke / Ease' },
  { image:import.meta.env.BASE_URL + "images/balanced2.jpg", label:'RUSH 3', text:'Spice / Awake' },
  { image:import.meta.env.BASE_URL + "images/moment2.jpg", label:'BETWEEN 4', text:'Soft / Comfort' },
  { image:import.meta.env.BASE_URL + "images/moment4.jpg", label:'LATE 11', text:'Rich / Slow' },
  { image:import.meta.env.BASE_URL + "images/allmoments.jpg", label:'THE MENU EDIT', text:'Find your moment' },
  { image:import.meta.env.BASE_URL + "images/moment1.jpg", label:'SUMMER WITH HS5', text:'Between 4 / Pause 6 / Late 11' },
  { image:import.meta.env.BASE_URL + "images/allchill.jpg", label:'POOLSIDE BOWLS', text:'Build 1 / Heat 8 / Chill 12' },
  { image:import.meta.env.BASE_URL + "images/moment3.jpg", label:'PAUSE 6', text:'Clean / Balance' },
  { image:import.meta.env.BASE_URL + "images/balanced4.jpg", label:'AFTER 7', text:'Soy / Warm' },
]
export default function Moments() {
  return <section className="moments section" id="moments">
    <div className="moments__heading"><div><p className="section-kicker">BUILD YOUR MOMENT™</p><h2>Little moments.<br/><em>Big cravings.</em></h2></div><p>Take a closer look at the meals and little rituals that make a visit to HS5 feel like your own.</p></div>
    <MenuBoards />
    <div className="moments__grid">
      {moments.map((m,i)=><article className={`moment-tile moment-tile--${i+1}`} key={m.label}>
        <img src={m.image} alt={`${m.label} HS5 food campaign`} loading="lazy"/>
        <div className="moment-tile__shade"/><div className="moment-tile__copy"><span>{m.text}</span><h3>{m.label}</h3></div>
      </article>)}
    </div>
    <div className="moments__footer"><a href="#menu">Browse the menu</a></div>
  </section>
}
