import './About.css'

export default function About() {
  return (
    <section id="story" className="about">
      <div className="about__inner">
        <div className="about__visual">

          <div className="about__vertical">SMALL SHOP · BIG COMFORT</div>
          <div className="about__image-card">
            <div className="about__image-top"><span>HS5 DAILY GOODS</span><span>EST. WITH LOVE</span></div>
            <div className="about__big-type">ANNYEONG<br /><em>NEIGHBOR.</em></div>
            <p>안녕하세요</p>
          </div>
        </div>
        <div className="about__copy">
          <p className="section-kicker">MORE THAN A QUICK STOP</p>
          <h2>Your everyday<br />Korean <em>corner.</em></h2>
          <p>HS5 Korean Store is a neighborhood stop for Korean-inspired food, snacks, and everyday finds. Whether you're stopping by for a quick bite or discovering something new, we're happy to have you here.</p>
          <a href="https://www.facebook.com/HS5koreanstore" target="_blank" rel="noreferrer" className="about__link">Follow HS5 on Facebook</a>
        </div>
      </div>
    </section>
  )
}
