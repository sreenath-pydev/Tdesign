import { motion } from 'framer-motion';
import {
    CpuChipIcon,
    WrenchScrewdriverIcon,
    BeakerIcon,
    ClipboardDocumentCheckIcon,
    TruckIcon,
    BoltIcon
} from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import projectImage from '../assets/project.png';

const capabilities = [
    {
        title: 'Precision Injection Molding',
        description: 'State-of-the-art injection molding services ranging from 50T to 500T clamping force. We specialize in high-tolerance technical parts, overmolding, and insert molding for medical and automotive applications.',
        icon: CpuChipIcon
    },
    {
        title: 'Advanced CNC Machining',
        description: 'High-speed 3-axis and 5-axis CNC milling centers capable of machining complex geometries with micron-level precision. Ideal for rapid prototyping and production tooling.',
        icon: WrenchScrewdriverIcon
    },
    {
        title: 'EDM & Wire Cutting',
        description: 'Precision Electrical Discharge Machining (EDM) and Wire Cut services for intricate details, sharp corners, and hardened steel components that conventional machining cannot achieve.',
        icon: BoltIcon
    },
    {
        title: 'Scientific Molding',
        description: 'Data-driven molding processes using cavity pressure sensing and real-time monitoring to ensure consistent part quality and cycle time optimization.',
        icon: BeakerIcon
    },
    {
        title: 'Quality Assurance',
        description: 'ISO 13485:2016 certified quality management system. Equipped with CMM, Vision Systems, and optical comparators for rigorous dimensional verification.',
        icon: ClipboardDocumentCheckIcon
    },
    {
        title: 'Supply Chain & Logistics',
        description: 'End-to-end supply chain management, including raw material sourcing, inventory management, and global logistics support for just-in-time delivery.',
        icon: TruckIcon
    }
];

const equipment = [
    { category: 'CNC Milling', items: ['High-Speed 5-Axis Centers', 'Large Format 3-Axis Mills', 'Graphite High-Speed Mills'] },
    { category: 'EDM / Wire Cut', items: ['Precision Sinker EDM', 'Wire EDM with Auto-Threading', 'Small Hole EDM Drills'] },
    { category: 'Injection Molding', items: ['50T - 500T Electric Machines', 'Vertical Molding Machines', '2-Shot Molding Capabilities'] },
    { category: 'Metrology', items: ['CMM (Coordinate Measuring Machine)', 'Optical Vision Systems', 'Surface Roughness Testers'] }
];

const materials = [
    'PEEK', 'Ultem (PEI)', 'Polycarbonate (PC)', 'ABS', 'Nylon (PA6/PA66)', 'LSR (Liquid Silicone Rubber)', 'Acetal (POM)', 'Medical Grade PP/PE'
];

export default function Capabilities() {
    return (
        <>
            <SEO
                title="Manufacturing Capabilities - TD Design | CNC & Injection Molding"
                description="Explore our advanced manufacturing capabilities: Precision Injection Molding, 5-Axis CNC Machining, EDM, and ISO 13485 Quality Assurance."
                canonicalUrl="/capabilities"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        {/* Background Image with Overlay */}
                        <img
                            src={projectImage}
                            alt="Advanced Manufacturing"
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
                                <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2 animate-pulse" />
                                Industry 4.0 Ready
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                                Advanced Manufacturing <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Capabilities</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                                From Art to Part: We combine decades of craftsmanship with cutting-edge technology to deliver precision engineering solutions at scale.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Core Capabilities Grid */}
                <section className="py-24 bg-neutral-50">
                    <div className="container-custom">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Core Competencies</h2>
                            <p className="mt-4 text-lg text-neutral-600">
                                Our facility is designed for agility and precision, handling everything from prototype runs to high-volume manufacturing.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {capabilities.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-lg hover:border-primary-100 transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                                        <item.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                                    <p className="text-neutral-600 leading-relaxed">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Equipment & Technology */}
                <section className="py-24 bg-white border-y border-neutral-100">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl mb-6">Equipment & Technology</h2>
                                <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                                    We continually invest in the latest manufacturing technology to ensure we meet the evolving needs of our clients. Our climate-controlled facility houses precision machinery from top global manufacturers.
                                </p>

                                <div className="space-y-6">
                                    {equipment.map((group) => (
                                        <div key={group.category} className="border-b border-neutral-100 pb-4 last:border-0 layer">
                                            <h3 className="text-lg font-bold text-primary-700 mb-2">{group.category}</h3>
                                            <ul className="grid sm:grid-cols-2 gap-2">
                                                {group.items.map((machine) => (
                                                    <li key={machine} className="flex items-center text-neutral-600 text-sm">
                                                        <span className="w-1.5 h-1.5 bg-accent-silver rounded-full mr-2" />
                                                        {machine}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="relative h-full min-h-[400px] bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200">
                                {/* Placeholder for machine shop image */}
                                <div className="absolute inset-0 bg-neutral-900/5 pattern-grid-lg opacity-20" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center p-8">
                                        <div className="text-6xl mb-4">🏭</div>
                                        <p className="text-neutral-400 font-medium tracking-wider">FACILITY PREVIEW</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Materials & Quality */}
                <section className="py-24 bg-neutral-900 text-white">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-16">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-8">Medical-Grade Materials</h2>
                                <p className="text-neutral-400 mb-8">
                                    We have extensive experience processing high-performance engineering thermoplastics and medical-grade resins.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {materials.map((material) => (
                                        <span key={material} className="px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-full text-sm text-neutral-300 font-medium hover:border-primary-500 hover:text-white transition-colors cursor-default">
                                            {material}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="bg-primary-900/20 border border-primary-500/30 p-8 rounded-2xl">
                                    <h3 className="text-2xl font-bold text-white mb-4">Quality Commitment</h3>
                                    <p className="text-neutral-300 mb-6 leading-relaxed">
                                        Quality is not just a department; it's our culture. Our ISO 13485:2016 certification demonstrates our commitment to the highest quality standards required for medical device manufacturing.
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-start text-neutral-300">
                                            <ClipboardDocumentCheckIcon className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                                            <span>Full traceability from raw material to finished part</span>
                                        </li>
                                        <li className="flex items-start text-neutral-300">
                                            <ClipboardDocumentCheckIcon className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                                            <span>In-process inspection and real-time monitoring</span>
                                        </li>
                                        <li className="flex items-start text-neutral-300">
                                            <ClipboardDocumentCheckIcon className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0 mt-0.5" />
                                            <span>Comprehensive validation (IQ/OQ/PQ) services</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
