import Link from "next/link";
import { posts, categories } from "@/lib/posts";
import { AdSlot } from "@/components/ad-slot";
import { HomepageAdScripts } from "@/components/homepage-ad-scripts";

export default function Home() {
  const featured = posts.find(p => p.featured) || posts[0];
  const latest = posts.filter(p => p.slug !== featured.slug);
  return <main>
    <HomepageAdScripts />
    <section className="hero-shell"><div className="hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE DIGITAL FIELD GUIDE <span className="eyebrow-dot">●</span> EST. 2026</div>
        <h1>Make tech work<br/><em>better for you.</em></h1>
        <p className="hero-lead">Straightforward guides, useful tools, and practical answers for the digital world — without the jargon.</p>
        <div className="hero-actions"><a href="#latest" className="button-primary">Explore the latest <span>↗</span></a><span className="hero-note">Curious minds. Clear answers.</span></div>
        <div className="hero-stats"><div><strong>6</strong><span>STARTER GUIDES</span></div><i/><div><strong>6</strong><span>TOPIC AREAS</span></div><i/><div><strong>Weekly</strong><span>FRESH IDEAS</span></div></div>
      </div>
      <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><span className="art-kicker">YOUR DIGITAL TOOLKIT</span><div className="art-big">01<span>.</span></div><div className="art-rule"/><div className="art-bottom"><span>LEARN SOMETHING<br/>USEFUL TODAY</span><span className="art-arrow">↗</span></div></div><div className="floating-chip chip-top">✳ Practical, not complicated</div><div className="floating-chip chip-bottom"><span className="chip-dot"/> Fresh perspectives</div><span className="art-cross cross-a">✳</span><span className="art-cross cross-b">✳</span></div>
    </div><div className="hero-bottom"><span>TECHNOLOGY, MADE HUMAN</span><span>SCROLL TO DISCOVER ↓</span></div></section>

    <section className="category-strip" id="categories"><div className="section-kicker">BROWSE BY INTEREST</div><div className="category-pills">{categories.slice(1).map((c,i)=><a key={c} href={`/#${i===0?"ai-software":i===1?"windows-pc":i===2?"android":i===3?"how-to-guides":i===4?"digital-safety":"productivity"}`}>{c}<span>↗</span></a>)}</div></section>

    <section className="featured-section content-wrap"><div className="section-heading"><div><div className="section-kicker">EDITOR'S PICK</div><h2>Worth your <em>attention.</em></h2></div><span className="section-index">01 / FEATURED STORY</span></div>
      <Link href={`/blog/${featured.slug}`} className="featured-card"><div className="featured-image" style={{backgroundImage:`url(${featured.image})`}}><span className="image-tag">FEATURED GUIDE</span></div><div className="featured-info"><div className="post-meta"><span>{featured.category}</span><i/> {featured.read}</div><h3>{featured.title}</h3><p>{featured.excerpt}</p><span className="read-link">Read the guide <b>↗</b></span><div className="feature-number">01</div></div></Link>
    </section>

    <div className="content-wrap ad-wrap"><AdSlot name="Homepage in-content banner" /></div>

<section className="content-wrap smartlink-section">
  <div className="smartlink-card">
    <div>
      <span className="section-kicker">SPONSORED</span>
      <h2>Discover something <em>useful.</em></h2>
      <p>
        Explore this sponsored link for additional online resources and offers.
      </p>
    </div>
    <a
      href="https://arwf.org/4/0090ddf7fac8b4176844be736d4f85a7"
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className="button-primary"
    >
      Explore partner offer ↗
    </a>
  </div>
</section>


    <section className="latest-section content-wrap" id="latest"><div className="section-heading"><div><div className="section-kicker">THE LATEST</div><h2>Fresh from the <em>nest.</em></h2></div><span className="section-index">02 / NEW STORIES</span></div>
      <div className="post-grid">{latest.map((p,i)=><article className="post-card" key={p.slug}><Link href={`/blog/${p.slug}`}><div className="post-image" style={{backgroundImage:`url(${p.image})`}}><span className="post-count">0{i+2}</span></div><div className="post-meta"><span>{p.category}</span><i/> {p.read}</div><h3>{p.title}</h3><p>{p.excerpt}</p><span className="read-link">Read story <b>↗</b></span></Link></article>)}</div>
    </section>
<div className="content-wrap ad-wrap">
  <AdSlot name="Homepage native banner" />
</div>
    <section className="newsletter-band"><div className="newsletter-inner"><div><div className="section-kicker">A LITTLE MORE CLARITY</div><h2>Good tech advice.<br/><em>No unnecessary noise.</em></h2></div><p>Bookmark TechNest Daily and come back whenever you need a clear answer, a useful idea, or a practical fix.</p><a href="#latest" className="button-light">Find your next read ↗</a></div></section>
  </main>;
}
