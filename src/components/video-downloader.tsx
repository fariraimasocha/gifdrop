import { useEffect, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { PixelarticonsArrowRight } from '#/components/icons/pixelarticons/arrow-right'
import { PixelarticonsClipboard } from '#/components/icons/pixelarticons/clipboard'
import { PixelarticonsDownload } from '#/components/icons/pixelarticons/download'
import { PixelarticonsLink } from '#/components/icons/pixelarticons/link'
import { PixelarticonsLoader } from '#/components/icons/pixelarticons/loader'
import { PixelarticonsReload } from '#/components/icons/pixelarticons/reload'
import { PixelarticonsSparkles } from '#/components/icons/pixelarticons/sparkles'
import { Button } from '#/components/ui/button'
import { fetchLink, reach } from '#/lib/client'
import { cn } from '#/lib/utils'
import { Faq, FaqSection, HowSteps, ToolHero, WorksWith, goButton, linkField, pasteButton, press, toolCard } from '#/components/tool-sections'
import type { Photo, Platform, Post, PostVideo, Variant } from '#/lib/downloader'

const isLink = (v: string) => /^https?:\/\/\S+$/i.test(v)

const schema = z.object({
  link: z.string().trim().min(1, 'Paste a link first').max(2048).refine(isLink, 'That doesn’t look like a link'),
})
type Form = z.infer<typeof schema>


type Copy = {
  name: string
  headline: string
  blurb: string
  chips: [string, string, string]
  label: string
  placeholder: string
  hint: string
  how: [string, string][]
  faq: [string, string][]
}

const SAVE_ON_PHONE: [string, string] = [
  'Where does the video go on my phone?',
  'On iPhone it lands in Files → Downloads; open it and tap Share → Save Video to add it to Photos. On Android it’s in your Downloads folder.',
]
const PRIVATE: [string, string] = ['Can I download from private accounts?', 'No. Only posts anyone can see will work.']
const FAIR_USE: [string, string] = [
  'Is it OK to download someone’s video?',
  'Save videos for yourself and respect the person who made them. Ask before you repost someone else’s work.',
]

// one page, three platforms: same steps and wording everywhere, only the facts change
const COPY: Record<Platform, Copy> = {
  x: {
    name: 'X',
    headline: 'X (Twitter) video.',
    blurb: 'Paste a post link, pick a quality, and save the MP4 to your phone or computer.',
    chips: ['No sign-up', 'Up to 4K', 'Free, no watermark'],
    label: 'Paste an X video link',
    placeholder: 'https://x.com/…/status/…',
    hint: 'Works with x.com and twitter.com links to public posts.',
    how: [
      ['Copy the post link.', 'On X, tap Share → Copy link on any post with a video or GIF.'],
      ['Paste it here.', 'We find every quality X has for that video, from data-saver up to full HD and 4K.'],
      ['Pick a quality, download.', 'The MP4 saves straight to your phone or computer. No watermark.'],
    ],
    faq: [
      ['Is the X video downloader free?', 'Yes. No sign-up and no watermark.'],
      ['Which quality should I pick?', 'The top option is the best version X has. Each one shows its file size, so pick a smaller one if you’re on mobile data.'],
      ['Does it work with GIFs on X?', 'Yes. X stores GIFs as short MP4 videos, so that’s what you get.'],
      SAVE_ON_PHONE,
      PRIVATE,
      FAIR_USE,
    ],
  },
  tiktok: {
    name: 'TikTok',
    headline: 'TikTok video.',
    blurb: 'Paste a TikTok link and save the MP4 to your phone or computer, without the watermark.',
    chips: ['No sign-up', 'No watermark', 'Free'],
    label: 'Paste a TikTok video link',
    placeholder: 'https://www.tiktok.com/@…/video/…',
    hint: 'Works with tiktok.com links to public videos.',
    how: [
      ['Copy the video link.', 'On TikTok, tap Share → Copy link on the video you want.'],
      ['Paste it here.', 'We find the video and show you who posted it, so you know it’s the right one.'],
      ['Download.', 'The MP4 saves straight to your phone or computer, with no TikTok watermark on it.'],
    ],
    faq: [
      ['Is the TikTok video downloader free?', 'Yes, and there is no sign-up.'],
      ['Does the video have a watermark?', 'No. You get the clean video, without the TikTok logo that the app adds when you save.'],
      ['Does it work with photo slideshows?', 'No. Only video posts can be downloaded.'],
      SAVE_ON_PHONE,
      PRIVATE,
      FAIR_USE,
    ],
  },
  instagram: {
    name: 'Instagram',
    headline: 'Instagram video.',
    blurb: 'Paste a Reel or video post link and save the MP4 to your phone or computer.',
    chips: ['No sign-up', 'Reels and video posts', 'Free'],
    label: 'Paste an Instagram video link',
    placeholder: 'https://www.instagram.com/reel/…',
    hint: 'Works with instagram.com links to public Reels and video posts.',
    how: [
      ['Copy the Reel link.', 'On Instagram, tap Share → Copy link on the Reel or video post.'],
      ['Paste it here.', 'We find the video and show you who posted it, so you know it’s the right one.'],
      ['Download.', 'The MP4 saves straight to your phone or computer.'],
    ],
    faq: [
      ['Is the Instagram video downloader free?', 'Yes, and there is no sign-up.'],
      ['What if a post has several videos?', 'You get the first video in the post.'],
      ['Does it work with stories?', 'No. Only Reels and video posts can be downloaded.'],
      SAVE_ON_PHONE,
      PRIVATE,
      FAIR_USE,
    ],
  },
}

// same tool as X videos, pitched at photos: the lookup returns both, so mixed posts just work
const X_PHOTOS: Copy = {
  name: 'X',
  headline: 'X (Twitter) photo.',
  blurb: 'Paste a post link and save every photo in it at full size, even when the post has four.',
  chips: ['No sign-up', 'Original quality', 'Every photo in the post'],
  label: 'Paste an X post link',
  placeholder: 'https://x.com/…/status/…',
  hint: 'Works with x.com and twitter.com links to public posts.',
  how: [
    ['Copy the post link.', 'On X, tap Share → Copy link on any post with photos.'],
    ['Paste it here.', 'We find every photo in the post at the size it was uploaded, not the smaller preview X shows.'],
    ['Download one or all.', 'Save a single photo, or tap Download all to get every image in the post.'],
  ],
  faq: [
    ['Is the X photo downloader free?', 'Yes. No sign-up and no watermark.'],
    ['What if a post has several photos?', 'You see all of them. Download the ones you want, or use Download all to save every photo at once.'],
    ['Are the photos full quality?', 'Yes. You get the original file that was uploaded to X, not the compressed preview in the app.'],
    ['Does it work with videos too?', 'Yes. If the post has videos or GIFs, they show up below the photos as MP4 downloads.'],
    ['Where do the photos go on my phone?', 'On iPhone they land in Files → Downloads; open one and tap Share → Save Image to add it to Photos. On Android they’re in your Downloads folder.'],
    PRIVATE,
    FAIR_USE,
  ],
}

async function fetchVideos(link: string): Promise<Post> {
  const res = await reach(`/api/video?url=${encodeURIComponent(link)}`)
  const body = (await res.json().catch(() => ({}))) as Partial<Post> & { error?: string }
  if (!res.ok || !body.videos) throw new Error(body.error ?? 'Something went wrong.')
  return body as Post
}

const fileUrl = (post: Post, v: Variant | Photo, label = 'label' in v ? v.label : '') =>
  `/api/video-file?${new URLSearchParams({ file: v.url, name: [post.handle, post.id, label].filter(Boolean).join('-') })}`

const formatSize = (bytes: number) => {
  const mb = bytes / (1024 * 1024)
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`
  if (mb >= 10) return `${Math.round(mb)} MB`
  if (mb >= 1) return `${mb.toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

const formatDuration = (seconds: number) => {
  const s = Math.round(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function VideoDownloader({ platform, photos }: { platform: Platform; photos?: boolean }) {
  // the link is kept with the result so the next step (sticker) can reuse it
  const [found, setFound] = useState<{ post: Post; link: string } | null>(null)
  const copy = photos ? X_PHOTOS : COPY[platform]

  return (
    <main className="relative mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-16">
      {found ? (
        // the result takes over the page, like the sticker editor does
        <section id="download" aria-label={photos ? 'Photo downloader' : 'Video downloader'} className={cn(toolCard, 'max-w-3xl')}>
          <Result {...found} onReset={() => setFound(null)} />
        </section>
      ) : (
        <>
          <ToolHero eyebrow="saved it before it got deleted" title="Download any" accent={copy.headline} blurb={copy.blurb} chips={copy.chips}>
            <section id="download" aria-label={photos ? 'Photo downloader' : 'Video downloader'} className="scroll-mt-28">
              <PasteLink copy={copy} onPost={(post, link) => setFound({ post, link })} />
            </section>
          </ToolHero>
          <WorksWith items={['X / Twitter', 'TikTok', 'Instagram', 'no watermark', 'no sign-up']} />
        </>
      )}

      <HowSteps title="Post to camera roll. Fast." words={['Copy', 'Paste', 'Save']} steps={copy.how} aside="no watermark, promise" />

      <FaqSection items={copy.faq}>
        <Faq q="Can I turn the video into a WhatsApp sticker?">
          Yes.{' '}
          <Link to="/" hash="make" className="font-bold text-sky underline decoration-2 underline-offset-4">
            Use the sticker maker
          </Link>{' '}
          with the same link.
        </Faq>
      </FaqSection>
    </main>
  )
}

function PasteLink({ copy, onPost }: { copy: Copy; onPost: (post: Post, link: string) => void }) {
  const { register, handleSubmit, setValue, setError, watch, formState } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { link: '' },
  })
  const link = watch('link')
  const busy = formState.isSubmitting

  const onSubmit = handleSubmit(async ({ link: l }) => {
    const id = toast.loading('Finding the post…')
    try {
      const post = await fetchVideos(l)
      toast.success('Found it', { id })
      onPost(post, l)
    } catch (e) {
      // a toast is gone in seconds; the reason stays under the box until the link changes
      toast.dismiss(id)
      setError('link', { type: 'server', message: (e as Error).message })
    }
  })

  // on phones there's no global paste, so a button reads the clipboard: copy in the app, tap Paste here
  const pasteFromClipboard = async () => {
    try {
      const text = (await navigator.clipboard.readText()).trim()
      if (!isLink(text)) return toast.error('No link on your clipboard')
      setValue('link', text, { shouldValidate: true })
      void onSubmit()
    } catch {
      toast('Long-press the box and tap Paste', { icon: '📋' })
    }
  }

  // desktop: paste a link anywhere on the page
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const text = e.clipboardData?.getData('text').trim()
      if (text && isLink(text) && !(e.target instanceof HTMLInputElement)) {
        setValue('link', text)
        void onSubmit()
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [onSubmit, setValue])

  return (
    <>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor="link" className="sr-only">
          {copy.label}
        </label>
        <div className={linkField}>
          <PixelarticonsLink className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          {/* 16px+ so iOS Safari doesn't zoom the page on focus */}
          <input
            id="link"
            type="url"
            inputMode="url"
            enterKeyHint="go"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={copy.placeholder}
            aria-invalid={!!formState.errors.link || undefined}
            aria-describedby={formState.errors.link ? 'link-error' : undefined}
            className="h-full min-w-0 flex-1 bg-transparent text-[17px] font-semibold outline-none placeholder:font-medium placeholder:text-muted-foreground"
            {...register('link')}
          />
          {link ? (
            <Button type="submit" disabled={busy} variant="plain" className={goButton} aria-label="Find">
              {busy ? <PixelarticonsLoader className="animate-spin" /> : <PixelarticonsArrowRight />}
              <span className="hidden sm:inline">Find</span>
            </Button>
          ) : (
            <Button type="button" onClick={pasteFromClipboard} variant="plain" className={pasteButton}>
              <PixelarticonsClipboard /> Paste
            </Button>
          )}
        </div>
        {formState.errors.link && (
          <p id="link-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
            {formState.errors.link.message}
          </p>
        )}
      </form>

      <p className="mt-3 text-sm font-medium text-muted-foreground">{copy.hint}</p>
    </>
  )
}

function Result({ post, link, onReset }: { post: Post; link: string; onReset: () => void }) {
  const navigate = useNavigate()
  // same move as "Use again" on My stickers: load the clip, then open the sticker maker
  const toSticker = () =>
    toast
      .promise(fetchLink(link), { loading: 'Grabbing your clip…', success: 'Got it', error: (e: Error) => e.message })
      .then(() => navigate({ to: '/', hash: 'make' }))
      .catch(() => {})

  return (
    <>
      <div className="min-w-0">
        {/* Instagram gives a handle but no display name; show whichever we have, never an empty line */}
        <p className="truncate text-lg font-bold">
          {post.author || (post.handle ? `@${post.handle}` : `${COPY[post.platform].name} video`)}
          {post.author && post.handle && <span className="font-medium text-muted-foreground"> @{post.handle}</span>}
        </p>
        {post.text && <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.text}</p>}
      </div>

      {post.photos.length > 0 && <PhotoGrid post={post} />}

      {post.videos.map((video, i) => (
        <VideoCard key={video.variants[0].url} post={post} video={video} title={post.videos.length > 1 ? `Video ${i + 1} of ${post.videos.length}` : undefined} />
      ))}

      {/* never a dead end: the same clip can go straight into the sticker maker */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button type="button" variant="secondary" size="lg" onClick={onReset}>
          <PixelarticonsReload /> Download another
        </Button>
        {post.videos.length > 0 && (
          <Button type="button" variant="secondary" size="lg" onClick={toSticker}>
            <PixelarticonsSparkles /> Make it a sticker
          </Button>
        )}
      </div>
    </>
  )
}

function VideoCard({ post, video, title }: { post: Post; video: PostVideo; title?: string }) {
  const best = video.variants[0]
  const isGif = video.kind === 'gif'

  return (
    <div className="mt-6 border-t border-border pt-6">
      {title && <h3 className="mb-4 text-sm font-bold text-muted-foreground">{title}</h3>}
      {/* no cover image (Instagram): the download fills the row instead of sitting next to an empty box */}
      <div className={cn('grid items-start gap-5', video.thumbnail && 'sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]')}>
        {video.thumbnail && (
          <div className="relative overflow-hidden rounded-[1.35rem] bg-foreground">
            {/* width/height reserve the right shape before the image loads */}
            <img src={video.thumbnail} alt="" width={best.width || undefined} height={best.height || undefined} className="mx-auto h-auto max-h-80 w-full object-contain" />
            {(isGif || video.duration > 0) && (
              <span className="absolute right-2 bottom-2 rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-bold text-background">
                {isGif ? 'GIF' : formatDuration(video.duration)}
              </span>
            )}
          </div>
        )}

        <ul className="grid gap-2.5" aria-label="Choose a quality">
          {video.variants.map((v, i) => (
            <li key={v.url}>
              <a
                href={fileUrl(post, v)}
                download
                onClick={() => toast.success('Download started')}
                className={cn(
                  'flex h-16 items-center gap-3 px-4 outline-none',
                  // best quality = the glass primary; the rest sit in grey wells
                  i === 0 ? cn(press.green, '[--glass-r:1.35rem]') : 'btn-pop rounded-[1.35rem] bg-muted hover:bg-[#ebebeb] focus-visible:ring-2 focus-visible:ring-foreground/30',
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-lg leading-tight font-black">
                    {isGif ? 'GIF' : v.label || 'Video'}
                    {i === 0 && video.variants.length > 1 && (
                      <span className="rounded-full bg-white/20 px-2 py-0.5 font-sans text-[11px] font-bold">Best</span>
                    )}
                  </span>
                  <span className={cn('block text-xs font-medium', i === 0 ? 'text-white/80' : 'text-muted-foreground')}>
                    {['MP4', v.width && v.height ? `${v.width}×${v.height}` : '', v.size ? formatSize(v.size) : ''].filter(Boolean).join(' · ')}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-bold">
                  Download <PixelarticonsDownload className="size-5" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function PhotoGrid({ post }: { post: Post }) {
  const many = post.photos.length > 1
  // ponytail: one download per photo, a beat apart so browsers don't drop them; zip it if people ask
  const downloadAll = async () => {
    toast.success(`Downloading ${post.photos.length} photos`)
    for (const [i, p] of post.photos.entries()) {
      const a = document.createElement('a')
      a.href = fileUrl(post, p, String(i + 1))
      a.download = ''
      a.click()
      await new Promise((r) => setTimeout(r, 400))
    }
  }

  return (
    <div className="mt-6 border-t border-border pt-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-sm font-bold text-muted-foreground">{many ? `${post.photos.length} photos` : 'Photo'}</h3>
        {many && (
          <Button type="button" variant="brand" onClick={downloadAll} className="h-11 px-5 [--glass-r:1.1rem]">
            <PixelarticonsDownload /> Download all
          </Button>
        )}
      </div>
      <ul className={cn('grid gap-4', many && 'sm:grid-cols-2')}>
        {post.photos.map((p, i) => (
          <li key={p.url} className="overflow-hidden rounded-[1.35rem] bg-muted">
            <img src={p.url} alt={`Photo ${i + 1} from the post`} width={p.width || undefined} height={p.height || undefined} loading="lazy" className="h-auto max-h-96 w-full bg-foreground object-contain" />
            <a
              href={fileUrl(post, p, String(i + 1))}
              download
              onClick={() => toast.success('Download started')}
              className="flex h-14 items-center gap-3 px-4 transition-colors outline-none hover:bg-[#ebebeb] focus-visible:ring-2 focus-visible:ring-foreground/30"
            >
              <span className="min-w-0 flex-1 text-xs font-medium text-muted-foreground">
                {[many ? `Photo ${i + 1}` : 'Photo', p.width && p.height ? `${p.width}×${p.height}` : '', p.size ? formatSize(p.size) : ''].filter(Boolean).join(' · ')}
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-bold">
                Download <PixelarticonsDownload className="size-5" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
