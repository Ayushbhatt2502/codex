import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Paintbrush, Code2, Rocket } from 'lucide-react';

const steps = [
    { num: '01', title: 'Discovery', desc: 'Deep-dive into your business goals, audience, and competitive landscape.', icon: Search },
    { num: '02', title: 'Planning', desc: 'A detailed project roadmap and technical blueprint, every milestone crystal clear.', icon: FileText },
    { num: '03', title: 'Design Phase', desc: 'High-fidelity wireframes and visual designs refined through iterative feedback.', icon: Paintbrush },
    { num: '04', title: 'Development', desc: 'Clean, scalable, secure code engineered by our expert team.', icon: Code2 },
    { num: '05', title: 'Launch', desc: 'Thorough QA and smooth zero-downtime deployment. Then we celebrate.', icon: Rocket },
];

export default function Process() {
    const [hovered, setHovered] = useState<number | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const stepRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const handleScroll = () => {
            const centerY = window.innerHeight / 2;
            let closestIndex = 0;
            let closestDistance = Infinity;

            stepRefs.current.forEach((el, index) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const stepCenter = rect.top + rect.height / 2;
                const distance = Math.abs(stepCenter - centerY);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestIndex = index;
                }
            });

            setActiveIndex(closestIndex);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section id="process" className="py-24 bg-inkMid">
            <div className="container mx-auto px-6 md:px-12">
                {/* Header */}
                <div className="mb-16 pb-8 border-b border-cream/10">
                    <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">— How We Work</p>
                    <h2 className="text-5xl md:text-6xl font-black text-cream">Our Process</h2>
                </div>

                {/* Steps as interactive vertical timeline */}
                <div className="space-y-0 relative">
                    {/* Single continuous vertical line */}
                    {/* <div className="hidden md:block absolute left-[4.15rem] top-0 bottom-0 border-l border-cream/15 pointer-events-none" /> */}
                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`group relative flex items-start gap-8 py-6 md:py-7 px-4 -mx-4 rounded-lg cursor-pointer transition-colors ${
                                    hovered === i || activeIndex === i ? 'bg-ink/40' : 'bg-transparent'
                                }`}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                                ref={(el) => {
                                    if (el) stepRefs.current[i] = el;
                                }}
                                data-cursor-hover
                            >
                                {/* Glowing segment of the vertical line for completed / current steps */}
                                <div
                                    className={`hidden md:block absolute left-[4.15rem] top-0 bottom-0 border-l pointer-events-none transition-colors ${
                                        activeIndex >= i
                                            ? 'border-accent shadow-[0_0_16px_rgba(190,242,100,0.6)]'
                                            : 'border-transparent'
                                    }`}
                                />
                                {/* Step num */}
                                <span className="text-cream/15 text-4xl font-black font-mono w-16 shrink-0 group-hover:text-accent/40 transition-colors">
                                    {step.num}
                                </span>

                                {/* Icon bubble */}
                                <motion.div
                                    className="relative w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-full border border-cream/15 flex items-center justify-center bg-ink/40 group-hover:border-accent/60 group-hover:bg-accent/10 transition-all"
                                    whileHover={{ scale: 1.04 }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                >
                                    <Icon className="w-5 h-5 text-cream/40 group-hover:text-accent transition-colors" />
                                </motion.div>

                                {/* Text & expanding panel */}
                                <div className="flex-1">
                                    <div className="flex items-center justify-between gap-3 mb-1">
                                        <h3 className={`text-base md:text-lg font-semibold transition-colors ${
                                            hovered === i || activeIndex === i ? 'text-accent' : 'text-cream'
                                        }`}>
                                            {step.title}
                                        </h3>
                                        <span className="hidden md:inline-block text-[10px] tracking-[0.2em] uppercase text-cream/30 group-hover:text-accent/60 transition-colors">
                                            Step {step.num}
                                        </span>
                                    </div>

                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={
                                            hovered === i || activeIndex === i
                                                ? { height: 'auto', opacity: 1, marginTop: 6 }
                                                : { height: 0, opacity: 0, marginTop: 0 }
                                        }
                                        transition={{ duration: 0.25 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-cream/60 text-xs md:text-sm leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
