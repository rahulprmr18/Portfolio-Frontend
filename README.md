# Rahul Parmar — Portfolio

My personal portfolio, built from scratch with **React 18 + Vite**. Its only runtime dependencies are `react` and `react-dom`. There are no UI kits and no animation libraries: every interaction is plain components, hooks and CSS.

![Hero section](public/og-image.png)

## Things worth poking at

- **Live props in the hero.** The code card shows the hero as JSX, and its `theme`, `accent` and `motion` values are real buttons. They are wired to the same context the whole site uses, so clicking `accent` recolours everything. The colour change is smooth because `--accent` is a registered CSS `@property`.
- **Theme switch.** A circular reveal from the button you clicked, using the View Transitions API with `flushSync`. Browsers without it simply switch instantly.
- **Skill sticker board.** Draggable stickers with velocity-based tilt, *Shuffle* (seeded scatter) and *Tidy up* (flow layout). Layout maths lives in pure functions (`sections/Skills/layout.js`). Dragging writes CSS variables directly and commits to state on drop, so a drag never re-renders the board every frame. Stickers are buttons: arrow keys move them, Enter selects.
- **Project case studies.** Accordion rows animate with `grid-template-rows: 0fr → 1fr` (no height measuring) and are `inert` while closed. A screenshot trails the cursor on hover, and deep links such as `#project-lernify` open the matching project.
- **Timeline.** Its progress line uses a CSS scroll-driven animation (`animation-timeline: view()`), with no JavaScript.
- **Contact form.** Client validation mirrors the backend rules, and focus moves to the first invalid field. If the free-tier API is asleep, the form says so honestly after 4 seconds instead of spinning forever.

## Accessibility & performance

- Semantic landmarks, a skip link, one `h1`, a sensible heading order and visible focus styles everywhere.
- `prefers-reduced-motion` is respected on first visit, and the `motion` prop lets anyone switch animation off at any time.
- The custom cursor and floating preview only appear for mouse users with motion on. Touch users keep native scrolling.
- Saved theme and accent are applied by an inline script before first paint, so there is no flash of the wrong theme.
- One shared `IntersectionObserver` drives every scroll reveal. Pointer effects use `requestAnimationFrame` loops that sleep once settled.
- Images are WebP with explicit dimensions and lazy loading. The 404 page is code-split.
- SEO: meta description, Open Graph tags, JSON-LD `Person` schema and a `noscript` fallback with the essential links.

## Structure

```
src/
  context/      Preferences (theme · accent · motion) + View Transition theme switch
  hooks/        useInView, useActiveSection, useMagnetic, useMediaQuery, useLocalTime, useCopyToClipboard
  components/   Nav, Footer, Cursor, Preloader, Button, Reveal, Scribble, Marquee, Icon, ErrorBoundary…
  sections/     Hero, Work, Skills, Experience, Contact. Each owns its CSS Module.
  data/         All copy and content (profile, projects, skills, experience)
  lib/          API client + validation shared with the form
  styles/       Design tokens and base styles
```

To update content, edit the files in `src/data/`. No component changes are needed.

## Running it

```bash
npm install --include=dev   # --include=dev matters if NODE_ENV=production is set on your machine
npm run dev                 # http://localhost:3000
npm run build && npm run preview
npm run lint
```

The contact form posts to `http://localhost:5000` in development and to the Render backend in production. To use a different backend, set `VITE_API_URL` in a `.env` file.
