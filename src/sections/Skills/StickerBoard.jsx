import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { skillCategories } from '../../data/skills';
import { useFinePointer } from '../../hooks/useMediaQuery';
import { clamp, scatterLayout, tidyLayout } from './layout';
import styles from './Skills.module.css';

const tintFor = Object.fromEntries(skillCategories.map((c) => [c.id, c.tint]));
const NUDGE = 16;

/**
 * A board of skill "stickers".
 * - Layout is computed from measured sticker sizes (pure helpers in ./layout).
 * - Dragging writes CSS variables straight to the DOM and commits to state on drop,
 *   so a drag never re-renders the board every frame.
 * - Stickers are real buttons: click/Enter selects; arrow keys nudge.
 */
export default function StickerBoard({ skills, filter, selectedId, onSelect, mode, seed }) {
  const boardRef = useRef(null);
  const stickerRefs = useRef(new Map());
  const dragRef = useRef(null);
  const suppressClick = useRef(false);
  const fine = useFinePointer();

  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [positions, setPositions] = useState(null);
  const [order, setOrder] = useState(() => skills.map((s) => s.id));
  const [fontsReady, setFontsReady] = useState(false);

  // Straight in the tidy grid; only a scattered board gets a gentle, deterministic tilt.
  const rotations = useMemo(
    () => Object.fromEntries(skills.map((s, i) => [s.id, mode === 'scatter' ? ((i * 47) % 13) - 6 : 0])),
    [skills, mode],
  );

  useEffect(() => {
    let alive = true;
    (document.fonts?.ready ?? Promise.resolve()).then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(boardRef.current);
    return () => observer.disconnect();
  }, []);

  // (Re)compute positions whenever the layout mode, seed, width or fonts change.
  useLayoutEffect(() => {
    if (!width) return;
    const items = skills.map((s) => {
      const el = stickerRefs.current.get(s.id);
      return { id: s.id, w: el?.offsetWidth ?? 120, h: el?.offsetHeight ?? 48 };
    });

    const narrow = width < 640;
    const baseHeight = narrow ? 0 : Math.round(clamp(width * 0.62, 440, 600));
    const tidy = tidyLayout(items, width, { pad: narrow ? 16 : 28, gap: narrow ? 10 : 14 });

    if (mode === 'tidy' || (narrow && mode === 'auto')) {
      const boardHeight = Math.max(baseHeight, tidy.height);
      const offsetY = (boardHeight - tidy.height) / 2;
      const next = {};
      for (const [id, p] of Object.entries(tidy.positions)) next[id] = { x: p.x, y: p.y + offsetY };
      setHeight(boardHeight);
      setPositions(next);
    } else {
      const boardHeight = Math.max(baseHeight, Math.round(tidy.height * 1.5));
      setHeight(boardHeight);
      setPositions(scatterLayout(items, width, boardHeight, seed));
    }
  }, [skills, width, mode, seed, fontsReady]);

  const bringToFront = useCallback((id) => {
    setOrder((prev) => [...prev.filter((x) => x !== id), id]);
  }, []);

  // ---------- Pointer dragging ----------
  const onPointerDown = (event, id) => {
    if (event.button !== 0 || !positions) return;
    // Touch keeps scrolling the page; dragging is a mouse/pen nicety.
    if (event.pointerType === 'touch') return;
    const el = event.currentTarget;
    dragRef.current = {
      id,
      el,
      startX: event.clientX,
      startY: event.clientY,
      originX: positions[id].x,
      originY: positions[id].y,
      x: positions[id].x,
      y: positions[id].y,
      lastX: event.clientX,
      moved: false,
    };
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      drag.moved = true;
      drag.el.dataset.dragging = 'true';
      bringToFront(drag.id);
    }
    drag.x = clamp(drag.originX + dx, 0, width - drag.el.offsetWidth);
    drag.y = clamp(drag.originY + dy, 0, height - drag.el.offsetHeight);
    // Tilt with horizontal speed, like holding a sticker by one corner (smoothed).
    const rawTilt = clamp((event.clientX - drag.lastX) * 1.6, -20, 20);
    drag.tilt = (drag.tilt ?? 0) * 0.75 + rawTilt * 0.25;
    drag.lastX = event.clientX;
    drag.el.style.setProperty('--x', `${drag.x}px`);
    drag.el.style.setProperty('--y', `${drag.y}px`);
    drag.el.style.setProperty('--tilt', `${drag.tilt.toFixed(2)}deg`);
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    if (!drag.moved) return;
    drag.el.dataset.dragging = 'false';
    drag.el.style.setProperty('--tilt', '0deg');
    suppressClick.current = true;
    setPositions((prev) => ({ ...prev, [drag.id]: { x: drag.x, y: drag.y } }));
  };

  const onClick = (id) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    onSelect(id);
    bringToFront(id);
  };

  // ---------- Keyboard nudging ----------
  const onKeyDown = (event, id) => {
    const deltas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const delta = deltas[event.key];
    if (!delta || !positions) return;
    event.preventDefault();
    const el = stickerRefs.current.get(id);
    const step = event.shiftKey ? NUDGE * 3 : NUDGE;
    setPositions((prev) => ({
      ...prev,
      [id]: {
        x: clamp(prev[id].x + delta[0] * step, 0, width - el.offsetWidth),
        y: clamp(prev[id].y + delta[1] * step, 0, height - el.offsetHeight),
      },
    }));
    bringToFront(id);
  };

  return (
    <div
      ref={boardRef}
      className={styles.board}
      style={{ height: height || undefined }}
      data-ready={positions ? 'true' : 'false'}
    >
      <ul role="list" className={styles.stickers} aria-label="Skills. Select one for details; use arrow keys to move it.">
        {skills.map((skill, i) => {
          const pos = positions?.[skill.id] ?? { x: 0, y: 0 };
          const dimmed = filter !== 'all' && skill.category !== filter;
          return (
            <li key={skill.id} className={styles.stickerItem} style={{ zIndex: order.indexOf(skill.id) + 1 }}>
              <button
                ref={(el) => (el ? stickerRefs.current.set(skill.id, el) : stickerRefs.current.delete(skill.id))}
                type="button"
                className={`${styles.sticker} ${styles[`size-${skill.size}`]}`}
                style={{
                  '--x': `${pos.x}px`,
                  '--y': `${pos.y}px`,
                  '--r': `${rotations[skill.id]}deg`,
                  '--tint': tintFor[skill.category],
                  '--stagger': `${i * 25}ms`,
                }}
                aria-pressed={selectedId === skill.id}
                data-dimmed={dimmed ? 'true' : 'false'}
                data-cursor={fine ? 'Drag' : undefined}
                onPointerDown={(e) => onPointerDown(e, skill.id)}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClick={() => onClick(skill.id)}
                onKeyDown={(e) => onKeyDown(e, skill.id)}
              >
                <span className={styles.glyph} aria-hidden="true">
                  {skill.glyph}
                </span>
                {skill.name}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
