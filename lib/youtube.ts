const youtubeHosts = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com']);

/** מחלץ מזהה מקישורי צפייה, שיתוף והטמעה של YouTube. */
function extractVideoId(url: string): string | null {
  if (!URL.canParse(url)) return null;
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

  const [, kind, id] = parsed.pathname.split('/');
  let videoId: string | null | undefined;
  if (parsed.hostname === 'youtu.be') {
    videoId = kind;
  } else if (youtubeHosts.has(parsed.hostname)) {
    if (kind === 'watch') videoId = parsed.searchParams.get('v');
    if (kind === 'embed' || kind === 'shorts' || kind === 'live') videoId = id;
  }

  return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : null;
}

export function getYouTubePlayerUrl(url: string, { autoplay = false, controls = true } = {}): string | null {
  const videoId = extractVideoId(url);
  if (!videoId) return null;

  const params = `controls=${controls ? 1 : 0}&rel=0&cc_load_policy=0&modestbranding=1&enablejsapi=1${autoplay ? '&autoplay=1' : ''}`;
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
}

/** משמר את הגדרות ההטמעה ואת הקישור החלופי בעמודי הסיפור. */
export function getYouTubeEmbedUrl(url: string, autoplay = false): string {
  return getYouTubePlayerUrl(url, { autoplay, controls: false }) ?? url;
}

/** בונה כתובת לתמונה שאפשר להציג לפני טעינת הנגן. */
export function getYouTubeThumbnail(url: string): string | null {
  const videoId = extractVideoId(url);
  if (!videoId) return null;
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}
