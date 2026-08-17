import {
  SplashScreenConfig,
  GreetingConfig,
  SocialMediaLinksConfig,
  SkillsSectionConfig,
  EducationInfoConfig,
  TechStackConfig,
  WorkExperiencesConfig,
  OpenSourceConfig,
  BigProjectsConfig,
  AchievementSectionConfig,
  BlogSectionConfig,
  TalkSectionConfig,
  PodcastSectionConfig,
  ResumeSectionConfig,
  ContactInfoConfig,
  TwitterDetailsConfig,
} from "@/types/portfolio";

export const splashScreen: SplashScreenConfig = {
  enabled: true,
  duration: 2000,
};

export const greeting: GreetingConfig = {
  username: "Chitrank Keni",
  title: "Hi all, I'm Chitrank Keni",
  subTitle:
    "Full Stack Developer with hands-on experience building scalable, responsive web applications using React.js, Node.js, Python Flask, and PHP. Skilled in RESTful API design, database management with MySQL and MongoDB, OOP principles, and MVC architecture.",
  location: "Virar East, Palghar, Maharashtra 401305",
  resumeLink: "https://github.com/Chit-17/Portfolio/raw/main/Chitrank_Keni_Resume_ATS.docx",
  displayGreeting: true,
};

export const socialMediaLinks: SocialMediaLinksConfig = {
  github: "https://github.com/Chit-17",
  linkedin: "https://www.linkedin.com/in/chitrank-keni/",
  gmail: "chitrangkeni17@gmail.com",
  display: true,
};

export const skillsSection: SkillsSectionConfig = {
  title: "What I do",
  subTitle: "FULL STACK DEVELOPER CRAFTING SCALABLE WEB APPLICATIONS & RESTFUL APIs",
  skills: [
    "⚡ Develop responsive, interactive user interfaces with React.js, Vite, Bootstrap, SCSS & Tailwind CSS",
    "⚡ Design & implement robust backend services and RESTful APIs using Node.js, Express.js, & Python Flask",
    "⚡ Database design, management, & query optimization using MySQL and MongoDB following MVC & OOP principles",
    "⚡ Role-Based Access Control (RBAC), prompt engineering, and agile version control with Git & GitHub",
  ],
  softwareSkills: [
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "TypeScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "PHP", fontAwesomeClassname: "fab fa-php" },
    { skillName: "Java", fontAwesomeClassname: "fab fa-java" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "SQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "React.js", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node" },
    { skillName: "Express.js", fontAwesomeClassname: "fas fa-server" },
    { skillName: "Flask", fontAwesomeClassname: "fab fa-python" },
    { skillName: "Bootstrap", fontAwesomeClassname: "fab fa-bootstrap" },
    { skillName: "Tailwind CSS", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "MySQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "MongoDB", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "GitHub", fontAwesomeClassname: "fab fa-github" },
    { skillName: "Apache", fontAwesomeClassname: "fas fa-server" },
    { skillName: "Nginx", fontAwesomeClassname: "fas fa-server" },
  ],
  display: true,
};

export const educationInfo: EducationInfoConfig = {
  display: true,
  schools: [
    {
      schoolName: "Mumbai University, Mumbai, India",
      logo: "/assets/images/stanfordLogo.png",
      subHeader: "Master of Computer Applications (MCA)",
      duration: "2024 – Present",
      desc: "Pursuing Master of Computer Applications with focus on full-stack web architecture, software engineering, and emerging AI technologies.",
      descBullets: [
        "Actively exploring advanced study materials, backend frameworks, and Generative AI prompt engineering.",
      ],
    },
    {
      schoolName: "Tilak Maharashtra Vidyapeeth, Pune, India",
      logo: "/assets/images/harvardLogo.png",
      subHeader: "Bachelor of Computer Applications (BCA)",
      duration: "2021 – 2024",
      desc: "Completed Bachelor of Computer Applications with strong foundation in object-oriented programming, data structures, and database management systems.",
      descBullets: [
        "Actively participated in research and contributed to multi-project development in collaboration with faculty.",
        "Served as Class Representative, mediating between teachers and fellow students, and mentoring junior students in IT career paths.",
      ],
    },
  ],
};

export const techStack: TechStackConfig = {
  viewSkillBars: true,
  experience: [
    { Stack: "Frontend Development (React, Vite, Next.js, Tailwind, framer-motion)", progressPercentage: "95%" },
    { Stack: "Backend APIs (Node.js, Express, Python Flask, PHP, Django)", progressPercentage: "85%" },
    { Stack: "Database Systems (PostgreSQL, MongoDB)", progressPercentage: "85%" },
    { Stack: "Software Architecture & OOP / MVC", progressPercentage: "90%" },
  ],
  displayCodersrank: false,
};

export const workExperiences: WorkExperiencesConfig = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "Invan Digital Solutions",
      companylogo: "/assets/images/Invan_Digital_Solutions.png",
      date: "6-Month Internship",
      desc: "Contributed to the design and development of full-stack web applications using React.js, Node.js, and MySQL as part of a cross-functional development team.",
      descBullets: [
        "Built and maintained RESTful APIs to support front-end features, improving data flow between client and server.",
        "Participated in code reviews, debugging, and testing to ensure clean, maintainable, and reliable code.",
        "Used Git and GitHub for version control and collaborative development in an agile workflow.",
      ],
    },
  ],
};

export const openSource: OpenSourceConfig = {
  showGithubProfile: "true",
  display: true,
};

export const bigProjects: BigProjectsConfig = {
  title: "Projects",
  subtitle: "Featured Web Applications & Projects",
  projects: [
    {
      projectName: "Snake Game",
      projectDesc:
        "A browser-based Snake game implemented as a single-page React application. It provides a playable classic Snake experience with game logic, audio support, settings, and an interactive browser-based UI.",
      technologies: [
        "JavaScript",
        "React",
        "JSX",
        "Vite",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "PostCSS",
        "ESLint",
        "npm",
      ],
      highlights: [
        "Interactive browser-based Snake game",
        "Real-time game logic",
        "Audio support",
        "Game settings",
        "Responsive UI",
        "React functional components",
      ],
      image: "/assets/images/snake_game.png",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://snake-game-chitrank.vercel.app/",
        },
        {
          name: "GitHub Repository",
          url: "https://github.com/Chit-17/Snake-game",
        },
      ],
    },
    {
      projectName: "Admin Dashboard",
      projectDesc:
        "A responsive admin dashboard based on Bootstrap 5 and AdminLTE. The project includes a modern dashboard UI, SCSS-based theming, TypeScript-based UI behavior, and a documentation/demo environment built with Astro.",
      technologies: [
        "HTML",
        "CSS",
        "SCSS",
        "TypeScript",
        "JavaScript",
        "Astro",
        "Bootstrap 5",
        "MDX",
        "Sass",
        "Rollup",
        "PostCSS",
        "Autoprefixer",
        "Terser",
        "Stylelint",
        "ESLint",
        "npm",
      ],
      highlights: [
        "Responsive admin dashboard",
        "Bootstrap-based UI",
        "SCSS customization",
        "TypeScript UI functionality",
        "Astro documentation/demo environment",
        "Production-oriented build pipeline",
      ],
      image: "/assets/images/admin_dashboard.png",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://admin-lte-master.vercel.app/",
        },
        {
          name: "GitHub Repository",
          url: "https://github.com/Chit-17/AdminLTE-master",
        },
      ],
    },
    {
      projectName: "Video Streaming Platform",
      projectDesc:
        "A modern video streaming and content discovery web application featuring video playback, shorts feed, channel navigation, and dynamic UI layouts inspired by YouTube.",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "ESLint",
        "npm",
      ],
      highlights: [
        "Video streaming & player UI",
        "Shorts feed & content discovery",
        "Channel & playlist navigation",
        "Dark theme studio design",
        "Responsive layout across devices",
      ],
      image: "/assets/images/video_streaming_platform.png",
      footerLink: [
        {
          name: "Live Demo",
          url: "https://youtub-tau.vercel.app/",
        },
        {
          name: "GitHub Repository",
          url: "https://github.com/Chit-17/youtub",
        },
      ],
    },
  ],
  display: true,
};

export const achievementSection: AchievementSectionConfig = {
  title: "Certifications 🏆",
  subtitle: "Professional certifications and skill workshops",
  achievementsCards: [
    {
      title: "The Complete Full-Stack Web Development Bootcamp",
      subtitle: "Udemy",
      image: "/assets/images/Certificate/full-stack.svg",
      imageAlt: "Full-Stack Web Development Certification",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "Fundamentals of Object-Oriented Programming",
      subtitle: "NPTEL (IIT Roorkee)",
      image: "/assets/images/Certificate/OOPS.jpg",
      imageAlt: "NPTEL OOP Certification",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "Creating Responsive Web Pages using Bootstrap 4",
      subtitle: "Infosys Springboard",
      image: "/assets/images/Certificate/Bootstrap.jpg",
      imageAlt: "Infosys Springboard Bootstrap Certification",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "Prompt Engineering",
      subtitle: "Infosys Springboard",
      image: "/assets/images/Certificate/prompt.jpg",
      imageAlt: "Infosys Springboard Prompt Engineering",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "Decode Problem Solving",
      subtitle: "edQuest",
      image: "/assets/images/Certificate/problem_solving.svg",
      imageAlt: "edQuest Decode Problem Solving",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "Soft Skill Development",
      subtitle: "NPTEL (IIT Kharagpur)",
      image: "/assets/images/Certificate/Soft_skill.jpg",
      imageAlt: "NPTEL Soft Skill Development",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
    {
      title: "AI tools and ChatGPT workshop",
      subtitle: "be10x",
      image: "/assets/images/Certificate/AI_master_class.jpg",
      imageAlt: "be10x AI Tools Workshop",
      footerLink: [
        {
          name: "Certification Details",
          url: "https://github.com/Chit-17",
        },
      ],
    },
  ],
  display: true,
};

export const blogSection: BlogSectionConfig = {
  title: "Blogs",
  subtitle: "Technical articles & guides",
  displayMediumBlogs: false,
  blogs: [],
  display: false,
};

export const talkSection: TalkSectionConfig = {
  title: "TALKS",
  subtitle: "PRESENTATIONS & TALKS",
  talks: [],
  display: false,
};

export const podcastSection: PodcastSectionConfig = {
  title: "Podcast 🎙️",
  subtitle: "PODCASTS & DISCUSSIONS",
  podcast: [],
  display: false,
};

export const resumeSection: ResumeSectionConfig = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true,
};

export const contactInfo: ContactInfoConfig = {
  title: "Contact Me ☎️",
  subtitle:
    "Interested in full-stack development, REST API design, or collaboration? Reach out directly!",
  number: "+91-8483085158",
  email_address: "chitrangkeni17@gmail.com",
  location: "Virar East, Palghar, Maharashtra 401305",
};

export const twitterDetails: TwitterDetailsConfig = {
  userName: "Chit-17",
  display: false,
};

export const isHireable = true;
