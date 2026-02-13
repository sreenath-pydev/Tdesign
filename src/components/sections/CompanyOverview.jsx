import { motion } from 'framer-motion';

export default function CompanyOverview() {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl mb-6">
                            Who We Are
                        </h2>
                        <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                            A trusted partner in plastic injection molds, die-casting molds, Extrusion molds, and rubber molds. Backed by a team of experienced designers using advanced CAD/CAM software, we are committed to innovation, sustainability, and customer satisfaction.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100"
                    >
                        <h3 className="text-2xl font-bold text-primary-600 mb-4">Our Vision</h3>
                        <p className="text-lg text-neutral-700 leading-relaxed">
                            To be a global leader in mold design and manufacturing by combining cutting-edge technology, sustainable practices, and customer-centric innovation.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
