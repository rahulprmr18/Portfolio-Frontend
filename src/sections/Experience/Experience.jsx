import { useRef } from 'react';
import { profile } from '../../data/profile';
import { certifications, timeline } from '../../data/experience';
import { usePreferences } from '../../context/PreferencesContext';
import { useFinePointer } from '../../hooks/useMediaQuery';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Reveal from '../../components/Reveal/Reveal';
import Button from '../../components/Button/Button';
import Icon from '../../components/Icon';
import portrait from '../../assets/img/rahul.webp';
import styles from './Experience.module.css';

/** A point is plain text, or text mixed with { label, href } links. */
const renderPoint = (point) =>
  typeof point === 'string'
    ? point
    : point.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
            {part.label}
          </a>
        ),
      );

export default function Experience() {
  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          index="03"
          kicker="Experience & education"
          titleId="experience-title"
          title={
            <>
              The story <span className="serif">so far</span>
            </>
          }
        />

        <div className={styles.layout}>
          <div className={styles.about}>
            <Polaroid />
            <Reveal className={styles.bio} delay={100}>
              {profile.bio.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
              <Button href={profile.resume} download={profile.resumeFileName} variant="ghost" icon="download">
                Download resume
              </Button>
            </Reveal>
          </div>

          <div>
            <ol role="list" className={styles.timeline}>
              {timeline.map((item, i) => (
                <Reveal as="li" key={item.id} className={`${styles.item} ${item.current ? styles.current : ''}`} delay={i * 80}>
                  <span className={styles.node} aria-hidden="true" />
                  <p className={styles.period}>{item.period}</p>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.org}>
                    {item.org}
                    {item.highlight && <span className={styles.highlight}>{item.highlight}</span>}
                  </p>
                  <ul className={styles.points}>
                    {item.points.map((point, p) => (
                      <li key={p}>{renderPoint(point)}</li>
                    ))}
                  </ul>
                  {item.tags.length > 0 && (
                    <ul role="list" className={styles.tags} aria-label="Technologies and topics">
                      {item.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </ol>

            <Reveal className={styles.certs}>
              <h3 className={`mono ${styles.certsTitle}`}>Certifications</h3>
              <ul role="list" className={styles.certList}>
                {certifications.map((cert, i) => (
                  <li key={cert.id} className={styles.cert} style={{ '--r': `${[-2, 1.5, -1][i % 3]}deg` }}>
                    <span className={styles.certBadge} aria-hidden="true">
                      <Icon name="check" strokeWidth={2.4} />
                    </span>
                    <strong>{cert.name}</strong>
                    <span>{cert.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Portrait as a taped-on polaroid that tilts towards the pointer in 3D. */
function Polaroid() {
  const ref = useRef(null);
  const { motion } = usePreferences();
  const fine = useFinePointer();
  const interactive = motion && fine;

  const onMove = (event) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--ry', `${px * 14}deg`);
    el.style.setProperty('--rx', `${py * -14}deg`);
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    ref.current.style.setProperty('--ry', '0deg');
    ref.current.style.setProperty('--rx', '0deg');
  };

  return (
    <Reveal variant="scale" className={styles.polaroidWrap}>
      <figure
        ref={ref}
        className={styles.polaroid}
        onPointerMove={interactive ? onMove : undefined}
        onPointerLeave={interactive ? onLeave : undefined}
      >
        <span className={styles.tape} aria-hidden="true" />
        <div className={styles.photo}>
          <img src={portrait} alt="Rahul Parmar smiling, sitting on a bench outdoors" width="900" height="971" loading="lazy" decoding="async" />
          <span className={styles.glare} aria-hidden="true" />
        </div>
        <figcaption className={styles.caption}>that’s me, say hi!</figcaption>
        <span className={`${styles.sticker} ${styles.stickerA}`} aria-hidden="true">
          B.E. ’23
        </span>
        <span className={`${styles.sticker} ${styles.stickerB}`} aria-hidden="true">
          ⚛ React
        </span>
      </figure>
    </Reveal>
  );
}
