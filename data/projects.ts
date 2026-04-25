export interface Project {
    id: number;
    slug: string;
    name: string;
    type: string;
    city: string;
    icon: string;
    bgGradient: string;
    shortDescription: string;
    fullDescription: string;
    area: string;
    duration: string;
    services: string[];
    featured: boolean;
    image?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "tech-park-office",
        name: "Tech Park Office Interior",
        type: "Corporate",
        city: "Chennai",
        icon: "🏢",
        bgGradient: "bg-gradient-to-br from-green-900 to-green-950",
        shortDescription: "A high-tech workspace for a leading IT firm in Chennai.",
        fullDescription: "This 50,000 sq ft office for a global tech firm was designed to encourage collaboration and innovation. We implemented a biophilic design approach combined with state-of-the-art smart systems and ergonomic workstations.",
        area: "50,000 sq ft",
        duration: "4 months",
        services: ["Interior Design", "Civil Works", "Electrical", "HVAC"],
        featured: true,
        image: "/images/why-cti-industrial.jpg"
    },
    {
        id: 2,
        slug: "administrative-office-interior",
        name: "Administrative Office Interior",
        type: "Corporate",
        city: "Mumbai",
        icon: "🏢",
        bgGradient: "bg-gradient-to-br from-amber-800 to-amber-950",
        shortDescription: "Modernizing a prestigious administrative office in Mumbai.",
        fullDescription: "A turnkey interior project for a high-profile administrative office in Mumbai. The design focuses on productivity, ergonomics, and a premium aesthetic that reflects the organization's legacy.",
        area: "45,000 sq ft",
        duration: "5 months",
        services: ["Interior Design", "Civil Works", "Electrical"],
        featured: false,
        image: "/images/tech-park-office-interior.jpg"
    },
    {
        id: 3,
        slug: "office-reception-v2",
        name: "Office Reception",
        type: "Corporate",
        city: "Mumbai",
        icon: "🛎️",
        bgGradient: "bg-gradient-to-br from-blue-900 to-blue-950",
        shortDescription: "A grand entrance that defines the corporate identity.",
        fullDescription: "The reception area serves as the first point of contact for the brand. We used premium marble, custom lighting, and bespoke furniture to create a lasting impression of professionalism and luxury.",
        area: "4,500 sq ft",
        duration: "3 months",
        services: ["Interior Design", "Lighting Design", "Civil Works"],
        featured: false,
        image: "/images/office-reception.png"
    },
    {
        id: 4,
        slug: "meeting-room-interior",
        name: "Meeting Room Interior",
        type: "Corporate",
        city: "Chennai",
        icon: "🤝",
        bgGradient: "bg-gradient-to-br from-green-800 to-green-900",
        shortDescription: "A sophisticated meeting environment for critical discussions.",
        fullDescription: "This high-end meeting room features integrated AV technology, acoustic treatment, and premium furniture to facilitate seamless collaboration and professional presentations.",
        area: "2,500 sq ft",
        duration: "2 months",
        services: ["Interior Design", "Acoustics", "Electrical"],
        featured: false,
        image: "/images/luxury-showroom-interior.jpg"
    },
    {
        id: 5,
        slug: "conference-room-interior",
        name: "Conference Room Interior",
        type: "Corporate",
        city: "Mumbai",
        icon: "👥",
        bgGradient: "bg-gradient-to-br from-indigo-900 to-indigo-950",
        shortDescription: "A state-of-the-art conference facility with acoustic optimization.",
        fullDescription: "This executive conference room features a custom U-shaped modular table, ergonomic mesh seating, and high-performance 3D acoustic wall panels designed for optimal sound clarity during board meetings.",
        area: "1,200 sq ft",
        duration: "2 months",
        services: ["Interior Design", "Acoustics", "AV Integration"],
        featured: true,
        image: "/images/conference-room-v3.png"
    },
    {
        id: 6,
        slug: "corporate-office-reception",
        name: "Corporate Office Reception",
        type: "Corporate",
        city: "Mumbai",
        icon: "🛎️",
        bgGradient: "bg-gradient-to-br from-blue-900 to-blue-950",
        shortDescription: "A grand entrance that defines the corporate identity.",
        fullDescription: "The reception area serves as the first point of contact for the brand. We used premium marble, custom lighting, and bespoke furniture to create a lasting impression of professionalism and luxury.",
        area: "4,000 sq ft",
        duration: "3 months",
        services: ["Interior Design", "Lighting Design", "Civil Works"],
        featured: false,
        image: "/images/corporate-office-reception.png"
    },
    {
        id: 7,
        slug: "corporate-cafeteria",
        name: "Corporate Cafeteria",
        type: "Corporate",
        city: "Pune",
        icon: "🍴",
        bgGradient: "bg-gradient-to-br from-gray-800 to-gray-950",
        shortDescription: "A vibrant and functional cafeteria for a corporate office.",
        fullDescription: "Designed to be a space for relaxation and connection, this corporate cafeteria combines durable materials with a modern aesthetic to create a welcoming break area for employees.",
        area: "8,000 sq ft",
        duration: "3 months",
        services: ["Interior Design", "Civil Works", "Electrical"],
        featured: false,
        image: "/images/corporate-cafeteria.png"
    },
    {
        id: 8,
        slug: "recreational-breakout-zone",
        name: "Recreational Breakout Zone",
        type: "Corporate",
        city: "Bangalore",
        icon: "🎮",
        bgGradient: "bg-gradient-to-br from-rose-900 to-rose-950",
        shortDescription: "A creative and energetic space for employee rejuvenation.",
        fullDescription: "This breakout zone was designed to foster creativity and provide employees with a space to unwind. Featuring vibrant colors, modular seating, and recreational facilities, it's a hub for informal interactions.",
        area: "12,000 sq ft",
        duration: "4 months",
        services: ["Interior Design", "Acoustics", "Lighting Design"],
        featured: true,
        image: "/images/recreational-breakout-zone.png"
    }
];
