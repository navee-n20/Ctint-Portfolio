export interface Service {
    id: number;
    slug: string;
    number: string;
    icon: string;
    imageUrl: string;
    servicePageImage: string;
    name: string;
    shortDescription: string;
    fullDescription: string;
    tags: string[];
    features: string[];
}

export const services: Service[] = [
    {
        id: 1,
        slug: "civil-works",
        number: "01",
        icon: "🏗️",
        imageUrl: "/images/civil-works.jpg",
        servicePageImage: "/images/service-page-civil.jpg",
        name: "Civil Works",
        shortDescription: "Expert structural and construction solutions for robust interior foundations.",
        fullDescription: "Our civil works department handles everything from structural modifications and masonry to high-quality flooring and plastering. We ensure that the 'bones' of your space are built to perfection, meeting all safety and quality standards before any design elements are added.",
        tags: ["Structural Work", "Masonry", "Flooring", "Plastering"],
        features: ["Foundation Strengthening", "Waterproofing Solutions", "Wall Partitioning", "Premium Tile & Marble Laying"]
    },
    {
        id: 2,
        slug: "interior-design",
        number: "02",
        icon: "🛋️",
        imageUrl: "/images/interior-design.jpg",
        servicePageImage: "/images/service-page-interior.jpg",
        name: "Interior Design",
        shortDescription: "Bespoke design concepts that blend aesthetics with daily functionality.",
        fullDescription: "We create spaces that tell a story. From initial conceptualization and 3D visualization to space planning and furniture selection, our design process is collaborative and detail-oriented. We specialize in creating environments that reflect your brand identity or personal style.",
        tags: ["Space Planning", "Fit-Out", "Furniture", "3D Visualization"],
        features: ["Custom Furniture Design", "Color Consultation", "Lighting Schemes", "Material Selection"]
    },
    {
        id: 3,
        slug: "electrical-works",
        number: "03",
        icon: "⚡",
        imageUrl: "/images/electrical-works.jpg",
        servicePageImage: "/images/service-page-electrical.jpg",
        name: "Electrical Works",
        shortDescription: "Comprehensive electrical infrastructure and smart lighting systems.",
        fullDescription: "Safety and efficiency are at the core of our electrical services. We provide complete wiring, panel installation, and power backup solutions. Our team also specializes in smart home/office integration and energy-efficient lighting designs that enhance the ambiance of any space.",
        tags: ["Wiring & Panels", "Lighting Design", "Power Backup", "Smart Systems"],
        features: ["Lutron/Smart System Integration", "Energy Audits", "Safety Certification", "Custom Lighting Fixtures"]
    },
    {
        id: 4,
        slug: "hvac-solutions",
        number: "04",
        icon: "❄️",
        imageUrl: "/images/hvac-solutions.jpg",
        servicePageImage: "/images/service-page-hvac.jpg",
        name: "HVAC Solutions",
        shortDescription: "Advanced climate control and ventilation for optimal indoor comfort.",
        fullDescription: "Our HVAC solutions ensure that your interiors remain comfortable year-round. We design and install Central AC, VRF systems, and specialized ventilation for corporate and retail environments. Our systems are focused on air quality, energy efficiency, and quiet operation.",
        tags: ["Central AC", "VRF Systems", "Ventilation", "Duct Work"],
        features: ["Zoned Climate Control", "Air Filtration Systems", "Energy Efficient Units", "Maintenance Contracts"]
    },
    {
        id: 5,
        slug: "corporate-spaces",
        number: "05",
        icon: "🏢",
        imageUrl: "/images/corporate-spaces.jpg",
        servicePageImage: "/images/service-page-corporate.jpg",
        name: "Corporate Spaces",
        shortDescription: "Tailored IT/ITES office interiors designed for maximum productivity.",
        fullDescription: "We understand the unique needs of the corporate world. From modular workstations and ergonomic office layouts to soundproof conference rooms and welcoming receptions, we deliver turnkey office solutions that foster productivity and employee well-being.",
        tags: ["IT/ITES Offices", "Workstations", "Conference Rooms", "Reception"],
        features: ["Acoustic Treatment", "Flexible Workspaces", "Brand-Integrated Design", "Cafeteria & Lounge Planning"]
    },
    {
        id: 6,
        slug: "institutional-retail",
        number: "06",
        icon: "🎓",
        imageUrl: "/images/institutional-retail.jpg",
        servicePageImage: "/images/service-page-retail.jpg",
        name: "Institutional & Retail",
        shortDescription: "Specialized interiors for educational, retail, and government projects.",
        fullDescription: "From dynamic retail showrooms that drive sales to functional educational institutions and high-security government facilities, we provide specialized design and execution services. We manage the unique traffic and durability requirements of public and commercial spaces.",
        tags: ["Educational", "Museums", "Retail", "Government"],
        features: ["Durability-Focused Materials", "Strategic Traffic Flow", "Safety Compliance", "Display & Exhibition Design"]
    }
];