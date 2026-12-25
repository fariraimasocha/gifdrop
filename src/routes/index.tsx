import { createFileRoute } from '@tanstack/react-router'
import { Converter } from '#/components/converter'
import { toolSchema } from '#/lib/schema'
import { DESCRIPTION } from './__root'

export const Route = createFileRoute('/')({
  head: () => ({ scripts: toolSchema('/', 'gifdrop', DESCRIPTION) }),
  component: () => (
    <Converter
      eyebrow="lol. no way"
      headline="Turn any GIF or clip"
      blurb="Paste a link or pick a clip. Keep the best bit. Paste it in WhatsApp as a sticker. Your group chat has heard “lol” enough."
      placeholder="Paste an X, TikTok or GIF link"
    />
  ),
})
