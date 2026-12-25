import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { PixelarticonsArrowRight } from '#/components/icons/pixelarticons/arrow-right'
import { PixelarticonsClipboard } from '#/components/icons/pixelarticons/clipboard'
import { PixelarticonsLink } from '#/components/icons/pixelarticons/link'
import { PixelarticonsLoader } from '#/components/icons/pixelarticons/loader'
import { Button } from '#/components/ui/button'
import { DropZone } from '#/components/drop-zone'
import { StickerEditor, StickerReady } from '#/components/sticker-steps'
import { useGif } from '#/stores/gif'
import { fetchLink, loadFile } from '#/lib/client'
import { cn, scrollBehavior } from '#/lib/utils'
import { FaqSection, HowSteps, ToolArticle, ToolHero, linkField, toolCard } from '#/components/tool-sections'

const isLink = (v: string) => /^https?:\/\/\S+$/i.test(v)

const schema = z.object({
  link: z.string().trim().min(1, 'Paste a link first').max(2048).refine(isLink, 'That doesn’t look like a link'),
})
type Form = z.infer<typeof schema>

const STEPS = ['Choose a clip', 'Make it yours', 'Copy & send'] as const

const HOW = [
  ['Bring your reaction.', 'Paste an X, TikTok, Instagram or GIPHY link, or pick a video or GIF from your phone.'],
  ['Keep the best bit.', 'Drag to the moment that matters, up to 4 seconds. We build the loop on your device.'],
  ['Copy, paste, send.', 'Hold the sticker → Copy image. Paste it in any WhatsApp chat and send it as a Custom sticker.'],
] as const

const GIF_STEPS = ['Choose a clip', 'Make it yours', 'Download'] as const

const GIF_HOW = [
  ['Choose your video.', 'Pick an MP4 up to 25 MB, or paste a link to a public X, TikTok or Instagram video.'],
  ['Trim and frame it.', 'Drag to the moment you want, up to 4 seconds. Keep the whole frame, crop it square, or set your own width and height.'],
  ['Download the GIF.', 'Tap Make GIF, watch the loop, then save the .gif file to your phone or computer.'],
] as const

// `gif`: the same converter, worded for people who want the .gif file rather than a WhatsApp sticker
type Props = { eyebrow: string; headline: string; blurb: string; placeholder: string; gif?: boolean; children?: ReactNode }

export function Converter({ eyebrow, headline, blurb, placeholder, gif, children }: Props) {
  const current = useGif((s) => s.current)
  const made = useGif((s) => s.made)
  const step = !current ? 0 : current.gif ? 2 : 1
  const card = useRef<HTMLElement>(null)

  // phones: each new step starts at the top of the card, not wherever the last one was scrolled
  useEffect(() => {
    if (step > 0 && window.matchMedia('(max-width: 639px)').matches) {
      card.current?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
    }
  }, [step])

  return (
    <main className="relative mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-16">
      {/* hero shrinks away once a clip is loaded: the work is the page now */}
      {step === 0 && (
        <div className="relative">
          {/* floating reaction clips (public/hero, 240px 4s loops), desktop only so they never cover the headline on phones */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
            {HERO_CLIPS.map((c) => (
              <div key={c.src} className={cn('absolute animate-bob', c.at)}>
                <video src={c.src} autoPlay loop muted playsInline preload="metadata" className="size-24 rounded-2xl border-4 border-card object-cover shadow-[0_4px_6px_hsl(0_0%_0%/0.08),0_10px_24px_hsl(0_0%_0%/0.12)]" />
                <span className="absolute -right-2 -bottom-2 rounded-full bg-foreground px-2 py-0.5 text-xs font-semibold text-background">{c.tag}</span>
              </div>
            ))}
          </div>
          <ToolHero eyebrow={eyebrow} title={`${headline} into a`} accent={gif ? 'GIF.' : 'WhatsApp sticker.'} blurb={blurb} chips={['No sign-up', 'Made on your device', 'Free, no watermark']} />
        </div>
      )}

      {/* progress only matters once there is something in progress */}
      {step > 0 && (
        <ol className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-2 text-sm font-semibold" aria-label="Progress">
          {(gif ? GIF_STEPS : STEPS).map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2 last:flex-none" aria-current={i === step ? 'step' : undefined}>
              <span
                className={cn(
                  'grid size-7 shrink-0 place-items-center rounded-full border-2 text-xs',
                  i < step && 'border-foreground bg-foreground text-background',
                  i === step && 'border-foreground bg-brand',
                  i > step && 'border-border bg-card text-muted-foreground',
                )}
              >
                {i + 1}
              </span>
              <span className={cn('hidden sm:inline', i > step && 'text-muted-foreground')}>{s}</span>
              {i < 2 && <span className="h-0.5 flex-1 rounded bg-border" aria-hidden />}
            </li>
          ))}
        </ol>
      )}

      <section ref={card} id="make" className={cn(toolCard, step === 0 ? 'mt-12 max-w-2xl' : 'mt-6', step === 1 ? 'max-w-5xl' : step === 2 && 'max-w-3xl')}>
        {step === 0 && <ChooseClip placeholder={placeholder} gif={gif} />}
        {step === 1 && current && <StickerEditor current={current} forGif={gif} />}
        {step === 2 && current?.gif && <StickerReady current={current} made={made} forGif={gif} />}
      </section>

      <HowSteps title={gif ? 'From video to GIF in three steps.' : 'From clip to chat in three steps.'} steps={gif ? GIF_HOW : HOW} />

      {/* page-specific answers to the questions this page ranks for in Search Console */}
      {children && <ToolArticle>{children}</ToolArticle>}

      <FaqSection items={gif ? GIF_FAQ : FAQ} />
    </main>
  )
}

// ponytail: hand-picked from GIPHY trending + one viral X clip; swap files in public/hero when they go stale
export const HERO_CLIPS = [
  { src: '/hero/travolta.mp4', tag: 'wait what', at: 'top-0 left-4 rotate-[-12deg]' },
  { src: '/hero/liotta.mp4', tag: 'LMAO', at: 'top-52 -left-4 rotate-[8deg] [animation-delay:-2s]' },
  { src: '/hero/obajeeeeeee.mp4', tag: 'us fr', at: 'top-[24rem] -left-2 rotate-[-6deg] [animation-delay:-4s]' },
  { src: '/hero/costanza.mp4', tag: 'yesss', at: 'top-4 right-6 rotate-[8deg] [animation-delay:-1s]' },
  { src: '/hero/harold.mp4', tag: 'it’s fine', at: 'top-56 right-0 rotate-[-5deg] [animation-delay:-3s]' },
]


const FAQ = [
  ['Does it work on iPhone and Android?', 'Yes. It runs in Safari or Chrome, no app to install. Hold the finished sticker, tap Copy image, and paste it into a WhatsApp chat.'],
  ['Does it work in WhatsApp Web?', 'Not really. WhatsApp Web can’t paste animated stickers, so make and send them from your phone.'],
  ['Is gifdrop free?', 'Yes. No watermark and no sign-up.'],
  ['Are my clips uploaded anywhere?', 'No. The sticker is built on your device. Links are only fetched so your phone can grab the clip.'],
  ['Why did it send as a picture, not a sticker?', 'WhatsApp skips the “Custom sticker” preview for big files. Make it again in Compact or a shorter length.'],
] as const

const GIF_FAQ = [
  ['Which video formats work?', 'MP4 files up to 25 MB. MOV, WebM and AVI files aren’t accepted, so save those as MP4 first. You can also paste a link to a public X, TikTok or Instagram video.'],
  ['How long can the GIF be?', 'Up to 4 seconds. The video itself can be longer: drag the trim window to the part you want.'],
  ['What size is the GIF?', 'Square, up to 512 × 512 pixels, unless you pick Custom dimensions and set each side from 64 to 512. gifdrop aims for a file under 500 KB, so a busy clip can come out with fewer colors, fewer frames or a smaller square.'],
  ['Is my video uploaded?', 'No. A video you pick from your device is converted in your browser. If you paste a link, our server fetches the clip and passes it to your browser, which makes the GIF.'],
  ['Why is the first GIF slow?', 'Your browser downloads the converter first, about 30 MB. After that it is usually cached, so the next one starts sooner.'],
  ['Does the GIF have sound?', 'No. GIF files can’t hold audio. Keep the original video if the sound matters.'],
  ['Is it free?', 'Yes. No sign-up and no watermark.'],
] as const

function ChooseClip({ placeholder, gif }: { placeholder: string; gif?: boolean }) {
  const { register, handleSubmit, setValue, setError, watch, formState } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { link: '' },
  })
  const link = watch('link')
  const busy = formState.isSubmitting

  const onSubmit = handleSubmit(async ({ link: l }) => {
    const id = toast.loading('Grabbing your clip…')
    try {
      await fetchLink(l)
      toast.success('Got it', { id })
    } catch (e) {
      // a toast is gone in seconds; the reason stays under the box until the link changes
      toast.dismiss(id)
      setError('link', { type: 'server', message: (e as Error).message })
    }
  })

  // on phones there's no global paste, so a button reads the clipboard: copy on X, tap Paste here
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

  // desktop: paste anywhere, a copied GIF file or a link
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = e.clipboardData?.files[0]
      if (file) return loadFile(file, 'pasted')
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
        <label htmlFor="link" className="mb-2 block text-sm font-semibold">
          Paste a video or GIF link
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
            placeholder={placeholder}
            aria-invalid={!!formState.errors.link || undefined}
            aria-describedby={formState.errors.link ? 'link-error' : undefined}
            className="h-full min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted-foreground"
            {...register('link')}
          />
          {link ? (
            <Button type="submit" disabled={busy} className="h-12 shrink-0 rounded-full bg-foreground px-6 text-background hover:bg-black" aria-label="Load clip">
              {busy ? <PixelarticonsLoader className="animate-spin" /> : <PixelarticonsArrowRight />}
              <span className="hidden sm:inline">Load clip</span>
            </Button>
          ) : (
            <Button type="button" onClick={pasteFromClipboard} className="h-12 shrink-0 rounded-full bg-foreground px-6 text-background hover:bg-black">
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

      <div className="my-6 flex items-center gap-4 text-sm text-muted-foreground" aria-hidden>
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>

      <DropZone onFile={(f) => loadFile(f, 'upload')} disabled={busy} />
      <p className="mt-6 text-center text-sm leading-relaxed text-muted-foreground">
        Works with X, TikTok, Instagram and GIPHY links. {gif ? 'The GIF is made on your phone or computer.' : 'Made for WhatsApp on your phone, since WhatsApp Web can’t paste stickers.'}
      </p>
    </>
  )
}
