import { useState } from 'react';
import { skillCategories, skills } from '../../data/skills';
import { projectById } from '../../data/projects';
import { useFinePointer } from '../../hooks/useMediaQuery';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Reveal from '../../components/Reveal/Reveal';
import Scribble from '../../components/Scribble/Scribble';
import Icon from '../../components/Icon';
import StickerBoard from './StickerBoard';
import styles from './Skills.module.css';

const FILTERS = [{ id: 'all', label: 'All' }, ...skillCategories];

export default function Skills() {
  const [selectedId, setSelectedId] = useState('react');
  const [filter, setFilter] = useState('all');
  // 'auto' = scattered on wide boards, tidy on narrow ones.
  const [layout, setLayout] = useState({ mode: 'auto', seed: 7 });
  const fine = useFinePointer();
  const selected = skills.find((s) => s.id === selectedId);

  return (
    <section id="skills" className={styles.skills} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          index="02"
          kicker="Skills & tools"
          titleId="skills-title"
          title={
            <>
              My <span className="serif">toolbox</span>
            </>
          }
        >
          <p>
            {fine ? 'Drag the stickers around, tidy them up' : 'Filter the stickers'}, or pick one to see where I’ve
            actually used it. No made-up percentage bars, promise.
          </p>
        </SectionHeader>

        <div className={styles.layout}>
          <Reveal className={styles.boardCol} delay={100}>
            <div className={styles.toolbar}>
              <div className={styles.filters} role="group" aria-label="Filter skills by category">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={styles.filter}
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    style={{ '--tint': f.tint ?? 'var(--ink)' }}
                  >
                    {f.id !== 'all' && <span className={styles.filterDot} aria-hidden="true" />}
                    {f.label}
                  </button>
                ))}
              </div>
              <div className={styles.boardActions}>
                <button
                  type="button"
                  className={styles.action}
                  onClick={() => setLayout((l) => ({ mode: 'scatter', seed: l.seed + 1 }))}
                >
                  <Icon name="shuffle" /> Shuffle
                </button>
                <button type="button" className={styles.action} onClick={() => setLayout((l) => ({ ...l, mode: 'tidy' }))}>
                  <Icon name="grid" /> Tidy up
                </button>
              </div>
            </div>

            <div className={styles.boardWrap}>
              <StickerBoard
                skills={skills}
                filter={filter}
                selectedId={selectedId}
                onSelect={setSelectedId}
                mode={layout.mode}
                seed={layout.seed}
              />
              {fine && (
                <p className={styles.dragHint} aria-hidden="true">
                  <Scribble shape="arrowUp" className={styles.dragHintArrow} />
                  go on, drag one
                </p>
              )}
            </div>
          </Reveal>

          <Reveal delay={200} className={styles.detailCol}>
            <SkillDetail skill={selected} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SkillDetail({ skill }) {
  const category = skillCategories.find((c) => c.id === skill.category);
  const usedIn = skill.usedIn ?? [];
  const extras = skill.extras ?? [];

  return (
    <aside className={styles.detail} style={{ '--tint': category.tint }} aria-live="polite">
      {/* Keyed so the content re-animates whenever the selection changes. */}
      <div key={skill.id} className={styles.detailInner}>
        <p className={`mono ${styles.detailCategory}`}>
          <span className={styles.filterDot} aria-hidden="true" />
          {category.label}
        </p>
        <h3 className={styles.detailName}>
          <span className={styles.detailGlyph} aria-hidden="true">
            {skill.glyph}
          </span>
          {skill.name}
        </h3>
        <p className={styles.detailNote}>{skill.note}</p>

        {(usedIn.length > 0 || extras.length > 0) && (
          <>
            <h4 className={`mono ${styles.detailHeading}`}>Where I’ve used it</h4>
            <ul role="list" className={styles.usedIn}>
              {usedIn.map((id) => (
                <li key={id}>
                  <a href={`#project-${id}`} className={styles.usedLink}>
                    {projectById[id].shortTitle ?? projectById[id].title}
                    <Icon name="arrowUpRight" />
                  </a>
                </li>
              ))}
              {extras.map((extra) => (
                <li key={extra} className={styles.usedExtra}>
                  {extra}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </aside>
  );
}
