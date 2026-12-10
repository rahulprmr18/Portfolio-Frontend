import { useCallback, useEffect, useState } from 'react';
import { projects, projectById } from '../../data/projects';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ProjectRow from './ProjectRow';
import HoverPreview from './HoverPreview';
import styles from './Work.module.css';

const PROJECT_HASH = /^#project-(.+)$/;

export default function Work() {
  // Featured projects (my current role) start open, so they're visible without any clicking.
  const [openIds, setOpenIds] = useState(() => new Set(projects.filter((p) => p.featured).map((p) => p.id)));
  const [hoveredId, setHoveredId] = useState(null);

  const toggle = useCallback((id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  // Deep links (e.g. from the Skills panel): #project-lernify opens that project.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.match(PROJECT_HASH)?.[1];
      if (id && projectById[id]) setOpenIds((prev) => new Set(prev).add(id));
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const previewProject = hoveredId && !openIds.has(hoveredId) ? projectById[hoveredId] : null;

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          index="01"
          kicker="Selected work"
          titleId="work-title"
          title={
            <>
              Things I’ve <span className="serif">built</span>
            </>
          }
        >
          <p>First, my work at Vaarso: its website and its customer web app. Then a live client website and three full-stack apps, all with React front ends. Open one to see what I built and the stack behind it.</p>
        </SectionHeader>

        <ol role="list" className={styles.list}>
          {projects.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              open={openIds.has(project.id)}
              onToggle={toggle}
              onHover={setHoveredId}
            />
          ))}
        </ol>
      </div>

      <HoverPreview project={previewProject} />
    </section>
  );
}
