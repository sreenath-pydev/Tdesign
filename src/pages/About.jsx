import { motion } from 'framer-motion';
import {
    UserGroupIcon,
    SparklesIcon,
    GlobeAmericasIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import homeImage from '../assets/home.png';
import serviceImage from '../assets/service.png';

const values = [
    {
        title: 'Precision',
        description: 'Uncompromising attention to detail in every micron. We believe that perfection is not an accident, but a habit.',
        icon: ShieldCheckIcon
    },
    {
        title: 'Innovation',
        description: 'Embracing new technologies like Scientific Molding and 5-Axis machining to solve tomorrow\'s challenges today.',
        icon: SparklesIcon
    },
    {
        title: 'Integrity',
        description: 'Building transparent, long-term partnerships based on trust, honesty, and consistent delivery.',
        icon: UserGroupIcon
    },
    {
        title: 'Sustainability',
        description: 'Committed to eco-friendly manufacturing practices that minimize waste and energy consumption.',
        icon: GlobeAmericasIcon
    }
];

export default function About() {
    return (
        <>
            <SEO
                title="About TD Design | Precision Mold Manufacturing Experts"
                description="Learn about TD Design's 30+ year history in precision mold manufacturing. Discover our mission, values, and commitment to medical-grade quality."
                canonicalUrl="/about"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        {/* Background Image with Overlay */}
                        <img
                            src={homeImage}
                            alt="TD Design Facility"
                            className="absolute inset-0 w-full h-full object-cover opacity-20"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-neutral-900/80 to-neutral-50 z-10" />
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#D61F26 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                    </div>

                    <div className="container-custom relative z-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary-500/50 bg-primary-900/20 text-primary-400 text-sm font-medium mb-6">
                                <span className="flex h-2 w-2 rounded-full bg-primary-50 mr-2 animate-pulse" />
                                Est. 1995
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                                Engineered for <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Excellence</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                                A legacy of innovation in precision manufacturing, transforming complex engineering challenges into tangible reality.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Our Story */}
                <section className="py-24 bg-white">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
                                <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-accent-silver/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-100">
                                    <img src={serviceImage} alt="Our History" className="w-full h-auto" />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Story</h2>
                                <h3 className="text-xl text-primary-600 font-medium mb-6">30+ Years of Manufacturing Mastery</h3>
                                <div className="space-y-4 text-neutral-600 leading-relaxed">
                                    <p>
                                        What started as a modest tool and die shop has evolved into a world-class engineering partner for the medical, automotive, and aerospace industries. Founded on the principles of craftsmanship and integrity, TD Design has consistently pushed the boundaries of what is possible in mold manufacturing.
                                    </p>
                                    <p>
                                        Over the decades, we have embraced every wave of technological advancement—from the early days of CNC machining to today's AI-driven simulation and automated quality control systems. Yet, our core philosophy remains unchanged: <strong>Precision is paramount.</strong>
                                    </p>
                                    <p>
                                        Today, we are proud to be a trusted partner for global brands, delivering not just molds, but complete manufacturing solutions that drive innovation and success.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-24 bg-neutral-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                    <div className="container-custom relative z-10">
                        <div className="grid md:grid-cols-2 gap-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-neutral-800/50 p-10 rounded-2xl border border-neutral-700 hover:border-primary-500/50 transition-colors duration-300"
                            >
                                <h3 className="text-2xl font-bold mb-4 flex items-center">
                                    <span className="w-8 h-1 bg-primary-500 mr-3 rounded-full" />
                                    Our Mission
                                </h3>
                                <p className="text-lg text-neutral-300 leading-relaxed">
                                    To deliver superior engineering solutions that empower our clients to innovate and scale. We strive to exceed expectations through technical excellence, continuous improvement, and a customer-centric approach to manufacturing.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="bg-neutral-800/50 p-10 rounded-2xl border border-neutral-700 hover:border-accent-silver/50 transition-colors duration-300"
                            >
                                <h3 className="text-2xl font-bold mb-4 flex items-center">
                                    <span className="w-8 h-1 bg-accent-silver mr-3 rounded-full" />
                                    Our Vision
                                </h3>
                                <p className="text-lg text-neutral-300 leading-relaxed">
                                    To be the global benchmark for precision mold manufacturing, recognized for our ability to solve the most complex engineering challenges while fostering a sustainable and ethical manufacturing ecosystem.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="py-24 bg-neutral-50">
                    <div className="container-custom">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Core Values</h2>
                            <p className="mt-4 text-lg text-neutral-600">
                                The principles that guide every decision, design, and delivery.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-neutral-100 hover:shadow-lg transition-all duration-300 text-center group"
                                >
                                    <div className="w-16 h-16 mx-auto bg-primary-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                                        <value.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-3">{value.title}</h3>
                                    <p className="text-neutral-600 text-sm leading-relaxed">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 bg-white border-t border-neutral-100">
                    <div className="container-custom">
                        <div className="bg-primary-900 rounded-3xl overflow-hidden relative">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                            <div className="relative z-10 px-6 py-20 md:py-24 text-center">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Build the Future?</h2>
                                <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-10">
                                    Join us in creating the next generation of precision products. Let's discuss how our expertise can align with your vision.
                                </p>
                                <a href="/contact" className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-base font-bold text-primary-900 hover:bg-neutral-100 transition-colors shadow-lg">
                                    Partner With Us
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
