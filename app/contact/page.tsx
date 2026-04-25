"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Facebook,
    Instagram,
    Loader2,
    CheckCircle2,
    MessageCircle,
    Plus,
    Minus
} from "lucide-react";
import { LetterAnimation } from "@/components/shared/LetterAnimation";

type FormData = {
    name: string;
    email: string;
    phone: string;
    projectType: string;
    message: string;
};


const formVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            staggerChildren: 0.1,
            delayChildren: 0.4,
        } as const,
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" } as const,
    },
};

const MapSection = () => {
    const [zoom, setZoom] = useState(16);

    return (
        <section className="pb-12 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative bg-white p-3 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-brand-sage/20 overflow-hidden group h-[500px]"
                >
                    <div className="absolute inset-3 rounded-xl overflow-hidden z-0">
                        <iframe
                            src={`https://maps.google.com/maps?q=12.9135957,80.1945852&z=${zoom}&output=embed&iwloc=near`}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            title="CTI Office Location"
                        ></iframe>
                    </div>

                    {/* Custom Control UI (Top Left as per reference) */}
                    <div className="absolute top-8 left-8 z-30 flex flex-col gap-2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex flex-col bg-white/90 backdrop-blur-md rounded-lg shadow-xl border border-brand-sage/10 overflow-hidden"
                        >
                            <button
                                onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.min(prev + 1, 21)); }}
                                className="w-10 h-10 flex items-center justify-center hover:bg-brand-sage/5 transition-colors text-brand-green border-b border-brand-sage/10 active:scale-95"
                                title="Zoom In"
                            >
                                <Plus size={16} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.max(prev - 1, 1)); }}
                                className="w-10 h-10 flex items-center justify-center hover:bg-brand-sage/5 transition-colors text-brand-green active:scale-95"
                                title="Zoom Out"
                            >
                                <Minus size={16} />
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section >
    );
};

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        setIsSubmitting(true);
        
        // Construct the WhatsApp message with formatting
        const messageText = `*New Project Inquiry from CTI Website*%0A%0A` +
            `*Name:* ${data.name}%0A` +
            `*Email:* ${data.email}%0A` +
            `*Phone:* ${data.phone}%0A` +
            `*Project Type:* ${data.projectType}%0A%0A` +
            `*Message:*%0A${data.message}`;
            
        const whatsappUrl = `https://wa.me/919176145155?text=${messageText}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Show success state locally
        setIsSuccess(true);
        reset();
        setIsSubmitting(false);
        
        // Reset success message after delay
        setTimeout(() => setIsSuccess(false), 5000);
    };

    return (
        <PageWrapper>
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/contact-bg-leaf.jpg"
                        alt="Contact Background"
                        className="w-full h-full object-cover opacity-100"
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="space-y-12">
                            <div>
                                <SectionTag>Get In Touch</SectionTag>
                                <SectionTitle className="drop-shadow-none" noMotion>
                                    <span className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">Let's</span>{" "}
                                    <LetterAnimation text="Build the" className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]" />
                                    <br />
                                    <LetterAnimation text="Impossible" className="italic text-brand-ochre" />
                                    {" "}
                                    <LetterAnimation text="Together" className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]" />
                                </SectionTitle>
                                <p className="text-white leading-relaxed mt-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-semibold">
                                    Whether it's a corporate headquarters, a retail flagship, or a modern campus, our team is ready to provide the expertise you need.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="flex gap-6"
                                >
                                    <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-white border border-brand-sage text-brand-ochre rounded-sm">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Location</h4>
                                        <p className="text-sm text-white leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">
                                            12/36, Indira Gandhi Street, Perumbakkam Main Rd <br />
                                            Medavakkam, Chennai - 600100
                                        </p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                                    className="flex gap-6"
                                >
                                    <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-white border border-brand-sage text-brand-ochre rounded-sm shadow-md">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Email</h4>
                                        <p className="text-sm text-white leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">
                                            sales@ctint.in
                                        </p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                    className="flex gap-6"
                                >
                                    <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-white border border-brand-sage text-brand-ochre rounded-sm shadow-md">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Phone</h4>
                                        <p className="text-sm text-white leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">
                                            +91 91761 45155 <br />
                                            Mon - Sat: 9am - 7pm
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                                className="pt-8"
                            >
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 mb-6 drop-shadow-sm">Social Presence</h4>
                                <div className="flex gap-6 items-center">
                                    <SocialIcon icon={<Facebook size={20} />} label="Facebook" color="#1877f2" />
                                    <SocialIcon 
                                        icon={<MessageCircle size={20} />} 
                                        label="WhatsApp" 
                                        color="#25d366" 
                                        href="https://wa.me/919176145155" 
                                    />
                                    <SocialIcon 
                                        icon={<Instagram size={20} />} 
                                        label="Instagram" 
                                        color="#e4405f" 
                                        href="https://www.instagram.com/interiorsconcepttrunk/?hl=en"
                                    />
                                </div>
                            </motion.div>
                        </div>

                        <motion.div
                            variants={formVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}
                            className="bg-white p-8 md:p-12 shadow-sm border border-brand-sage relative rounded-3xl overflow-hidden"
                        >
                            <AnimatePresence>
                                {isSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, inset: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-white/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-8 rounded-3xl"
                                    >
                                        <CheckCircle2 size={64} className="text-brand-ochre mb-6" />
                                        <h3 className="font-display text-3xl text-brand-green mb-2">Thank You!</h3>
                                        <p className="text-brand-green/60 text-sm italic">"The Impossible, Possible."</p>
                                        <p className="text-brand-green/70 text-sm mt-4">We have received your inquiry and will get back to you within 24 hours.</p>
                                        <button onClick={() => setIsSuccess(false)} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-ochre underline underline-offset-8">Send Another message</button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputBlock label="Full Name" name="name" register={register} errors={errors} placeholder="John Doe" />
                                    <InputBlock label="Email Address" name="email" register={register} errors={errors} placeholder="john@example.com" type="email" />
                                </motion.div>
                                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputBlock label="Phone Number" name="phone" register={register} errors={errors} placeholder="+91 ..." type="tel" />
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40">Project Type</label>
                                        <select {...register("projectType")} className="w-full px-6 py-4 bg-brand-sage/10 border-none text-sm focus:ring-1 focus:ring-brand-ochre outline-none appearance-none">
                                            <option>Corporate Office</option>
                                            <option>Retail / Showroom</option>
                                            <option>Educational / Institutional</option>
                                            <option>Residential</option>
                                            <option>Civil Works Only</option>
                                        </select>
                                    </div>
                                </motion.div>
                                <motion.div variants={itemVariants} className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40">Message</label>
                                    <textarea {...register("message", { required: true })} rows={5} placeholder="Tell us about your project requirements..." className={`w-full px-6 py-4 bg-brand-sage/10 border-none text-sm focus:ring-1 focus:ring-brand-ochre outline-none resize-none ${errors.message ? "ring-1 ring-red-400" : ""}`}></textarea>
                                </motion.div>
                                <motion.button variants={itemVariants} disabled={isSubmitting} className="w-full py-5 bg-brand-green text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-brand-ochre transition-all flex items-center justify-center gap-4 group disabled:opacity-50">
                                    {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <>Send Message <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Visual Spacer for breathing room */}
            <div className="h-4 bg-white" />

            <MapSection />
        </PageWrapper>
    );
}

const SocialIcon = ({ icon, label, color, href }: { icon: React.ReactNode; label: string; color: string; href?: string }) => {
    const content = (
        <div className="relative group cursor-pointer flex flex-col items-center">
            <div
                className="absolute opacity-0 group-hover:opacity-100 group-hover:-top-12 transition-all duration-300 bg-white font-semibold text-xs px-3 py-1.5 rounded-md shadow-xl -top-8 pointer-events-none before:content-[''] before:absolute before:w-2 before:h-2 before:bg-white before:bottom-[-4px] before:left-1/2 before:-translate-x-1/2 before:rotate-45"
                style={{ color }}
            >
                {label}
            </div>
            <div
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:text-white"
                style={{ color }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = color)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
            >
                {icon}
            </div>
        </div>
    );

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                {content}
            </a>
        );
    }

    return content;
};

const InputBlock = ({ label, name, register, errors, placeholder, type = "text" }: any) => (
    <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40">{label}</label>
        <input
            {...register(name, { required: true })}
            type={type}
            placeholder={placeholder}
            className={`w-full px-6 py-4 bg-brand-sage/10 border-none text-sm focus:ring-1 focus:ring-brand-ochre outline-none ${errors[name] ? "ring-1 ring-red-400" : ""}`}
        />
    </div>
);
