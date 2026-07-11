export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image: string;
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
  highlights?: string[];
}

const data: Project[] = [
  {
    title: 'Solar Energy Dashboard',
    subtitle: 'MERN Stack',
    image: '/images/projects/harvest.jpg',
    date: '2025-06-01',
    desc: 'Full-stack energy monitoring dashboard with real-time analytics and billing.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    featured: true,
    highlights: [
      'Built real-time data visualization with weather integration and anomaly detection.',
      'Implemented Stripe-based billing with automated invoices.',
      'Developed role-based dashboards for different user types.',
    ],
  },
  {
    title: 'Red-LifeStream',
    subtitle: 'Blood Inventory Management System',
    image: '/images/projects/nearestdollar.jpg',
    date: '2025-03-01',
    desc: 'Multi-role web platform connecting donors, hospitals, blood banks, and administrators.',
    tech: [
      'Laravel',
      'PHP',
      'MySQL',
      'Blade',
      'JavaScript',
      'RESTful MVC',
      'RBAC',
    ],
    featured: true,
    highlights: [
      'Co-built a multi-role platform with role-based access control.',
      'Contributed to blood inventory tracking, donation logging, and expiry checks.',
      'Implemented the blood request workflow between hospitals and blood banks.',
    ],
  },
  {
    title: 'Command-Line Travel Itinerary Planner',
    subtitle: 'AI-Powered CLI',
    image: '/images/projects/spacepotato.jpg',
    date: '2024-11-01',
    desc: 'OOP-based CLI application with OpenAI API integration for personalized travel planning.',
    tech: ['Python', 'OpenAI API', 'OOP'],
    highlights: [
      'Integrated OpenAI API to generate personalized travel itineraries.',
      'Implemented add, update, delete, and search features for destinations.',
      'Designed with object-oriented principles for maintainable CLI architecture.',
    ],
  },
  {
    title: 'Car Price Prediction System',
    subtitle: 'Machine Learning',
    image: '/images/projects/catdetector.jpg',
    date: '2024-08-01',
    desc: 'Machine learning model to predict car prices with an interactive web deployment.',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    highlights: [
      'Developed a prediction model with proper data preprocessing pipelines.',
      'Trained and evaluated models using Scikit-learn.',
      'Deployed as an interactive web application for real-time predictions.',
    ],
  },
  {
    title: 'Diabetes Prediction System',
    subtitle: 'Machine Learning + Flask',
    image: '/images/projects/catdetector.jpg',
    date: '2024-06-01',
    desc: 'Flask web application that predicts diabetes risk from patient medical data.',
    tech: ['Python', 'Flask', 'Scikit-learn'],
    highlights: [
      'Built a Flask-based web app with trained ML models for diabetes risk prediction.',
      'Applied preprocessing techniques for accurate model inputs.',
      'Designed an interface for entering patient medical data and viewing predictions.',
    ],
  },
  {
    title: 'Cafe Website',
    subtitle: 'Responsive Web Design',
    image: '/images/projects/nearestdollar.jpg',
    date: '2024-04-01',
    desc: 'Responsive website with modern UI/UX for a cafe business.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    highlights: [
      'Designed modern UI/UX layouts in Figma before development.',
      'Built a fully responsive website optimized for mobile and desktop.',
      'Delivered a polished front-end experience for a cafe business.',
    ],
  },
];

export default data;
