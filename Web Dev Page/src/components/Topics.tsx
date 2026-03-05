import { motion } from 'framer-motion';

const topics = [
    {
        label: 'Web Design',
        image: 'https://codexconquer.com/wp-content/uploads/2026/01/istockphoto-1503858430-612x612-1.jpg',
    },
    { label: 'HTML 5', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/tc2.png' },
    { label: 'WordPress', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/tc3.png' },
    { label: 'React', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/tc4.png' },
    { label: 'CSS 3', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/tc5.png' },
    { label: 'JavaScript', image: 'https://themexriver.com/wp/haptic-wp/wp-content/uploads/2023/08/tc6.png' },
];

export default function Topics() {
    return (
        <section className="py-20 bg-ink">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase mb-3">
                        Topics
                    </p>
                    <h2 className="text-3xl md:text-4xl font-black text-cream mb-2">
                        Topics Will Enhance
                    </h2>
                    <h2 className="text-3xl md:text-4xl font-black text-cream">
                        Your Skills
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 md:gap-8"
                >
                    {topics.map((topic, index) => (
                        <motion.button
                            key={topic.label}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ y: -4, scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-cream/10 bg-inkMid/60 hover:border-accent/60 hover:bg-inkMid/90 transition-all shadow-[0_14px_40px_rgba(0,0,0,0.65)] flex items-center justify-center overflow-hidden"
                            data-cursor-hover
                        >
                            <img
                                src={topic.image}
                                alt={topic.label}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-ink/40 hover:bg-ink/10 transition-colors" />
                            <span className="relative z-10 text-xs md:text-sm font-semibold uppercase tracking-wide text-cream">
                                {topic.label}
                            </span>
                        </motion.button>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

