// Blog posts. Body is the small markdown dialect in #/lib/md (## ### - 1. **bold** [link](url)).
// Each post answers the search in its first paragraph, then explains, then FAQ (rendered as FAQPage schema).
export type Post = {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  body: string
  // the button under the post; leave out for the default "Make a sticker"
  cta?: { label: string; to: '/' | '/tiktok' | '/instagram' | '/twitter-video-downloader' | '/video-to-gif'; hash?: string }
  faq: [string, string][]
}

export const POSTS: Post[] = [
  {
    slug: 'best-gif-to-whatsapp-sticker-maker-iphone',
    title: 'Best GIF to WhatsApp Sticker Maker for iPhone (2026)',
    description:
      'Four ways to turn a GIF into a WhatsApp sticker on iPhone, compared on price, ads, tracking and limits. WhatsApp’s own copy-paste wins for most people.',
    date: '2026-12-14',
    body: `
For most iPhone users the best option is free and already installed: send the GIF in a WhatsApp chat, copy it, and paste it back as a sticker. Use gifdrop when the GIF is only a link or is too long, and Sticker.ly when you want a full sticker pack.

Prices, ratings and privacy labels below come from each app’s US App Store page, checked on 14 December 2026.

## 1. WhatsApp’s built-in copy and paste

**Verdict:** The fastest way when the GIF is already in a chat.

- **Best for:** turning a GIF a friend just sent into a sticker.
- **Trade-off:** it only works on GIFs already in a chat, not on links. WhatsApp doesn’t document the feature, so the option can be missing on some versions. Animated stickers also have to stay under 10 seconds and 500 KB ([WhatsApp’s limits](https://faq.whatsapp.com/1056840314992666/)).
- **Price:** free.
- **iPhone detail:** press and hold the sent GIF, tap **Copy**, paste it into the message field and send. [Step-by-step guide](/blog/gif-to-whatsapp-sticker).

## 2. gifdrop

**Verdict:** The best pick when you start from a link or need to trim and frame the GIF.

- **Best for:** GIFs from GIPHY, X, TikTok or Instagram links, and GIFs too long or too wide for WhatsApp’s own method.
- **Trade-off:** one sticker at a time, with no packs. It keeps up to the first four seconds of a GIF file, and WhatsApp Web can’t paste the result.
- **Price:** free, with no watermark and no sign-up.
- **iPhone detail:** runs in Safari with nothing to install. The sticker is built on your phone, then you tap **Copy image** and paste it into WhatsApp. [Make one now](/).

## 3. Sticker.ly

**Verdict:** The best choice for building and sharing whole sticker packs.

- **Best for:** people who want a library of packs, or who want to browse packs other people made.
- **Trade-off:** it shows ads, and its App Store privacy label lists identifiers, usage data and diagnostics under “Data Used to Track You”. It’s a 255.5 MB download and needs iOS 15.6 or later.
- **Price:** free with in-app purchases. Monthly costs $7.99, six months $19.99 and yearly $39.99 ([App Store](https://apps.apple.com/us/app/sticker-ly-sticker-maker/id1458740001)).
- **iPhone detail:** it makes animated stickers from your videos with “Auto Cut” and exports GIF stickers to WhatsApp. It’s rated 4.8 from 151K ratings and was updated in December 2026.

## 4. Animated Sticker Maker for WPP

**Verdict:** Only worth it if you specifically want an app that collects no data.

- **Best for:** privacy-minded users who are fine with an older app. Its App Store label says “Data Not Collected”.
- **Trade-off:** the latest version in its history is from March 2021. It’s rated 2.3 from 137 ratings, and older reviews complain about a Premium pop-up.
- **Price:** free with in-app purchases. Premium costs $2.49 and Premium Access yearly costs $49.99 ([App Store](https://apps.apple.com/us/app/id1530618727)).
- **iPhone detail:** it turns GIFs and videos into stickers and lets you search GIPHY inside the app.

## How we picked

- **Works on iPhone without a computer.** Every option here runs on the phone.
- **Animated stickers within WhatsApp’s limits.** That means 512 × 512 px, up to 500 KB, and 10 seconds or less.
- **Cost and ads.** This covers what you pay, what pops up, and whether there’s a watermark.
- **Privacy.** We read each app’s App Store privacy label.
- **Starting point.** Some options start from a GIF already in a chat, some from a link, and some from your camera roll.

Android user? Gboard can send a GIF as a sticker directly. The [GIF to WhatsApp sticker guide](/blog/gif-to-whatsapp-sticker) has the steps.
`,
    faq: [
      ['Do I need an app to make a WhatsApp sticker from a GIF on iPhone?', 'No. Copy a GIF already sent in a chat and paste it back, or use gifdrop in Safari for GIF links. Apps like Sticker.ly are only needed for full sticker packs.'],
      ['Is there a free GIF to WhatsApp sticker maker with no watermark?', 'Yes. WhatsApp’s own copy-and-paste is free, and gifdrop is free with no watermark and no sign-up.'],
      ['Why won’t my GIF turn into a sticker?', 'It may be over WhatsApp’s 10 second or 500 KB limit for animated stickers, or your version may not show the sticker option yet. Trim it in gifdrop and paste it again.'],
    ],
  },
  {
    slug: 'how-to-send-gif-on-iphone',
    title: 'How do I send a GIF on iPhone?',
    description:
      'Send a GIF in iMessage with the #images keyboard, share one you saved in Photos, or send it in WhatsApp. Plus how to save a GIF from a link or X post.',
    date: '2026-12-02',
    cta: { label: 'Make a GIF', to: '/video-to-gif', hash: 'make' },
    body: `
In Messages, tap **+** next to the text field, open **#images** (look under **More** if you don’t see it), search for a GIF and tap it to add it to your message. To send a GIF you already saved, open it in Photos, tap **Share** and pick the chat. In WhatsApp, tap the sticker icon in the text field and switch to the **GIF** tab.

## How do I send a GIF I saved in Photos?

1. Open **Photos** and find the GIF. Saved GIFs are grouped under **Media Types → Animated**.
2. Tap **Share** and pick Messages, WhatsApp or another app.
3. Check that it moves in the preview before you send it.

In WhatsApp you can also tap **+**, choose **Photo & Video Library**, and select the GIF from there.

## How do I save a GIF from a website?

Press and hold the GIF in Safari and tap **Save to Photos**. It lands in the **Animated** album. If the menu only offers to save a still, the site is probably showing a video, not a real GIF file. Use the next section instead.

## How do I send a GIF from X (Twitter) on iPhone?

X stores GIFs as short MP4 videos, so pressing and holding one won’t save a GIF. Copy the post link, paste it into [gifdrop](/), trim the moment, tap **Make a sticker**, then **Download GIF**. Open the download in **Files → Downloads**, tap **Share**, then **Save Image** to put it in Photos. [More on X GIFs in WhatsApp](/blog/twitter-gif-to-whatsapp-sticker).

## Why does my GIF send as a still image?

Some apps flatten a GIF to its first frame when they compress it. Send it from Photos with **Share**, not as a screenshot, and check the preview moves before tapping send. In WhatsApp, a clip that arrives as a still can usually be resent from the **GIF** option in the media preview. [Why WhatsApp changes how a GIF sends](/blog/whatsapp-sticker-sent-as-gif).
`,
    faq: [
      ['Where is the GIF keyboard on iPhone?', 'In Messages it’s the #images app. Tap + next to the text field; if #images isn’t in the list, tap More.'],
      ['Why don’t I see #images?', 'It may be turned off or unavailable in your region. You can still send GIFs saved in Photos with Share.'],
      ['Can I turn my own video into a GIF on iPhone?', 'Yes. Pick the video in gifdrop, trim up to four seconds and download the GIF. See “How do I make a GIF on iPhone?”.'],
    ],
  },
  {
    slug: 'how-to-make-a-gif-on-iphone',
    title: 'How do I make a GIF on iPhone?',
    description:
      'Turn a video or Live Photo into a real GIF on iPhone in Safari, with no app to install. Trim the moment, pick the shape, and save the GIF to Photos.',
    date: '2026-12-02',
    cta: { label: 'Make a GIF', to: '/video-to-gif', hash: 'make' },
    body: `
Open [gifdrop](/) in Safari, tap to pick a video from your library, and move the trim window to the moment you want. Tap **Make a sticker**, then **Download GIF**. Open the file in **Files → Downloads**, tap **Share**, then **Save Image** to add it to Photos. It’s a real looping .gif file, made in your browser, with no app to install.

## How do I make a GIF from a video on iPhone?

1. Record the clip with the Camera app, or pick one you already have.
2. Open [gifdrop](/) and choose the video. It’s converted on your phone; the file isn’t uploaded.
3. Drag the trim window to keep up to four seconds. Short moments loop best.
4. Choose **Fit entire clip** to keep the whole frame, or **Square crop** to fill a square. **Custom dimensions** gives you a wide or tall GIF.
5. Tap **Make a sticker**, watch the loop, then **Download GIF**.

## How do I turn a Live Photo into a GIF?

Open the Live Photo in Photos, tap **Share**, then **Save as Video**. That saves the moving part as a short video. Pick that video in gifdrop and follow the steps above.

Photos also has **Loop** and **Bounce** effects in the **Live** menu at the top of a Live Photo. They play as loops inside Photos, but many apps receive them as a video, not a GIF file.

## Can I use Shortcuts instead?

Yes. The Shortcuts app has a **Make GIF** action that builds a GIF from photos or a video. It gives you less control over the trim and size, but works offline once the shortcut is set up.

## How do I make the GIF smaller?

Pick **Compact** or shorten the selection. Clips with less camera movement compress better. gifdrop shows the file size under the finished GIF so you can compare. [More on video to GIF](/blog/how-to-convert-video-to-gif).
`,
    faq: [
      ['Is there a GIF maker built into iPhone?', 'Not in Photos. Loop and Bounce look like GIFs but are shared as video by many apps. The Shortcuts Make GIF action and browser tools like gifdrop make real GIF files.'],
      ['Why is there no sound?', 'GIFs can’t hold audio. Keep the original video if the sound matters.'],
      ['Where does the GIF go after I download it?', 'Safari saves it to Files → Downloads. Open it, tap Share, then Save Image to move it to Photos.'],
    ],
  },
  {
    slug: 'how-to-download-twitter-videos',
    title: 'How do I download videos from X (Twitter)?',
    description:
      'Save any public X video as an MP4 on iPhone, Android or a computer. Copy the post link, paste it into a downloader, pick a quality, done.',
    date: '2026-12-02',
    cta: { label: 'Download an X video', to: '/twitter-video-downloader' },
    body: `
Copy the post link on X (tap **Share → Copy link**), paste it into the [X video downloader](/twitter-video-downloader), and pick a quality. The MP4 saves to your phone or computer, with no sign-up and no watermark. It works for videos and GIFs on public posts, from x.com or twitter.com links.

## How do I download an X video on iPhone?

1. In the X app, tap **Share** on the post, then **Copy link**.
2. Open the [X video downloader](/twitter-video-downloader) in Safari and paste the link.
3. Pick a quality and tap **Download**.
4. Open **Files → Downloads**, tap the video, then **Share → Save Video** to put it in Photos.

## How do I download an X video on Android?

Copy the post link the same way, paste it into the downloader in Chrome, and tap **Download**. The MP4 lands in your **Downloads** folder and shows up in your gallery app.

## How do I download an X video on a computer?

Click **Share** on the post, then **Copy link**. Paste it into the downloader and pick a quality. The file goes to your browser’s downloads folder.

## Which quality should I pick?

The top option is the best version X has, sometimes up to 4K. Every option shows its file size, so pick a smaller one on mobile data or if you’re sending it in a chat app with a size limit.

## Can I download videos from X without a tool?

Sometimes. X shows a **Download video** option on some posts, depending on your account and what the person who posted allows. [X’s video help](https://help.x.com/en/using-x/x-videos). Bookmarks don’t save a copy: if the post is deleted, the bookmark goes with it.

## What about GIFs on X?

X stores GIFs as short MP4s, so the downloader gives you an MP4. To get a real .gif, paste the link into [gifdrop](/) instead and tap **Download GIF**. [Save a GIF from X](/blog/twitter-gif-to-whatsapp-sticker).
`,
    faq: [
      ['Is it free?', 'Yes. No sign-up, no watermark, no limit on qualities.'],
      ['Can I download from a private account?', 'No. Only posts anyone can see will work.'],
      ['Why does the downloader say it can’t find a video?', 'Check the link points to the post with the video (it has /status/ and a number), not to a profile. Deleted and protected posts can’t be loaded.'],
      ['Is it OK to download someone’s video?', 'Save videos for yourself and respect the person who made them. Ask before you repost someone else’s work.'],
    ],
  },
  {
    slug: 'send-twitter-x-video-gif-on-whatsapp',
    title: 'How do I send a video or GIF from X to WhatsApp?',
    description:
      'Send a Twitter video that plays inside a WhatsApp chat, share the original X post, or turn a few seconds into a GIF or sticker on iPhone and Android.',
    date: '2026-11-29',
    updated: '2026-11-29',
    cta: { label: 'Download an X video', to: '/twitter-video-downloader' },
    body: `
To send the actual video, copy the X post link, save its MP4, then attach that file in WhatsApp. Your friend can play it in the chat without opening X. If you want them to read the replies or see who posted it, paste the post link into the chat instead.

## How do I send the video without the Twitter link?

1. Open the post containing the video on X. Tap **Share** and copy the link. Look for **/status/** followed by a number in the address.
2. Open the [X video downloader](/twitter-video-downloader), paste the post link and load it. For a post with several videos, find the one you want in the results. Pick an MP4 and tap **Download**.
3. **On iPhone**, open the download in Files. Use **Share**, then **Save Video** to put it in Photos. **On Android**, look in Downloads. You can also open the saved video and use your phone’s share menu to choose WhatsApp.
4. Open the WhatsApp chat, choose the saved video from the attachment or photo picker, play the preview, then send. If the sound is the punchline, check the speaker control before sending.

If X offers **Download video** for that post, you can save it there and go straight to the attachment step. Availability depends on the account and the post. [X’s video download guidance](https://help.x.com/en/using-x/x-videos).

## What if the post says GIF?

The download can still end in **.mp4**. Attach it as a video if all you need is for your friend to see it move. For a short looping GIF, load the post in gifdrop, select up to four seconds, tap **Make a sticker**, then **Download GIF**. To send it in GIF mode, you can also select the short video in WhatsApp and tap **GIF** if that option appears in the media preview. [Step-by-step X GIF guide](/blog/twitter-gif-to-whatsapp-sticker).

## How do I save the reaction as a sticker?

Load the post in gifdrop, trim to the gesture, and tap **Make a sticker**. Hold the finished animation and choose **Copy image**, then paste it in a WhatsApp chat. If the preview says **Custom sticker**, send it and tap it to add it to Favorites. [Make a sticker from an X video](/blog/twitter-video-to-whatsapp-sticker).

## How do I share the original post?

Tap **Share** on the X post. Choose WhatsApp if it appears, or copy the link and paste it into your chat. This keeps the caption and conversation a tap away. People opening a protected post still need access on X. [X’s WhatsApp sharing guide](https://help.x.com/en/using-x/whatsapp-share).
`,
    faq: [
      ['Why does WhatsApp only show a Twitter link?', 'Copy link puts the post address on your clipboard. To share the media itself, download the MP4 and select the saved file in the chat.'],
      ['Can I send the video to someone who doesn’t use X?', 'Yes. Send the saved MP4 as a WhatsApp video attachment so they can play it inside the chat.'],
      ['What if the downloader can’t find the video?', 'Open the link and check that it points to the original public post with moving media. If the post is unavailable, use a copy you already have or ask the creator to share the file.'],
    ],
  },
  {
    slug: 'twitter-video-to-whatsapp-sticker',
    title: 'How to Turn a Twitter (X) Video Into a WhatsApp Sticker',
    description:
      'Start with a public X post, trim the video to one reaction, and copy the animated sticker into a WhatsApp chat on your phone.',
    date: '2026-11-29',
    updated: '2026-11-29',
    body: `
Copy the link to the X post that contains the video and open [gifdrop](/) on your phone. Load the link, trim the video to the reaction you want, then tap **Make a sticker**. Copy the finished animation and paste it into WhatsApp.

If you want the whole video with sound, follow [how to send an X video in WhatsApp](/blog/send-twitter-x-video-gif-on-whatsapp). For a reaction you can keep in your sticker tray, start here.

## Which Twitter link do I copy?

1. Open the post with the video on X (Twitter). Tap the share icon and copy the link to the post. A post address looks like **x.com/username/status/123456789**. If someone quoted the video, open the original post first.
2. In gifdrop, paste the link into **Paste a video or GIF link**. If you paste by hand, tap the arrow to load the clip.
3. Drag the trim window to the moment you want. Drag its edges to select up to four seconds. For a double take, start just before the person turns and end when their expression settles. The sticker plays silently.
4. Check the framing. **Square crop** works well for a face in the middle of a wide shot. If two people exchange a glance from opposite sides of the frame, **Fit entire clip** keeps both in view.

## Send the reaction in WhatsApp

Tap **Make a sticker**. Press and hold the finished animation and choose **Copy image**. Open the WhatsApp chat, hold the message field, and tap **Paste**. When the preview says **Custom sticker**, send it. To use it in another chat later, tap the sent sticker and add it to Favorites.

## If the X link won’t load

Check that the link opens the post with the original video. A profile link gives gifdrop no clip to load, and a protected post can require a login. If the post has several clips and the editor picks a different one, use the [X video downloader](/twitter-video-downloader) to select the MP4 you want. If you already have the video saved on your phone, pick the file in gifdrop and use the same trim and framing controls.
`,
    faq: [
      ['Do I have to download the Twitter video first?', 'For a public post that gifdrop can load, the post link is enough. You can also start with a saved video file.'],
      ['What if WhatsApp previews my clip as a GIF?', 'Return to gifdrop, shorten the selection to one gesture, and choose Compact. Make the sticker again and copy the new animation.'],
    ],
  },
  {
    slug: 'gif-to-whatsapp-sticker',
    title: 'How to Turn a GIF Into a WhatsApp Sticker (iPhone & Android)',
    description:
      'Send any GIF as an animated WhatsApp sticker on iPhone or Android. Try the built-in copy-paste trick first, then fix GIFs that are too long, too big or stuck.',
    date: '2026-11-18',
    updated: '2026-12-13',
    body: `
You can often do it inside WhatsApp: send the GIF in a chat, then copy it and paste it back as a sticker. If that option doesn’t show up, or the GIF is too long or only exists as a link, open [gifdrop](/), choose the GIF, tap **Make a sticker**, and paste the result into the chat.

## How do I send a GIF as a sticker in WhatsApp?

Send the GIF in any chat first, even a chat with yourself. Then turn that sent GIF into a sticker with the steps for your phone below.

These menus come from recent WhatsApp and keyboard updates. WhatsApp’s Help Center doesn’t document them yet, so they may not appear on every version.

### On iPhone

1. Open the chat and press and hold the GIF you sent.
2. Tap **Copy**. On some versions it’s under **More**.
3. Press and hold the message field, tap **Paste**, and send. WhatsApp should send it as a sticker. Tap **Edit Sticker** first if you want to add text.

### On Android

1. With Gboard as your keyboard, tap the emoji key, open the **GIF** tab, and pick a GIF.
2. Choose **Send as sticker**, or **Edit as sticker** to crop it first.
3. Not using Gboard? Open a GIF that’s already in the chat, tap **⋮**, choose **Create sticker**, then tap **Done** and send.

Long-press the sticker in the chat and tap **Add to Favorites** to keep it in your sticker tray.

## When the built-in way doesn’t work

- **No sticker option appears.** Update WhatsApp. If it’s still missing, your version doesn’t have the feature yet.
- **The GIF is long or large.** Animated stickers must be **10 seconds or less** and under **500 KB**, so long GIFs get refused or turn into a still image.
- **The caption gets cut off.** WhatsApp crops to a square, so the words at the edge of a wide GIF disappear.
- **You only have a link.** A GIF you found on GIPHY or X has to be saved and sent before WhatsApp can turn it into a sticker.

gifdrop handles each of these. It keeps up to the first four seconds, shrinks the file, lets you fit the whole frame in the square, and takes GIPHY and X links directly.

## Make the sticker with gifdrop

1. Open [gifdrop](/) on your phone. If the GIF is saved, tap the file picker and select it. If you found it on GIPHY, copy the GIF’s share link, paste it into the link field, and tap the arrow.
2. Watch the opening of the GIF. gifdrop uses up to the first four seconds of a GIF file. If your favorite moment happens later, trim the GIF before opening it here.
3. Choose **Fit entire clip** if the GIF has a caption near the edge. This keeps the words in frame and fills the spare space with transparency. For a close-up reaction, try **Square crop** and check that the face stays in view.
4. Tap **Make a sticker** and wait for the finished animation.
5. Press and hold the moving image and tap **Copy image**. In WhatsApp, press and hold the message field and tap **Paste**. Send it once you see the **Custom sticker** preview.

It works the same in Safari on iPhone and Chrome on Android, and there’s no app to install.

## WhatsApp sticker size limits

WhatsApp’s rules for animated stickers, from its [custom sticker help page](https://faq.whatsapp.com/1056840314992666/):

- **Size:** 512 × 512 pixels.
- **File size:** up to 500 KB.
- **Length:** 10 seconds or less.
- **Format:** animated WebP. WhatsApp converts a pasted image for you, which is why gifdrop’s copy-and-paste works.

Full details are in [WhatsApp sticker size requirements](/blog/whatsapp-sticker-size-requirements).

## Why did the animation stop moving?

Play the result on gifdrop first. If it moves there, open the page in your phone’s browser, hold the moving image itself, and copy it again. A screenshot only captures one frame. If the original file is already still, start again from the GIF’s page.

If the preview shows a regular GIF, go back to gifdrop and remake it at **Compact** quality. Copy the new animation and try pasting again. [More fixes for stickers that send as GIFs](/blog/whatsapp-sticker-sent-as-gif).
`,
    faq: [
      ['Can I convert a GIF to a sticker online?', 'Yes. Open gifdrop in your phone’s browser, choose the GIF or paste its GIPHY link, and tap Make a sticker. Nothing to install, and the sticker is built on your device.'],
      ['What’s the difference between sending a GIF and a sticker?', 'A GIF plays in a bubble with a play badge and can be any shape. A sticker is a square with a transparent background, loops on its own, and can be saved to your sticker tray.'],
      ['Can I turn a sticker back into a GIF?', 'Not inside WhatsApp. Stickers are saved as WebP files, so you need a converter to turn one back into a GIF.'],
      ['Can I keep the whole GIF in the square?', 'Yes. Choose Fit entire clip to keep the full frame. Square crop trims the outer edges of a wide or tall GIF. Both options use up to the first four seconds.'],
      ['Can I use a GIF I found on X?', 'Yes. Paste the link to the individual X post. When its animation loads as a video, you can move the trim window to the reaction you want.'],
    ],
  },
  {
    slug: 'how-to-make-animated-whatsapp-stickers',
    title: 'How do I make an animated WhatsApp sticker from a video?',
    description:
      'Turn a saved video into a moving WhatsApp sticker. Pick the start and end of the reaction, frame it for a chat, then copy the loop and save it to Favorites.',
    date: '2026-11-18',
    updated: '2026-11-29',
    body: `
Open [gifdrop](/) on your phone and choose a saved MP4. Drag the trim window to the part you want, tap **Make a sticker**, and copy the moving image. Paste it into a WhatsApp chat and check for the **Custom sticker** preview before sending.

## Which part of my video should I use?

Think of the exact reply you want to send. For a dog raising one eyebrow, start just before the eyebrow lifts and end after it settles. A one-second look can say more in a chat than the four seconds of someone calling the dog beforehand.

1. Drag the whole trim window to find the moment, then drag its edges to adjust the length. gifdrop accepts up to four seconds.
2. Try **Square crop** for a face in the center. Choose **Fit entire clip** for two people at opposite edges or a caption you need to read.
3. Make the sticker and watch one full loop. If the first frame gives away the punchline, go back and move the start a little earlier.

## How do I save it for another conversation?

Press and hold the finished animation, choose **Copy image**, and paste into the WhatsApp message field. Send the sticker preview, tap the sent sticker, and add it to Favorites. If you get a GIF bubble, try [these preview checks](/blog/whatsapp-sticker-sent-as-gif).

Working from a public post? Start with the instructions for [X videos](/blog/twitter-video-to-whatsapp-sticker), [TikToks](/blog/tiktok-to-whatsapp-sticker), or [Instagram Reels](/blog/instagram-reel-to-whatsapp-sticker).
`,
    faq: [
      ['Can I keep the original sound?', 'gifdrop makes silent animated loops. Send the original video attachment when the words or music matter.'],
      ['Can I use a GIF from my phone?', 'Yes. Pick the GIF in the same file picker. GIF files use up to the first four seconds, while videos have a movable trim window.'],
    ],
  },
  {
    slug: 'tiktok-to-whatsapp-sticker',
    title: 'How do I turn a TikTok into a WhatsApp sticker?',
    description:
      'Use a public TikTok link or a saved video to make a WhatsApp reaction sticker. Trim a gesture, keep the caption in frame, and save it to your sticker tray.',
    date: '2026-11-18',
    updated: '2026-11-29',
    cta: { label: 'Make a TikTok sticker', to: '/tiktok', hash: 'make' },
    body: `
On TikTok, open the video, tap **Share**, and choose **Copy link**. Load it in the [TikTok sticker maker](/tiktok). Pick a short reaction, tap **Make a sticker**, and copy the animation into WhatsApp.

## How do I keep the caption and the reaction?

1. Drag the trim window to the beat where the expression changes. Watch the loop with the sound off. If the joke needs the last line of dialogue, consider sending the video.
2. Try **Fit entire clip** when the caption stretches across the screen. Try **Square crop** when the face is in the middle and the empty space above it makes it hard to see.
3. Tap **Make a sticker**. Hold the finished animation and choose **Copy image**. Paste into a WhatsApp chat and look for **Custom sticker**. Send it and tap it to add it to Favorites.

## What if the TikTok link won’t load?

Open the link to check it leads to a public video. A profile or a photo slideshow gives the converter no video clip to trim. If you have a saved MP4, pick it from your phone in gifdrop. TikTok also offers **Share → Save video** when the creator allows downloads. [TikTok’s download instructions](https://support.tiktok.com/en/using-tiktok/exploring-videos/video-downloads).

For the full dance or dialogue, save the MP4 with the [TikTok video downloader](/tiktok-video-downloader) and attach it in WhatsApp.
`,
    faq: [
      ['Can I use a TikTok that’s already in my gallery?', 'Yes. Open the sticker maker and choose the saved MP4. You can skip copying the post link.'],
      ['Why does the person look tiny in my sticker?', 'Fitting a tall video into a square can leave a narrow image. Try Square crop and check that the face and any important words stay visible.'],
    ],
  },
  {
    slug: 'instagram-reel-to-whatsapp-sticker',
    title: 'How do I turn an Instagram Reel into a WhatsApp sticker?',
    description:
      'Copy a public Instagram Reel link or choose a saved MP4, then trim and frame the reaction for WhatsApp. Here’s what to do if the Reel won’t load.',
    date: '2026-11-18',
    updated: '2026-11-29',
    cta: { label: 'Make a Reel sticker', to: '/instagram', hash: 'make' },
    body: `
Open the Reel, tap the share icon and choose **Copy link**. Paste the link into the [Instagram sticker maker](/instagram), select up to four seconds and tap **Make a sticker**. Hold the result, copy the image and paste it into your WhatsApp chat.

## How do I pick a frame that works in a chat?

A Reel can fill your phone screen while the sticker is only a small square in a conversation. For a reaction shot, start the trim window when the person looks up. Choose **Square crop** and watch the preview through the end of the gesture. If their face moves out of the square, choose **Fit entire clip**. That also keeps subtitles near the bottom visible.

## Why won’t my Instagram link open in the converter?

Open the Reel itself and copy its link again. A profile address points to a collection of posts. gifdrop needs the address of one Reel or video post. Private or unavailable Reels may open for you while signed in and still be inaccessible to the converter. If you have your own saved MP4, choose it in the file picker and continue from the trim screen.

## How do I send the whole Reel with its audio?

For an accessible public Reel, use the [Instagram video downloader](/instagram-video-downloader) and attach the saved video to your chat. For a reusable silent reaction, copy the animation from the sticker maker. Look for **Custom sticker** in WhatsApp, send it, then tap it to save to Favorites.
`,
    faq: [
      ['Can I use my own Reel before I post it?', 'Yes. If you have the exported MP4 on your phone, choose the file directly in gifdrop.'],
      ['Can I remove text that is already part of the Reel?', 'The editor can crop edges. Text over the subject remains in the clip. Use your original video before captions were added if you have it.'],
    ],
  },
  {
    slug: 'twitter-gif-to-whatsapp-sticker',
    title: 'How do I send a GIF from Twitter (X) in WhatsApp?',
    description:
      'An X GIF can download as an MP4. Send the animation in a chat, save a looping GIF, or copy it into WhatsApp as a sticker you can use again.',
    date: '2026-11-18',
    updated: '2026-11-29',
    cta: { label: 'Download an X GIF', to: '/twitter-video-downloader' },
    body: `
That reaction labeled **GIF** on X may download as an MP4. The movement is still there. To send it in WhatsApp, copy the post link, open the [X downloader](/twitter-video-downloader), and save the file. Select it from the media picker in your chat. If WhatsApp offers **GIF** in the preview, tap it to send the clip as a loop.

## How do I get an actual GIF file?

1. Copy the link to the individual post on X and load it in [gifdrop](/).
2. When the editor shows a video timeline, drag the window to the reaction. Keep up to four seconds. Choose **Fit entire clip** if you need to keep words at the edges.
3. Tap **Make a sticker**, then **Download GIF** under the finished animation. You now have a square, silent .gif file to reuse.

## How do I get it into my sticker tray?

Press and hold the finished animation in your phone’s browser and choose **Copy image**. In WhatsApp, hold the message field and paste. If you see **Custom sticker**, send it, tap the sent sticker and add it to Favorites.

If the preview is a still image or a GIF bubble, check [why a sticker sends as a GIF](/blog/whatsapp-sticker-sent-as-gif). If you want the whole clip, including any original audio, follow [how to send an X video to WhatsApp](/blog/send-twitter-x-video-gif-on-whatsapp).
`,
    faq: [
      ['Do I need to change the filename from .mp4 to .gif?', 'Changing the extension leaves the underlying video untouched. Play the MP4 as it is, or convert it and use Download GIF for a GIF file.'],
      ['Why did my friend get a link when I shared the GIF?', 'Sharing the post sends its address. Attach the saved media in WhatsApp to let your friend play it in the chat.'],
    ],
  },
  {
    slug: 'whatsapp-sticker-sent-as-gif',
    title: 'Why does my WhatsApp sticker send as a GIF or a photo?',
    description:
      'Check what WhatsApp previews when you paste a reaction. Fix a copied link, a still frame, or a large animated GIF and try sending the sticker again.',
    date: '2026-11-18',
    updated: '2026-11-29',
    body: `
Look at the preview before you send. If it says **Custom sticker**, send it and tap it to save to Favorites. If you see a web address, a still photo, or a GIF preview, the next step depends on what made it onto your clipboard.

## I pasted a link or a still photo

Go back to the finished sticker in gifdrop and watch it move. Press and hold the **animation itself**, choose **Copy image**, then paste into the message field in the WhatsApp mobile app. Copying the browser address shares the page. Taking a screenshot captures a single frame.

If the copy option is missing inside X or Instagram’s in-app browser, open gifdrop in Safari or Chrome on your phone and try again.

## The animation moves, but WhatsApp calls it a GIF

Return to the result and tap **Make it again in Compact or shorter**. Select **Compact**. For a video, shorten the selection to a single gesture. For a GIF file, choose a shorter source loop if needed. Make it again, copy the new result and check the preview.

The result displays its dimensions and file size. A busy shot can stay large even after shrinking. A second of someone nodding against a plain wall usually compresses better than a crowd waving flags. WhatsApp’s published file limits cover sticker packs. The paste preview is the check for this workflow. [Sticker sizes and formats explained](/blog/whatsapp-sticker-size-requirements).

## I just want my friend to see the animation

A GIF preview is fine for that. If the original was an X video and you want to keep its full length or audio, [send the video as a WhatsApp attachment](/blog/send-twitter-x-video-gif-on-whatsapp).
`,
    faq: [
      ['Why is the background still visible?', 'Fit entire clip adds transparent padding around the source. A wall or colored background already in the footage stays visible.'],
      ['Will downloading the GIF put it in my sticker tray?', 'Download GIF saves a file. To keep a sticker in WhatsApp, send it using the sticker preview, tap the sent sticker and add it to Favorites.'],
    ],
  },
  {
    slug: 'whatsapp-sticker-size-requirements',
    title: 'What size should an animated WhatsApp sticker be?',
    description:
      'Check the dimensions, file size and duration for WhatsApp sticker packs, plus the settings to try when a GIF pasted into a chat previews as a regular GIF.',
    date: '2026-11-18',
    updated: '2026-11-29',
    body: `
For an animated WebP in a third-party WhatsApp sticker pack, use a **512 × 512 pixel** canvas, keep the file within **500 KB**, and keep the animation to **10 seconds or less**. If you are copying a gifdrop reaction into one chat, the practical check is whether WhatsApp offers the **Custom sticker** preview. [WhatsApp’s sticker pack documentation](https://github.com/WhatsApp/stickers/blob/main/Android/README.md).

## What are the limits for a sticker pack?

- **Static WebP sticker** — 512 × 512 pixels, up to 100 KB.
- **Animated WebP sticker** — 512 × 512 pixels, up to 500 KB, with at least 8 milliseconds per frame.
- **Pack** — 3 to 30 stickers, all static or all animated. A pack also needs a separate 96 × 96 pixel tray icon.

Pick a first frame that makes sense on its own. WhatsApp’s guide notes that the animation ends on its first frame after looping. For a waving hand, choose a frame where the hand is already visible. [WhatsApp’s authoring guide](https://github.com/WhatsApp/stickers/blob/main/Android/README.md).

## Which size should I choose in gifdrop?

For a single reaction, start with **High** if fine details matter. gifdrop builds a looping GIF on your device and can step down in size as it encodes. The dimensions and file size under the result tell you what it actually made.

For an exact canvas, choose **Custom dimensions** and enter a width and height from 64 to 512 pixels each. For a visible edge, set **Border** to a thickness from 1 to 24 pixels and choose a color. The border sits inside the canvas. Set it to zero for a borderless loop.

If your pasted GIF stays a GIF, choose **Compact** and try a shorter moment. The four-second cap is a gifdrop editor setting. Downloading its GIF gives you a reusable image file. Building an installable pack requires exporting the assets for that pack. [Troubleshoot the WhatsApp paste preview](/blog/whatsapp-sticker-sent-as-gif).
`,
    faq: [
      ['Does 512 × 512 mean the subject must be square?', 'The canvas is square. You can fit wide or tall artwork inside it and leave transparent padding around the subject.'],
      ['Why did my 512-pixel selection produce a smaller file?', 'gifdrop can reduce the dimensions, frame rate and colors to shrink an animation. Check the actual dimensions below the finished result.'],
    ],
  },
  {
    slug: 'how-to-convert-video-to-gif',
    title: 'How do I turn a video into a GIF on my phone or computer?',
    description:
      'Convert a short MP4 moment into a looping GIF on iPhone, Android or desktop. Choose a starting point, check the crop, and download the finished GIF.',
    date: '2026-11-18',
    updated: '2026-12-25',
    cta: { label: 'Make a GIF', to: '/video-to-gif', hash: 'make' },
    body: `
Open the [video to GIF converter](/video-to-gif), pick your MP4, and move the trim window to the moment you want. Tap **Make GIF**, then **Download GIF**. The downloaded file loops silently. The default canvas is square, and **Custom dimensions** lets you export a wide or tall GIF. The same controls work on a phone or a computer.

## How do I turn just part of a video into a GIF?

1. Choose the video file or paste a supported public post link. For a clip from X, copy the address of the post containing the video.
2. Move the trim window to your starting frame. Drag its edges to keep up to four seconds. For a looping dance step, try ending just before the dancer returns to the opening pose.
3. Use **Fit entire clip** to keep a wide shot intact with transparent padding. **Square crop** fills the square and cuts the outer edges.
4. Tap **Make GIF** and watch it loop. Tap **Download GIF** to save the file. If the loop jumps, return to the editor and adjust the video selection.

## How do I make the GIF smaller?

Choose **Compact** or shorten the selection. If a two-second clip is still large, look for a stretch with less camera movement. gifdrop shows the final file size under the result, so you can compare two cuts of the same scene.

## What should I send in WhatsApp?

For a silent reaction you want to save, [copy the animation as a WhatsApp sticker](/blog/gif-to-whatsapp-sticker). For the entire scene with its soundtrack, keep the MP4. If your source is a Twitter post, follow [how to send the X video in WhatsApp](/blog/send-twitter-x-video-gif-on-whatsapp).
`,
    faq: [
      ['Why is there no sound in my GIF?', 'The GIF format has no audio track. Keep the original video when the sound is part of the moment.'],
      ['Does gifdrop upload the video I choose?', 'A file selected from your device is converted in your browser. If you paste a post link, gifdrop fetches the source media so your browser can convert it.'],
    ],
  },
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
