import storefront from '../assets/storefront.webp'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <h1>
          Your corner
          <br />
          of Korea,
          <br />
          on this block.
        </h1>
        <p className="hero__sub">
          {/* TODO: swap this line for the store's own words from the TikTok bio/captions */}
          HS5 Korean Store brings the snacks, drinks, and late-night kimbap runs of a
          Seoul convenience store to the neighborhood — stocked fresh, every week.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#menu">
            See what's on the shelf
          </a>
          <a className="btn btn--ghost" href="#find-us">
            Get directions
          </a>
        </div>
      </div>

      <div className="hero__photo">
        <div className="hero__sticker">
          <span>OPEN</span>
          <span className="hero__sticker-hours">8AM–11PM</span>
        </div>
        <img
          className="hero__frame"
          src={storefront}
          alt="HS5 Korean Store storefront, an orange and white convenience store"
        />
      </div>
    </section>
  )
}