import { expect, test } from 'bun:test';
import { renderToString } from 'react-dom/server';
import { StoryExamplesList } from '@/app/_components/story-examples-list';
import { VideoSection } from '@/app/_components/video-section';
import { AppDataHydrator } from '@/components/providers/app-data-hydrator';
import { makeBundle } from '../fixtures/data';

test('homepage previews handle sparse public story data', () => {
  const bundle = makeBundle();
  const [first] = bundle.featuredStories;

  for (const featuredStories of [[], [first]]) {
    const html = renderToString(
      <AppDataHydrator data={{ ...bundle, featuredStories, weeklyStory: null }}>
        <StoryExamplesList />
        <VideoSection />
      </AppDataHydrator>,
    );

    expect(html.match(/href="\/story\//g) ?? []).toHaveLength(featuredStories.length);
    if (featuredStories.length) {
      expect(html).toContain(`href="/story/${first.id}"`);
      expect(html).toContain(first.legalQuestion);
    }
    expect(html).toContain('סיפור השבוע יתפרסם כאן בקרוב.');
    expect(html).not.toContain('<iframe');
  }
});
