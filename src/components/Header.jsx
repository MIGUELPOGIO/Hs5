import logo from '../assets/logo.png'
import './Header.css'

const LINKS = [
  { href: '#discover', label: 'Discover' },
  { href: '#moments', label: 'The HS5 edit' },
  { href: '#build-your-meal', label: 'Build a meal' },
  { href: '#meet-hs5', label: 'Meet HS5' },
  { href: '#visit', label: 'Visit us' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="site-header__brand" aria-label="HS5 Korean Store home">
        <img src={logo} alt="HS5 Korean Store" />
      </a>
      <nav className="site-header__nav" aria-label="Main navigation">
        {LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a className="site-header__cta" href="#discover">Explore HS5 <span aria-hidden="true">↗</span></a>
    </header>
  )
}
