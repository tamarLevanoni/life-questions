'use client';

import Link from 'next/link';
import { Tabs } from 'radix-ui';
import { BookOpen, Check, GraduationCap, House, School } from 'lucide-react';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { HOME_CONTENT } from './home-content';
import styles from './audience-section.module.css';

const { audience } = HOME_CONTENT;
const icons = { teachers: School, parents: House, students: GraduationCap, learners: BookOpen };

export function AudienceSection() {
  return (
    <section className={styles.audience} aria-labelledby="home-audience-title">
      <div className={surface.container}>
        <Tabs.Root dir="rtl" defaultValue="teachers" className={styles.box}>
          <div className={styles.heading}>
            <h2 id="home-audience-title">{audience.title}</h2>
            <p>{audience.hint}</p>
          </div>
          <Tabs.List aria-labelledby="home-audience-title" className={styles.tabs}>
            {audience.items.map(({ key, label }) => {
              const Icon = icons[key];
              return (
                <Tabs.Trigger key={key} value={key} className={`${styles.tile} ${styles[key]}`}>
                  {key === 'teachers' && <small className={styles.tag} aria-hidden="true">{audience.teacherTag}</small>}
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>
          {audience.items.map(({ key, heading, points, cta }) => (
            <Tabs.Content key={key} value={key} className={styles.panel}>
              <h3>{heading}</h3>
              <ul>
                {points.map(point => <li key={point}><Check aria-hidden="true" />{point}</li>)}
              </ul>
              <Button asChild className={`${surface.action} ${styles.cta}`}>
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
