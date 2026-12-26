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
import { BeforeAfter, FaqSection, HowSteps, ToolArticle, ToolHero, WorksWith, goButton, linkField, pasteButton, toolCard } from '#/components/tool-sections'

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
      {step === 0 ? (
        <>
          {/* the tool lives in the hero: paste is the first thing you can do on the page */}
          <ToolHero eyebrow={eyebrow} title={`${headline} into a`} accent={gif ? 'GIF.' : 'WhatsApp sticker.'} blurb={blurb} chips={['No sign-up', 'Made on your device', 'Free, no watermark']}>
            <div id="make" className="scroll-mt-28">
              <ChooseClip placeholder={placeholder} />
            </div>
          </ToolHero>
          <WorksWith />
          {/* argues for stickers over GIFs, so not on the GIF page */}
          {!gif && <BeforeAfter />}
        </>
      ) : (
        <>
          {/* progress only matters once there is something in progress */}
          {/* progress as uizze's segmented control: done steps get a tick, the current one is the white chip */}
          <ol className="mx-auto flex w-fit max-w-full items-center rounded-[1.45rem] bg-muted p-1 text-[15px] font-semibold" aria-label="Progress">
            {(gif ? GIF_STEPS : STEPS).map((s, i) => (
              <li
                key={s}
                aria-current={i === step ? 'step' : undefined}
                className={cn('flex h-10 items-center gap-2 rounded-[1.1rem] px-3.5 sm:px-5', i === step ? 'chip text-foreground' : 'text-muted-foreground')}
              >
                <span className={cn('grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-black', i < step ? 'bg-brand text-white' : i === step ? 'bg-foreground text-background' : 'bg-black/[0.07]')}>
                  {i < step ? '✓' : i + 1}
                </span>
                <span className={cn(i !== step && 'hidden sm:inline')}>{s}</span>
              </li>
            ))}
          </ol>
          <section ref={card} id="make" className={cn(toolCard, 'mt-6', step === 1 ? 'max-w-5xl' : 'max-w-3xl')}>
            {step === 1 && current && <StickerEditor current={current} forGif={gif} />}
            {step === 2 && current?.gif && <StickerReady current={current} made={made} forGif={gif} />}
          </section>
        </>
      )}

      <HowSteps title="Three moves. That’s it." words={['Paste', 'Trim', gif ? 'Save' : 'Send']} steps={gif ? GIF_HOW : HOW} aside="4 seconds of pure drama" />

      {/* page-specific answers to the questions this page ranks for in Search Console */}
      {children && <ToolArticle>{children}</ToolArticle>}

      <FaqSection items={gif ? GIF_FAQ : FAQ} />
    </main>
  )
}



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

function ChooseClip({ placeholder }: { placeholder: string }) {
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
        <label htmlFor="link" className="sr-only">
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
            className="h-full min-w-0 flex-1 bg-transparent text-[17px] font-semibold outline-none placeholder:font-medium placeholder:text-muted-foreground"
            {...register('link')}
          />
          {link ? (
            <Button type="submit" disabled={busy} variant="plain" className={goButton} aria-label="Load clip">
              {busy ? <PixelarticonsLoader className="animate-spin" /> : <PixelarticonsArrowRight />}
              <span className="hidden sm:inline">Load clip</span>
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

      <div className="mt-3">
        <DropZone onFile={(f) => loadFile(f, 'upload')} disabled={busy} />
      </div>
    </>
  )
}
