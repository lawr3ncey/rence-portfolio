// Project TypeScript Interface
export interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  images: string[]; // Supports both images and videos (mixed media)
  technologies: string[];
  type: "Owned" | "Contributed";
  role: string;
  duration?: string;
  liveLink?: string;
  githubLink?: string;
}

// Centralized Project Data
export const projectsData: Project[] = [
  {
    id: 1,
    title: "EARIST Cavite 3D Campus: Implementing A* Algorithm, Ray Casting and NLP for Voice Assistance",
    description: "The system integrates voice assistance, allowing users to receive audio guidance and feedback while navigating, improving accessibility and user experience.",
    fullDescription: "The EARIST Cavite 3D Campus Guide is an interactive navigation system designed to help students, visitors, and staff efficiently explore the campus through a realistic 3D environment. The system solves the common problem of campus disorientation by providing an intuitive way to locate buildings, facilities, and destinations with guided navigation.<br><br> At the core of the system is a Shortest Path Finder that utilizes the A* (A-Star) algorithm to calculate the most efficient route between two points within the campus. Ray Casting is implemented to accurately detect walkable paths, obstacles, and user interactions within the 3D space, ensuring reliable and realistic navigation.<br><br> The system also integrates voice assistance, allowing users to receive audio guidance and feedback while navigating, improving accessibility and user experience. Interactive UI elements enable users to select destinations, view paths in real time, and quickly identify important landmarks such as main buildings and emergency exits.<br><br> This project demonstrates the application of algorithms, 3D visualization, and user-centered design in building a smart campus solution. It was developed as both an academic and practical system, showcasing how modern technologies can enhance wayfinding, safety, and digital transformation in educational institutions.",
    images: [
      "/images/3d-campus/3D-1.jpg",
      "https://res.cloudinary.com/dvdojy5eq/video/upload/EARIST_CAVITE_ADAPTIVE_3D_CAMPUS_GUIDE_AVP_-_Made_with_Clipchamp_2_nt1dhj.mp4",
      "/images/3d-campus/3D-2.jpg",
      "/images/3d-campus/3D-3.jpg",
      "/images/3d-campus/3D-4.jpg",
      "/images/3d-campus/3D-5.png",
      "/images/3d-campus/3D-6.png",
      "/images/3d-campus/3D-7.png",
      "/images/3d-campus/3D-8.png",
      "/images/3d-campus/3D-9.png"
    ],
    technologies: ["Unity3D", "C#", "NLP Algorithm", "A* Algorithm", "Ray Casting", "Text-to-Speech", "Speech-to-Text"],
    type: "Owned",
    role: "Full Stack Developer",
    duration: "3 months",
    liveLink: "#",
    githubLink: "https://github.com/lawr3ncey/Earist-Cavite-3D-Map"
  },

  {
    id: 19,
    title: "NexHRIS – Workforce Management & Payroll SaaS",
    description:
      "A multi-tenant HR and payroll platform for Philippine companies, with dedicated workspaces for employee records, scheduling, attendance, and payroll.",
    fullDescription:
      "NexHRIS gives Philippine companies dedicated workspaces for employee records, scheduling, timekeeping, payroll, and employee self-service. Guided onboarding helps each company set up its workspace and first HR administrator.<br><br>" +
      "As project lead, I guide architecture across the Next.js web app, Express API, and Supabase/PostgreSQL data layer. I manage the engineering team, coordinate dependent pull requests, and verify changes against requirements and test results.<br><br>" +
      "I moved resource-intensive Docker tests from developer workstations to Jenkins on a VPS. Each build starts its own Redis container on a dedicated port and cleans up its resources afterward. This lets concurrent builds run without sharing Redis state or competing for the same port. The pipeline runs type checks, linting, PostgreSQL integration tests, payroll rate validation, and production image builds.<br><br>" +
      "I also established hosted Supabase staging for database migration validation, with a separate production environment. Before production deployments through Coolify, I coordinate migration order, backup checks, and release gates.",
    images: [
      "/images/nexhris-saas/nexhris-saas-1.png",
      "/images/nexhris-saas/nexhris-saas-2.png",
      "/images/nexhris-saas/nexhris-saas-3.png",
      "/images/nexhris-saas/nexhris-saas-4.png",
      "/images/nexhris-saas/nexhris-saas-5.png",
      "/images/nexhris-saas/nexhris-saas-6.png",
      "/images/nexhris-saas/nexhris-saas-7.png",
      "/images/nexhris-saas/nexhris-saas-8.png",
      "/images/nexhris-saas/nexhris-saas-9.png",
      "/images/nexhris-saas/nexhris-saas-10.png",
      "/images/nexhris-saas/nexhris-saas-11.png",
      "/images/nexhris-saas/nexhris-saas-12.png",
      "/images/nexhris-saas/nexhris-saas-13.png",
      "/images/nexhris-saas/nexhris-saas-14.png",
      "/images/nexhris-saas/nexhris-saas-15.png",
      "/images/nexhris-saas/nexhris-saas-16.png",
      "/images/nexhris-saas/nexhris-saas-17.png"
    ],
    technologies: [
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4",
      "TanStack Query", "Node.js", "Express 5", "Supabase",
      "PostgreSQL", "Redis", "Docker", "Jenkins", "Coolify"
    ],
    type: "Contributed",
    role: "Project Lead, NexHRIS Department",
    liveLink: "https://nexhris-ai.com/",
    githubLink: "#"
  },

  {
    id: 12,
    title: "NexVision Payroll – Enterprise HR & Payroll Platform",
    description: "An enterprise-grade payroll and HR management platform built with Next.js 14 and Supabase, featuring NFC-based attendance, semi-monthly payroll processing, and multi-role portals for Admin, Employee, and Intern users.",
    fullDescription: "NexVision Payroll is a full-featured payroll management system built with Next.js 14 and Supabase, designed specifically for Philippine companies. It supports three user roles — Admin, Employee, and Intern — with comprehensive attendance tracking via NFC cards, leave/absence management, semi-monthly payroll processing, and digital payslip generation with e-signature capabilities. <br><br> The Admin Portal includes 17+ pages covering dashboard KPIs, employee and intern management, attendance tracking with NFC analytics, leave/OT/WFH request approvals, payroll runs with automated salary computation, payslip generation with email delivery, audit logs, and report generation. <br><br> The Employee Portal provides self-service features including real-time clock in/out, leave and overtime requests, digital payslip viewing with e-signature, and a holiday calendar. The Intern Portal tracks internship hours toward a 500-hour target with allowance-based payslip generation. <br><br> The NFC Attendance Kiosk enables card-based clock in/out with visual and audio feedback, a 5-second cooldown to prevent duplicate scans, and a full audit trail. The payroll engine handles semi-monthly processing with configurable pay fraction rules, automatic lunch deduction, overtime calculation, and a complete payslip workflow from creation to digital signature. <br><br> Built with Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase (PostgreSQL with Row-Level Security), Recharts, Framer Motion, jsPDF, and Nodemailer. Tested with Jest, React Testing Library, and Playwright E2E tests. Deployed on Vercel.",
    images: [
      "/images/nexvision-payroll/nexvision-payroll-1.png",
      "/images/nexvision-payroll/nexvision-payroll-2.png",
      "/images/nexvision-payroll/nexvision-payroll-3.png",
      "/images/nexvision-payroll/nexvision-payroll-4.png",
      "/images/nexvision-payroll/nexvision-payroll-5.png",
      "/images/nexvision-payroll/nexvision-payroll-6.png",
      "/images/nexvision-payroll/nexvision-payroll-7.png"
    ],
    technologies: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Recharts", "Vercel"],
    type: "Contributed",
    role: "Full Stack Developer",
    duration: "4 months",
    liveLink: "https://payroll.nexvision.info/",
    githubLink: "#"
  },

  {
    id: 15,
    title: "Soren HRMS – Enterprise HR, Payroll & Workforce Platform",
    description:
      "A Philippine-compliant HRMS platform for workforce management, with multi-channel attendance logging through biometric devices and QR-based geofenced check-ins, along with payroll automation and role-based approvals.",
    fullDescription:
      "Soren HRMS is a modern enterprise HR and payroll platform built with Next.js 16 and Supabase, designed for Philippine organizations that need reliable workforce management and compliance-friendly payroll workflows. The system supports role-based access for administrators, employees, HR, finance, and supervisors, with modules for attendance tracking, leave and overtime requests, payroll processing, payslip generation, reporting, documents, and operational approvals. Attendance is supported through multiple methods, including biometric verification using face, palm, and fingerprint recognition, as well as QR-based check-in with geofencing and location validation. <br><br> The Admin and HR modules include dashboards, employee management, attendance monitoring, approval workflows, payroll processing, report generation, and audit visibility. The Employee experience includes self-service tools for attendance, requests, payslip viewing, and profile-related operations. <br><br> Built with Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Zustand, Framer Motion, Recharts, and Vercel.",
    images: [
      "/images/soren-hrms/soren-hrms-1.png",
      "/images/soren-hrms/soren-hrms-2.png",
      "/images/soren-hrms/soren-hrms-3.png",
      "/images/soren-hrms/soren-hrms-4.png",
      "/images/soren-hrms/soren-hrms-5.png",
      "/images/soren-hrms/soren-hrms-6.png",
      "/images/soren-hrms/soren-hrms-7.png"
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "Zustand", "Framer Motion", "Recharts", "Vercel"],
    type: "Contributed",
    role: "Full Stack Developer",
    duration: "1 months",
    liveLink: "#",
    githubLink: "#"
  },

  {
    id: 17,
    title: "ASDEC HRMS – HR & Payroll Platform",
    description:
      "A human resource management system for ASDEC that brings attendance tracking, overtime approvals, and payroll processing into one platform.",
    fullDescription:
      "ASDEC HRMS is a workforce management platform built with Next.js, TypeScript, and Supabase. It consolidates attendance from biometric devices, mobile GPS, web check-ins, and manual entries into a single review workflow.<br><br> HR teams can review attendance summaries and approve overtime before running payroll. The payroll engine supports Philippine payroll rules and configurable rules.",
    images: [
      "/images/asdec-hrms/asdec-hrms-1.png",
      "/images/asdec-hrms/asdec-hrms-2.png",
      "/images/asdec-hrms/asdec-hrms-3.png",
      "/images/asdec-hrms/asdec-hrms-4.png",
      "/images/asdec-hrms/asdec-hrms-5.png",
      "/images/asdec-hrms/asdec-hrms-6.png",
      "/images/asdec-hrms/asdec-hrms-7.png",
      "/images/asdec-hrms/asdec-hrms-8.png",
      "/images/asdec-hrms/asdec-hrms-9.png",
      "/images/asdec-hrms/asdec-hrms-10.png"
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS v4", "shadcn/ui", "Zustand", "Recharts"],
    type: "Contributed",
    role: "Full Stack Developer",
    liveLink: "https://asdec-hrms.nexvision.info/",
    githubLink: "#"
  },
  {
    id: 18,
    title: "Premium Outlets HRMS – Payroll & Sales Incentives",
    description:
      "A retail workforce management platform that brings together employee records, attendance, payroll, and sales advisor incentives.",
    fullDescription:
      "Premium Outlets HRMS brings employee records, leave, shifts, timesheets, and QR kiosk attendance into one platform alongside payroll and overtime review.<br><br> The sales incentives module tracks commissions, points, and store goals. Administrators can review monthly payouts, filter results by branch or period, and export commission reports as CSV.",
    images: [
      "/images/premium-outlets-hrms/premium-outlets-hrms-1.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-2.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-3.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-4.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-5.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-6.png",
      "/images/premium-outlets-hrms/premium-outlets-hrms-7.png"
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Zustand", "Supabase", "Recharts", "Jest", "Playwright", "Vercel"],
    type: "Contributed",
    role: "Full Stack Developer",
    liveLink: "https://premium-outlets-v3.vercel.app/",
    githubLink: "#"
  },
  {
    id: 14,
    title: "SDSI – Soren Data Solutions Inc. Company Website",
    description: "A full corporate website for Soren Data Solutions Inc. (SDSI), a Philippine-based construction and ICT infrastructure company, built with WordPress, Elementor, and The Plus Addons — covering services, featured projects, partner logos, and a contact form.",
    fullDescription: "Soren Data Solutions Inc. (SDSI) is a premier, full-service company based in the Philippines specializing in two core pillars: commercial fit-out construction and structured ICT infrastructure. Their enterprise clients include Appen Philippines, Fujifilm, Shell, Aboitiz Equity Ventures, DMCI Homes, and 100+ global partners.<br><br> The website was built on WordPress using Hello Elementor as the base theme, Elementor Pro for layout and page building, Pro Elements for extended widgets, and The Plus Addons for advanced visual effects and interactive components.<br><br> The site covers five main pages: Home — a dark hero section with circuit-board visual, service overview cards (Fit-Out, Network Infrastructure, OSP Fiber Optic, Data Center), and CTA; About Us — company mission, stats (15+ years, 98% satisfaction, 100+ partners), and a global partner logo wall featuring 30+ industry leaders; Services — detailed breakdown of Fit-Out Construction, Structured Cabling, OSP Fiber Optic, Cell Site Construction, Data Center Solutions, Security & Surveillance, and Electrical Distribution; Projects — featured project case studies with stats (5k+ sqm delivered, 1300+ workstations, 2 enterprise clients) including Appen Philippines (4,300 sqm, 1,300 workstations, CBC Asia Technozone, Bacoor Cavite) and Fujifilm W Building BGC (1,100 sqm, 120 workstations); Contact Us — company details, 24/7 support callout, and an embedded contact form.<br><br> Design follows a clean light/dark contrast approach: dark hero sections with glowing green accents, white interior pages with bold black typography and SDSI's signature green brand color throughout.",
    images: [
      "/images/sdsi-company/sdsi-company-5.png",
      "/images/sdsi-company/sdsi-company-6.png",
      "/images/sdsi-company/sdsi-company-4.png",
      "/images/sdsi-company/sdsi-company-7.png",
      "/images/sdsi-company/sdsi-company-1.png",
      "/images/sdsi-company/sdsi-company-8.png",
      "/images/sdsi-company/sdsi-company-3.png",
      "/images/sdsi-company/sdsi-company-2.png"
    ],
    technologies: ["WordPress", "Elementor Pro", "Hello Elementor", "Pro Elements", "The Plus Addons", "CSS3"],
    type: "Contributed",
    role: "Full Stack Developer",
    duration: "1 month",
    liveLink: "https://sdsi.nexvision.info/",
    githubLink: "#"
  },

  {
    id: 13,
    title: "KARTELLEM – Music Collective & Streetwear Brand Website",
    description: "A full-featured website for KARTELLEM, a Manila-based underground hip-hop collective, featuring merchandise drops, a Spotify-integrated music section, concert event countdown, member roster, and brand story.",
    fullDescription: "KARTELLEM is a Manila-based underground hip-hop collective — artists, MCs, producers, and creators united by street culture. This website serves as their complete digital home, covering merchandise, music, events, roster, and brand identity.<br><br> The site opens with a cinematic full-screen hero featuring the collective's group photo and a scrolling ticker marquee. The Latest Drops section showcases merchandise with vibrant color-coded product cards (snapbacks, tees, hoodies, cargo pants) styled for the streetwear market.<br><br> The Music section embeds the official Spotify artist page with a live player and links out to Spotify, YouTube, Apple Music, and TikTok platforms. An event section features a live countdown timer tied to a scheduled Manila concert at Araneta Coliseum, with venue details and a ticket CTA.<br><br> The Roster section profiles individual collective members (Jwuds, Oneen, Waian, Yorko, and others) with their roles (MC, Producer, DJ/Engineer, Designer). The Story section delivers the brand narrative — born from Manila's underground alleys, built for the streets — with a photo split-layout and stat counters.<br><br> The design language is raw and deliberate: full-black backgrounds, bold condensed typography, red accent color, graffiti-style logo, and monochrome photography — all reinforcing the collective's underground identity.",
    images: [
      "/images/kartellem-website/kartellem-website-2.png",
      "/images/kartellem-website/kartellem-website-3.png",
      "/images/kartellem-website/kartellem-website-7.png",
      "/images/kartellem-website/kartellem-website-6.png",
      "/images/kartellem-website/kartellem-website-4.png",
      "/images/kartellem-website/kartellem-website-1.png",
      "/images/kartellem-website/kartellem-website-5.png"
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Vercel"],
    type: "Owned",
    role: "Full Stack Developer",
    duration: "1 month",
    liveLink: "https://kartellem.devrence.com/",
    githubLink: "https://github.com/lawr3ncey/Kartellem-Website"
  },

  {
    id: 7,
    title: "Blood and Thorn of Maze: Pericing Studio Website",
    description: "Blood and Thorn of Maze is a full-stack web application designed for a professional piercing studio, showcasing services, portfolios, aftercare information, and client engagement features through a modern and gothic-inspired interface.",
    fullDescription: "Blood and Thorn of Maze is a full-stack web application designed for a professional piercing studio, showcasing services, portfolios, aftercare information, and client engagement features through a modern and gothic-inspired interface. The project focuses on delivering a visually striking yet user-friendly experience while maintaining clean structure and responsive design across devices. <br><br> The frontend is built using React.js with React Router to enable seamless multi-page navigation without full page reloads. Custom UI components such as the image gallery, hero section, and responsive navigation bar were implemented to enhance user interaction and branding. Styling and layout were carefully designed to reflect the studio’s identity while remaining accessible and mobile-friendly. <br><br> On the backend side, Node.js and Express are used to handle server logic and RESTful APIs, while MongoDB manages structured data such as bookings and administrative content. The project follows a component-based architecture and organized folder structure to improve scalability and maintainability. <br><br> The application is deployed using Netlify, demonstrating real-world deployment practices, version control with GitHub, and an end-to-end development workflow from design to production.",
    images: [
      "/images/piercing-studio/piercing-studio-1.jpg",
      "/images/piercing-studio/piercing-studio-2.jpg",
      "/images/piercing-studio/piercing-studio-3.jpg",
      "/images/piercing-studio/piercing-studio-4.jpg",
      "/images/piercing-studio/piercing-studio-5.jpg"
    ],
    technologies: ["React.js", "Node.js", "MongoDB", "Express", "React Router", "Material UI", "Netlify"],
    type: "Contributed",
    role: "Frontend Developer",
    duration: "2 months",
    liveLink: "https://blood-and-thorn-of-maze.netlify.app/",
    githubLink: "https://github.com/lawr3ncey/maze-piercing-website/"
  },

  {
    id: 5,
    title: "Elavate Results Training & Consulting Website",
    description: "Elevate Results PH is a business-oriented website built to promote online programs and coaching services with a strong focus on conversion and user engagement.",
    fullDescription: "Elevate Results PH is a business-oriented website built to promote online programs and coaching services with a strong focus on conversion and user engagement. Developed using WordPress and Elementor, the site features responsive layouts, dynamic content sections, and integrated e-commerce functionality via WooCommerce and PayMongo. The project highlights experience in CMS customization, payment integration, and creating scalable, performance-focused websites for digital businesses.",
    images: [
      "/images/elevate-results/erta-1.jpg",
      "/images/elevate-results/erta-2.jpg",
      "/images/elevate-results/erta-3.jpg",
      "/images/elevate-results/erta-4.jpg",
      "/images/elevate-results/erta-5.jpg",
      "/images/elevate-results/erta-6.jpg",
      "/images/elevate-results/erta-7.jpg"
    ],
    technologies: ["WordPress", "Elementor", "Paymongo", "WooCommerce"],
    type: "Owned",
    role: "Full Stack Developer",
    duration: "5 months",
    liveLink: "https://elevateresultsph.com/",
    githubLink: "#"
  },

  {
    id: 3,
    title: "BeautyConnect – Booking & Order Platform (Beauty Industry)",
    description: "BeautyConnect Book Orders is a custom-built booking and order management platform developed on WordPress with a fully customized theme, using HTML, CSS, JavaScript, and PHP.",
    fullDescription: "BeautyConnect Book Orders is a custom-built booking and order management platform developed on WordPress with a fully customized theme, using HTML, CSS, JavaScript, and PHP. The system is designed to streamline service reservations by allowing users to submit detailed booking requests through a structured, multi-field form interface. The platform focuses on user-friendly booking flow, backend data handling, and efficient order management, making it suitable for service-based businesses that require organized customer requests and admin-side processing.",
    images: [
      "/images/beauty-connect/bc-1.jpg",
      "/images/beauty-connect/bc-2.jpg",
      "/images/beauty-connect/bc-3.jpg",
      "/images/beauty-connect/bc-4.jpg",
      "/images/beauty-connect/bc-5.jpg",
      "/images/beauty-connect/bc-6.jpg",
      "/images/beauty-connect/bc-7.jpg",
      "/images/beauty-connect/bc-8.jpg"
    ],
    technologies: ["WordPress (Custom Theme)", "HTML", "CSS", "JavaScript", "PHP", "Bootstrap", "Jquery"],
    type: "Owned",
    role: "Lead Developer",
    duration: "4 months",
    liveLink: "https://beautyconnect.us/",
    githubLink: "#"
  },

  {
    id: 10,
    title: "UNA Finance Website",
    description: "The UNA website was delivered as a modern, content-led corporate presence for a microfinance organization focused on fair, transparent, community-based financing for women-led micro and small businesses in the Philippines.",
    fullDescription: "The UNA website was delivered as a modern, content-led corporate presence for a microfinance organization focused on fair, transparent, community-based financing for women-led micro and small businesses in the Philippines. The experience is structured to clearly communicate UNA’s value proposition (“match payments to cash flow” with upfront, plain-language pricing), while guiding different stakeholder segments, clients, partners, and the broader public through a cohesive narrative across Our Work, Our Approach, and Our Impact.",
    images: [
      "/images/una/una-1.jpg",
      "/images/una/una-2.jpg",
      "/images/una/una-3.jpg",
      "/images/una/una-4.jpg"
    ],
    technologies: ["WordPress", "Elementor"],
    type: "Contributed",
    role: "Backend Developer",
    duration: "3 months",
    liveLink: "https://una.mojde.space/",
    githubLink: "#"
  },

  {
    id: 9,
    title: "SaveSocial.App",
    description: "SaveSocial is a web-based utility platform designed to help users download and save media content from various social media platforms through a simple, fast, and user-friendly interface.",
    fullDescription: "SaveSocial is a web-based utility platform designed to help users download and save media content from various social media platforms through a simple, fast, and user-friendly interface. The application focuses on accessibility and efficiency, allowing users to retrieve content by simply pasting a media URL and processing it server-side. <br><br> The platform emphasizes clean UI, minimal friction, and performance, ensuring users can complete actions with as few steps as possible. The interface is fully responsive and optimized for both desktop and mobile users, with clear input validation, loading feedback, and error handling to improve the overall user experience. <br><br> The platform emphasizes clean UI, minimal friction, and performance, ensuring users can complete actions with as few steps as possible. The interface is fully responsive and optimized for both desktop and mobile users, with clear input validation, loading feedback, and error handling to improve the overall user experience. <br><br> On the backend, the system is built to securely process requests, fetch media resources, and deliver downloadable files while maintaining stability and scalability. The application follows a classic client–server architecture, where frontend interactions trigger server-side processing handled by PHP scripts running on an Apache web server. Care was taken to ensure proper request handling, security considerations, and compatibility across browsers. <br><br> From a technical perspective, the project demonstrates strong fundamentals in web development, server-side scripting, and UI responsiveness, as well as experience deploying and managing applications on a traditional web server stack.",
    images: [
      "/images/save-social-App/savesocial-1.jpg",
      "/images/save-social-App/savesocial-2.jpg",
      "/images/save-social-App/savesocial-3.jpg",
      "/images/save-social-App/savesocial-4.jpg",
      "/images/save-social-App/savesocial-5.jpg",
      "/images/save-social-App/savesocial-6.jpg"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "Bootstrap", "Apache"],
    type: "Contributed",
    role: "Backend Developer",
    duration: "3 months",
    liveLink: "https://savesocial.app/",
    githubLink: "#"
  },

  {
    id: 11,
    title: "Mojdé Beauty – PMU Training & E-Commerce Platform",
    description: "Mojdé Beauty is a professional beauty platform for PhiAcademy-certified permanent makeup training, beauty services, e-commerce product sales, and online appointment booking.",
    fullDescription: "Mojdé Beauty is a professional beauty and training platform built for Mojdé Marivani, a PhiAcademy-certified permanent makeup artist in the Philippines. The website serves as a comprehensive digital presence featuring PhiAcademy training programs (Phibrows, Phibright, Shadowbrows), beauty services (permanent makeup, skin care, hair growth, diode laser), an e-commerce bookshop with WooCommerce integration, and a blog section. <br><br> Key features include a dynamic appointment booking system with service/training selection, date/time picker, and form validation. The site showcases training catalogs with detailed course descriptions, a services page with categorized offerings, and a fully functional online store for training manuals and educational products. <br><br> The platform is built on WordPress with Elementor for page building, WooCommerce for e-commerce, and custom PHP for backend logic. The design follows a sophisticated navy and gold color scheme with mobile-first responsive layouts, optimized for SEO and performance. The project demonstrates expertise in CMS customization, e-commerce integration, booking systems, and creating conversion-focused websites for the beauty and wellness industry.",
    images: [
      "/images/mojde-beauty/mojde-beauty-1.png",
      "/images/mojde-beauty/mojde-beauty-2.png",
      "/images/mojde-beauty/mojde-beauty-3.png",
      "/images/mojde-beauty/mojde-beauty-4.png",
      "/images/mojde-beauty/mojde-beauty-5.png"
    ],
    technologies: ["WordPress", "Elementor", "WooCommerce", "PHP", "CSS3", "JavaScript"],
    type: "Contributed",
    role: "Full Stack Developer",
    duration: "3 months",
    liveLink: "https://mojde.beauty/",
    githubLink: "#"
  },

  {
    id: 2,
    title: "Alpha Premier Group Website",
    description: "A corporate website and internal system developed during my internship program. The project was built using Vanilla (HTML, CSS, JavaScript), PHP, and MySQL, focusing on performance, data handling, and backend logic.",
    fullDescription: "A corporate website and internal system developed during our internship program. The project was built using Vanilla (HTML, CSS, JavaScript), PHP, and MySQL, focusing on performance, data handling, and backend logic. I was primarily assigned to the backend development, where I worked on database integration, server-side functionality, and system logic to support dynamic content and internal operations.",
    images: [
      "/images/alpha-premier/alpha.jpg",
      "/images/alpha-premier/alpha-2.jpg",
      "/images/alpha-premier/alpha-3.jpg",
      "/images/alpha-premier/alpha-4.jpg"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "Vanilla"],
    type: "Contributed",
    role: "Backend Developer",
    duration: "2 months",
    liveLink: "https://alphapremiergroup.com/",
    githubLink: "#"
  }

  /* {
    id: 6,
    title: "OutSource: Customers Index",
    description: "A brief description of Project Six, highlighting its features and technologies used.",
    fullDescription: "This is a more detailed description of Project Six. Explain the business problem, your solution approach, the team dynamics, and the outcomes achieved.",
    images: [
      "/images/out-source/outSource1.jpg",
      "/images/out-source/outSource2.jpg",
      "/images/out-source/outSource3.jpg",
      "/images/out-source/outSource4.jpg",
      "/images/out-source/outSource5.jpg",
      "/images/out-source/outSource6.jpg",
      "/images/out-source/outSource7.jpg"
    ],
    technologies: ["Angular", "Node.js", "PostgreSQL"],
    type: "Contributed",
    role: "Backend Developer",
    duration: "3 months",
    liveLink: "#",
    githubLink: "#"
  }, */
];
