import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/common/SEO';
import homeImage from '../assets/home.png';
import serviceImage from '../assets/service.png';
import projectImage from '../assets/project.png';

const projects = [
    {
        id: 1,
        title: 'Precision Medical Device Housing',
        category: 'Medical',
        image: projectImage,
        description: 'Complex multi-cavity mold for a handheld surgical device, featuring thin-wall construction and high-gloss finish.',
        challenge: 'Strict tolerance requirements and biocompatible material constraints.',
        solution: 'utilized high-speed 5-axis machining and conformal cooling channels to ensure dimensional stability.'
    },
    {
        id: 2,
        title: 'Automotive Dashboard Assembly',
        category: 'Automotive',
        image: serviceImage,
        description: 'Large-scale textured interior component for a luxury vehicle dashboard.',
        challenge: 'Maintaining uniform texture depth across complex curved surfaces.',
        solution: 'Advanced chemical etching and mold flow analysis to predict and prevent warpage.'
    },
    {
        id: 3,
        title: 'Industrial Gearbox Casing',
        category: 'Industrial',
        image: homeImage,
        description: 'Heavy-duty reinforced nylon casing for industrial power tools.',
        challenge: 'High strength-to-weight ratio needed with vibration resistance.',
        solution: 'Glass-filled nylon material selection and ribbed structural design.'
    },
    {
        id: 4,
        title: 'Consumer Electronics Enclosure',
        category: 'Consumer',
        image: projectImage,
        description: 'Sleek, ergonomic enclosure for a smart home hub.',
        challenge: 'Seamless assembly with minimal visible parting lines.',
        solution: 'Precision EDM for invisible parting lines and snap-fit integration.'
    },
    {
        id: 5,
        title: 'Aerospace Valve Component',
        category: 'Industrial',
        image: serviceImage,
        description: 'Critical fluid control valve for aerospace application.',
        challenge: 'Zero-defect requirement and high-temperature resistance.',
        solution: 'PEEK material processing with 100% CMM inspection.'
    },
    {
        id: 6,
        title: 'Wearable Health Monitor',
        category: 'Medical',
        image: homeImage,
        description: 'Compact, water-resistant casing for a patient monitoring device.',
        challenge: 'Overmolding soft-touch TPE onto rigid ABS substrate.',
        solution: 'Two-shot molding process for perfect bond and water seal.'
    }
];

const categories = ['All', 'Medical', 'Automotive', 'Industrial', 'Consumer'];

export default function Projects() {
    const [filter, setFilter] = useState('All');

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <>
            <SEO
                title="Projects Portfolio - TD Design | Medical & Automotive Mold Engineering"
                description="Explore our diverse portfolio of precision engineering projects across medical, automotive, industrial, and consumer sectors."
                canonicalUrl="/projects"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src={homeImage}
                            alt="Engineering Projects"
                            className="absolute inset-0 w-full h-full object-cover opacity-30"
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
                                Engineering Success <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Across Industries</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                                From life-saving medical devices to high-performance automotive components, we deliver precision solutions for the most demanding challenges.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Filters */}
                <section className="py-12 bg-white border-b border-neutral-100 sticky top-20 z-30 shadow-sm backdrop-blur-md bg-white/90">
                    <div className="container-custom">
                        <div className="flex flex-wrap justify-center gap-4">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setFilter(category)}
                                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${filter === category
                                            ? 'bg-primary-600 text-white shadow-md transform scale-105'
                                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Projects Grid */}
                <section className="py-24 bg-neutral-50 min-h-screen">
                    <div className="container-custom">
                        <motion.div
                            layout
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            <AnimatePresence>
                                {filteredProjects.map((project) => (
                                    <motion.div
                                        layout
                                        key={project.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-neutral-100 group flex flex-col h-full"
                                    >
                                        <div className="relative h-64 overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute top-4 left-4 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                                                {project.category}
                                            </div>
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <span className="text-white font-semibold border border-white px-4 py-2 rounded-full backdrop-blur-sm">View Details</span>
                                            </div>
                                        </div>
                                        <div className="p-8 flex-grow flex flex-col">
                                            <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                                            <p className="text-neutral-600 mb-6 flex-grow">{project.description}</p>

                                            <div className="space-y-4 pt-6 border-t border-neutral-100 text-sm">
                                                <div>
                                                    <span className="font-bold text-neutral-900 block mb-1">Challenge:</span>
                                                    <span className="text-neutral-500">{project.challenge}</span>
                                                </div>
                                                <div>
                                                    <span className="font-bold text-neutral-900 block mb-1">Solution:</span>
                                                    <span className="text-primary-600 font-medium">{project.solution}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {filteredProjects.length === 0 && (
                            <div className="text-center py-24">
                                <p className="text-xl text-neutral-400">No projects found in this category.</p>
                                <button
                                    onClick={() => setFilter('All')}
                                    className="mt-4 text-primary-600 hover:text-primary-700 font-semibold"
                                >
                                    View all projects
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-white border-t border-neutral-100">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">Have a Project in Mind?</h2>
                        <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-10">
                            Whether it's a complex medical device or a reliable industrial component, our team has the expertise to bring your vision to reality.
                        </p>
                        <a
                            href="/contact"
                            className="btn-primary"
                        >
                            Discuss Your Project
                        </a>
                    </div>
                </section>
            </div>
        </>
    )
}
