import React from 'react';
import styles from './DetailSkeleton.module.scss';

export default function DetailSkeleton() {
  return (
    <div className={styles.detailContainer}>
      <header className={styles.detailHeader}>
        <div className={styles.backButtonPlaceholder} />
      </header>

      <div className={styles.contentGrid}>
        <div className={styles.posterSection}>
          <div className={styles.posterPlaceholder} />
        </div>

        <div className={styles.infoSection}>
          <div className={styles.titlePlaceholder} />
          <div className={styles.subTitlePlaceholder} />

          <div className={styles.metaRow}>
            <div className={styles.badgePlaceholder} />
            <div className={styles.badgePlaceholder} />
            <div className={styles.badgePlaceholder} />
          </div>

          <div className={styles.specsPlaceholder} />

          <div className={styles.synopsisPlaceholder}>
            <div className={styles.line} />
            <div className={styles.line} />
            <div className={styles.line} />
          </div>
        </div>
      </div>
    </div>
  );
}