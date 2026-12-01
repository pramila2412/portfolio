export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string[];
    technologies: string[];
    year: string;
    role: string;
    images: string[];
    status?: string;
    liveUrl?: string;
}

export const projects: Project[] = [
    {
        slug: "the-holding-hands",
        title: "The Holding Hands",
        description: "Patient and clinician portals for video check-ins, mood surveys, and mental health workflows.",
        longDescription: [
            "Built and integrated patient and clinician portals with backend APIs for video check-ins, mood surveys, and mental health screening questionnaires.",
            "Developed clinician review workflows for AI-generated insights, patient progress tracking, and doctor feedback.",
            "Implemented role-based access and full-stack workflows across patient and clinician experiences."
        ],
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
        year: "2026",
        role: "MERN Stack Developer",
        images: ["/assets/hold1.png", "/assets/hold2.png", "/assets/hold3.png"],
        liveUrl: "https://theholdinghands.com/"
    },
    {
        slug: "interior-crm",
        title: "Interior CRM",
        description: "Interior design management system with a shareable live client portal.",
        longDescription: [
            "Developed an interior design management system covering client inquiries, project progress, cost estimates, material orders, factory production, and installations.",
            "Added a shareable client portal for live project tracking, estimate approvals, PDF downloads, and milestone payments.",
            "Built responsive UI workflows and backend APIs for seamless internal and client collaboration."
        ],
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
        year: "2026",
        role: "MERN Stack Developer",
        images: ["/assets/crm1.png", "/assets/crm2.png", "/assets/crm3.png"],
        liveUrl: "https://interior-crm-three.vercel.app/"
    },
    {
        slug: "swasti-healthcare",
        title: "Swasti Healthcare",
        description: "PET/CT and Nuclear Medicine centre website with online appointment booking and admin dashboard.",
        longDescription: [
            "Developed a responsive website for a PET/CT and Nuclear Medicine centre, enabling visitors to explore scans, clinics, and doctors and book appointments online.",
            "Included an admin dashboard for managing bookings, services, and clinic information.",
            "Built clean, accessible user interfaces and full-stack booking management workflows."
        ],
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
        year: "2026",
        role: "MERN Stack Developer",
        images: ["/assets/swasti1.png", "/assets/swasti2.png", "/assets/swasti3.png"],
        liveUrl: "https://swasti-app-ivory.vercel.app/"
    },
    {
        slug: "mount-zion-school",
        title: "Mount Zion School",
        description: "MERN-stack school management system with portals for administrators, staff, and parents.",
        longDescription: [
            "Developed a comprehensive school management system using the MERN stack.",
            "Built dedicated portals with role-based access for administrators, staff, and parents.",
            "Streamlined school operations, academic tracking, and communication channels."
        ],
        technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
        year: "2026",
        role: "MERN Stack Developer",
        images: ["/assets/school1.webp", "/assets/school2.webp", "/assets/school3.webp"],
        liveUrl: "https://mountzionschool.in/"
    },
    {
        slug: "quantzi-website",
        title: "Quantzi",
        description: "Quantzi company website.",
        longDescription: [
            "Developed the Quantzi company website using Next.js.",
            "Created a modern, fast, and responsive web experience.",
            "Ensured cross-device compatibility and optimized page performance."
        ],
        technologies: ["Next.js", "React.js", "Tailwind CSS"],
        year: "2025",
        role: "Software Developer",
        images: ["/assets/quantzi1.webp", "/assets/quantzi2.webp", "/assets/quantzi3.webp"],
        liveUrl: "https://www.quantzi.co/"
    },
    {
        slug: "avita-residency",
        title: "Avita Residency",
        description: "PG management admin panel webapp for Avita Residency.",
        longDescription: [
            "Developed a PG management admin panel webapp using React.js.",
            "Built modules for KYC verification, staff management, and booking management.",
            "Implemented mess tracking, expense and income monitoring."
        ],
        technologies: ["React.js", "Node.js", "Admin Panel"],
        year: "2025",
        role: "Software Developer",
        images: ["/assets/avita1.webp", "/assets/avita2.webp", "/assets/avita3.webp"],
        liveUrl: "https://avitaresidences.in/"
    },
    {
        slug: "bme-bazaar",
        title: "BME Bazaar",
        description: "Full-stack marketplace platform for used medical equipment.",
        longDescription: [
            "Built a full-stack marketplace platform similar to OLX for medical equipment.",
            "Features include verified sellers, secure buyer access, and listing approval systems.",
            "Created admin moderation tools for user and product management."
        ],
        technologies: ["Next.js", "Node.js", "MongoDB"],
        year: "2025",
        role: "Software Developer",
        images: ["/assets/bme1.webp", "/assets/bme2.webp", "/assets/bme3.webp"],
        liveUrl: "https://www.bmebazaar.com/"
    },
    {
        slug: "success-shipping",
        title: "Success Shipping",
        description: "Company website with CMS functionality.",
        longDescription: [
            "Built a simple and responsive company website with CMS functionality.",
            "Implemented page-wise content management features.",
            "Ensured high performance and SEO best practices."
        ],
        technologies: ["React.js", "CMS", "Frontend"],
        year: "2025",
        role: "Software Developer",
        images: ["/assets/sss1.webp", "/assets/sss2.webp", "/assets/sss3.webp"],
        liveUrl: "https://www.successshipping.in/"
    }
];
