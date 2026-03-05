import { useState } from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Instagram, ArrowRight, Mail } from 'lucide-react';

const footerLinks = {
    Services: ['Custom Websites', 'E-Commerce', 'Web Apps', 'UI/UX Design', 'SEO Optimization'],
    Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Press Kit'],
    Resources: ['Case Studies', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
    const [email, setEmail] = useState('');

    return (
        <footer className="bg-ink border-t border-cream/10">
            <div className="container mx-auto px-6 md:px-12 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-black tracking-tight mb-4 text-cream">
                            CODEX<span className="text-accent">CONQUER</span>
                        </div>
                        <p className="text-cream/30 text-sm leading-relaxed mb-6 max-w-xs">
                            Building exceptional web experiences that elevate brands and drive real business results.
                        </p>
                        <div className="flex gap-3">
                            {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    href="#"
                                    className="w-9 h-9 rounded-full border border-cream/15 flex items-center justify-center text-cream/30 hover:text-accent hover:border-accent/50 transition-all"
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-cream/30 mb-5">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-cream/40 text-sm hover:text-accent transition-colors flex items-center gap-1.5 group">
                                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-accent transition-opacity" />
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="mt-14 pt-8 border-t border-cream/5 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <p className="text-cream/20 text-xs uppercase tracking-wider">
                        © {new Date().getFullYear()} CodeXConquer. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 bg-inkMid rounded-sm px-2 py-2 border border-cream/10 w-full max-w-sm">
                        <Mail className="w-4 h-4 text-cream/30 ml-2 shrink-0" />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email for updates"
                            className="bg-transparent flex-1 text-sm text-cream placeholder:text-cream/25 outline-none min-w-0"
                        />
                        <button className="shrink-0 px-4 py-2 bg-accent text-ink text-xs font-black uppercase tracking-wider hover:bg-cream transition-colors rounded-sm">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
