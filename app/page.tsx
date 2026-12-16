import type { Metadata } from 'next';
import { PageShell } from '@/components/common/page-shell';
import surface from '@/components/layout/brand-surface.module.css';
import { AudienceSection } from './_components/audience-section';
import { BooksGallerySection } from './_components/books-gallery-section';
import { BooksShopSection } from './_components/books-shop-section';
import { HeroSection } from './_components/hero-section';
import { HomeAboutSection } from './_components/home-about-section';
import { HOME_CONTENT } from './_components/home-content';
import { StoryExamplesList } from './_components/story-examples-list';
import { VideoSection } from './_components/video-section';
import { WeeklyQuestionSection } from './_components/weekly-question-section';
import { WhatsAppSection } from './_components/whatsapp-section';
import weeklyCommunity from './_components/weekly-community.module.css';

export const metadata: Metadata = {
  title: 'שאלות מהחיים — מאגר סיפורים הלכתיים',
  description: HOME_CONTENT.hero.description,
};

export default function Home() {
  return (
    <PageShell fullWidth className={`${surface.surface} ${surface.home}`}>
      <HeroSection />
      <AudienceSection />
      <VideoSection />
      <BooksGallerySection />
      <StoryExamplesList />
      <div className={`${surface.container} ${weeklyCommunity.layout}`}>
        <WhatsAppSection />
        <WeeklyQuestionSection />
      </div>
      <BooksShopSection />
      <HomeAboutSection />
    </PageShell>
  );
}
