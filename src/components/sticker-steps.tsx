import { useEffect, useMemo, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { PixelarticonsDownload } from '#/components/icons/pixelarticons/download'
import { PixelarticonsLoader } from '#/components/icons/pixelarticons/loader'
import { PixelarticonsReload } from '#/components/icons/pixelarticons/reload'
import { PixelarticonsSend } from '#/components/icons/pixelarticons/send'
import { PixelarticonsSparkles } from '#/components/icons/pixelarticons/sparkles'
import { Button } from '#/components/ui/button'
import { useGif } from '#/stores/gif'
import type { Current } from '#/stores/gif'
import { download } from '#/lib/client'
import { DEFAULTS, MAX_SECS, toSticker } from '#/lib/convert'
import type { StickerOptions } from '#/lib/convert'
import { cn } from '#/lib/utils'

const kb = (n: number) => `${Math.round(n / 1024)} KB`
const s1 = (n: number) => `${n.toFixed(1)}s`

// what the last make used, so "Make it again in Compact" can show the numbers that went in
let lastMade: (StickerOptions & { madeWidth: number; madeHeight: number }) | null = null

export function StickerEditor({ current, forGif }: { current: Current; forGif?: boolean }) {
  const setCurrent = useGif((s) => s.setCurrent)
  const setGif = useGif((s) => s.setGif)
  const video = useRef<HTMLVideoElement>(null)
  const isVideo = current.file.type.startsWith('video/')
  const [duration, setDuration] = useState(0)
  const [now, setNow] = useState(0)
  // paved path: everything already picked, so the only required tap is "Make a sticker"
  const [o, setO] = useState<StickerOptions>(() => lastMade ?? DEFAULTS)
  const [stage, setStage] = useState<string | null>(null)
  const secs = Math.min(o.secs, duration || o.secs)
  const start = Math.min(o.start, Math.max(0, duration - secs))

  const custom = o.side === 'custom'
  const width = o.side === 'custom' ? o.width : o.side
  const height = o.side === 'custom' ? o.height : o.side
  const validSize = [width, height].every(n => Number.isInteger(n) && n >= 64 && n <= 512)
  const previewWidth = validSize ? width : 512
  const previewHeight = validSize ? height : 512

  const make = async () => {
    const opts = { ...o, start: isVideo ? start : 0, secs: isVideo ? secs : MAX_SECS }
    try {
      const out = await toSticker(current.file, opts, setStage, forGif)
      if (useGif.getState().current?.file === current.file) {
        lastMade = { ...opts, madeWidth: out.width, madeHeight: out.height }
        setGif(out.file)
      }
    } catch (e) {
      toast.error((e as Error).message || 'Couldn’t make this one. Try another clip.')
    } finally {
      setStage(null)
    }
  }

  const trim = (next: { start: number; secs: number }, seekTo: number) => {
    setO({ ...o, ...next })
    if (video.current) video.current.currentTime = seekTo
  }

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-[28px] leading-tight font-black tracking-[-0.025em] sm:text-[36px]">Pick the part worth sending.</h2>
        <button
          type="button"
          onClick={() => setCurrent(null)}
          className="btn-pop inline-flex h-10 items-center gap-1.5 rounded-[1.1rem] bg-muted px-4 text-[15px] font-semibold hover:bg-[#ebebeb]"
        >
          <PixelarticonsReload className="size-4" /> Change clip
        </button>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <div className="grid aspect-square w-full place-items-center overflow-hidden rounded-[1.6rem] bg-muted p-3">
            <div className="relative bg-checker" style={{
              width: Math.min(1, previewWidth / previewHeight) * 100 + '%',
              aspectRatio: previewWidth + ' / ' + previewHeight,
              containerType: 'inline-size',
            }}>
            <div className="absolute inset-0" style={{ border: (100 * o.border / previewWidth) + 'cqw solid ' + o.color }}>
            {isVideo ? (
              <video
                ref={video}
                src={current.previewUrl}
                autoPlay
                loop
                muted
                playsInline
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                // preview loops only the picked window
                onTimeUpdate={(e) => {
                  const v = e.currentTarget
                  if (v.currentTime < start || v.currentTime > start + secs) v.currentTime = start
                  setNow(v.currentTime)
                }}
                className={cn('size-full', o.crop ? 'object-cover' : 'object-contain')}
              />
            ) : (
              <img src={current.previewUrl} alt="Your clip" className={cn('size-full', o.crop ? 'object-cover' : 'object-contain')} />
            )}
            </div>
            </div>
          </div>
          <p className="mt-3 flex justify-between gap-4 text-[15px]">
            <span className="font-semibold">{forGif ? 'GIF preview' : 'Sticker preview'}</span>
            <span className="truncate text-muted-foreground">{current.file.name}</span>
          </p>
        </div>

        <fieldset disabled={!!stage} className="min-w-0">
          <legend className="sr-only">{forGif ? 'GIF settings' : 'Sticker settings'}</legend>
          {isVideo && duration > 0 ? (
            <>
              <p className="text-[17px] leading-relaxed text-muted-foreground">
                A few seconds. All the drama. Drag the window or its edges to pick up to {MAX_SECS} seconds.
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[17px] font-semibold">Clip</span>
                <span className="rounded-full bg-muted px-3 py-1 text-[14px] font-semibold tabular-nums">
                  {s1(start)} – {s1(start + secs)} · {s1(secs)}
                </span>
              </div>
              <TrimStrip src={current.previewUrl} duration={duration} start={start} secs={secs} now={now} onChange={trim} />
            </>
          ) : (
            !isVideo && <p className="text-[17px] leading-relaxed text-muted-foreground">GIFs keep their first {MAX_SECS} seconds. Set the framing and we’ll build the loop.</p>
          )}

          <label htmlFor="res" className="mt-6 block text-[17px] font-semibold">
            Resolution
          </label>
          <div className="relative mt-2">
            <select
              id="res"
              value={o.side}
              onChange={(e) => setO({ ...o, side: e.target.value === 'custom' ? 'custom' : Number(e.target.value) as 512 | 320 })}
              className="h-14 w-full appearance-none rounded-[1.35rem] border border-transparent bg-muted px-5 text-[17px] font-semibold outline-none transition-[background-color,border-color,box-shadow] duration-200 hover:border-foreground/10 focus:border-border focus:bg-card focus:shadow-[0_10px_24px_rgba(0,0,0,0.08)]"
            >
              <option value={512}>High · 512 × 512</option>
              <option value={320}>Compact · 320 × 320</option>
              <option value="custom">Custom dimensions</option>
            </select>
            <svg aria-hidden viewBox="0 0 12 12" className="pointer-events-none absolute top-1/2 right-5 size-3.5 -translate-y-1/2 text-muted-foreground"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>

          {custom && <fieldset className="mt-4">
            <legend className="sr-only">Custom dimensions in pixels</legend>
            <div className="grid grid-cols-2 gap-3">
              {(['width', 'height'] as const).map(axis => <label key={axis} className="text-sm font-semibold">
                {axis === 'width' ? 'Width (px)' : 'Height (px)'}
                <input type="number" min={64} max={512} step={1} value={Number.isFinite(o[axis]) ? o[axis] : ''}
                  onChange={e => setO({ ...o, [axis]: e.target.valueAsNumber })}
                  className="mt-1 block h-11 w-full rounded-[1rem] border border-transparent bg-muted px-3 outline-none focus:border-border focus:bg-card" />
              </label>)}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">64–512 px per side.{!forGif && ' Use a square for WhatsApp stickers.'}</p>
          </fieldset>}
          <fieldset className="mt-5 rounded-[1.35rem] bg-muted p-4">
            <legend className="sr-only">Border</legend>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="border-width" className="font-semibold">Border <span className="text-sm font-medium text-muted-foreground tabular-nums">{o.border} px</span></label>
              <label className="flex items-center gap-2 text-sm">Color <input type="color" value={o.color}
                onChange={e => setO({ ...o, color: e.target.value })} className="h-9 w-10 cursor-pointer" /></label>
            </div>
            <input id="border-width" type="range" min={0} max={24} value={o.border}
              onChange={e => setO({ ...o, border: e.target.valueAsNumber })} className="mt-2 h-6 w-full accent-foreground" />
          </fieldset>

          <p className="mt-6 text-[17px] font-semibold">Framing</p>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-[1.45rem] bg-muted p-1" role="radiogroup" aria-label="Framing">
            {[
              [false, 'Fit entire clip'],
              [true, custom ? 'Fill frame' : 'Square crop'],
            ].map(([crop, label]) => (
              <button
                key={String(crop)}
                type="button"
                role="radio"
                aria-checked={o.crop === crop}
                onClick={() => setO({ ...o, crop: crop as boolean })}
                className={cn(
                  'h-11 rounded-[1.1rem] text-[15px] font-semibold transition-[background-color,color,box-shadow] duration-200',
                  o.crop === crop ? 'chip' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {label as string}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[15px] text-muted-foreground">
            {o.crop ? 'Fills the frame. Edges get trimmed.' : 'Keeps the whole clip, with transparent padding.'}
          </p>

          <Button variant="brand" onClick={make} disabled={!!stage || !validSize} className="mt-6 h-16 w-full text-lg">
            {stage ? (
              <>
                <PixelarticonsLoader className="size-5 animate-spin" /> {stage}
              </>
            ) : (
              <>
                {forGif ? 'Make GIF' : 'Make a sticker'} <PixelarticonsSparkles className="size-5" />
              </>
            )}
          </Button>
          <p className="mt-3 text-center text-[15px] text-muted-foreground">Converts on your device. Nothing is uploaded.</p>
        </fieldset>
      </div>
    </>
  )
}

const THUMBS = 8
const MIN_SECS = 0.5

// filmstrip of the clip with a draggable window: drag the middle to move it, the edges to resize it
function TrimStrip({
  src,
  duration,
  start,
  secs,
  now,
  onChange,
}: {
  src: string
  duration: number
  start: number
  secs: number
  now: number
  onChange: (v: { start: number; secs: number }, seekTo: number) => void
}) {
  const strip = useRef<HTMLDivElement>(null)
  const [thumbs, setThumbs] = useState<string[]>([])
  const drag = useRef<{ mode: 'move' | 'start' | 'end'; x: number; start: number; secs: number } | null>(null)

  // grab frames off a hidden video so the preview keeps playing undisturbed
  useEffect(() => {
    let dead = false
    const v = document.createElement('video')
    v.muted = true
    v.playsInline = true
    v.preload = 'auto'
    v.src = src
    const c = document.createElement('canvas')
    // ponytail: seeked can stall on iOS, so cap each wait at 1.5s rather than hang the strip
    const wait = (ev: string) => new Promise((r) => { v.addEventListener(ev, r, { once: true }); setTimeout(r, 1500) })
    const grab = async () => {
      // iOS WebKit won't decode frames of a video that never played: drawImage gives a blank (black) canvas
      await v.play().catch(() => {})
      v.pause()
      const out: string[] = []
      for (let i = 0; i < THUMBS && !dead; i++) {
        v.currentTime = ((i + 0.5) / THUMBS) * duration
        await wait('seeked')
        await new Promise((r) => requestAnimationFrame(r))
        c.height = 96
        c.width = Math.round((96 * v.videoWidth) / (v.videoHeight || 1)) || 96
        c.getContext('2d')?.drawImage(v, 0, 0, c.width, c.height)
        out.push(c.toDataURL('image/jpeg', 0.6))
        if (!dead) setThumbs([...out])
      }
    }
    // iOS ignores preload and never fires loadeddata for an off-DOM video; metadata is enough to start seeking
    v.addEventListener('loadedmetadata', () => void grab().catch(() => {}), { once: true })
    v.load()
    return () => {
      dead = true
      v.removeAttribute('src')
      v.load()
    }
  }, [src, duration])

  const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
  const maxLen = Math.min(MAX_SECS, duration)

  const set = (mode: 'move' | 'start' | 'end', s: number, len: number) => {
    if (mode === 'move') {
      const ns = clamp(s, 0, duration - len)
      onChange({ start: ns, secs: len }, ns)
    } else if (mode === 'start') {
      const end = s + len
      const ns = clamp(s, Math.max(0, end - maxLen), end - MIN_SECS)
      onChange({ start: ns, secs: end - ns }, ns)
    } else {
      const ne = clamp(s + len, s + MIN_SECS, Math.min(duration, s + maxLen))
      onChange({ start: s, secs: ne - s }, Math.max(s, ne - 0.3))
    }
  }

  const down = (mode: 'move' | 'start' | 'end') => (e: React.PointerEvent) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { mode, x: e.clientX, start, secs }
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    const w = strip.current?.clientWidth
    if (!d || !w) return
    const dt = ((e.clientX - d.x) / w) * duration
    if (d.mode === 'move') set('move', d.start + dt, d.secs)
    else if (d.mode === 'start') set('start', d.start + dt, d.secs - dt)
    else set('end', d.start, d.secs + dt)
  }
  const up = () => (drag.current = null)
  // keyboard: arrows nudge by 0.1s (shift: 0.5s)
  const key = (mode: 'move' | 'start' | 'end') => (e: React.KeyboardEvent) => {
    const step = (e.shiftKey ? 0.5 : 0.1) * (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0)
    if (!step) return
    e.preventDefault()
    if (mode === 'move') set('move', start + step, secs)
    else if (mode === 'start') set('start', start + step, secs - step)
    else set('end', start, secs + step)
  }

  const pct = (t: number) => `${(t / duration) * 100}%`
  const handle =
    'absolute inset-y-0 z-10 grid w-5 cursor-ew-resize touch-none place-items-center bg-brand outline-none focus-visible:ring-2 focus-visible:ring-foreground'

  return (
    <div
      ref={strip}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerDown={(e) => {
        // tap outside the window: jump it there
        const r = strip.current!.getBoundingClientRect()
        set('move', ((e.clientX - r.left) / r.width) * duration - secs / 2, secs)
      }}
      className="relative mt-3 h-[72px] touch-none overflow-hidden rounded-2xl bg-foreground select-none"
    >
      <div aria-hidden className="absolute inset-0 flex">
        {Array.from({ length: THUMBS }, (_, i) =>
          thumbs[i] ? <img key={i} src={thumbs[i]} alt="" draggable={false} className="h-full min-w-0 flex-1 object-cover" /> : <span key={i} className="h-full flex-1 animate-pulse bg-white/10" />,
        )}
      </div>
      {/* dim everything outside the picked window */}
      <div aria-hidden className="absolute inset-y-0 left-0 bg-foreground/65" style={{ width: pct(start) }} />
      <div aria-hidden className="absolute inset-y-0 right-0 bg-foreground/65" style={{ left: pct(start + secs) }} />

      <div
        role="slider"
        tabIndex={0}
        aria-label="Clip position"
        aria-valuemin={0}
        aria-valuemax={Math.max(0, duration - secs)}
        aria-valuenow={Number(start.toFixed(1))}
        aria-valuetext={`${s1(start)} to ${s1(start + secs)}`}
        onPointerDown={down('move')}
        onKeyDown={key('move')}
        className="absolute inset-y-0 cursor-grab touch-none rounded-2xl border-y-[3px] border-brand outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-brand"
        style={{ left: pct(start), width: pct(secs) }}
      >
        <span
          role="slider"
          tabIndex={0}
          aria-label="Clip start"
          aria-valuenow={Number(start.toFixed(1))}
          onPointerDown={down('start')}
          onKeyDown={key('start')}
          className={cn(handle, '-left-px rounded-l-2xl')}
        >
          <span className="h-6 w-1 rounded-full bg-white" />
        </span>
        <span
          role="slider"
          tabIndex={0}
          aria-label="Clip end"
          aria-valuenow={Number((start + secs).toFixed(1))}
          onPointerDown={down('end')}
          onKeyDown={key('end')}
          className={cn(handle, '-right-px rounded-r-2xl')}
        >
          <span className="h-6 w-1 rounded-full bg-white" />
        </span>
      </div>

      {/* playhead */}
      <span aria-hidden className="pointer-events-none absolute inset-y-1 z-20 w-0.5 rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.3)]" style={{ left: `calc(${pct(start)} + 22px + (${pct(secs)} - 46px) * ${clamp((now - start) / secs, 0, 1)})` }} />
    </div>
  )
}

// slot machine: a different line each time, so finishing never feels the same twice
const CHEERS = [
  'Ready. Go be dramatic.',
  'Fresh out the oven.',
  'Your group chat isn’t ready.',
  'Certified reaction.',
  'That’s the one.',
  'Send it before you overthink it.',
]

export function StickerReady({ current, made, forGif }: { current: Current; made: number; forGif?: boolean }) {
  const setCurrent = useGif((s) => s.setCurrent)
  const setGif = useGif((s) => s.setGif)
  const gif = current.gif!
  const cheer = useMemo(() => CHEERS[Math.floor(Math.random() * CHEERS.length)], [gif.previewUrl])
  const info = lastMade
  const size = (
    <p className="mt-3 text-center text-[15px] text-muted-foreground tabular-nums">
      {info && `${info.secs.toFixed(1)} seconds · ${info.madeWidth} × ${info.madeHeight} · `}
      {kb(gif.file.size)}
    </p>
  )

  if (forGif)
    return (
      <>
        <h2 className="text-[28px] leading-tight font-black tracking-[-0.025em] sm:text-[36px]" aria-live="polite">Your GIF is ready.</h2>
        <div className="mt-4 grid aspect-square w-full place-items-center rounded-[1.6rem] border border-border bg-checker p-6">
          <img src={`${gif.previewUrl}#gifdrop.gif`} alt="Your finished GIF" className="size-full object-contain [-webkit-touch-callout:default]" />
        </div>
        {size}
        <div className="mt-6 grid gap-3">
          <Button variant="brand" className="h-16 w-full text-lg" onClick={() => download(gif.file)}>
            Download GIF <PixelarticonsDownload className="size-5" />
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" className="h-13" onClick={() => setGif(null)}>
              <PixelarticonsReload /> Edit again
            </Button>
            <Button variant="secondary" className="h-13" onClick={() => setCurrent(null)}>
              <PixelarticonsSparkles /> Make another
            </Button>
          </div>
        </div>
      </>
    )

  return (
    <>
      <h2 className="text-[28px] leading-tight font-black tracking-[-0.025em] sm:text-[36px]">{cheer}</h2>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-[16px] font-semibold text-mint-ink" aria-live="polite">
        ✓ Sticker ready{made > 1 && <span className="font-normal">· #{made} you’ve made</span>}
      </p>

      <div className="mt-4 grid aspect-square w-full place-items-center rounded-[1.6rem] border border-border bg-checker p-6">
        {/* a plain <img> on purpose: iOS/Android "Copy image" keeps the animation, the Clipboard API doesn't */}
        <img src={`${gif.previewUrl}#gifdrop.gif`} alt="Your sticker. Press and hold, then Copy image." className="size-full object-contain [-webkit-touch-callout:default]" />
      </div>

      <p className="mt-4 flex items-center gap-3 rounded-[1.35rem] bg-brand-soft px-5 py-4 text-[16px] font-semibold">
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-brand">
          <span className="size-2 rounded-full bg-white" />
        </span>
        <span className="pointer-coarse:hidden">Right-click the animation → Copy image</span>
        <span className="hidden pointer-coarse:inline">Press &amp; hold the animation → Copy image</span>
      </p>
      {size}

      <h3 className="mt-8 text-2xl font-black tracking-[-0.02em]">Get it into WhatsApp.</h3>
      <ol className="mt-4 grid gap-4">
        {[
          ['Copy the moving image', 'Hold the animation → Copy image.'],
          ['Paste into WhatsApp', 'Open a chat. Hold the message field → Paste.'],
          ['Check the preview, then send', 'Look for “Custom sticker”, then send. Tap it to save to Favorites.'],
        ].map(([t, b], i) => (
          <li key={t} className="flex gap-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-sm font-bold text-background">{i + 1}</span>
            <p className="leading-snug">
              <span className="block text-[17px] font-semibold">{t}</span>
              <span className="text-muted-foreground">{b}</span>
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-[1.35rem] bg-muted p-4 text-[15px] leading-relaxed">
        <span className="font-semibold">No “Custom sticker” preview?</span>{' '}
        <span className="text-muted-foreground">WhatsApp skips big files. </span>
        <button type="button" onClick={() => setGif(null)} className="font-semibold underline decoration-brand decoration-[3px] underline-offset-4">
          Make it again in Compact or shorter
        </button>
      </div>

      {/* bottomless pit: the next thing to do is always the biggest thing on screen */}
      <div className="mt-6 grid gap-3">
        <Button asChild variant="brand" className="h-16 w-full text-lg">
          <a href="whatsapp://send">
            Open WhatsApp <PixelarticonsSend className="size-5" />
          </a>
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" className="h-13" onClick={() => download(gif.file)}>
            <PixelarticonsDownload /> Download GIF
          </Button>
          <Button variant="secondary" className="h-13" onClick={() => setCurrent(null)}>
            <PixelarticonsSparkles /> Make another
          </Button>
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-dim">Your sticker was made on this device and is never uploaded.</p>
    </>
  )
}
