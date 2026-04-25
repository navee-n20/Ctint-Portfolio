export interface Testimonial {
    id: number;
    quote: string;
    clientName: string;
    company: string;
    city: string;
    projectType: string;
}

export const testimonials: Testimonial[] = [
    {
        id: 1,
        quote: "CTI transformed our office into a space that truly inspires our team every day. Their attention to detail in the turnkey execution was remarkable.",
        clientName: "Rohan Mehra",
        company: "NexGen Solutions",
        city: "Chennai",
        projectType: "Corporate"
    },
    {
        id: 2,
        quote: "Working with the CTI team was a seamless experience. They managed the complexity of our institutional project with professional ease and delivered on time.",
        clientName: "Dr. Ananya Singh",
        company: "Westside University",
        city: "Mumbai",
        projectType: "Educational"
    },
    {
        id: 3,
        quote: "The 'Impossible, Possible' tagline is truly reflected in their work. They solved complex structural challenges in our museum project which others found difficult.",
        clientName: "Sanjay Deshmukh",
        company: "Pune Municipality Bureau",
        city: "Pune",
        projectType: "Government"
    }
];
