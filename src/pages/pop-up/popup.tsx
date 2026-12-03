import { useState } from 'preact/hooks';
import styles from './popup.module.scss';

export default function Popup() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  const close = () => setOpen(false);

  return (
    <div class={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="holiday-title">
      <div class={styles.container}>
        <button class={styles.closeX} onClick={close} aria-label="Close">
          &times;
        </button>

        <div class={styles.card}>
          <div class={styles.garland} />

          <h1 id="holiday-title" class={styles.title}>
            Festive Season Update
          </h1>

          <p class={styles.text}>
            We will be taking a short winter break to rest and prepare for the new year!{' '}
            <strong>Al Forno</strong> will be closed from{' '}
            <span class={styles.highlight}>December 18th, 2026</span> and will reopen on{' '}
            <span class={styles.highlight}>January 5th, 2027</span>.
          </p>

          <p class={styles.subtext}>
            We thank all our customers for their warmth and support throughout the year. We wish
            everyone happy holidays and look forward to seeing you in 2027!
          </p>

          <div class={styles.buttons}>
            <button class={`${styles.btn} ${styles.btnPrimary}`} onClick={close}>
              Understood
            </button>
            <button class={`${styles.btn} ${styles.btnSecondary}`} onClick={close}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
