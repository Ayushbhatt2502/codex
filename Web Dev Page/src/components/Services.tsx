import { motion } from 'framer-motion';
import { Code2, ShoppingCart, AppWindow, Palette, TrendingUp, ArrowUpRight } from 'lucide-react';

const services = [
    { num: '01', title: 'Custom Website Development', desc: 'Bespoke websites built from scratch to match your unique brand identity and goals.', icon: Code2 },
    { num: '02', title: 'E-commerce Development', desc: 'High-converting online stores engineered for maximum performance and sales.', icon: ShoppingCart },
    { num: '03', title: 'Web App Development', desc: 'Complex, scalable web applications solving real business problems.', icon: AppWindow },
    { num: '04', title: 'UI/UX Design', desc: 'Intuitive, stunning interfaces that keep users engaged and delighted.', icon: Palette },
    { num: '05', title: 'Website Optimization', desc: 'Lightning-fast load times and perfect technical SEO for your existing site.', icon: TrendingUp },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-ink">
            <div className="container mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-cream/10">
                    <div>
                        <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">— Capabilities</p>
                        <h2 className="text-5xl md:text-6xl font-black text-cream leading-tight">Custom Website Design &<br />Development Services</h2>
                    </div>
                    <p className="text-cream/40 max-w-xs md:text-right text-sm leading-relaxed mt-4 md:mt-0">
                        Full-spectrum digital engineering for brands that demand excellence.
                    </p>
                </div>

                {/* Services List */}
                <div className="flex flex-col divide-y divide-cream/10">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            whileHover={{ scale: 1.01 }}
                            className="group relative flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 cursor-pointer"
                        >
                            {/* Left: Icon + text */}
                            <div className="flex items-start gap-4">
                                <div className="relative">
                                    <div className="absolute -inset-1 rounded-2xl bg-accent/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-accent/30 to-inkMid flex items-center justify-center text-accent shadow-[0_0_18px_rgba(200,255,0,0.25)]">
                                        <service.icon className="w-5 h-5" />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-cream/35">
                                            {service.num}
                                        </span>
                                        <h3 className="text-lg md:text-xl font-semibold text-cream group-hover:text-accent transition-colors">
                                            {service.title}
                                        </h3>
                                    </div>
                                    <p className="text-cream/50 text-sm leading-relaxed max-w-xl">
                                        {service.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Right: Tags + arrow */}
                            <div className="flex items-center gap-3 md:gap-4 md:ml-8">
                                <span className="px-4 py-1 text-[11px] font-medium uppercase tracking-[0.25em] rounded-full border border-cream/20 bg-inkMid/60 text-cream/70">
                                    Creative
                                </span>
                                <span className="px-4 py-1 text-[11px] font-medium uppercase tracking-[0.25em] rounded-full border border-cream/20 bg-inkMid/60 text-cream/70 hidden sm:inline-flex">
                                    Strategy
                                </span>
                                <div className="w-9 h-9 rounded-full border border-cream/15 flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:shadow-[0_0_25px_rgba(200,255,0,0.35)] transition-all ml-1">
                                    <ArrowUpRight className="w-4 h-4 text-cream/45 group-hover:text-ink transition-colors" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
