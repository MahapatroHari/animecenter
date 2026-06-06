import React from 'react';
import styles from './SkeletonGrid.module.scss';

export default function SkeletonGrid() {
    
    const skeletonCards = Array.from({ length: 8 }, (_, i) => i);

    return (
        <div className={styles.gridWrapper}>
            {skeletonCards.map((id) => (
                <div key={id} className={styles.skeletonCard}>
                    <div className={styles.imagePlaceholder} />
                    <div className={styles.metaPlaceholder}>
                        <div className={styles.titleLine} />
                        <div className={styles.subTitleLine} />
                    </div>
                </div>
            ))}
        </div>
    );
}