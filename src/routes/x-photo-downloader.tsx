import { createFileRoute } from '@tanstack/react-router'
import { VideoDownloader } from '#/components/video-downloader'
import { toolSchema } from '#/lib/schema'

const TITLE = 'X photo downloader: save every image from an X post, free | gifdrop'
const DESCRIPTION = 'Download photos from X (Twitter) in original quality, including posts with multiple images. Paste the post link. Free, no sign-up.'

export const Route = createFileRoute('/x-photo-downloader')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    scripts: toolSchema('/x-photo-downloader', 'X photo downloader', DESCRIPTION),
  }),
  component: () => <VideoDownloader platform="x" photos />,
})
