import { memo } from 'react';
import Reveal from '../../components/Reveal/Reveal';
import Button from '../../components/Button/Button';
import Icon from '../../components/Icon';
import styles from './Work.module.css';

/**
 * One project as an accordion row. The panel animates open with
 * grid-template-rows (0fr → 1fr), so there's no height measuring in JS,
 * and it is `inert` while closed so its links are out of the tab order.
 */
function ProjectRow({ project, index, open, onToggle, onHover }) {
  const { id, title, subtitle, kind, featured, tint, summary, contributions, stack, image, imageSize, imageAlt, links } = project;
  const triggerId = `project-trigger-${id}`;
  const panelId = `project-panel-${id}`;

  return (
    <Reveal
      as="li"
      id={`project-${id}`}
      delay={index * 90}
      className={`${styles.row} ${open ? styles.open : ''}`}
      style={{ '--tint': tint }}
    >
      <h3 className={styles.rowHeading}>
        <button
          id={triggerId}
          type="button"
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(id)}
          onPointerEnter={() => onHover(id)}
          onPointerLeave={() => onHover(null)}
          data-cursor={open ? 'Close' : 'Open'}
        >
          <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
          <span className={styles.titleWrap}>
            <span className={styles.title}>{title}</span>
            <span className={styles.subtitle}>{subtitle}</span>
            {featured && <span className={styles.badge}>Current role</span>}
          </span>
          <span className={styles.kind}>{kind}</span>
          <span className={styles.toggleIcon} aria-hidden="true">
            <Icon name="plus" />
          </span>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={triggerId} className={styles.panel} inert={open ? undefined : ''}>
        <div className={styles.panelInner}>
          <div className={styles.panelGrid}>
            <figure className={styles.media}>
              <img src={image} alt={imageAlt} width={imageSize.width} height={imageSize.height} loading="lazy" decoding="async" />
            </figure>

            <div className={styles.details}>
              <p className={styles.summary}>{summary}</p>

              <h4 className={`mono ${styles.detailHeading}`}>What I built</h4>
              <ul className={styles.contribs}>
                {contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4 className={`mono ${styles.detailHeading}`}>Stack</h4>
              <ul role="list" className={styles.stack}>
                {stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className={styles.links}>
                {links.live && (
                  <Button href={links.live} icon="arrowUpRight" target="_blank" rel="noopener noreferrer">
                    {links.liveLabel ?? 'Live site'}
                  </Button>
                )}
                {links.sites?.map((site) => (
                  <Button key={site.url} href={site.url} variant="ghost" icon="arrowUpRight" target="_blank" rel="noopener noreferrer">
                    {site.label}
                  </Button>
                ))}
                {links.repos.map((repo) => (
                  <Button key={repo.url} href={repo.url} variant="ghost" icon="github" target="_blank" rel="noopener noreferrer">
                    {repo.label}
                  </Button>
                ))}
              </div>
              {links.note && <p className={`mono ${styles.linksNote}`}>{links.note}</p>}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default memo(ProjectRow);
