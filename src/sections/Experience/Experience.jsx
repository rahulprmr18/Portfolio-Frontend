import { profile } from '../../data/profile';
import { certifications, timeline } from '../../data/experience';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Reveal from '../../components/Reveal/Reveal';
import Button from '../../components/Button/Button';
import Icon from '../../components/Icon';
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
                {certifications.map((cert) => (
                  <li key={cert.id} className={styles.cert}>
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

