import './Menu.css'

/*
  TODO: This whole list is placeholder. Watch the TikTok videos and swap in the
  store's actual products/prices — triangle kimbap flavors, ramen brands they carry,
  drink fridge highlights, any snacks they're known for, etc.
*/
const ITEMS = [
  { name: 'Samgak Kimbap', price: '2.50', band: 'orange' },
  { name: 'Buldak Bokkeum Myeon', price: '3.25', band: 'deep' },
  { name: 'Banana Milk', price: '1.75', band: 'ink' },
  { name: 'Tteokbokki Cup', price: '4.00', band: 'deep' },
  { name: 'Twigim & Odeng', price: '3.50', band: 'orange' },
  { name: 'Soju & Makgeolli', price: '6.00', band: 'ink' },
]

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <h2>What's on the shelf</h2>
      <p className="menu__intro">
        A rotating lineup of the same snacks, instant meals, and drinks you'd grab
        at a convenience store in Korea — restocked weekly.
      </p>
      <ul className="menu__grid">
        {ITEMS.map((item) => (
          <li key={item.name} className="menu__item">
            <div className={`menu__band menu__band--${item.band}`}>
              <span className="menu__price">${item.price}</span>
            </div>
            <h3>{item.name}</h3>
            <div className="menu__barcode" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  )
}