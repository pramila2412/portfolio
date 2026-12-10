export interface SkillGroup {
  id: string;
  label: string;
  comment: string;
  items: string[];
}

export interface EnterpriseProject {
  id: string;
  index: string;
  title: string;
  stackLabel: string;
  domain: string;
  category: "portals" | "operations";
  description: string;
  modules: string[];
  technologies: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  metric: string;
  details: string;
  kind: "Degree" | "Certification";
}

export const profile = {
  name: "Pramila K",
  initials: "PK",
  title: "Senior Full Stack Developer",
  subtitle: "MERN Stack Developer • React.js • Next.js • Node.js",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 9566156662",
  email: "k.pramila2412@gmail.com",
  linkedin: {
    label: "linkedin.com/in/pramila-k",
    url: "https://linkedin.com/in/pramila-k",
  },
  github: {
    label: "github.com/pramila-k",
    url: "https://github.com/pramila-k",
  },
  portfolioUrl: "https://www.pramilak.in",
  tagline:
    "Architecting scalable MERN stack enterprise applications with clean interfaces, secure REST APIs, and role-based workflows.",
  summary: [
    "Senior Full Stack Developer with 4+ years of experience in MERN Stack development, building scalable enterprise web applications using React.js, Next.js, TypeScript, JavaScript, Node.js, Express.js, and MongoDB.",
    "Expert in REST API development, API integration, JWT authentication, Role-Based Access Control (RBAC), responsive web development, and Agile SDLC. Delivered 5 enterprise applications across healthcare, e-commerce, sales, inventory, and education domains.",
  ],
  highlights: [
    { value: "4+", label: "Years Experience" },
    { value: "5", label: "Enterprise Apps" },
    { value: "Junior → Senior", label: "Promoted at Cenit" },
    { value: "MERN", label: "Core Architecture" },
  ],
};

export const experience = {
  role: "Senior Full Stack Developer",
  company: "Cenit Technologies",
  location: "Chennai",
  period: "May 2022 – Present",
  badge: "Promoted from Junior Developer to Senior Developer",
  responsibilities: [
    "Develop end-to-end full-stack features using React.js, Next.js, Node.js, Express.js, and MongoDB for 5 enterprise applications serving healthcare, e-commerce, sales, inventory, and education clients.",
    "Build reusable React components and Redux Toolkit state management, improving code reusability and maintainability across projects.",
    "Design and develop secure REST APIs with JWT authentication, RBAC, middleware, and API validation for role-based user access.",
    "Optimize MongoDB data modeling, schema design, and aggregation queries for faster data retrieval and scalable performance.",
    "Collaborate in Agile Scrum team to translate business requirements into functional features, resolve frontend, API, and database issues throughout SDLC.",
    "Perform API testing with Postman, debugging, and code reviews to ensure consistent application quality and reliability.",
  ],
  achievements: [
    "Promoted from Junior Developer to Senior Full Stack Developer within Cenit Technologies.",
    "Delivered 5 enterprise applications — Hospital Management, CRM, Inventory, LMS, Multi-Vendor Marketplace.",
    "Built reusable component library and modular API workflows used across multiple projects.",
    "Implemented secure authentication and RBAC for multi-role enterprise platforms.",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    comment: "// 01. frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Web Development",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    comment: "// 02. backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "API Integration",
      "Middleware",
      "Microservices Architecture",
    ],
  },
  {
    id: "database",
    label: "Database",
    comment: "// 03. database",
    items: [
      "MongoDB",
      "Mongoose",
      "Data Modeling",
      "Schema Design",
      "CRUD",
      "Database Transactions",
      "Aggregation",
    ],
  },
  {
    id: "security",
    label: "Security & Auth",
    comment: "// 04. security & auth",
    items: [
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
      "API Validation",
      "Input Validation",
    ],
  },
  {
    id: "testing",
    label: "Testing & Quality",
    comment: "// 05. testing & quality",
    items: [
      "Unit Testing",
      "Integration Testing",
      "Debugging",
      "Postman",
      "API Testing",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    comment: "// 06. devops & tools",
    items: ["Git", "GitHub", "CI/CD", "Agile", "Scrum", "SDLC", "Jira", "VS Code"],
  },
];

export const enterpriseProjects: EnterpriseProject[] = [
  {
    id: "hospital-management-system",
    index: "01",
    title: "Hospital Management System",
    stackLabel: "MERN Stack",
    domain: "Healthcare",
    category: "portals",
    description:
      "Patient registration, appointments, medical records, laboratory, and billing unified under role-based portals and REST API integration.",
    modules: [
      "Patient Registration",
      "Appointments",
      "Medical Records",
      "Laboratory",
      "Billing",
      "Role-Based Portals",
      "REST API Integration",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
    ],
  },
  {
    id: "crm-system",
    index: "02",
    title: "CRM System",
    stackLabel: "MERN Stack",
    domain: "Sales & Pipeline",
    category: "operations",
    description:
      "End-to-end customer relationship platform covering lead tracking, Kanban pipelines, follow-ups, quotation calculations, and customer lifecycle management.",
    modules: [
      "Lead Tracking",
      "Kanban Pipelines",
      "Follow-ups",
      "Quotation Calculations",
      "Customer Lifecycle Management",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "inventory-management-system",
    index: "03",
    title: "Inventory Management System",
    stackLabel: "MERN Stack",
    domain: "Supply & Stock",
    category: "operations",
    description:
      "Enterprise stock control covering purchase orders, goods receipts, inventory validation, transaction workflows, and real-time stock management.",
    modules: [
      "Purchase Orders",
      "Goods Receipts",
      "Inventory Validation",
      "Transaction Workflows",
      "Stock Management",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "learning-management-system",
    index: "04",
    title: "Learning Management System",
    stackLabel: "MERN Stack",
    domain: "Education",
    category: "portals",
    description:
      "Academic operations platform featuring enrollment, attendance, assignments, examinations, reporting, and dedicated role-based portals.",
    modules: [
      "Enrollment",
      "Attendance",
      "Assignments",
      "Examinations",
      "Reporting",
      "Role-Based Portals",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "multi-vendor-marketplace",
    index: "05",
    title: "Multi-Vendor Marketplace",
    stackLabel: "MERN Stack",
    domain: "E-Commerce",
    category: "portals",
    description:
      "Scalable commerce platform built with seller verification, product moderation, catalog search, order workflows, and separate seller and customer portals.",
    modules: [
      "Seller Verification",
      "Product Moderation",
      "Catalog Search",
      "Order Workflows",
      "Seller & Customer Portals",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];

export const educationItems: EducationItem[] = [
  {
    title: "M.Sc. Computer Science",
    institution: "Thiruvalluvar University",
    period: "2013 – 2015",
    metric: "CGPA: 7.74",
    details:
      "Postgraduate specialization in computer science, algorithms, database systems, and software engineering.",
    kind: "Degree",
  },
  {
    title: "B.Sc. Computer Science",
    institution: "Thiruvalluvar University",
    period: "2010 – 2013",
    metric: "CGPA: 7.89",
    details:
      "Undergraduate foundation in programming, data structures, relational databases, and web technologies.",
    kind: "Degree",
  },
  {
    title: "Web Development Course",
    institution: "Softlogic Academy (SLA)",
    period: "2021",
    metric: "Grade A",
    details: "Intensive full-stack training covering HTML, CSS, JavaScript, React.js, and Node.js.",
    kind: "Certification",
  },
];

export const navSections = [
  { id: "about", number: "01", label: "About" },
  { id: "experience", number: "02", label: "Experience" },
  { id: "skills", number: "03", label: "Skills" },
  { id: "projects", number: "04", label: "Projects" },
  { id: "education", number: "05", label: "Education" },
  { id: "contact", number: "06", label: "Contact" },
];
