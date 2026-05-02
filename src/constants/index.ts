import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Mobile App Developer",
    icon: mobile,
  },
  {
    title: "Software Developer",
    icon: backend,
  },
  {
    title: "Advertising Image Creator",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "Full Stack Web Developer",
    companyName: "Simplon Academy",
    icon: starbucks,
    iconBg: "#383E56",
    date: " 4 months",
    points: [
      "During this period, I learned a lot about web development, including both front-end and back-end technologies. I worked with React for front-end development and Laravel for back-end development. The training lasted 4 months.",
      "We also learned how to present our projects effectively, communicate with others, and collaborate as a team. In addition, we were introduced to important tools such as XAMPP, Composer, GitHub, APIs, and Netlify.",
      "We developed strong communication skills and learned how to work efficiently within a team. Honestly, this period was a great experience, especially in terms of learning and personal growth.",
      
    ],
  },
  {
    title: "Experience in Android App Development",
    companyName: "google play",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "2026",
    points: [
      "I have worked on several Android applications and learned mostly on my own. Whenever I faced a problem, I worked through it and found solutions. After a long period of learning and practice, I was able to develop an application that solves a real problem and publish it on Google Play Store.",
      
    ],
  },
  {
    title: "Desktop Application Development",
    companyName: "SoftAtlas",
    icon: shopify,
    iconBg: "#383E56",
    date: "",
    points: [
      "I have developed several free desktop applications with simple user interfaces that solve problems for users. All of them are available on my website: appsoftatlas.netlify.app",
      
    ],
  },
  {
    title: "Marketing",
    companyName: "",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "",
    points: [
      "I have learned several skills, including how to التعامل مع العملاء (deal with clients) and create advertising visuals. Recently, I have mastered creating professional and distinctive AI-generated video ads.",
      
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "E-commerce Website",
    description:
      "This is a website with a beautiful interface dedicated to selling women’s clothing. What makes it unique is that it is connected to a server that publishes images instantly.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/appabdoai/forsa-deals-hub.git",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
