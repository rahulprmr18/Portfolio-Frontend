import vaarsoImg from '../assets/img/vaarso.webp';
import vaarsoAppImg from '../assets/img/vaarso-app.webp';
import learnifyImg from '../assets/img/learnify.webp';
import paneldayImg from '../assets/img/panelday.webp';
import bookMyMealImg from '../assets/img/bookmymeal.webp';
import mechCurveImg from '../assets/img/mechcurve.webp';
import findocImg from '../assets/img/findoc.webp';

const VAARSO_NOTE = 'Code is private: this is my employer’s product.';

// Order is display order. Ids stay stable: Skills and old deep links (#project-lernify) point at them.
// `featured` rows start open and carry a "Current role" badge; `shortTitle` names a project in Skills.
export const projects = [
  {
    id: 'vaarso',
    title: 'Vaarso',
    shortTitle: 'Vaarso website',
    subtitle: 'Company Website',
    kind: 'Company website',
    featured: true,
    tint: 'var(--sticker-rose)',
    summary:
      'The public website of Vaarso, the product I work on as a Software Developer at Pstar Techno Solutions Pvt. Ltd. It introduces the AI-powered platform for wealth management, estate planning and a secure digital vault, and is where families start their free trial.',
    contributions: [
      'Build and maintain the public website with React and Vite.',
      'It explains the product to families and leads them to sign up for a free trial in the web app.',
    ],
    stack: ['React', 'Vite'],
    image: vaarsoImg,
    imageSize: { width: 1400, height: 1050 },
    imageAlt: 'Vaarso website: the headline "Your legacy, secured. Your family, prepared." above a preview of the app dashboard.',
    links: {
      live: 'https://vaarso.ai',
      liveLabel: 'Visit website',
      repos: [],
      note: VAARSO_NOTE,
    },
  },
  {
    id: 'vaarso-app',
    title: 'Vaarso',
    shortTitle: 'Vaarso web app',
    subtitle: 'Customer Web App',
    kind: 'Company web app',
    featured: true,
    tint: 'var(--sticker-rose)',
    summary:
      'The product itself: an AI-powered platform where families bring their physical, financial and digital assets together, plan their estate and keep documents in a secure digital vault.',
    contributions: [
      'Build 25+ screens in React 19 and TypeScript, including add/edit forms for 20 asset types, responsive from phone to wide screens.',
      'Develop 120+ REST endpoints in ASP.NET Core (.NET 8), Entity Framework Core and SQL Server, using MediatR (CQRS).',
      'Secure financial data: OTP and Google sign-in with JWT, deny-by-default authorisation, encrypted credentials with audit logs, and Razorpay signature checks.',
      'Implement banking-standard calculations (RD maturity, EMI-based loan tenure, net-worth history) and scheduled jobs for accruals and snapshots.',
      'Write and maintain 3,300+ automated tests (xUnit, Vitest) and GitHub Actions pipelines for tests, audits and secret scans.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'ASP.NET Core', 'SQL Server', 'AWS'],
    image: vaarsoAppImg,
    imageSize: { width: 1400, height: 1050 },
    imageAlt: 'Vaarso web app sign-in page: the Vaarso tree logo above email and password fields, with Sign in and Sign up buttons.',
    links: {
      live: 'https://app.vaarso.ai',
      liveLabel: 'Open web app',
      repos: [],
      note: `${VAARSO_NOTE} The app is behind a sign-in, so the picture shows its sign-in page.`,
    },
  },
  {
    id: 'findoc-copilot',
    title: 'FinDoc Copilot',
    subtitle: 'AI Assistant for Financial PDFs',
    kind: 'AI web app',
    tint: 'var(--sticker-mint)',
    summary:
      'Upload payslips, loan letters, bank statements and insurance policies, then ask questions in plain English. Every answer cites the page it came from, the maths runs in code rather than in the model, and a dashboard sums up the money across all your documents.',
    contributions: [
      'Retrieval-augmented answers with page citations: hybrid search (pgvector similarity plus Postgres full-text, merged by reciprocal rank fusion), streamed to the browser over Server-Sent Events.',
      'The model calls deterministic Python tools for EMIs, maturity dates and totals instead of doing the maths itself, and extracts schema-validated JSON for each document type, retrying when validation fails.',
      'A provider router (Gemini, Groq, local Ollama) with automatic fallback and complexity-based routing, logging tokens, latency and model for every call, plus a 30-question eval suite that compares two models.',
      'Prompt-injection guards for text inside uploaded PDFs, personal data masked before storage, email-verified accounts and rate limits; 178 automated tests, running at ₹0 on Render, Supabase and Cloudflare Workers AI.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini', 'Groq', 'Docker'],
    image: findocImg,
    imageSize: { width: 1172, height: 879 },
    imageAlt:
      'FinDoc Copilot chat: an EMI answer with a page citation and the calculate_emi tool receipt, beside an Inspector panel tracing guardrails, routing, retrieval, generation and verification.',
    links: {
      live: 'https://findoc-copilot-e18u.onrender.com',
      repos: [{ label: 'Code on GitHub', url: 'https://github.com/rahulprmr18/findoc-copilot' }],
      note: 'Runs on free hosting: the first visit after 15 idle minutes takes about a minute to wake up.',
    },
  },
  {
    id: 'mechcurve',
    title: 'MechCurve',
    subtitle: 'Engineering Company Website',
    kind: 'Client website',
    tint: 'var(--sticker-sky)',
    summary:
      'The live website for MechCurve, a mechanical design engineering and SolidWorks training company, built to bring in enquiries from search.',
    contributions: [
      'A multi-page site with services, training programmes, careers, a blog and FAQs, driven from typed content files so new pages need no new code.',
      'Built for search: every route is prerendered to static HTML with its own title, meta tags and structured data, plus a sitemap and generated social images for blog posts.',
      'Contact form proxied through a Vercel serverless function to Google Sheets via Apps Script, so enquiries still arrive on networks that block Google scripts, plus a WhatsApp chat button.',
      'Smooth scrolling and Framer Motion reveals that pause offscreen, a WebP image pipeline and self-hosted fonts to keep it fast.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'SCSS', 'Tailwind CSS', 'Framer Motion', 'Vercel Functions', 'Google Apps Script'],
    image: mechCurveImg,
    imageSize: { width: 1400, height: 1050 },
    imageAlt:
      'MechCurve home page: a dark blueprint-style hero about mechanical design services, with a panel of industries served.',
    links: {
      live: 'https://mechcurve.com',
      repos: [{ label: 'Code on GitHub', url: 'https://github.com/rkparmar1810-web/MechCurve' }],
    },
  },
  {
    id: 'lernify',
    title: 'Learnify',
    subtitle: 'E-learning Platform',
    kind: 'Web platform',
    tint: 'var(--sticker-mint)',
    summary:
      'A full-stack learning platform with bite-sized video courses, saved progress, shareable certificates and an admin studio with analytics.',
    contributions: [
      'Course catalogue with search and filters kept in the URL, free preview lessons, and a video player for uploads and YouTube links that saves progress per lesson.',
      'Email sign-up with a 6-digit verification code, password reset, and public certificates with one-click Add to LinkedIn.',
      'Admin studio: KPIs and growth charts, course editing, and video uploads straight from the browser to cloud storage, past serverless size limits.',
      'Strict TypeScript, TanStack Query with optimistic updates, lazy-loaded routes, light and dark mode, and a custom editorial design.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Node.js', 'Express', 'MongoDB', 'Vercel Blob'],
    image: learnifyImg,
    imageSize: { width: 1400, height: 1050 },
    imageAlt: 'Learnify home page: a serif headline about learning a new technology, with poster-style course covers.',
    links: {
      live: 'https://learnify-frontend-mu.vercel.app',
      repos: [
        { label: 'Frontend repo', url: 'https://github.com/rahulprmr18/Learnify-frontend' },
        { label: 'Backend repo', url: 'https://github.com/rahulprmr18/Lernify-backend' },
      ],
    },
  },
  {
    id: 'bookmymeal',
    title: 'BookMyMeal',
    subtitle: 'Admin Panel',
    kind: 'Admin dashboard',
    tint: 'var(--sticker-lilac)',
    summary:
      'An admin panel for a meal-booking system, built around a calendar that shows categorised booking counts at a glance.',
    contributions: [
      'Designed and built the admin panel: user management, the booking system and system settings.',
      'Calendar views that group bookings by type (employees, non-employees, custom) so admins can track them quickly.',
      'Custom booking flows for both employees and non-employees, with Formik and Yup validation.',
      'Settings to disable future booking dates, manage cancellations and send automated email notifications.',
    ],
    stack: ['React', 'Redux Toolkit', 'Material UI', 'React Big Calendar', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: bookMyMealImg,
    imageSize: { width: 1400, height: 933 },
    imageAlt:
      'BookMyMeal admin calendar on a laptop, showing lunch and dinner bookings colour-coded by employee type.',
    links: {
      live: 'https://bookmymeal-frontend.vercel.app',
      repos: [{ label: 'Code on GitHub', url: 'https://github.com/rahulprmr18/BookMyMeal' }],
    },
  },
  {
    id: 'interview-scheduler',
    title: 'Panelday',
    subtitle: 'Interview Scheduler',
    kind: 'Productivity tool',
    tint: 'var(--sticker-butter)',
    summary:
      'Interview scheduling for hiring teams, designed like a train station: a drag-and-drop timetable, a live departures board and booking links for candidates.',
    contributions: [
      'A week calendar built from scratch: drag to create, move and resize interviews with 15-minute snapping, overlap layout and optimistic updates that roll back on conflict.',
      'Double-booking protection for every interviewer and candidate, checked live in the form and again on the server, plus a slot finder for the whole panel.',
      'Public booking links that show candidates only free times in their own timezone, and re-check the slot on confirm.',
      'Split-flap departures board, scorecards, insights, command palette and keyboard shortcuts, on a Zod-validated Express API with JWT auth.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Node.js', 'Express', 'MongoDB', 'Zod'],
    image: paneldayImg,
    imageSize: { width: 1400, height: 1050 },
    imageAlt: 'Panelday landing page: the headline "Interviews that run on time" above a split-flap departures board of interviews.',
    links: {
      live: 'https://panelday.vercel.app',
      repos: [
        { label: 'Frontend repo', url: 'https://github.com/rahulprmr18/Interview_Schedular_Frontend' },
        { label: 'Backend repo', url: 'https://github.com/rahulprmr18/Interview_Schedular_Backend' },
      ],
    },
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));
