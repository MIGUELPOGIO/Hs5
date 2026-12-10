import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__image">
        <img src={import.meta.env.BASE_URL + "images/way.jpg"} alt="Friends enjoying a visit to HS5 Korean Store" />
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
      </div>
      <div className="hero__ticker"><span>FOOD · FINDS · FRIENDS · LITTLE MOMENTS ·</span><span>FOOD · FINDS · FRIENDS · LITTLE MOMENTS ·</span></div>
    </section>
  )
}
