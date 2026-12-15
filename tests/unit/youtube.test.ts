import { expect, test } from 'bun:test';
import { getYouTubeEmbedUrl, getYouTubePlayerUrl } from '@/lib/youtube';

const videoId = 'test-video1';

test('public YouTube link formats resolve to the private embed with player controls', () => {
  for (const url of [
    `https://www.youtube.com/watch?v=${videoId}`,
    `https://youtu.be/${videoId}?t=15`,
    `https://www.youtube.com/shorts/${videoId}`,
    `https://www.youtube-nocookie.com/embed/${videoId}`,
  ]) {
    const embed = new URL(getYouTubePlayerUrl(url, { autoplay: true })!);
    expect(embed.origin).toBe('https://www.youtube-nocookie.com');
    expect(embed.pathname).toBe(`/embed/${videoId}`);
    expect(embed.searchParams.get('controls')).toBe('1');
    expect(embed.searchParams.get('autoplay')).toBe('1');
  }
});

test('unsupported video addresses stay outside the homepage player', () => {
  const externalVideo = `https://example.test/watch?v=${videoId}`;
  expect(getYouTubePlayerUrl(externalVideo)).toBeNull();
  expect(getYouTubePlayerUrl('https://www.youtube.com/watch?v=invalid')).toBeNull();
  expect(getYouTubeEmbedUrl(externalVideo)).toBe(externalVideo);
  expect(getYouTubeEmbedUrl(`https://youtu.be/${videoId}`)).toContain('controls=0');
});
