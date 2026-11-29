import { useState, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import type { Post } from '#/content/posts'

const covers: Record<string, [string, string]> = {
  'send-twitter-x-video-gif-on-whatsapp': ['X / Twitter', 'harold'],
  'twitter-video-to-whatsapp-sticker': ['X / Twitter', 'travolta'],
  'twitter-gif-to-whatsapp-sticker': ['X / Twitter', 'costanza'],
  'gif-to-whatsapp-sticker': ['GIFs', 'liotta'],
  'how-to-make-animated-whatsapp-stickers': ['Video', 'obajeeeeeee'],
  'tiktok-to-whatsapp-sticker': ['TikTok', 'costanza'],
  'instagram-reel-to-whatsapp-sticker': ['Instagram', 'travolta'],
  'whatsapp-sticker-sent-as-gif': ['Troubleshooting', 'harold'],
  'whatsapp-sticker-size-requirements': ['Sticker sizes', 'liotta'],
  'how-to-convert-video-to-gif': ['GIFs', 'obajeeeeeee'],
}

export function cover(post: Post) {
  return covers[post.slug] ?? ['Guide', 'harold']
}

export function GuideRows({ posts }: { posts: Post[] }) {
  return (
    <ul className="guide-list">
      {posts.map((post) => {
        const [topic, clip] = cover(post)
        return (
          <li key={post.slug}>
            <Link
              className="guide-row"
              to="/blog/$slug"
              params={{ slug: post.slug }}
            >
              <img
                src={'/blog/' + clip + '.jpg'}
                width="64"
                height="64"
                alt=""
                loading="lazy"
              />
              <span>
                <span className="guide-label">{topic}</span>
                <strong>{post.title}</strong>
              </span>
              <span aria-hidden className="guide-arrow">
                ↗
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function ReactionPreview({ clip }: { clip: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  return (
    <div className="reaction-stage">
      <div className="reaction-print">
        <video
          ref={video}
          poster={'/blog/' + clip + '.jpg'}
          src={'/hero/' + clip + '.mp4'}
          muted
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        <button
          type="button"
          aria-label={playing ? 'Pause reaction clip' : 'Play reaction clip'}
          onClick={() => {
            if (video.current?.paused)
              void video.current.play().catch(() => setPlaying(false))
            else video.current?.pause()
          }}
        >
          <span aria-hidden>{playing ? 'Ⅱ' : '▶'}</span>{' '}
          {playing ? 'Pause clip' : 'Play clip'}
        </button>
      </div>
    </div>
  )
}
