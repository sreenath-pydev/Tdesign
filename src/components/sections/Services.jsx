import { Link } from 'react-router-dom';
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
    BeakerIcon
} from '@heroicons/react/24/outline';

const services = [
    {
        title: 'Injection Mold Design',
        description: 'End-to-end mold design including 2D & 3D for complex multi-cavity and overmolds.',
        icon: Square3Stack3DIcon,
        link: '/services#mold-design'
    },
    {
        title: 'Die Casting Die Design',
        description: 'High-pressure die casting solutions optimized for thermal management and cycle time.',
        icon: FireIcon,
        link: '/services#die-casting'
    },
    {
        title: 'Electrode Design',
        description: 'Automated EDM electrode design for precision manufacturing.',
        icon: BoltIcon,
        link: '/services#electrode'
    },
    {
        title: 'Thermoforming Design',
        description: 'Custom tooling for thin-gauge packaging and heavy-gauge industrial parts.',
        icon: DocumentTextIcon,
        link: '/services#thermoforming'
    },
    {
        title: 'Product Design',
        description: 'From concept to CAD, we turn ideas into manufacturable products.',
        icon: LightBulbIcon,
        link: '/services#product-design'
    },
    {
        title: 'Development Consulting',
        description: 'Expert guidance on material selection, DFM, and cost reduction strategies.',
        icon: UserGroupIcon,
        link: '/services#consulting'
    },
    {
        title: 'Extrusion',
        description: 'Profile and pipe extrusion tooling design for various polymers.',
        icon: ArrowsRightLeftIcon,
        link: '/services#extrusion'
    },
    {
        title: 'Moldflow Analysis',
        description: 'Advanced simulation to predict fill, pack, warp, and cooling behavior.',
        icon: BeakerIcon,
        link: '/services#moldflow'
    },
    {
        title: 'Reverse Engineering',
        description: 'Accurate 3D reconstruction of existing parts for reproduction or improvement.',
        icon: CubeIcon,
        link: '/services#reverse-engineering'
    },
];

export default function Services() {
    return (
        <section className="py-24 bg-neutral-50" id="services">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                        Our Expertise
                    </h2>
                    <p className="mt-4 text-lg text-neutral-600">
                        Innovative design, precision engineering, and advanced analysis for superior development and performance.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-neutral-100 group"
                        >
                            <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                                <service.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                            <p className="text-neutral-600 mb-6">{service.description}</p>
                            <Link to={service.link} className="text-primary-600 font-semibold flex items-center hover:text-primary-700">
                                Learn more <span className="ml-2">→</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
