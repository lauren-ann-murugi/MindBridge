// From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/bright-lizard-8
// MIT License, Copyright (c) dexter-st
'use client';

import styles from './AITwinLoader.module.css';

export default function AITwinLoader() {
  return (
    <span className={styles.wrapper} role="status" aria-label="Generating">
      <span className={styles.letters} aria-hidden="true">
        {'Generating'.split('').map((letter, index) => (
          <span className={styles.letter} key={`${letter}-${index}`}>
            {letter}
          </span>
        ))}
      </span>
      <span className={styles.loader} aria-hidden="true" />
    </span>
  );
}
