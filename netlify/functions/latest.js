const YOUTUBE_CHANNEL_ID = 'UCsarqrHTS2iodMWJHb0z8zA'
const YOUTUBE_FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`
const YOUTUBE_LIMIT = 8

const emptyPosts = () => ({ youtube: [] })

function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .trim()
}

export function parseYoutubeFeed(xml) {
  const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/g) ?? []
  const posts = []

  for (const entry of entries) {
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim()
    if (!id) continue

    const rawTitle = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''
    const title = decodeXml(rawTitle) || 'YouTube video'
    const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? ''
    const thumbnail =
      entry.match(/<media:thumbnail\b[^>]*\burl="([^"]+)"/)?.[1] ??
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

    posts.push({
      id,
      title,
      url: `https://www.youtube.com/watch?v=${id}`,
      thumbnail,
      publishedAt,
    })
  }

  posts.sort((a, b) => {
    const aTime = Date.parse(a.publishedAt)
    const bTime = Date.parse(b.publishedAt)
    return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime)
  })

  return posts.slice(0, YOUTUBE_LIMIT)
}

async function fetchYoutube() {
  try {
    const response = await fetch(YOUTUBE_FEED, {
      signal: AbortSignal.timeout(8000),
      headers: {
        Accept: 'application/atom+xml, application/xml, text/xml',
        'User-Agent': 'withiammrvilla/1.0',
      },
    })
    const xml = await response.text()
    if (!response.ok || !xml.includes('<feed')) {
      return { posts: [], fresh: false }
    }
    return { posts: parseYoutubeFeed(xml), fresh: true }
  } catch {
    return { posts: [], fresh: false }
  }
}

export async function fetchLatestPosts() {
  const youtube = await fetchYoutube()

  return {
    posts: { youtube: youtube.posts },
    cacheable: youtube.fresh,
  }
}

export const handler = async () => {
  try {
    const { posts, cacheable } = await fetchLatestPosts()
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': cacheable
          ? 'public, max-age=300, s-maxage=900, stale-while-revalidate=3600'
          : 'no-store',
      },
      body: JSON.stringify(posts),
    }
  } catch {
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
      body: JSON.stringify(emptyPosts()),
    }
  }
}
