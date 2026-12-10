// A point is plain text, or an array of text and { label, href } links (shown as clickable words, never bare URLs).
export const timeline = [
  {
    id: 'vaarso',
    period: 'Apr 2025 – Present',
    title: 'Software Developer (Full Stack)',
    org: 'Pstar Techno Solutions Pvt. Ltd. · Vaarso.ai · Vadodara',
    current: true,
    points: [
      'Work across the stack on Vaarso, the company’s AI-powered platform for wealth management, estate planning and a secure digital vault, used by families across India.',
      [
        'Build and maintain the public ',
        { label: 'website', href: 'https://vaarso.ai' },
        ' and develop features in the customer ',
        { label: 'web app', href: 'https://app.vaarso.ai' },
        '.',
      ],
      'Build the backend APIs that power the product.',
    ],
    tags: ['React', 'Vite', 'Backend APIs', 'Fintech'],
  },
  {
    id: 'rishabh',
    period: 'Jan 2024 – Jun 2024',
    title: 'Full Stack Intern',
    org: 'Rishabh Software · Vadodara',
    points: [
      'Completed an intensive, project-based internship focused on MERN stack development.',
      'Built scalable applications hands-on with MongoDB, Express.js, React and Node.js, on both the front end and the back end.',
      'Strengthened my programming fundamentals in JavaScript and Java.',
      'Worked in a team setting, practising professional communication and collaboration.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Java'],
  },
  {
    id: 'degree',
    period: '2019 – 2023',
    title: 'B.E. Computer Engineering',
    org: 'Dr. Jivraj Mehta Institute of Technology (GTU) · Anand',
    highlight: 'CGPA 8.98',
    points: [
      'Coursework in data structures and algorithms, object-oriented programming, DBMS, operating systems and compiler design.',
    ],
    tags: ['DSA', 'OOP', 'DBMS', 'Operating Systems'],
  },
];

export const certifications = [
  { id: 'react', name: 'ReactJS', detail: 'A comprehensive course covering React fundamentals.' },
  { id: 'java', name: 'Java', detail: 'Online training in Java programming, from the basics up.' },
  { id: 'mysql', name: 'MySQL', detail: 'Relational database management systems and MySQL.' },
];
