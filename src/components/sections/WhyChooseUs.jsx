import { motion } from 'framer-motion';
import { CheckBadgeIcon, CurrencyDollarIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const reasons = [
    {
        title: 'Precision Engineering',
        description: 'Every mold is crafted with accuracy and attention to detail.',
        icon: CheckBadgeIcon,
    },
    {
        title: 'Cost Efficiency',
        description: 'Optimized designs that save time and resources.',
        icon: CurrencyDollarIcon,
    },
    {
        title: 'Customer Focus',
        description: 'We believe in building long-term partnerships based on trust and results.',
        icon: UserGroupIcon,
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-20 bg-neutral-900 text-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Why Choose Us
                    </h2>
                    <p className="mt-4 text-lg text-neutral-400">
                        Delivering value through precision, efficiency, and partnership.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reasons.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-neutral-800/50 p-8 rounded-2xl border border-neutral-700 hover:border-primary-500/50 transition-colors duration-300"
                        >
                            <div className="w-12 h-12 bg-primary-900/30 rounded-lg flex items-center justify-center mb-6 text-primary-500">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-neutral-400 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
