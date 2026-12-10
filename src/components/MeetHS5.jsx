import './MeetHS5.css'

export default function MeetHS5() {
  return (
    <section className="meet-hs5" id="meet-hs5">
      <div className="meet-hs5__inner">
        <div className="meet-hs5__copy">
          <p className="section-kicker">COME FIND YOUR MOMENT</p>
          <h2>Come on in.<br/><em>You're welcome here.</em></h2>
          <p>From Korean meals and familiar favorites to new things waiting on the shelves, there's always something to discover at HS5.</p>
          <a href="https://www.tiktok.com/@hs5koreanstore" target="_blank" rel="noreferrer">SEE MORE ON TIKTOK ↗</a>
        </div>
        <div className="meet-hs5__video-wrap">
          <img src={import.meta.env.BASE_URL + "images/storefront-exterior.webp"} alt="HS5 Korean Store exterior" loading="lazy"/>
          <span className="meet-hs5__caption">YOUR NEIGHBORHOOD KOREAN STORE / HS5</span>
        </div>
      </div>
    </section>
  )
}
