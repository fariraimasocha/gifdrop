import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/help')({ component: Help })

const STEPS = [
  ['01', 'Copy the link', 'Tap share on the X, TikTok or Instagram post (or a GIPHY GIF) and copy the link. Or just pick a video from your phone.'],
  ['02', 'Keep the best bit', 'Paste it into gifdrop, drag to the moment you want (up to 4 seconds), and tap Make a sticker. It converts on your phone.'],
  ['03', 'Copy the sticker', 'Press and hold the animation, then tap Copy image.'],
  ['04', 'Paste in WhatsApp', 'Open any chat, hold the message box, tap Paste. WhatsApp shows “Custom sticker”. Send it, then tap it to save to Favorites.'],
] as const

// one colour per step, same sun/sky/pop/green set as the tool pages
const TINTS = ['text-brand', 'text-[#c79d00]', 'text-sky', 'text-foreground'] as const

function Help() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-10 pb-20 sm:px-8 sm:pt-16">
      <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-muted-foreground">four taps, honestly</p>
      <h1 className="mt-1 text-5xl leading-[1.02] font-black tracking-tight sm:text-[5rem]">How it works.</h1>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2">
        {STEPS.map(([n, title, body], i) => (
          <li key={n} className="rounded-[1.6rem] bg-muted p-6 transition-[background-color,box-shadow] duration-200 hover:bg-card hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
            <span className={`chip grid size-12 place-items-center rounded-[1rem] text-xl font-black ${TINTS[i]}`}>{n}</span>
            <h2 className="mt-4 text-2xl font-black tracking-[-0.02em]">{title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
      <div className="soft-card mt-10 rounded-[2rem] p-6 sm:p-8">
        <p className="inline-block -rotate-2 font-hand text-2xl font-bold text-pop">uh oh</p>
        <h2 className="text-2xl font-black tracking-[-0.02em]">It pasted as a GIF, not a sticker?</h2>
        <p className="mt-2 max-w-[38em] leading-relaxed text-muted-foreground">
          WhatsApp only turns small files into stickers. Make it again with Compact resolution or a shorter clip, then copy and paste again. WhatsApp Web can’t do this, use your phone.
        </p>
      </div>
    </main>
  )
}
