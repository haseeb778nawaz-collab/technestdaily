import Link from "next/link";
export function SiteHeader() {
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand"><span className="brand-mark">tn.</span><span>technest<span className="brand-light">daily</span><small>SMARTER DIGITAL LIFE</small></span></Link>
    <nav><Link href="/#latest">Latest</Link><Link href="/#categories">Categories</Link><Link href="/about">About</Link></nav>
    <a className="nav-cta" href="/#latest">Explore stories <span>↗</span></a>
  </div></header>;
}
