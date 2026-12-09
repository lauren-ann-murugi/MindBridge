// From Uiverse.io by Ratinax - https://uiverse.io/Ratinax/lovely-chipmunk-100
// MIT License, Copyright (c) Ratinax, Ratinax, Ratinax

import styles from './ActivityProgressRing.module.css';

const circumference = 2 * Math.PI * 30;

export default function ActivityProgressRing({ icon: Icon, label, value, detail, accent, progress }) {
  const hasProgress = Number.isFinite(Number(progress));
  const progressValue = hasProgress ? Math.min(100, Math.max(0, Number(progress))) : 0;
  const strokeOffset = circumference * (1 - progressValue / 100);

  return (
    <div className={styles.metric}>
      <div
        className={styles.loader}
        role="img"
        aria-label={`${label}: ${value}${hasProgress ? `, ${progressValue}%` : ''}`}
        style={{ '--ring-accent': accent }}
      >
        <div className={styles.externalShadow} aria-hidden="true" />
        <div className={styles.central}>
          <svg className={styles.progressRing} viewBox="0 0 72 72" aria-hidden="true">
            <circle className={styles.track} cx="36" cy="36" r="30" />
            <circle
              className={styles.progress}
              cx="36"
              cy="36"
              r="30"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
            />
          </svg>
          <span className={styles.value}>{value}</span>
        </div>
      </div>
      <div className={styles.copy}>
        <div className={styles.heading}>
          {Icon && <Icon className={styles.icon} size={14} aria-hidden="true" />}
          <span>{label}</span>
        </div>
        <span className={styles.detail}>{detail}</span>
        {hasProgress && (
          <div className={styles.progressText}>
            <span>Progress</span>
            <span>{progressValue}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
