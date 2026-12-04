import './Location.css'

export default function Location() {
  return (
    <section id="find-us" className="location">
      <div className="label">
        <p className="label__kicker">SHIP TO / VISIT</p>
        <h2>Find us</h2>

        {/* TODO: replace with the real address from the TikTok bio/videos */}
        <address>
          123 Main Street
          <br />
          Your City, ST 00000
        </address>

        <dl className="label__hours">
          <div>
            <dt>MON&ndash;FRI</dt>
            <dd>8:00&ndash;23:00</dd>
          </div>
          <div>
            <dt>SAT&ndash;SUN</dt>
            <dd>9:00&ndash;23:00</dd>
          </div>
        </dl>

        <a
          className="btn btn--primary"
          href="https://maps.google.com/?q=123+Main+Street"
          target="_blank"
          rel="noreferrer"
        >
          Open in Google Maps
        </a>
      </div>

      <div className="location__map">
        {/*
          TODO: Go to Google Maps, search the store's real address, click Share > Embed a
          map, and paste the src URL it gives you into this iframe's src attribute.
        */}
        <iframe
          title="HS5 Korean Store location"
          src="https://www.google.com/maps?q=123+Main+Street&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}