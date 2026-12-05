import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";
import { AdSlot } from "@/components/ad-slot";

export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> {
  const {slug} = await params; const post = posts.find(p => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, images: [post.image] } } : {};
}
export default async function Article({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params; const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  return <main className="article-page"><div className="article-top"><Link href="/">← Back to home</Link><span>FIELD NOTES / {post.category.toUpperCase()}</span></div>
    <header className="article-header"><div className="post-meta"><span>{post.category}</span><i/> {post.date}<i/> {post.read}</div><h1>{post.title}</h1><p>{post.excerpt}</p></header>
    <div className="article-cover" style={{backgroundImage:`url(${post.image})`}}/>
    <div className="article-layout"><article className="article-body"><p className="article-intro">{post.intro}</p>
      {post.sections.map((s,i)=><section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}{s.bullets && <ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{i===1 && <AdSlot name="Article in-content native ad" className="article-ad"/>}</section>)}
      <div className="article-end"><span>END OF GUIDE</span><Link href="/">Discover more stories ↗</Link></div>
    </article><aside className="article-aside"><div className="aside-sticky"><div className="section-kicker">KEEP EXPLORING</div><h3>More useful reads.</h3>{posts.filter(p=>p.slug!==post.slug).slice(0,3).map(p=><Link className="aside-link" key={p.slug} href={`/blog/${p.slug}`}><span>{p.category}</span><strong>{p.title}</strong><b>↗</b></Link>)}<AdSlot name="Article sidebar ad"/></div></aside></div>
  </main>;
}
