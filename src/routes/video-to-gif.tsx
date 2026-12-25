import { createFileRoute } from '@tanstack/react-router'
import { Converter } from '#/components/converter'
import { toolSchema } from '#/lib/schema'

const TITLE = 'Video to GIF converter: turn an MP4 into a GIF, free | gifdrop'
const DESCRIPTION = 'Turn up to 4 seconds of an MP4, or an X, TikTok or Instagram clip, into a looping GIF in your browser. Free, no sign-up, no watermark.'

export const Route = createFileRoute('/video-to-gif')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    scripts: toolSchema('/video-to-gif', 'Video to GIF converter', DESCRIPTION),
  }),
  component: () => (
    <Converter
      gif
      eyebrow="on repeat, forever"
      headline="Turn any video"
      blurb="Pick an MP4 or paste a link, keep up to 4 seconds, and download a GIF that loops."
      placeholder="Paste an X, TikTok or Instagram link"
    />
  ),
})
