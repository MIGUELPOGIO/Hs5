import logo from '../assets/logo.png'
import './Header.css'

const LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#build-your-meal', label: 'Build a meal' },
  { href: '#meet-hs5', label: 'Meet HS5' },
  { href: '#visit', label: 'Visit us' },
]

export default function Header({ view, orderCount }) {
  return (
    <header className="site-header">
      <a href="#top" className="site-header__brand" aria-label="HS5 Korean Store home">
        <img src={logo} alt="HS5 Korean Store" />
      </a>
      <nav className="site-header__nav" aria-label="Main navigation">
        {LINKS.map((link) => <a key={link.href} href={link.href} aria-current={view === link.href ? 'page' : undefined}>{link.label}</a>)}
      </nav>
      <a className="site-header__order" href="#order" aria-current={view === '#order' ? 'page' : undefined}>Order <span>{orderCount}</span></a>
    </header>
  )
}
