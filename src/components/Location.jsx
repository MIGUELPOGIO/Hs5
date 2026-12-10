import './Location.css'

const ADDRESS_QUERY = 'Congressional Rd, Burol Main, Dasmariñas, Cavite, Philippines'
const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`

export default function Location() {
  return (
    <section id="visit" className="location section">
      <div className="location__copy">
        <p className="section-kicker">DROP BY WHENEVER</p>
        <h2>See you<br /><em>around.</em></h2>
        <p className="location__intro">Come visit the store, explore the shelves, and find a new favorite.</p>
        <div className="location__details">
          <div><span>FIND US</span><address>Congressional Rd, Burol Main<br />Dasmariñas, Cavite</address></div>
          <div><span>GIVE US A CALL</span><a href="tel:+63462302015">+63 46 230 2015</a></div>
          <div><span>SAY HELLO</span><a href="mailto:hs5koreanstore@gmail.com">hs5koreanstore@gmail.com</a></div>
        </div>
        <a className="btn btn--primary" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
      </div>
      <div className="location__map">
        <iframe title="Map showing HS5 Korean Store location" src={MAPS_EMBED_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <span className="location__map-label">HS5 KOREAN STORE · DASMARIÑAS</span>
      </div>
    </section>
  )
}
