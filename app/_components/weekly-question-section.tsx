import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { HOME_CONTENT } from './home-content';
import styles from './weekly-question-section.module.css';

const { weeklyQuestion } = HOME_CONTENT;

export function WeeklyQuestionSection() {
  return (
    <section aria-labelledby="home-weekly-question-title" className={styles.section}>
      <div className={`${surface.container} ${styles.layout}`}>
        <div className={styles.content}>
          <Image src="/images/home/weekly-question.webp" alt="" width={506} height={520} className={styles.image} sizes="84px" />
          <div>
            <h2 id="home-weekly-question-title">{weeklyQuestion.title}</h2>
            <p>{weeklyQuestion.description}</p>
          </div>
        </div>
        <Button asChild className={`${surface.action} ${surface.inverseAction}`}>
          <Link href={weeklyQuestion.cta.href}>{weeklyQuestion.cta.label}</Link>
        </Button>
      </div>
    </section>
  );
}
