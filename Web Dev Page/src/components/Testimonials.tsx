import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    { name: 'John Miller', role: 'CEO, TechStartup', text: "CodeXConquer transformed our online presence completely. We've seen a 300% increase in leads since launch.", avatar: 'https://codexconquer.com/wp-content/uploads/2023/08/tm3.jpg', stars: 5 },
    { name: 'Sarah Chen', role: 'Founder, E-Shop Pro', text: 'The team delivered an absolutely stunning e-commerce platform that exceeded every expectation. Revenue doubled within the first quarter.', avatar: 'https://codexconquer.com/wp-content/uploads/2023/09/test2.png', stars: 5 },
    { name: 'Marcus Johnson', role: 'Director of Marketing', text: 'Working with their team was seamless from start to finish. The attention to detail and modern design sensibility is world-class.', avatar: 'https://codexconquer.com/wp-content/uploads/2026/01/istockphoto-1503858430-612x612-1.jpg', stars: 5 },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setCurrent(p => (p + 1) % testimonials.length), 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <section className="py-24 bg-ink">
            <div className="container mx-auto px-6 md:px-12">
                <div className="mb-16 pb-8 border-b border-cream/10">
                    <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3">— Testimonials</p>
                    <h2 className="text-5xl md:text-6xl font-black text-cream">What Clients Say</h2>
                </div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-inkMid via-ink to-inkMid border border-cream/10 shadow-[0_30px_80px_rgba(0,0,0,0.8)] px-6 py-8 md:px-10 md:py-10"
                    >
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(190,242,100,0.18),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(244,114,182,0.16),transparent_55%)]" />
                        <div className="relative flex flex-col gap-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="mb-6 flex items-center gap-4">
                                        <div className="w-11 h-11 rounded-full border border-accent/40 bg-black/40 flex items-center justify-center">
                                            <Quote className="w-5 h-5 text-accent" />
                                        </div>
                                        <span className="text-xs uppercase tracking-[0.28em] text-cream/40">
                                            Client Feedback
                                        </span>
                                    </div>

                                    <p className="text-xl md:text-3xl font-black text-cream leading-snug md:leading-tight mb-8">
                                        "{testimonials[current].text}"
                                    </p>
                                    <div className="flex items-center gap-5">
                                        <img
                                            src={testimonials[current].avatar}
                                            alt={testimonials[current].name}
                                            className="w-14 h-14 rounded-full object-cover grayscale"
                                        />
                                        <div>
                                            <div className="font-bold text-cream">{testimonials[current].name}</div>
                                            <div className="text-cream/40 text-sm">{testimonials[current].role}</div>
                                            <div className="flex gap-1 mt-1">
                                                {Array(testimonials[current].stars).fill(null).map((_, j) => (
                                                    <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Controls */}
                    <div className="flex items-center gap-4 mt-8 md:mt-10">
                        <button onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)}
                            className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/40 hover:border-accent hover:text-accent transition-all">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button key={i} onClick={() => setCurrent(i)}
                                    className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2 bg-accent' : 'w-2 h-2 bg-cream/20 hover:bg-cream/40'}`}
                                />
                            ))}
                        </div>
                        <button onClick={() => setCurrent(c => (c + 1) % testimonials.length)}
                            className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/40 hover:border-accent hover:text-accent transition-all">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
