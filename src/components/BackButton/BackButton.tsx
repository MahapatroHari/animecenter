'use client';

import { useRouter } from 'next/navigation';
import styles from '@/app/(pages)/anime/[id]/page.module.scss'

export default function BackButton() {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()} 
      className={styles.backLink}
      type="button"
    >
      ← Back to Dashboard
    </button>
  );
}