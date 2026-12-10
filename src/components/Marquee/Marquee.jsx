import { marqueeItems } from '../../data/profile';
import Icon from '../Icon';
import styles from './Marquee.module.css';

function Tape({ items, variant, reverse }) {
  return (
    <div className={`${styles.tape} ${styles[variant]}`}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {/* Two identical groups let the loop restart seamlessly at -50%. */}
        {[0, 1].map((copy) => (
          <ul key={copy} role="list" className={styles.group}>
            {items.map((item) => (
              <li key={item}>
                {item}
                <Icon name="sparkle" className={styles.star} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two crossing tapes of values. Purely decorative, so hidden from assistive tech. */
export default function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <Tape items={marqueeItems} variant="accent" />
      <Tape items={[...marqueeItems].reverse()} variant="ink" reverse />
    </div>
  );
}
