const YOUTUBE_VIDEO_ID = /^[a-zA-Z0-9_-]{11}$/
const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
])

export function getYouTubeEmbedUrl(value: string | undefined) {
  if (!value?.trim()) return undefined

  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    return undefined
  }

  if (url.protocol !== 'https:' || url.username || url.password || url.port) return undefined

  const host = url.hostname.toLowerCase()
  let videoId: string | undefined
  if (host === 'youtu.be') {
    videoId = url.pathname.split('/').filter(Boolean)[0]
  } else if (YOUTUBE_HOSTS.has(host)) {
    videoId =
      url.searchParams.get('v') ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]
  }

  if (!videoId || !YOUTUBE_VIDEO_ID.test(videoId)) return undefined

  const embedUrl = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`)
  embedUrl.searchParams.set('controls', '1')
  embedUrl.searchParams.set('rel', '0')
  embedUrl.searchParams.set('playsinline', '1')
  embedUrl.searchParams.set('iv_load_policy', '3')
  embedUrl.searchParams.set('color', 'white')
  return embedUrl.toString()
}
