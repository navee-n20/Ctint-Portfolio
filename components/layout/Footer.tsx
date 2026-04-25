import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, Instagram, MessageCircle } from "lucide-react";
import Logo from "@/components/shared/Logo";

export default function Footer() {
    return (
        <footer className="bg-brand-green text-white pt-20 pb-10 relative z-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Col */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block group mb-2">
                            <Logo light={true} className="scale-85 origin-left transition-transform duration-300 md:scale-95 group-hover:scale-90" />
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            One Stop Solutions for all Interior, Civil & Technology needs. MSME Registered.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <span className="px-3 py-1 border border-white/20 text-[9px] uppercase tracking-widest">MSME Registered</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-ochre">Quick Links</h4>
                        <ul className="space-y-4">
                            {["Home", "About Us", "Services", "Projects", "Why CTI", "Contact"].map((link) => (
                                <li key={link}>
                                    <Link
                                        href={
                                            link === "Home" ? "/" : 
                                            link === "About Us" ? "/about" :
                                            `/${link.toLowerCase().replace(" ", "-")}`
                                        }
                                        className="text-white/70 hover:text-brand-ochre text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-ochre">Our Services</h4>
                        <ul className="space-y-4">
                            {["Interior Design", "Civil Works", "Electrical Works", "HVAC Solutions", "Corporate Spaces", "Institutional Solutions"].map((service) => (
                                <li key={service} className="text-white/70 text-sm">
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-ochre">Contact Us</h4>
                        <ul className="space-y-5">
                            <li className="flex gap-4">
                                <MapPin size={18} className="text-brand-ochre shrink-0" />
                                <div className="text-white/70 text-sm flex flex-col">
                                    <span className="font-bold text-white mb-1">Chennai (HQ)</span>
                                    <span>12/36, Indira Gandhi Street, Perumbakkam Main Rd, Medavakkam, Chennai - 600100</span>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <Mail size={18} className="text-brand-ochre shrink-0" />
                                <span className="text-white/70 text-sm">sales@ctint.in</span>
                            </li>
                            <li className="flex gap-4">
                                <Phone size={18} className="text-brand-ochre shrink-0" />
                                <div className="flex flex-col text-white/70 text-sm">
                                    <span>+91 91761 45155</span>
                                </div>
                            </li>
                            <li className="pt-4 flex gap-4 relative z-30 pointer-events-auto">
                                <a 
                                    href="https://www.instagram.com/interiorsconcepttrunk/?hl=en" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex w-10 h-10 items-center justify-center rounded-full bg-white/10 hover:bg-brand-ochre text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                                    aria-label="Follow us on Instagram"
                                >
                                    <Instagram size={20} className="drop-shadow-sm" />
                                </a>
                                <a 
                                    href="https://wa.me/919176145155" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex w-10 h-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#25d366] text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                                    aria-label="Contact us on WhatsApp"
                                >
                                    <MessageCircle size={20} className="drop-shadow-sm" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">
                        &copy; 2025 Concept Trunk Interiors. All Rights Reserved.
                    </p>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">
                        Designed with <span className="text-brand-ochre">✦</span> for Excellence
                    </p>
                </div>
            </div>
        </footer>
    );
}
