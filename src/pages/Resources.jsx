import { motion } from 'framer-motion';
import {
    DocumentArrowDownIcon,
    BookOpenIcon,
    QuestionMarkCircleIcon,
    ChevronDownIcon,
    ChevronUpIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import SEO from '../components/common/SEO';
import projectImage from '../assets/project.png';

const downloads = [
    {
        title: 'Company Brochure',
        description: 'Overview of our capabilities, machinery, and services.',
        size: '2.4 MB',
        type: 'PDF'
    },
    {
        title: 'Facilities & Equipment List',
        description: 'Detailed specifications of our CNC, EDM, and Molding machines.',
        size: '1.1 MB',
        type: 'PDF'
    },
    {
        title: 'ISO 13485 Certification',
        description: 'Copy of our Quality Management System certificate.',
        size: '0.8 MB',
        type: 'PDF'
    }
];

const guides = [
    {
        title: 'Design for Manufacturability (DFM)',
        description: 'Essential checklist for designing injection molded parts to minimize cost and defects.',
        category: 'Engineering'
    },
    {
        title: 'Material Selection Guide',
        description: 'Comparison of common thermoplastics (ABS, PC, PP, Nylon) for various applications.',
        category: 'Materials'
    },
    {
        title: 'Surface Finish Standards',
        description: 'Visual guide to SPI and VDI surface finish grades for mold texturing.',
        category: 'Quality'
    }
];

const faqs = [
    {
        question: 'What file formats do you accept for quoting?',
        answer: 'We prefer neutral 3D formats like STEP (.stp) or IGES (.igs). Native files from SolidWorks, NX, or Catia are also accepted. For 2D drawings, PDF or DWG/DXF is adequate.'
    },
    {
        question: 'What are your standard lead times?',
        answer: 'Lead times vary by project complexity. Prototype molds can be completed in 1-2 weeks, while production molds typically require 4-8 weeks. CNC machining jobs are often turned around in 3-5 days.'
    },
    {
        question: 'Do you offer design assistance?',
        answer: 'Yes, we offer comprehensive DFM analysis with every quote. For more in-depth support, our Product Design & Development services can help take your concept to production-ready status.'
    },
    {
        question: 'What is your standard tolerance?',
        answer: 'Our standard tolerance for CNC machining is +/- 0.005mm. For injection molding, it depends on the material and geometry, but we routinely hold +/- 0.02mm for critical dimensions.'
    },
    {
        question: 'How do you protect my Intellectual Property (IP)?',
        answer: 'We take IP security very seriously. We are happy to sign a Non-Disclosure Agreement (NDA) before viewing any files. Your data is stored on secure, encrypted servers and access is restricted to essential personnel only.'
    }
];

const FAQItem = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-neutral-200 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
            >
                <span className={`text-lg font-medium transition-colors duration-300 ${isOpen ? 'text-primary-600' : 'text-neutral-900 group-hover:text-primary-600'}`}>
                    {item.question}
                </span>
                {isOpen ? (
                    <ChevronUpIcon className="w-5 h-5 text-primary-600" />
                ) : (
                    <ChevronDownIcon className="w-5 h-5 text-neutral-400 group-hover:text-primary-600" />
                )}
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
            >
                <p className="pb-6 text-neutral-600 leading-relaxed">
                    {item.answer}
                </p>
            </motion.div>
        </div>
    );
};

export default function Resources() {
    return (
        <>
            <SEO
                title="Resources & Knowledge Hub - TD Design | DFM Guides & Specifications"
                description="Access technical resources, DFM guides, material specifications, and FAQs. Download our equipment list and company brochure."
                canonicalUrl="/resources"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src={projectImage}
                            alt="Engineering Resources"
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
                                Knowledge <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Hub</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                                Technical guides, specifications, and insights to accelerate your product development journey.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Downloads & Guides */}
                <section className="py-24 bg-white">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-16">
                            {/* Downloads */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center mb-8">
                                    <DocumentArrowDownIcon className="w-8 h-8 text-primary-600 mr-4" />
                                    <h2 className="text-3xl font-bold text-neutral-900">Downloads</h2>
                                </div>
                                <div className="space-y-6">
                                    {downloads.map((item) => (
                                        <div key={item.title} className="bg-neutral-50 p-6 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors duration-300 group cursor-pointer">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">{item.title}</h3>
                                                    <p className="text-sm text-neutral-600 mt-1">{item.description}</p>
                                                </div>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-neutral-200 text-neutral-800">
                                                    {item.type} • {item.size}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Technical Guides */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center mb-8">
                                    <BookOpenIcon className="w-8 h-8 text-primary-600 mr-4" />
                                    <h2 className="text-3xl font-bold text-neutral-900">Technical Guides</h2>
                                </div>
                                <div className="grid gap-6">
                                    {guides.map((guide) => (
                                        <div key={guide.title} className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 hover:border-primary-500 transition-colors duration-300 group cursor-pointer">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="text-xs font-bold tracking-wider text-primary-500 uppercase">{guide.category}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{guide.title}</h3>
                                            <p className="text-neutral-400 text-sm leading-relaxed">{guide.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-24 bg-neutral-50 border-t border-neutral-200">
                    <div className="container-custom max-w-4xl">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-6">
                                <QuestionMarkCircleIcon className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-neutral-900">Frequently Asked Questions</h2>
                            <p className="mt-4 text-lg text-neutral-600">
                                Answers to common questions about our capabilities and processes.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8 md:p-12">
                            {faqs.map((faq, index) => (
                                <FAQItem key={index} item={faq} />
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
