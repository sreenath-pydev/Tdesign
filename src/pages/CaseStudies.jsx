import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import projectImage from '../assets/project.png';
import homeImage from '../assets/home.png';
import serviceImage from '../assets/service.png';

const caseStudies = [
    {
        id: 1,
        title: 'Medical Device Housing',
        category: 'Medical Injection Molding',
        image: projectImage,
        challenge: 'Strict tolerance requirement of +/- 0.005mm with FDA-compliant biocompatibility standards for a handheld diagnostic device.',
        solution: 'implemented a scientific molding process using medical-grade PEEK resin, optimizing gate locations to minimize stress and warp.',
        result: 'Achieved a 99.98% quality acceptance rate and full ISO 13485 compliance, enabling the client to launch 2 months ahead of schedule.'
    },
    {
        id: 2,
        title: 'Automotive Intake Manifold',
        category: 'Automotive Tooling',
        image: homeImage,
        challenge: 'Complex internal geometry with multiple undercuts requiring high-volume production efficiency.',
        solution: 'Designed a multi-cavity mold with advanced collapsible core technology and conformal cooling channels.',
        result: 'Reduced cycle time by 30% and material waste by 15%, significantly lowering per-unit manufacturing costs.'
    },
    {
        id: 3,
        title: 'Aerospace Structural Bracket',
        category: 'CNC Precision Machining',
        image: serviceImage,
        challenge: 'Requirement for a lightweight component capable of withstanding extreme load without compromising structural integrity.',
        solution: 'Utilized 5-axis CNC machining to fabricate the bracket from aerospace-grade titanium with topologically optimized lattice structures.',
        result: 'Delivered a 40% weight reduction while increasing load-bearing capacity by 25%.'
    }
];

export default function CaseStudies() {
    return (
        <>
            <SEO
                title="Case Studies - TD Design | Medical & Automotive Manufacturing Success"
                description="Explore our engineering success stories: Medical Device Housing, Automotive Intake Manifolds, and Aerospace Brackets. precision manufacturing in action."
                canonicalUrl="/case-studies"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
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
                                Engineering Excellence <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">In Action</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                                Solving complex manufacturing challenges with precision, innovation, and unwavering dedication to quality.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Case Studies Grid */}
                <section className="py-24 bg-white">
                    <div className="container-custom">
                        <div className="grid gap-16">
                            {caseStudies.map((study, index) => (
                                <motion.div
                                    key={study.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="grid lg:grid-cols-2 gap-12 items-center group"
                                >
                                    {/* Image Side - Alternates */}
                                    <div className={`relative h-[400px] rounded-2xl overflow-hidden shadow-2xl ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                        <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <img
                                            src={study.image}
                                            alt={study.title}
                                            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute top-6 left-6 z-20">
                                            <span className="px-4 py-2 bg-neutral-900/90 backdrop-blur-md rounded-full text-xs font-bold text-primary-500 tracking-wider">
                                                {study.category.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                        <h2 className="text-3xl font-bold text-neutral-900 mb-6 group-hover:text-primary-600 transition-colors">
                                            {study.title}
                                        </h2>

                                        <div className="space-y-8">
                                            <div className="relative pl-6 border-l-2 border-primary-200">
                                                <h3 className="text-sm font-bold text-primary-600 uppercase tracking-wide mb-2">The Challenge</h3>
                                                <p className="text-neutral-600 leading-relaxed">
                                                    {study.challenge}
                                                </p>
                                            </div>

                                            <div className="relative pl-6 border-l-2 border-primary-400">
                                                <h3 className="text-sm font-bold text-primary-600 uppercase tracking-wide mb-2">Our Solution</h3>
                                                <p className="text-neutral-600 leading-relaxed">
                                                    {study.solution}
                                                </p>
                                            </div>

                                            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-100">
                                                <h3 className="text-sm font-bold text-accent-silver uppercase tracking-wide mb-2 flex items-center">
                                                    <ArrowRightIcon className="w-4 h-4 mr-2" />
                                                    Key Result
                                                </h3>
                                                <p className="text-neutral-900 font-medium leading-relaxed">
                                                    {study.result}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-neutral-900 text-center">
                    <div className="container-custom">
                        <h2 className="text-3xl font-bold text-white mb-6">Have a Complex Project?</h2>
                        <p className="text-neutral-400 max-w-2xl mx-auto mb-10">
                            Our engineering team thrives on challenges. Let's discuss how we can turn your complex requirements into a manufacturing success.
                        </p>
                        <a href="/contact" className="btn-primary inline-flex items-center">
                            Discuss Your Project
                        </a>
                    </div>
                </section>
            </div>
        </>
    )
}
