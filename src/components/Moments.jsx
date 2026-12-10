import './Moments.css'

const moments = [
  { image:import.meta.env.BASE_URL + "images/moment-slow5.webp", label:'SLOW 5', text:'Smoke / Ease' },
  { image:import.meta.env.BASE_URL + "images/moment-rush3.webp", label:'RUSH 3', text:'Spice / Awake' },
  { image:import.meta.env.BASE_URL + "images/moment-between4.webp", label:'BETWEEN 4', text:'Soft / Comfort' },
  { image:import.meta.env.BASE_URL + "images/moment-late11.webp", label:'LATE 11', text:'Rich / Slow' },
  { image:import.meta.env.BASE_URL + "images/moment-menu-lineup.webp", label:'THE MENU EDIT', text:'Find your moment' },
]
export default function Moments() {
  return <section className="moments section" id="moments">
    <div className="moments__heading"><div><p className="section-kicker">BUILD YOUR MOMENT™</p><h2>Little moments.<br/><em>Big cravings.</em></h2></div><p>Take a closer look at the meals and little rituals that make a visit to HS5 feel like your own.</p></div>
    <div className="moments__grid">
      {moments.map((m,i)=><article className={`moment-tile moment-tile--${i+1}`} key={m.label}>
        <img src={m.image} alt={`${m.label} HS5 food campaign`} loading="lazy"/>
        <div className="moment-tile__shade"/><div className="moment-tile__copy"><span>{m.text}</span><h3>{m.label}</h3></div>
      </article>)}
    </div>
    <div className="moments__footer"><span>YOUR DAY, YOUR WAY. BUILD YOUR MOMENT.</span><a href="#discover">Explore the menu ↗</a></div>
  </section>
}
