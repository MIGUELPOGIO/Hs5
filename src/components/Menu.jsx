import './Menu.css'

const ITEMS = [
  { name: 'GLOW 2', number: '02', image: import.meta.env.BASE_URL + "images/balanced1.jpg", note: 'A bright, balanced meal set' },
  { name: 'RUSH 3', number: '03', image: import.meta.env.BASE_URL + "images/balanced2.jpg", note: 'A little something for busy days' },
  { name: 'SLOW 5', number: '05', image: import.meta.env.BASE_URL + "images/balanced3.jpg", note: 'Comfort food, Korean-style' },
  { name: 'HEAT 8', number: '08', image: import.meta.env.BASE_URL + "images/heat8.webp", note: 'A warm bowl with a kick' },
  { name: 'LATE 11', number: '11', image: import.meta.env.BASE_URL + "images/moment4.jpg", note: 'Your late-day comfort pick' },
  { name: 'BETWEEN 4', number: '04', image: import.meta.env.BASE_URL + "images/moment2.jpg", note: 'For the in-between cravings' },
]

export default function Menu() {
  return (
    <section id="menu" className="menu section">
      <div className="menu__heading">
        <div>
          <p className="section-kicker">A GOOD PLACE TO START</p>
          <h2>Find your<br /><em>favorite.</em></h2>
        </div>
        <p className="menu__intro">A little collection of meals to make your day better. Pick a favorite, then visit us to check today's availability.</p>
      </div>
      <div className="menu__grid">
        {ITEMS.map((item, index) => (
          <article key={item.name} className="menu-card">
            <div className="menu-card__image-wrap">
              <img src={item.image} alt={`${item.name} Korean meal set`} loading="lazy" />
              <span className="menu-card__number">{item.number}</span>
              <span className="menu-card__availability">MENU ITEM</span>
            </div>
            <div className="menu-card__info">
              <div><h3>{item.name}</h3><p>{item.note}</p></div>
              <span className="menu-card__arrow" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </div>
      <p className="menu__footnote">Menu selection and availability may vary. Ask in-store for current details.</p>
    </section>
  )
}
