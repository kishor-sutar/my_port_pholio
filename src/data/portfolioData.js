

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
    { id: "resume", label: "Resume", isResume: true },
];

export const information = {
  name: "Kishor Sutar",
  domain: "MERN Stack Developer & Backend Developer",
  summary: `Computer Engineering student focused on building production-grade systems, not college-level demos.
Full-stack developer skilled in JavaScript, ReactJS, Node.js, Express.js, MongoDB, and REST APIs.
Currently architecting scalable backend systems with JWT auth, caching, deterministic scoring engines, and clean layered design.
Strong interest in AI, Web3, data systems, and building SaaS products with real-world constraints.
Obsessed with clean architecture, performance, and turning ideas into deployable, revenue-capable products.`,
  contact: {
    location: "Pune, India",
    phone: "+91 9579378062",
    links: [
      { name: "Mail", url: "mailto:kisorsutar552003@gmail.com", icon: "Mail" },
      { name: "Linkedin", url: "https://www.linkedin.com/in/kishor-sutar-426974302/", icon: "Linkedin" },
      { name: "Github", url: "https://github.com/kishor-sutar/", icon: "Github" },
      { name: "LeetCode", url: "https://leetcode.com/u/kishorsutar552003/", icon: "Code" }
    ]
  },
}

export const about = {
  paragraph: `I’m Kishor Sutar, a Computer Engineering student and full-stack developer focused on building production-grade systems, not just academic projects. I’ve architected scalable backends with JWT authentication, OTP flows, caching layers, and deterministic scoring engines, and built modern React applications with clean, component-driven UI using TailwindCSS.

My work includes structured microservice design (Auth + News services), a deterministic AI-based property recommendation engine, and real-world SaaS concepts like an Image Engine (Cloudinary-style replacement) built with disk-based storage and concurrency control.

I specialize in JavaScript, ReactJS, React Native, Node.js, Express.js, MongoDB, REST APIs, and system design fundamentals, with a strong focus on clean architecture, performance, and reliability.

Beyond web development, I actively explore AI systems, Web3, data engineering concepts, and production-oriented backend patterns`
};

export const skills = {
  languages: [
    "Java",
    "JavaScript",
    "TypeScript",
    "SQL",
    "Python",
    "HTML/CSS"
  ],

  databases: [
    "MySQL",
    "MongoDB"
  ],
  frontend: [
    "React",
    "React Native",
    "Tailwind CSS",
    "shadcn/ui",
    "Bootstrap"
  ],

  backend: [
  "Node.js",
  "Express.js",
  "JWT Authentication (Access + Refresh Tokens)",
  "OTP-based Auth Flows",
  "MongoDB (Schema Design + Indexing + Uniqueness Enforcement)",
  "REST API Design",
  "Microservice Architecture (Auth + News Service)",
  "Deterministic Scoring Engines",
  "Caching Strategies (TTL + DB Fallback)",
  "Concurrency & I/O Control"
],


  tools: [
    "Git",
    "Postman",
    "OAuth 2.0",
    "Payment Integration"
  ]
}

export const education = [
  {
    degree: "Bachelor of Computer Engineering",
    institution: "Indira College of Engineering and Management, Pune",
    field: "Computer Engineering",
    year: "2022 – 2026",
    score: "CGPA: 7.80/10",
    skills: [
      "Web Development",
      "Data Structures",
      "Database Management",
      "Javascript",
      "Software Engineering"
    ],
    description:
      "Relevant coursework includes Data Structures and Algorithms, Object Oriented Programming, Web Development, and Database Management Systems."
  },
  {
    degree: "12th Grade",
    institution: "Mudhoji High School and junior college Phaltan ",
    field: "Science",
    year: "2019 – 2021",
    score: "72.80%",
    skills: ["Physics", "Chemistry", "Mathematics", "Biology"],
  },
  {
    degree: "10th Grade",
    institution: "Udmai vidyalaya gholapwadi",
    field: "General Education",
    year: "2018 – 2019",
    score: "84.20%",
    skills: ["Mathematics", "Science", "English", "Social Studies"],
    description:
      "Completed secondary education with strong academic performance and foundational concepts."
  }
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "Prodigy infotech",
    location: "Remote",
    period: "Jan 2025 – Mar 2025",
    skills: [
      "HTML",
      "JavaScript",
      "REST API Integration",
      "Performance Optimization",
      "Debugging",

    ],
    responsibilities: [
      "Developed mobile app features using React Native",
      "Integrated REST APIs for real-time health data",
      "Improved app performance through debugging and optimization",
      "Collaborated with team to deliver production-ready mobile modules"
    ]
  },

];

export const projects = [
  {
    title: "BookMyShow Backend Clone",
    techStack: ["Spring Boot", "MySQL", "OAuth 2.0", "Spring Security", "JPA"],
    description:
      "Backend system with 15+ REST APIs for movie booking, authentication, seat selection, and role-based access control.",
    features: [
      "User & Admin authentication with OAuth 2.0",
      "Movie, show, and seat management",
      "Optimized database design with 8+ tables",
      "High-performance booking flow"
    ],
    year: "2025",
    github: "https://github.com/karan-hub/Book-my-show-Backend.git"
  },

  {
    title: "HomeDoctor – AI Health Assistant",
    techStack: ["Java", "Spring AI", "GenAI", "REST APIs", "Microservices Architecture"],
    description:
      "An AI-powered health assistant capable of analyzing symptoms, predicting diseases, and generating personalized Ayurvedic remedies.",
    features: [
      "NLP-powered symptom analysis",
      "Multilingual voice input",
      "Microservices Architecture",
      "Daily health tips & emergency support",
      "85% accuracy in disease prediction"
    ],
    year: "2025",
    github: "https://github.com/karan-hub/User-Service-Microservice-.git"
  },

  {
    title: "E-Commerce Website for Clothing Store",
    techStack: ["React", "Tailwind CSS", "REST APIs", "Razorpay"],
    description:
      "A fast, modern e-commerce website deployed for a local clothing shop with real customers.",
    features: [
      "Product listing, cart, and checkout",
      "Razorpay online payment integration",
      "Mobile-responsive UI",
      "Admin panel for inventory management"
    ],
    year: "2025",
    github: "https://fabric-fold-cloth-store-kkf9.vercel.app/"
  },

  {
    title: "React Native Fitness Tracker App",
    techStack: ["React Native", "Expo", "JavaScript", "Firebase"],
    description:
      "A cross-platform fitness tracking app that allows users to monitor workouts, steps, and calorie burn.",
    features: [
      "Real-time activity tracking",
      "User authentication",
      "Cloud data sync with Firebase",
      "Clean & modern mobile UI"
    ],
    year: "2025",
    github: "https://github.com/karan-hub/fitness-tracker"
  },

  {
    title: "Portfolio Website",
    techStack: ["React", "Tailwind CSS", "shadcn/ui"],
    description:
      "A personal portfolio built to showcase skills, experience, and projects with a clean, modern interface.",
    features: [
      "Fully responsive layout",
      "Dynamic data components",
      "Smooth animations & modern UI",
      "SEO-friendly structure"
    ],
    year: "2025",
    github: "https://github.com/karan-hub/portfolio"
  },

  {
    title: "React Native Movie App",
    techStack: ["React Native", "Expo", "TMDB API", "TypeScript"],
    description:
      "A modern movie browsing application with real-time data fetched from the TMDB API, designed for a smooth mobile experience.",
    features: [
      "Movie search & trending movie list",
      "Detailed movie pages with cast & ratings",
      "API-powered dynamic content",
      "Clean UI with fast performance"
    ],
    year: "2025",
    github: "https://github.com/karan-hub/Movie-App-React-Ntive.git"
  }
];


export const achievements = [
  {
    title: "District Level Hackathon – 2nd Place",
    organization: "MSBTE",
    date: "March 2022",
    description:
      "Secured 2nd place among 50+ teams by developing an innovative technical solution under time constraints.",
    tags: ["Hackathon", "Team Leadership", "Problem Solving"]
  },
  {
    title: "2 College-Level Hackathon Winner",
    organization: "GGSP & VIT",
    date: "September 2023",
    description:
      "Won 2 college-level hackathons by building scalable web applications and leading a team of 4 members.",
    tags: ["Hackathon", "Web Development", "Teamwork"]
  },
  {
    title: "React Native Developer Intern",
    organization: "MidFinder Healthcare",
    date: "January 2025 – March 2025",
    description:
      "Built mobile app features using React Native, integrated REST APIs for real-time health data, and improved app performance through debugging and optimized JavaScript code.",
    tags: ["React Native", "REST APIs", "Performance Optimization", "JavaScript"]
  },
  {
    title: "Frontend Developer Intern",
    organization: "NPIT Solutions",
    date: "May 2022 – July 2022",
    description:
      "Developed responsive web pages using React.js and Tailwind CSS, and built reusable UI components that increased development speed by 30%.",
    tags: ["React.js", "Tailwind CSS", "UI Components", "Frontend Development"]
  },
  {
    title: "Deployed E-Commerce Websites",
    organization: "Local Businesses",
    date: "August 2023",
    description:
      "Developed and deployed 2 live e-commerce websites for local clothing stores, improving their online visibility and sales reach.",
    tags: ["React", "Tailwind CSS", "E-Commerce", "Deployment"]
  },
  {
    title: "Production-Level Healthcare App Features",
    organization: "MidFinder Healthcare",
    date: "February 2025",
    description:
      "Delivered scalable, production-ready mobile features for a healthcare app serving over 100+ beta users.",
    tags: ["React Native", "Healthcare Tech", "Mobile Development"]
  },
  {
    title: "160+ LeetCode Problems Solved",
    organization: "LeetCode",
    date: "Ongoing since 2024",
    description:
      "Strengthened problem-solving ability by solving 160+ data structure and algorithm problems on LeetCode.",
    tags: ["DSA", "Algorithms", "Problem Solving"]
  }
];


export const certifications = [
  {
    title: "GFG 160 Days of Problem Solving",
    provider: "GeeksforGeeks",
    date: "January 2025",
    skills: ["DSA", "Problem Solving", "Algorithms"],
    link: "https://media.geeksforgeeks.org/courses/certificates/7a5c0c56564437443a3a29772254a35d.pdf"
  },
  {
    title: "Mobile App Development with React Native",
    provider: "Javascript Mastery",
    date: "March 2024",
    skills: ["React Native", "Expo", "Mobile UI", "API Integration"],
    link: "https://certificates.example.com/react-native-2024"
  },
  {
    title: "Backend Development in Java",
    provider: "Code For Success - SPARK",
    date: "June 2024",
    skills: ["Java", "OOP", "APIs", "Backend Development"],
    link: "https://drive.google.com/file/d/1KY4qj7AvcqeGVR457KxvJBjfTW7cU-gf/view?usp=sharing"
  },
  {
    title: "React Front-End Development",
    provider: "Knowledge Gate",
    date: "August 2023",
    skills: ["React", "JavaScript", "Frontend", "UI Development"],
    link: "https://certificates.example.com/react-frontend-2023"
  },
  {
    title: "Data Structures and Algorithms in Java",
    provider: "Kunal Kushwaha",
    date: "November 2023",
    skills: ["DSA", "Java", "Algorithms"],
    link: "https://certificates.example.com/dsa-java-2023"
  },
  {
    title: "Database Systems (MySQL & MongoDB)",
    provider: "Knowledge Gate",
    date: "July 2023",
    skills: ["MySQL", "MongoDB", "Database Design"],
    link: "https://certificates.example.com/database-systems-2023"
  },
  {
    title: "Generative AI with Google ADK",
    provider: "FreeCodeCamp",
    date: "September 2024",
    skills: ["GenAI", "AI Prompts", "AI Tools", "ML Concepts"],
    link: "https://certificates.example.com/genai-google-2024"
  },
  {
    title: "Android Fundamentals with Capstone Project",
    provider: "Perfect Plan B Elearning",
    date: "October 2022",
    skills: ["Android", "Mobile Development", "Java"],
    link: "https://drive.google.com/file/d/1LYSZS-cdOPSv9f1rNZ0VacvIEZQEa-AO/view?usp=sharing"
  },
  {
    title: "Tailwind CSS: Beginner to Advanced",
    provider: "Let's Upgrade",
    date: "February 2024",
    skills: ["Tailwind CSS", "CSS", "UI Design", "Frontend"],
    link: "https://drive.google.com/file/d/16nTIZ8j7Z75d1YZJQel5H4h4Jh_mt-AI/view?usp=sharing"
  },
  {
    title: "Python: Zero to Hero",
    provider: "Let's Upgrade",
    date: "December 2023",
    skills: ["Python", "Programming", "Scripting"],
    link: "https://drive.google.com/file/d/18uuaEocsVQJ1bu2DskGC1iW_vCrMkqdD/view?usp=sharing"
  },
  {
    title: "Effective Leadership",
    provider: "HP LIFE",
    date: "April 2025",
    skills: ["Leadership", "Communication", "Teamwork"],
    link: "https://drive.google.com/file/d/1qqZMGka9jITdVZtOCuqsjzSkQkrtpdsC/view?usp=sharing"
  },
  {
    title: "Project Management and Agile Tools",
    provider: "Great Learning",
    date: "May 2023",
    skills: ["Agile", "Scrum", "Project Planning"],
    link: "https://certificates.example.com/agile-pm-2023"
  },
  {
    title: "Basics of Data Science",
    provider: "UniAthena / Cambridge International Qualifications",
    date: "October 2024",
    skills: ["Data Science", "Statistics", "Data Analysis"],
    link: "https://drive.google.com/file/d/1PjSiQtESMOMV1WDoFsfq2PGpmOIe6Ox5/view?usp=sharing"
  },
  {
    title: "Software Testing Tutorial",
    provider: "Great Learning",
    date: "September 2022",
    skills: ["Software Testing", "QA", "Testing Fundamentals"],
    link: "https://drive.google.com/file/d/1W7p1Cgkw_U5m_mDUAFPa62oBWrLI39eq/view?usp=sharing"
  },
  {
    title: "Computer Networks Essentials",
    provider: "Great Learning",
    date: "October 2022",
    skills: ["Networking Basics", "OSI Model", "Routing & Switching"],
    link: "https://certificates.example.com/networking-2022"
  }
];


export const socialLinks = [
  { name: "Mail", url: "mailto:kishorsutar552003@gmail.com", icon: "Mail" },
  { name: "Linkedin", url: "https://linkedin.com/in/kishor-sutar-502708249", icon: "Linkedin" },
  { name: "Github", url: "https://github.com/kishor-sutar", icon: "Github" },
  { name: "LeetCode", url: "https://leetcode.com/u/kishor_sutar/", icon: "Code" }
]