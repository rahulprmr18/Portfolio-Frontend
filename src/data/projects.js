import bookMyMealImg from '../assets/img/bookmymeal.webp';
import lernifyImg from '../assets/img/lernify.webp';
import interviewImg from '../assets/img/interview-scheduler.webp';

export const projects = [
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
      'Custom booking flows for both employees and non-employees.',
      'Settings to disable future booking dates, manage cancellations and configure automated notifications.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS'],
    image: bookMyMealImg,
    imageSize: { width: 1400, height: 933 },
    imageAlt:
      'BookMyMeal admin calendar on a laptop, showing lunch and dinner bookings colour-coded by employee type.',
    links: { code: 'https://github.com/rahulprmr18/BookMyMeal' },
  },
  {
    id: 'lernify',
    title: 'Lernify',
    subtitle: 'E-learning Platform',
    kind: 'Web platform',
    tint: 'var(--sticker-mint)',
    summary:
      'A full-stack e-learning platform for students and instructors, with authentication, course management and an intuitive interface.',
    contributions: [
      'Built user authentication and course management end to end on the MERN stack.',
      'Designed and optimised RESTful APIs for efficient data flow between the React front end and the Express back end.',
      'A responsive React UI tailored to both students and instructors.',
      'Scalable data storage with MongoDB.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST'],
    image: lernifyImg,
    imageSize: { width: 1400, height: 1123 },
    imageAlt: 'Lernify landing page on a tablet, with a hero section and student testimonial cards.',
    links: { code: 'https://github.com/rahulprmr18/Lernify-backend' },
  },
  {
    id: 'interview-scheduler',
    title: 'Interview Scheduler',
    subtitle: 'HR Calendar',
    kind: 'Productivity tool',
    tint: 'var(--sticker-butter)',
    summary:
      'A calendar-based tool that lets HR teams plan and manage interview slots without double-booking anyone.',
    contributions: [
      'Calendar interface with month, week, day and agenda views for planning interview slots.',
      'Full CRUD for interview slots.',
      'Conflict prevention, so two interviews can never overlap.',
      'Support for multiple HR logins.',
    ],
    stack: ['React', 'Node.js', 'HTML', 'CSS'],
    image: interviewImg,
    imageSize: { width: 1400, height: 1209 },
    imageAlt: 'Interview Scheduler week view on a desktop monitor, with a booked interview slot on Tuesday.',
    links: { code: 'https://github.com/rahulprmr18/mern-interview-scheduler' },
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));
