import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export default function CTA() {
    return (
        <section id="contact" className="py-24 bg-inkMid overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.7 }}
                    className="relative rounded-2xl border border-cream/10 bg-ink p-12 md:p-20 overflow-hidden"
                >
                    {/* Accent glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full border border-accent/10" />

                    <div className="relative z-10 text-center max-w-3xl mx-auto">
                        <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-6">— Ready to Start?</p>

                        <h2 className="text-5xl md:text-7xl font-black text-cream leading-tight mb-6">
                            Ready to Build<br />
                            <span className="text-accent">Your Next</span><br />
                            Website?
                        </h2>

                        <p className="text-cream/40 text-lg mb-12 max-w-lg mx-auto">
                            Let's turn your vision into a digital masterpiece. Our team is ready to build something extraordinary.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-10 py-4 bg-accent text-ink font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-cream transition-colors rounded-sm">
                                Start Your Project <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="px-10 py-4 border border-cream/20 text-cream font-semibold text-sm uppercase tracking-wider hover:border-cream/60 flex items-center justify-center gap-2 transition-colors rounded-sm">
                                <Phone className="w-4 h-4" /> Book a Call
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
