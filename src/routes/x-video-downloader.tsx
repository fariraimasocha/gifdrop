import { createFileRoute } from '@tanstack/react-router'
import { VideoDownloader } from '#/components/video-downloader'

// ponytail: same tool as /twitter-video-downloader, titled for the "x video downloader" search (60k/mo, KD 0)
const TITLE = 'X video downloader: save videos from X as MP4, free | gifdrop'
const DESCRIPTION = 'Download X videos and GIFs as MP4 in any quality, up to 4K. Paste the x.com post link. Free, no sign-up, no watermark.'

export const Route = createFileRoute('/x-video-downloader')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
  }),
  component: () => <VideoDownloader platform="x" />,
})
