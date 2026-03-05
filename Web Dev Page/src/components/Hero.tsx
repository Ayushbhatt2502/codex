import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { ArrowRight, ArrowDown } from 'lucide-react';
import * as THREE from 'three';

function WireframeSphere() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x += delta * 0.08;
            ref.current.rotation.y += delta * 0.12;
        }
    });
    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
            <mesh ref={ref}>
                <icosahedronGeometry args={[1.6, 1]} />
                <meshStandardMaterial color="#c8ff00" wireframe opacity={0.25} transparent />
            </mesh>
        </Float>
    );
}

function WireframeTorus() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x += delta * 0.15;
            ref.current.rotation.z += delta * 0.1;
        }
    });
    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1}>
            <mesh ref={ref} position={[3.5, -0.5, -2]}>
                <torusGeometry args={[1, 0.28, 16, 32]} />
                <meshStandardMaterial color="#2563eb" wireframe opacity={0.2} transparent />
            </mesh>
        </Float>
    );
}

export default function Hero() {
    const typewriterWords = ['EXPERIENCES', 'BRANDS', 'PLATFORMS', 'PRODUCTS'];
    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = typewriterWords[wordIndex];
        const isWordComplete = displayText === currentWord && !isDeleting;
        const typingSpeed = isDeleting ? 60 : 120;
        const delay = isWordComplete ? 1000 : typingSpeed;

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentWord.length) {
                    setDisplayText(currentWord.slice(0, displayText.length + 1));
                } else {
                    setIsDeleting(true);
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(currentWord.slice(0, displayText.length - 1));
                } else {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % typewriterWords.length);
                }
            }
        }, delay);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex]);

    const dynamicWord = displayText;

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spring = { stiffness: 60, damping: 20 };

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), spring);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), spring);
    const parallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), spring);
    const parallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), spring);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <section
            className="relative min-h-screen flex flex-col justify-end pb-16 pt-28 overflow-hidden bg-ink"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* 3D Canvas Background */}
            <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="absolute inset-0 z-0 opacity-60 pointer-events-none"
            >
                <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
                    <ambientLight intensity={0.3} />
                    <pointLight position={[5, 5, 5]} color="#c8ff00" intensity={1.5} />
                    <pointLight position={[-5, -5, 3]} color="#2563eb" intensity={1} />
                    <WireframeSphere />
                    <WireframeTorus />
                </Canvas>
            </motion.div>

            {/* Radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_40%,rgba(37,99,235,0.08),transparent)] pointer-events-none" />

            {/* Content */}
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                {/* Tag line */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    className="flex items-center gap-3 mb-8"
                >
                    <div className="w-8 h-px bg-accent" />
                    <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">Web Development Agency</span>
                </motion.div>

                {/* Big editorial headline */}
                <motion.div
                    style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                >
                    <h1 className="text-[clamp(2rem,5.5vw,6rem)] font-black leading-[0.92] tracking-tight text-cream">
                        {[
                            { text: 'WE BUILD', cls: '' },
                            { text: 'DIGITAL', cls: 'text-accent italic' },
                            { text: dynamicWord, cls: '' },
                            { text: 'THAT SCALE', cls: 'text-cream/30' },
                        ].map((line, i) => (
                            <div key={i} className="overflow-hidden">
                                <motion.span
                                    className={`block ${line.cls} ${i === 2 ? 'min-h-[1.1em]' : ''}`}
                                    initial={{ y: '110%', opacity: 0 }}
                                    animate={{ y: '0%', opacity: 1 }}
                                    transition={{
                                        delay: 0.35 + i * 0.13,
                                        duration: 0.75,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {line.text}
                                </motion.span>
                            </div>
                        ))}
                    </h1>
                </motion.div>

                {/* Bottom row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                    className="flex flex-col md:flex-row md:items-end justify-between mt-14 gap-8"
                >
                    <div className="max-w-sm">
                        <p className="text-cream/50 text-base leading-relaxed">
                            High-performance websites and web applications tailored to your business goals. Stunning design, flawless function.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <motion.a
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            href="#services"
                            className="px-8 py-4 bg-accent text-ink font-black text-sm uppercase tracking-wider flex items-center gap-2 rounded-sm hover:bg-cream transition-colors"
                        >
                            Explore Services <ArrowRight className="w-4 h-4" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            href="#portfolio"
                            className="px-8 py-4 border border-cream/20 text-cream font-semibold text-sm uppercase tracking-wider hover:border-cream/60 transition-colors rounded-sm"
                        >
                            View Work
                        </motion.a>
                    </div>
                </motion.div>

                {/* Stats bottom bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.8 }}
                    className="flex gap-10 mt-14 pt-8 border-t border-cream/10"
                >
                    {[
                        { value: '150+', label: 'Projects' },
                        { value: '98%', label: 'Satisfaction' },
                        { value: '3yrs', label: 'Experience' },
                    ].map((stat, i) => (
                        <div key={i}>
                            <div className="text-2xl md:text-3xl font-black text-cream">{stat.value}</div>
                            <div className="text-xs text-cream/40 uppercase tracking-widest mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 right-12 flex flex-col items-center gap-2"
            >
                <span className="text-cream/30 text-xs uppercase tracking-[0.3em] rotate-90 ml-2">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <ArrowDown className="w-4 h-4 text-cream/30" />
                </motion.div>
            </motion.div>
        </section>
    );
}
