'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './motion-scene.module.css';

export function MotionScene({ className, children }: { className?: string; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={scene}
      className={className ? `${styles.scene} ${className}` : styles.scene}
      data-motion-visible={visible}
    >
      {children}
    </div>
  );
}
