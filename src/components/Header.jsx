import logo from '../assets/logo.png'
import './Header.css'

const LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#menu', label: "What's Inside" },
  { href: '#find-us', label: 'Find Us' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="site-header__brand">
        <img src={logo} alt="HS5 Korean Convenience Store" />
      </a>
      <nav className="site-header__nav">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}