import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function FeaturedProject() {
    return (
        <section className="py-24 overflow-hidden">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-2xl overflow-hidden shadow-2xl bg-neutral-100 min-h-[400px] relative"
                    >
                        {/* Placeholder for Case Study Image */}
                        <div className="absolute inset-0 bg-neutral-200 flex items-center justify-center">
                            <span className="text-neutral-400">Featured Case Study Image</span>
                        </div>
                        {/* Using a gradient overlay to emulate the look if no image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/60 to-transparent" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block px-3 py-1 rounded-full bg-primary-500/10 text-primary-600 font-semibold text-sm mb-6 border border-primary-200">
                            Featured Case Study
                        </div>
                        <h2 className="text-3xl font-bold text-neutral-900 mb-6">
                            Medical Respirator Manifold
                        </h2>
                        <p className="text-lg text-neutral-600 mb-8">
                            <strong>Challenge:</strong> Produce a complex, multi-cavity tool for a critical respiratory component with +/- 0.0005" tolerances under an accelerated 4-week timeline.
                        </p>
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center">
                                <span className="w-2 h-2 rounded-full bg-primary-500 mr-3" />
                                <span className="text-neutral-700">Reduced cycle time by 15%</span>
                            </div>
                            <div className="flex items-center">
                                <span className="w-2 h-2 rounded-full bg-primary-500 mr-3" />
                                <span className="text-neutral-700">Zero defect rate in first 1M parts</span>
                            </div>
                            <div className="flex items-center">
                                <span className="w-2 h-2 rounded-full bg-primary-500 mr-3" />
                                <span className="text-neutral-700">Delivered 3 days ahead of schedule</span>
                            </div>
                        </div>

                        <Link to="/case-studies/respirator-manifold" className="btn-primary inline-flex">
                            Read Full Case Study
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
