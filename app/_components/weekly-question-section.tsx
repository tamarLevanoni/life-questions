import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { HOME_CONTENT } from './home-content';
import cards from './weekly-community.module.css';
import styles from './weekly-question-section.module.css';

const { weeklyQuestion } = HOME_CONTENT;

export function WeeklyQuestionSection() {
  return (
    <section aria-labelledby="home-weekly-question-title" className={`${cards.card} ${styles.section}`}>
      <div>
        <h2 id="home-weekly-question-title" className={styles.title}>{weeklyQuestion.title}</h2>
        <p className={styles.description}>{weeklyQuestion.description}</p>
        <Link href={weeklyQuestion.cta.href} className={cards.link}>
          {weeklyQuestion.cta.label}
          <ArrowLeft aria-hidden="true" />
        </Link>
      </div>
      <Image src="/images/home/weekly-question.webp" alt="" width={506} height={520} className={styles.image} sizes="(max-width: 420px) 90px, 148px" />
    </section>
  );
}
