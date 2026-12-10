import { useEffect, useState } from 'react'
import './Hero.css'

const PHOTOS = ['way.jpg', 'model1.jpg', 'model2.jpg', 'model3.jpg', 'model4.jpg', 'model5.jpg', 'model6.jpg']
const SLIDE_DURATION = 5000

export default function Hero() {
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto(current => (current + 1) % PHOTOS.length)
    }, SLIDE_DURATION)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero__image">
        {PHOTOS.map((photo, index) => (
          <img
            key={photo}
            className={index === activePhoto ? 'is-active' : undefined}
            src={`${import.meta.env.BASE_URL}images/${photo}`}
            alt=""
            loading="eager"
          />
        ))}
        <div className="hero__shade" />
        <div className="hero__content">
          <p className="hero__eyebrow">YOUR NEIGHBORHOOD KOREAN STORE</p>
          <h1>BUILD YOUR<br/><em>moment.</em></h1>
          <p>Good food. Little discoveries. A place to make an ordinary day feel a little more Korean.</p>
          <div className="hero__actions">
            <a className="btn btn--light" href="#menu">Browse menu</a>
            <a className="hero__link" href="#meet-hs5">Watch the showcase</a>
          </div>
        </div>
      </div>
      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {[0, 1].map(group => <span key={group}>Food · Finds · Friends · Little moments ·</span>)}
        </div>
      </div>
    </section>
  )
}
