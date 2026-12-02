import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { GuideRows, cover } from '#/components/blog-guides'
import { POSTS, getPost } from '#/content/posts'
import { md } from '#/lib/md'
import { SITE_URL } from '#/lib/site'

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = getPost(params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData: p }) => {
    if (!p) return {}
    const url = `${SITE_URL}/blog/${p.slug}`
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated ?? p.date, url, author: { '@type': 'Organization', name: 'gifdrop' } },
        { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    }
    return {
      meta: [
        { title: `${p.title} | gifdrop` },
        { name: 'description', content: p.description },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: url },
        { property: 'og:title', content: p.title },
        { property: 'og:description', content: p.description },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify(schema) }],
    }
  },
  component: PostPage,
})

function PostPage() {
  const p = Route.useLoaderData()
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3)
  const mins = Math.max(1, Math.round(p.body.split(/\s+/).length / 230))
  const displayDate = p.updated ?? p.date
  const date = new Date(displayDate).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

  const [topic] = cover(p)
  const [intro, ...sections] = p.body.trim().split(/^## /m)
  const parts = sections.map((section) => {
    const end = section.indexOf('\n')
    const title = section.slice(0, end)
    return { title, body: section.slice(end), id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') }
  })
  const contents = <ul>{parts.map(({ title, id }) => <li key={id}><a href={'#' + id}>{title}</a></li>)}<li><a href="#questions">Questions</a></li></ul>
  return (
    <main className="guide-shell article-shell">
      <header className="article-heading">
        <nav aria-label="Breadcrumb"><Link to="/blog">← Sharing guides</Link><span aria-hidden> / </span>{topic}</nav>
        <h1>{p.title}</h1>
        <p className="article-deck">{p.description}</p>
        <div className="article-meta"><img src="/favicon.svg" alt="" width="20" height="20" /><b>gifdrop</b><time dateTime={displayDate}>{p.updated ? 'Updated ' : ''}{date}</time><span>{mins} min read</span></div>
      </header>
      <div className="article-layout">
        <aside className="article-rail">
          <nav aria-label="Article sections" className="desktop-contents"><h2 className="guide-label">On this page</h2>{contents}</nav>
          <details className="mobile-contents"><summary>On this page</summary><nav aria-label="Article sections">{contents}</nav></details>
        </aside>
        <div className="reading-column">
          <article className="prose-post">
            <div className="article-answer" dangerouslySetInnerHTML={{ __html: md(intro) }} />
            {parts.map(({ title, id, body }) => <section key={id} aria-labelledby={id}><h2 id={id}>{title}</h2><div dangerouslySetInnerHTML={{ __html: md(body) }} /></section>)}
          </article>
          <section id="questions" className="guide-faq">
            <h2>Questions</h2>
            {p.faq.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden>+</span></summary><p>{a}</p></details>)}
          </section>
          <div className="article-tools">
            {['send-twitter-x-video-gif-on-whatsapp', 'how-to-download-twitter-videos'].includes(p.slug)
              ? <Link className="guide-button" to="/twitter-video-downloader">Download an X video <span aria-hidden>→</span></Link>
              : <Link className="guide-button" to="/" hash="make">Make a sticker <span aria-hidden>→</span></Link>}
          </div>
        </div>
      </div>
      <section className="guide-archive" aria-labelledby="more"><h2 id="more">Keep reading</h2><GuideRows posts={more} /></section>
    </main>
  )
}
