import './About.css'

export default function About() {
  return (
    <section id="story" className="about">
      <div className="receipt">
        <p className="receipt__line receipt__line--head">HS5 KOREAN STORE</p>
        <p className="receipt__line receipt__line--sub">OUR STORY</p>
        <div className="receipt__rule" />

        {/*
          TODO: This is placeholder copy. Replace with the owner's real story from the
          TikTok captions/videos — where they're from, what they missed, what made them
          open the store, the meaning behind the name "HS5".
        */}
        <p className="receipt__body">
          The owner grew up a short walk from a 24-hour convenience store back home —
          the kind of place that meant instant ramen after a late shift, banana milk on
          a hot day, and a warm bite before the last bus. Moving abroad, that everyday
          comfort was the hardest thing to find.
        </p>
        <p className="receipt__body">
          HS5 started as a way to close that gap: a small shop stocked with the same
          snacks, drinks, and quick meals, so anyone missing a taste of home — or
          curious to try it for the first time — has somewhere to go.
        </p>

        <div className="receipt__rule" />
        <p className="receipt__line receipt__line--sub">— THE HS5 FAMILY</p>
      </div>
    </section>
  )
}