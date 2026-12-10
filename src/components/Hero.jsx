import { useEffect, useState } from 'react'
import './Hero.css'

const PHOTOS = ['way.jpg', 'model1.jpg', 'model2.jpg', 'model3.jpg', 'model4.jpg', 'model5.jpg', 'model6.jpg']
const SLIDE_DURATION = 5000

export default function Hero() {
  const [activePhoto, setActivePhoto] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return

    const timer = window.setTimeout(() => {
      setActivePhoto((activePhoto + 1) % PHOTOS.length)
    }, SLIDE_DURATION)
    return () => window.clearTimeout(timer)
  }, [activePhoto, playing])

  function movePhoto(direction) {
    setPlaying(false)
    setActivePhoto(current => (current + direction + PHOTOS.length) % PHOTOS.length)
  }

  return (
    <section id="top" className="hero">
      <div className="hero__image">
        {PHOTOS.map((photo, index) => (
          <img
            key={photo}
            className={index === activePhoto ? 'is-active' : undefined}
            src={`${import.meta.env.BASE_URL}images/${photo}`}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <div className="hero__shade" />
        <div className="hero__content">
          <p className="hero__eyebrow">YOUR NEIGHBORHOOD KOREAN STORE</p>
          <h1>BUILD YOUR<br/><em>moment.</em></h1>
          <p>Good food. Little discoveries. A place to make an ordinary day feel a little more Korean.</p>
          <div className="hero__actions">
            <a className="btn btn--light" href="#discover">DISCOVER HS5 ↗</a>
            <a className="hero__link" href="#visit">COME ON IN ↓</a>
          </div>
        </div>
        <div className="hero__side-note">KOREAN CONVENIENCE STORE · EVERYDAY MOMENTS</div>
        <div className="hero__photo-controls" role="group" aria-label="Hero slideshow">
          <button type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo">←</button>
          <span aria-live={playing ? 'off' : 'polite'}>{activePhoto + 1} / {PHOTOS.length}</span>
          <button type="button" onClick={() => movePhoto(1)} aria-label="Next photo">→</button>
          <button type="button" onClick={() => setPlaying(current => !current)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? 'Pause' : 'Play'}</button>
        </div>
      </div>
      <div className="hero__ticker"><span>FOOD · FINDS · FRIENDS · LITTLE MOMENTS ·</span><span>FOOD · FINDS · FRIENDS · LITTLE MOMENTS ·</span></div>
    </section>
  )
}
