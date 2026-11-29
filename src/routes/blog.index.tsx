import { Link, createFileRoute } from '@tanstack/react-router'
import { GuideRows, ReactionPreview, cover } from '#/components/blog-guides'
import { POSTS } from '#/content/posts'
import { SITE_URL } from '#/lib/site'

const TITLE = 'WhatsApp video, GIF and sticker guides | gifdrop blog'
const DESCRIPTION = 'Send X videos and GIFs in WhatsApp, make animated stickers from your favorite clips, and fix common sharing problems.'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/blog` }],
  }),
  component: Blog,
})

function Blog() {
  const [lead, ...archive] = POSTS
  return (
    <main className="guide-shell">
      <header className="guide-mast">
        <h1>Sharing guides<span>.</span></h1>
        <p>Send videos, loop GIFs, and turn the best reactions into WhatsApp stickers.</p>
      </header>
      <section className="guide-feature" aria-labelledby="featured-guide">
        <div className="feature-copy">
          <span className="guide-label">Featured guide / {cover(lead)[0]}</span>
          <h2 id="featured-guide"><Link to="/blog/$slug" params={{ slug: lead.slug }}>{lead.title}</Link></h2>
          <Link className="guide-button" to="/blog/$slug" params={{ slug: lead.slug }}>Read the guide <span aria-hidden>→</span></Link>
        </div>
        <ReactionPreview clip={cover(lead)[1]} />
      </section>
      <section className="guide-archive" aria-labelledby="more-guides">
        <h2 id="more-guides">More guides</h2>
        <GuideRows posts={archive} />
      </section>
    </main>
  )
}
