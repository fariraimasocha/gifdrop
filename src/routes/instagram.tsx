import { createFileRoute } from '@tanstack/react-router'
import { Converter } from '#/components/converter'
import { toolSchema } from '#/lib/schema'

const TITLE = 'Instagram to WhatsApp GIF & sticker | gifdrop'
const DESCRIPTION = 'Paste an Instagram link, get a looping GIF for WhatsApp, then turn it into an animated sticker. Free, no app needed.'

export const Route = createFileRoute('/instagram')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    scripts: toolSchema('/instagram', 'Instagram to WhatsApp sticker maker', DESCRIPTION),
  }),
  component: () => (
    <Converter
      eyebrow="not the reel 💀"
      headline="Turn any Reel"
      blurb="Paste an Instagram link, keep the best 4 seconds, then paste it in WhatsApp as an animated sticker."
      placeholder="Paste an Instagram reel or post link"
    >
      <h2>How do I transfer Instagram stickers to WhatsApp?</h2>
      <p>
        Instagram’s GIF stickers come from GIPHY, so find the same sticker on giphy.com and copy its link. Paste that link into gifdrop, tap Make a sticker, then hold it, tap Copy image and paste it into your WhatsApp chat.
      </p>
      <p>Want a Reel instead? Paste the Instagram link above and keep the best 4 seconds.</p>
    </Converter>
  ),
})
