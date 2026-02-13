import { motion } from 'framer-motion';
import {
    Square3Stack3DIcon,
    BoltIcon,
    DocumentTextIcon,
    CubeIcon,
    FireIcon,
    LightBulbIcon,
    UserGroupIcon,
    ArrowsRightLeftIcon,
    BeakerIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import serviceImage from '../assets/service.png';
import projectImage from '../assets/project.png';
import homeImage from '../assets/home.png';

export default function ServicesPage() {
    return (
        <div className="pt-20">
            <SEO
                title="Engineering Expertise - TD Design | Mold Design & Product Development"
                description="Comprehensive engineering services: Injection Mold Design, Die Casting, Product Development, Moldflow Analysis, and Reverse Engineering."
                canonicalUrl="/services"
            />

            {/* Hero Section */}
            <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={serviceImage}
                        alt="Engineering Services"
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
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                            Key Areas of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Expertise</span>
                        </h1>
                        <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                            Innovative design, precision engineering, and advanced analysis for superior development and performance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Section 1: Mold & Tooling Engineering */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Mold & Tooling Architecture</h2>
                            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                                We specialize in designing robust, high-performance tooling that ensures manufacturing feasibility from the very first shot.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <Square3Stack3DIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Injection Mold Design (2D & 3D)</h3>
                                        <p className="text-neutral-600 mt-2">Complex multi-cavity molds, unscrewing molds, and overmolds prioritizing cycle time reduction.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <FireIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Die Casting Die Design</h3>
                                        <p className="text-neutral-600 mt-2">High-pressure solutions for aluminum/zinc alloys, optimized for thermal performance.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <DocumentTextIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Thermoforming Design</h3>
                                        <p className="text-neutral-600 mt-2">Custom tooling for thin-gauge packaging and heavy-gauge industrial parts.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <ArrowsRightLeftIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Extrusion</h3>
                                        <p className="text-neutral-600 mt-2">Profile and pipe extrusion tooling design for various complex polymers.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img src={serviceImage} alt="Mold Design" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <div className="text-sm font-bold text-primary-400 mb-2">PRECISION TOOLING</div>
                                <div className="text-2xl font-bold">Built for Scale</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 2: Product Development */}
            <section className="py-24 bg-neutral-50 border-y border-neutral-200">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-2 lg:order-1 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img src={projectImage} alt="Product Design" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <div className="text-sm font-bold text-primary-400 mb-2">INNOVATION LAB</div>
                                <div className="text-2xl font-bold">Concept to Reality</div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 lg:order-2"
                        >
                            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Product Development</h2>
                            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                                We transform abstract ideas into manufacturable products, balancing aesthetics, ergonomics, and production costs.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-primary-600">
                                        <LightBulbIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Product Design</h3>
                                        <p className="text-neutral-600 mt-2">From concept sketches to parametric CAD models ready for prototyping.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-primary-600">
                                        <CubeIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Reverse Engineering</h3>
                                        <p className="text-neutral-600 mt-2">Accurate 3D reconstruction using scanning/CMM data for legacy parts.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-primary-600">
                                        <UserGroupIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Development Consulting</h3>
                                        <p className="text-neutral-600 mt-2">Expert guidance on DFM, material selection, and cost reduction strategies.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 3: Analysis & Support */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Advanced Analysis</h2>
                            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                                Eliminate guesswork with data-driven simulation and precision support services.
                            </p>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <BeakerIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Moldflow Analysis</h3>
                                        <p className="text-neutral-600 mt-2">Predict fill, pack, warp, and cooling behavior to prevent defects before steel is cut.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                                        <BoltIcon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-neutral-900">Electrode Design</h3>
                                        <p className="text-neutral-600 mt-2">Automated EDM electrode design for high-accuracy manufacturing.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img src={homeImage} alt="Analysis" className="absolute inset-0 w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-neutral-900/20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                    <CheckCircleIcon className="w-10 h-10 text-primary-500" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}
