import Link from "next/link";
export function SiteFooter() {
  return <footer className="footer"><div className="footer-inner">
    <div><Link href="/" className="brand footer-brand"><span className="brand-mark">tn.</span><span>technest<span className="brand-light">daily</span><small>SMARTER DIGITAL LIFE</small></span></Link><p>Clear, practical guides for a smarter digital life.</p></div>
    <div className="footer-links"><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/contact">Contact</Link></div>
    <span className="copyright">© 2026 TechNest Daily. All rights reserved.</span>
  </div></footer>;
}
