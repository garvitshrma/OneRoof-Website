import { DOWNLOAD_URL, GITHUB_URL } from '../links.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-line">You build. oneroof ships.</p>
        <div className="footer-cols">
          <div>
            <p className="footer-h">Product</p>
            <a href="#how">How it works</a>
            <a href="#why">Why oneroof</a>
            <a href={DOWNLOAD_URL}>Download</a>
          </div>
          <div>
            <p className="footer-h">Elsewhere</p>
            <a href={GITHUB_URL}>GitHub</a>
            <a href="#faq">Questions</a>
          </div>
        </div>
      </div>
      <p className="footer-mark" aria-hidden="true">oneroof</p>
      <div className="footer-bottom">
        <span>© 2026 oneroof</span>
        <span>Made by Garvit Sharma</span>
      </div>
    </footer>
  )
}
