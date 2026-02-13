import { motion } from 'framer-motion';
import {
    BriefcaseIcon,
    UserGroupIcon,
    AcademicCapIcon,
    HeartIcon,
    CurrencyDollarIcon,
    ClockIcon
} from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import serviceImage from '../assets/service.png';

const benefits = [
    {
        title: 'Competitive Compensation',
        description: 'Industry-leading salaries and performance-based bonuses.',
        icon: CurrencyDollarIcon
    },
    {
        title: 'Health & Wellness',
        description: 'Comprehensive health insurance and wellness programs for you and your family.',
        icon: HeartIcon
    },
    {
        title: 'Professional Growth',
        description: 'Continuous learning opportunities, paid certifications, and mentorship.',
        icon: AcademicCapIcon
    },
    {
        title: 'Work-Life Balance',
        description: 'Flexible working hours and generous paid time off policies.',
        icon: ClockIcon
    }
];

const openings = [
    {
        title: 'Senior Mold Designer',
        department: 'Engineering',
        type: 'Full-time',
        location: 'On-site',
        description: 'Lead the design of complex multi-cavity injection molds using Siemens NX.'
    },
    {
        title: '5-Axis CNC Programmer',
        department: 'Manufacturing',
        type: 'Full-time',
        location: 'On-site',
        description: 'Program and optimize toolpaths for high-precision aerospace components.'
    },
    {
        title: 'Quality Assurance Specialist',
        department: 'Quality Control',
        type: 'Full-time',
        location: 'On-site',
        description: 'Ensure ISO 13485 compliance and perform CMM inspections.'
    }
];

export default function Careers() {
    return (
        <>
            <SEO
                title="Careers at TD Design | Join Our Engineering Team"
                description="Join TD Design and build the future of manufacturing. Explore career opportunities in mold design, CNC machining, and engineering."
                canonicalUrl="/careers"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src={serviceImage}
                            alt="TD Design Team"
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
                                Build the <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Future</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                                Join a team of innovators, engineers, and problem solvers dedicated to pushing the boundaries of precision manufacturing.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Why Work With Us */}
                <section className="py-24 bg-white">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Why TD Design?</h2>
                            <p className="mt-4 text-lg text-neutral-600">
                                We are more than just a manufacturing company. We are a place where your ideas matter, your skills are sharpened, and your career thrives.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-neutral-50 p-6 rounded-xl border border-neutral-100 hover:shadow-lg transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                                        <benefit.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-lg font-bold text-neutral-900 mb-2">{benefit.title}</h3>
                                    <p className="text-sm text-neutral-600 leading-relaxed">{benefit.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Openings */}
                <section className="py-24 bg-neutral-900 text-white">
                    <div className="container-custom">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                            <div>
                                <h2 className="text-3xl font-bold mb-2">Current Openings</h2>
                                <p className="text-neutral-400">Come make an impact with us.</p>
                            </div>
                            <a
                                href="mailto:careers@tddesign.com"
                                className="mt-4 md:mt-0 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-md transition-colors shadow-lg shadow-primary-900/20"
                            >
                                General Application
                            </a>
                        </div>

                        <div className="grid gap-6">
                            {openings.map((job, index) => (
                                <motion.div
                                    key={job.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-neutral-800/50 p-6 md:p-8 rounded-xl border border-neutral-700 hover:border-primary-500 transition-colors duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                                >
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">{job.title}</h3>
                                        <div className="flex flex-wrap gap-3 text-sm text-neutral-400 mb-3">
                                            <span className="flex items-center"><BriefcaseIcon className="w-4 h-4 mr-1" /> {job.department}</span>
                                            <span className="flex items-center"><UserGroupIcon className="w-4 h-4 mr-1" /> {job.type}</span>
                                            <span className="flex items-center"><GlobeAmericasIcon className="w-4 h-4 mr-1" /> {job.location}</span>
                                        </div>
                                        <p className="text-neutral-300 max-w-2xl">{job.description}</p>
                                    </div>
                                    <a
                                        href={`mailto:careers@tddesign.com?subject=Application for ${job.title}`}
                                        className="px-5 py-2 border border-neutral-600 hover:border-white text-white rounded-md transition-colors text-sm font-semibold whitespace-nowrap"
                                    >
                                        Apply Now
                                    </a>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-12 text-center bg-neutral-800/30 p-8 rounded-xl border border-neutral-700/50">
                            <h3 className="text-xl font-bold text-white mb-2">Don't see your role?</h3>
                            <p className="text-neutral-400 mb-6 max-w-xl mx-auto">
                                We are always looking for exceptional talent to join our team. If you are passionate about precision engineering, we want to hear from you.
                            </p>
                            <a href="mailto:careers@tddesign.com" className="text-primary-500 hover:text-primary-400 font-bold flex items-center justify-center">
                                <EnvelopeIcon className="w-5 h-5 mr-2" />
                                Email Your Resume to careers@tddesign.com
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

// Icon for location placeholder
function GlobeAmericasIcon(props) {
    return (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S12 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S12 3 12 3m0 18b12.485 12.485 0 01-5-2m0 0V5m5 20c1.657 0 3-4.03 3-9s-1.343-9-3-9m10 0a12.485 12.485 0 01-5 2m0 0v16m5 2c1.657 0 3-4.03 3-9s-1.343-9-3-9" />
        </svg>
    );
}

// Icon for CTA area
function EnvelopeIcon(props) {
    return (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
    );
}
