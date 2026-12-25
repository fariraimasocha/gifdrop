// Any clip → a square, transparent-padded, looping GIF small enough that WhatsApp offers it
// as a "Custom sticker" when pasted into a chat (big GIFs paste as plain GIFs).
// ffmpeg.wasm (~30 MB core) is only fetched when a clip is converted, then cached by the browser.
import type { FFmpeg } from '@ffmpeg/ffmpeg'

const CORE = 'https://unpkg.com/@ffmpeg/core@0.12.10/dist/esm'
// ponytail: WhatsApp's paste-as-sticker cutoff isn't documented; ~500 KB matches its sticker limit
export const TARGET = 500 * 1024

// ponytail: fixed ladder, measured on real clips. Starts at the size the user picked and steps
// down until WhatsApp will take it as a sticker. Last rung is returned even if over.
const LADDER = [
  { side: 512, fps: 12, colors: 128 },
  { side: 400, fps: 10, colors: 64 },
  { side: 320, fps: 10, colors: 64 },
  { side: 256, fps: 8, colors: 48 },
]

export type StickerOptions = { start: number; secs: number; side: 512 | 320 | 'custom'; width: number; height: number; border: number; color: string; crop: boolean }
export const DEFAULTS: StickerOptions = { start: 0, secs: 3, side: 512, width: 512, height: 512, border: 0, color: '#ffffff', crop: false }
export const MAX_SECS = 4

let ffmpeg: Promise<FFmpeg> | null = null

function load() {
  ffmpeg ??= (async () => {
    const [{ FFmpeg }, { toBlobURL }] = await Promise.all([import('@ffmpeg/ffmpeg'), import('@ffmpeg/util')])
    const f = new FFmpeg()
    await f.load({
      coreURL: await toBlobURL(`${CORE}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${CORE}/ffmpeg-core.wasm`, 'application/wasm'),
    })
    return f
  })().catch((e: unknown) => {
    ffmpeg = null // let the next try retry after a network blip
    throw e
  })
  return ffmpeg
}

export async function toSticker(
  file: File,
  o: StickerOptions = DEFAULTS,
  onStage?: (s: string) => void,
  forGif = false,
): Promise<{ file: File; width: number; height: number }> {
  const custom = o.side === 'custom'
  if (custom && ![o.width, o.height].every(n => Number.isInteger(n) && n >= 64 && n <= 512)) {
    throw new Error('Choose a width and height from 64 to 512 pixels.')
  }
  if (!Number.isInteger(o.border) || o.border < 0 || o.border > 24 || !/^#[a-f0-9]{6}$/i.test(o.color)) {
    throw new Error('Choose a valid border color and a width from 0 to 24 pixels.')
  }
  onStage?.('Warming up…')
  const f = await load()
  const input = file.type === 'image/gif' ? 'in.gif' : 'in.mp4'
  await f.writeFile(input, new Uint8Array(await file.arrayBuffer()))

  try {
    let out: Uint8Array | null = null
    let width = o.width
    let height = o.height
    const attempts = o.side === 'custom' ? LADDER : LADDER.filter((r) => r.side <= Number(o.side))
    for (const [i, a] of attempts.entries()) {
      width = custom ? o.width : a.side
      height = custom ? o.height : a.side
      const border = custom ? o.border : Math.round(o.border * a.side / Number(o.side))
      const w = width - border * 2
      const h = height - border * 2
      onStage?.(i > 0 ? (forGif ? 'Making it smaller…' : 'Squeezing it for WhatsApp…') : forGif ? 'Making your GIF…' : 'Making your sticker…')
      const scale = `scale=w=${w}:h=${h}:flags=lanczos:force_original_aspect_ratio=`
      const frame = o.crop
        ? `${scale}increase,format=rgba,crop=${w}:${h},`
        : `${scale}decrease,format=rgba,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black@0,`
      const edge = border ? `pad=${width}:${height}:${border}:${border}:color=0x${o.color.slice(1)},` : ''
      const vf =
        `fps=${a.fps},${frame}${edge}setsar=1,split[a][b];` +
        `[a]palettegen=max_colors=${a.colors}:reserve_transparent=1:stats_mode=diff[p];` +
        `[b][p]paletteuse=dither=none:alpha_threshold=128:diff_mode=rectangle`
      const code = await f.exec(['-ss', String(o.start), '-t', String(o.secs), '-i', input, '-vf', vf, '-loop', '0', '-an', '-y', 'out.gif'])
      if (code !== 0) throw new Error('Couldn’t convert this one. Try another clip.')
      out = (await f.readFile('out.gif')) as Uint8Array
      if (out.byteLength <= TARGET) break
    }
    return { file: new File([out!.slice()], `gifdrop-${forGif ? '' : 'sticker-'}${Date.now()}.gif`, { type: 'image/gif' }), width, height }
  } finally {
    await f.deleteFile(input).catch(() => {})
    await f.deleteFile('out.gif').catch(() => {})
  }
}
