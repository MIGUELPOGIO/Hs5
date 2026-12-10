import logo from '../assets/logo.png'
import './Footer.css'

const SOCIALS = [
  { name: 'TikTok', url: 'https://www.tiktok.com/@hs5koreanstore', path: 'M16.6 2c.2 2.4 1.5 4 3.9 4.2v3.2a7 7 0 0 1-4-1.2v7.1a6 6 0 1 1-6.3-6v3.3a2.8 2.8 0 1 0 3 2.8V2z' },
  { name: 'Facebook', url: 'https://www.facebook.com/HS5koreanstore', path: 'M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.4a25 25 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7V13h3.2v9z' },
  { name: 'Instagram', url: 'https://www.instagram.com/hs5koreanstore/', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="site-footer__logo" href="#top"><img src={logo} alt="HS5 Korean Store home" width="80" height="80" /></a>
        <nav className="site-footer__links" aria-label="Helpful links">
          <a href="#menu">Menu</a>
          <a href="#build-your-meal">Build a meal</a>
          <a href="#moments">The HS5 edit</a>
          <a href="#meet-hs5">Store videos</a>
          <a href="#visit">Location and directions</a>
        </nav>
        <nav className="site-footer__socials" aria-label="HS5 social media">
          {SOCIALS.map(social => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer" aria-label={social.name} title={social.name}>
              <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d={social.path} /></svg>
            </a>
          ))}
        </nav>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} HS5 Korean Store</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
