import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="site-footer__cut" aria-hidden="true">
        <span>✂</span>
      </div>
      <div className="site-footer__row">
        <p>© {year} HS5 Korean Store</p>
        {/* TODO: swap for the real TikTok/Instagram links */}
        <a href="https://www.tiktok.com/@hs5koreanstore" target="_blank" rel="noreferrer">
          @hs5koreanstore on TikTok
        </a>
      </div>
    </footer>
  )
}