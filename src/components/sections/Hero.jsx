import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import homeImage from '../../assets/home.png';
import projectImage from '../../assets/project.png';
import serviceImage from '../../assets/service.png';
import contactImage from '../../assets/contact.png';

const backgroundImages = [
    homeImage,
    projectImage,
    serviceImage,
    contactImage
];

export default function Hero() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-900 text-white">
            {/* Full Screen Background Slider */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <img
                            src={backgroundImages[currentImageIndex]}
                            alt="Background"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Overlay to ensure text readability */}
                {/* Overlay to ensure text readability - Left side focus */}
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/95 via-neutral-900/70 to-transparent transition-opacity duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

                {/* Clean Mesh/Grid Overlay */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#D61F26 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="container-custom relative z-20 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary-500/50 bg-black/40 text-primary-400 text-sm font-medium backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2 animate-pulse" />
                        Medical-Grade Awareness
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                        Where Innovation <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-primary-400 to-accent-silver">
                            Meets Precision
                        </span>
                    </h1>

                    <p className="text-xl text-neutral-200 max-w-lg leading-relaxed drop-shadow-md">
                        At TDSign we specialize in delivering world-class mold design and manufacturing solutions that empower industries to innovate, scale, and succeed.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/contact" className="btn-primary flex items-center justify-center">
                            Start Your Project
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </Link>
                        <Link to="/case-studies" className="btn-secondary bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white backdrop-blur-sm">
                            View Case Studies
                        </Link>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex items-center gap-8">
                        <div>
                            <p className="text-3xl font-bold text-white">30+</p>
                            <p className="text-sm text-neutral-400">Years Experience</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">50M+</p>
                            <p className="text-sm text-neutral-400">Parts Made</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ y, opacity }}
                    className="relative hidden lg:flex items-center justify-center h-[600px] w-full"
                >
                    {/* Right side left intentionally open to showcase the background slider images */}
                </motion.div>
            </div>
        </section>
    )
}
