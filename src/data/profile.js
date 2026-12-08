// Single source of truth for every piece of content on the site.
// Update text here — components only handle layout.

const base = import.meta.env.BASE_URL;

export const profile = {
    name: 'Tamanna Mishra',
    firstName: 'Tamanna',
    initials: 'TM',
    role: 'Frontend Developer',
    headline: 'I build fast, responsive React interfaces that feel effortless to use.',
    summary:
        'Frontend developer with a 6-month React internship, 4 client websites live in production, and a mathematics background that shapes how I break down problems. I care about clean components, accessible UI, and shipping work people actually use.',
    seeking: 'Entry-level Frontend, React Native or Software Developer roles',
    availability: 'Available to join immediately',
    location: 'Bengaluru, Karnataka, India',
    openTo: 'Based in Bengaluru · Ready to start now',
    email: 'mishratamanna210@gmail.com',
    phone: '+91 92448 56954',
    whatsapp: '919244856954',
    github: 'https://github.com/tamann-wq',
    githubHandle: 'tamann-wq',
    // Add your LinkedIn URL here — recruiters look for it first. It appears automatically once set.
    linkedin: '',
    portrait: `${base}img/Tamanna.jpeg`,
    resume: `${base}img/Tamanna_Mishra_Resume.pdf`,
};

export const stats = [
    { value: '6 mo', label: 'React internship' },
    { value: '4', label: 'Client sites live' },
    { value: '4', label: 'Full projects built' },
    { value: 'MCA', label: 'Pursuing · 2028' },
];

export const coreStack = ['React.js', 'JavaScript', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'React Native', 'REST APIs'];

export const skillGroups = [
    { title: 'Frontend', icon: 'code', featured: true, skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'] },
    { title: 'Mobile', icon: 'mobile', skills: ['React Native', 'Expo', 'Android'] },
    { title: 'Backend & APIs', icon: 'layers', skills: ['Node.js', 'Express.js', 'FastAPI', 'Python', 'REST APIs', 'JWT', 'OAuth 2.0'] },
    { title: 'Data & Cloud', icon: 'database', skills: ['MongoDB', 'DynamoDB', 'Firebase', 'Firestore', 'AWS Cognito'] },
    { title: 'Tools & Workflow', icon: 'git', skills: ['Git', 'GitHub Actions', 'CI/CD', 'Docker', 'Postman', 'Figma', 'VS Code'] },
    { title: 'Foundations', icon: 'brain', skills: ['DSA', 'OOP', 'State management', 'Authentication', 'SDLC'] },
];

export const experience = [
    {
        role: 'Frontend Developer Intern',
        company: 'Code Fusion Infotech',
        type: 'Internship',
        location: 'Bilaspur, Chhattisgarh',
        period: 'Apr 2026 – Oct 2026',
        points: [
            'Built and updated React user-interface components using JavaScript, HTML and CSS.',
            'Implemented responsive page layouts that work across mobile, tablet and desktop.',
            'Debugged UI issues and improved frontend functionality alongside the development team.',
        ],
        stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
        role: 'Independent Software Developer',
        company: 'Self-directed projects',
        type: 'Projects',
        location: 'Remote',
        period: 'Ongoing',
        points: [
            'Built and iterated on web and mobile applications end to end.',
            'Practised API integration, authentication, database connectivity and testing.',
            'Set up containerisation with Docker and CI/CD pipelines with GitHub Actions.',
        ],
        stack: ['React', 'React Native', 'FastAPI', 'Docker', 'GitHub Actions'],
    },
];

export const projects = [
    {
        title: 'Nyota',
        tagline: 'Event & family management app',
        description:
            'A cross-platform app for creating family events and managing guests, vendors, tasks and shared memories — backed by a FastAPI service with secure sign-in.',
        highlights: [
            'REST API endpoints built with FastAPI',
            'DynamoDB storage + AWS Cognito authentication',
            'Automated tests, Docker and GitHub Actions CI/CD',
        ],
        icon: 'calendar',
        accent: '#a78bfa',
        stack: ['React Native', 'Expo', 'FastAPI', 'AWS Cognito', 'DynamoDB', 'Docker'],
    },
    {
        title: 'Full-Stack E-Commerce',
        tagline: 'MERN storefront',
        description:
            'A complete shopping experience with product listings, cart flows and protected user accounts, with global state handled in Redux.',
        highlights: ['JWT-based authentication', 'Redux for cart and app state', 'Node/Express REST API on MongoDB'],
        icon: 'bag',
        accent: '#f0abfc',
        stack: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    },
    {
        title: 'Cross-Platform Mobile App',
        tagline: 'React Native + Firebase',
        description:
            'A connected mobile app integrating Firebase and REST APIs, with real-time Firestore data, push notifications and deep linking.',
        highlights: ['Real-time data with Firestore', 'Push notifications', 'Deep linking into app screens'],
        icon: 'mobile',
        accent: '#67e8f9',
        stack: ['React Native', 'Expo', 'Firebase', 'Firestore', 'REST APIs'],
    },
    {
        title: 'Portfolio & Blog Platform',
        tagline: 'Next.js + TypeScript',
        description:
            'A typed, content-focused platform using both server-side and static rendering for speed and SEO, deployed on Vercel.',
        highlights: ['SSR + static generation', 'Fully typed with TypeScript', 'Deployed on Vercel'],
        icon: 'book',
        accent: '#86efac',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    },
];

export const liveSites = [
    { title: 'Rashmi Neuro Hospital', category: 'Healthcare', description: 'Neurology & neurosurgery hospital website.', url: 'http://www.rashmineurohospital.in/' },
    { title: 'Gajmohini Parisar', category: 'Real estate', description: 'Residential property & home discovery site.', url: 'https://gajmohiniparisar.in/' },
    { title: 'Atharv Child & Eye Hospital', category: 'Healthcare', description: 'Pediatric and eye-care services website.', url: 'http://www.atharvhospital.co.in/' },
    { title: 'Shivam Motors', category: 'Automotive', description: 'Automotive dealership website.', url: 'https://www.shivammotors.co.in/' },
];

export const education = [
    { degree: 'Master of Computer Applications (MCA)', school: 'Integral University', detail: 'Computer Science', period: 'Expected 2028' },
    { degree: 'B.Sc. Mathematics', school: 'Prof. Rajendra Singh (Rajju Bhaiya) University', detail: 'Analytical & logical foundation', period: '2026' },
];

export const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];
