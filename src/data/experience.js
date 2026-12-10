// A point is plain text, or an array of text and { label, href } links (shown as clickable words, never bare URLs).
export const timeline = [
  {
    id: 'vaarso',
    period: 'Apr 2025 – Present',
    title: 'Software Developer (Full Stack)',
    org: 'Pstar Techno Solutions Pvt. Ltd. · Vaarso.ai · Vadodara',
    current: true,
    points: [
      'Work across the stack on Vaarso, the company’s AI-powered platform for wealth management, estate planning and a secure digital vault, built for families in India.',
      [
        'Build the public ',
        { label: 'website', href: 'https://vaarso.ai' },
        ' and the customer ',
        { label: 'web app', href: 'https://app.vaarso.ai' },
        ' in React and TypeScript: 25+ screens, including add/edit forms for 20 asset types.',
      ],
      'Develop 120+ REST endpoints in ASP.NET Core (.NET 8), Entity Framework Core and SQL Server, with live notifications over Server-Sent Events.',
      'Secure financial and identity data with deny-by-default authorisation, encryption with audit logs, and Razorpay payment verification.',
      'Write and maintain 3,300+ automated tests, and the GitHub Actions pipelines that run them before AWS deployment.',
    ],
    tags: ['React', 'TypeScript', '.NET 8', 'SQL Server', 'AWS', 'Fintech'],
  },
  {
    id: 'rishabh',
    period: 'Jan 2024 – Jun 2024',
    title: 'Full Stack Intern',
    org: 'Rishabh Software · Vadodara',
    points: [
      'Completed a project-based internship in MERN stack development.',
      'Built full-stack applications with MongoDB, Express.js, React and Node.js, on both the front end and the back end.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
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
