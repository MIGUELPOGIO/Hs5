import './Location.css'

const ADDRESS_QUERY = 'Congressional Rd, Burol Main, Dasmariñas, Cavite, Philippines'
const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`

export default function Location() {
  return (
    <section id="find-us" className="location">
      <div className="label">
        <p className="label__kicker">SHIP TO / VISIT</p>
        <h2>Find us</h2>

        <address>
          Congressional Rd, Burol Main
          <br />
          Dasmariñas, Cavite
        </address>

        <dl className="label__hours">
          <div>
            <dt>PHONE</dt>
            <dd>+63 46 230 2015</dd>
          </div>
          <div>
            <dt>EMAIL</dt>
            <dd>hs5koreanstore@gmail.com</dd>
          </div>
        </dl>

        <a
          className="btn btn--primary"
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
        >
          Open in Google Maps
        </a>
      </div>

      <div className="location__map">
        <iframe
          title="HS5 Korean Store location"
          src={MAPS_EMBED_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}