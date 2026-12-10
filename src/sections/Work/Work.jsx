import { useCallback, useEffect, useState } from 'react';
import { projects, projectById } from '../../data/projects';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ProjectRow from './ProjectRow';
import HoverPreview from './HoverPreview';
import styles from './Work.module.css';

const PROJECT_HASH = /^#project-(.+)$/;

export default function Work() {
  // First project starts open, so the content is visible without any clicking.
  const [openIds, setOpenIds] = useState(() => new Set([projects[0].id]));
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
          <p>The product I build at Vaarso, three full-stack apps and a live client website, all with React front ends. Open one to see what I built and the stack behind it.</p>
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
