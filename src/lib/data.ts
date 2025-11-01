import {
  Code,
  Layers,
  LayoutGrid,
  TrendingUp,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  LocateIcon,
  Smartphone,
  Server,
  Database,
  Palette,
  GitBranch,
} from 'lucide-react';

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    icon: Layers,
    title: 'Web Development',
    description: 'Building responsive, high-performance websites and full-stack applications using modern technologies like React, Next.js, and Node.js.',
  },
  {
    icon: LayoutGrid,
    title: 'UI/UX Design',
    description: 'Creating intuitive and elegant user interfaces with a focus on user experience, using tools like Tailwind CSS and Shadcn/UI for pixel-perfect designs.',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Developing scalable and efficient backend services and APIs to power web and mobile applications, with expertise in Express.js and database management.',
  },
  {
    icon: Briefcase,
    title: 'IT Consulting',
    description: 'Providing strategic guidance on technology stacks, application architecture, and development best practices to help businesses achieve their goals.',
  },
];

export const technologies = [
  { name: 'Next.js', icon: Code },
  { name: 'React.js', icon: Code },
  { name: 'TypeScript', icon: Code },
  { name: 'JavaScript', icon: Code },
  { name: 'HTML5', icon: Code },
  { name: 'CSS3', icon: Code },
  { name: 'Redux Toolkit', icon: Code },
  { name: 'Zustand', icon: Code },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'Firebase', icon: Database },
  { name: 'Tailwind CSS', icon: Palette },
  { name: 'Shadcn/UI', icon: Palette },
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: Github },
];

export const projects = [
  {
    title: 'RFID Attendance Management System',
    description: 'A comprehensive system for managing attendance using RFID technology. Features role-based dashboards for admins, institutions, and teachers, with real-time data synchronization and secure JWT authentication.',
    technologies: ['React.js', 'Zustand', 'Tailwind CSS', 'React Query', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/Shravan-dev-23/RFID-ATTENDANCE-MANAGEMENT-SYSTEM',
    liveDemoLink: 'https://rfid-attendance-management.netlify.app/',
    image: 'project-rfid',
  },
  {
    title: 'Vihar - Vehicle Rental Platform',
    description: 'A scalable, real-time vehicle rental platform inspired by apps like Ola and Uber. Features secure user authentication, real-time booking logic, and optimized state management using Firebase and Context API.',
    technologies: ['React.js', 'Tailwind CSS', 'Firebase Auth', 'Firestore', 'Context API'],
    githubLink: 'https://github.com/Shravan-dev-23/VIHAR---A-VEHICLE-RENTAL-PLATFORM',
    liveDemoLink: 'https://vihar-vehicle-rental.netlify.app/',
    image: 'project-vihar',
  },
  {
    title: 'Ticket Management Interface',
    description: 'A real-world ticketing platform developed for a robotics/IoT startup. The application features efficient state management with Zustand, real-time UI updates, and a robust dashboard for ticket tracking.',
    technologies: ['React.js', 'Tailwind CSS', 'Zustand', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/Shravan-dev-23/Ticket-Management',
    liveDemoLink: null,
    image: 'project-ticket',
  },
];

export const developmentProcess = [
    {
      step: '01',
      title: 'Planning & Strategy',
      description: 'We begin by understanding your vision, goals, and requirements to create a detailed project roadmap and strategic plan.',
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our team designs intuitive UI/UX mockups and interactive prototypes to visualize the end product and refine the user experience.',
    },
    {
      step: '03',
      title: 'Development & ament',
      description: 'Using agile methodologies, we build the application with clean, efficient code, ensuring scalability and performance.',
    },
    {
      step: '04',
      title: 'Testing & Quality Assurance',
      description: 'Rigorous testing is conducted at every stage to ensure the application is bug-free, secure, and meets the highest quality standards.',
    },
    {
        step: '05',
        title: 'Deployment & Launch',
        description: 'We handle the entire deployment process, ensuring a smooth launch on reliable platforms like Vercel or Netlify.',
    },
    {
        step: '06',
        title: 'Maintenance & Support',
        description: 'Our commitment continues post-launch with ongoing maintenance and support to ensure your application runs smoothly.',
    },
];

export const testimonials = [
    {
        quote: "Pure Developers transformed our vision into a stunning reality. Their professionalism and technical expertise are unmatched. The final product exceeded all our expectations.",
        name: "John Doe",
        company: "Innovate Inc."
    },
    {
        quote: "Working with this team was a breeze. They are organized, communicate effectively, and delivered a high-quality application on time and within budget.",
        name: "Jane Smith",
        company: "Solutions Co."
    },
    {
        quote: "The attention to detail and commitment to quality is what sets Pure Developers apart. We couldn't be happier with our new website.",
        name: "Sam Wilson",
        company: "Creative Minds"
    }
];

export const socialLinks = {
  github: 'https://github.com/Shravan-dev-23',
  linkedin: 'https://www.linkedin.com/in/shravankumar-muchchandi-0222a2237',
  email: 'shravankumarmuchchandi@gmail.com',
  location: 'Bengaluru, India',
};

export const contactInfo = [
    { icon: Mail, text: socialLinks.email, href: `mailto:${socialLinks.email}` },
    { icon: LocateIcon, text: socialLinks.location },
]
