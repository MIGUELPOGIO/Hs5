import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="site-footer__wordmark" href="#top">HS5<span>✳</span></a>
        <p>A little taste of Korea,<br />right around the corner.</p>
        <a className="site-footer__back" href="#top">Back to top ↑</a>
      </div>
      <div className="site-footer__bottom">
        <span>© {year} HS5 Korean Store</span>
        <nav className="site-footer__socials" aria-label="HS5 social media">
          <a href="https://www.tiktok.com/@hs5koreanstore" target="_blank" rel="noreferrer">TikTok ↗</a>
          <a href="https://www.facebook.com/HS5koreanstore" target="_blank" rel="noreferrer">Facebook ↗</a>
          <a href="https://www.instagram.com/hs5koreanstore/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </nav>
        <span>MADE WITH ♥</span>
      </div>
    </footer>
  )
}
