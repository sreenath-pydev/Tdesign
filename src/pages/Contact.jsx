import { useState } from 'react';
import { motion } from 'framer-motion';
import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';
import contactImage from '../assets/contact.png';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Future integration: Send data to backend/email service
        alert('Thank you for your message. We will be in touch shortly.');
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    };

    return (
        <>
            <SEO
                title="Contact TD Design | Precision Engineering & Mold Manufacturing"
                description="Get in touch with TD Design for expert injection mold design, tool & die, and precision engineering services. Request a quote today."
                canonicalUrl="/contact"
            />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative py-24 bg-neutral-900 text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img
                            src={contactImage}
                            alt="Contact TD Design"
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
                                Start Your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-silver">Project</span>
                            </h1>
                            <p className="text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                                Ready to bring your ideas to life? Our engineering team is standing by to assist with your most complex manufacturing challenges.
                            </p>
                        </motion.div>
                    </div>
                </section>

                <section className="py-24 bg-white relative">
                    <div className="container-custom">
                        <div className="grid lg:grid-cols-2 gap-16 items-start">

                            {/* Contact Information */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="space-y-12"
                            >
                                <div>
                                    <h2 className="text-3xl font-bold text-neutral-900 mb-6">Let's Collaborate</h2>
                                    <p className="text-lg text-neutral-600 leading-relaxed">
                                        Whether you need a quote for a new mold, design consultation, or have questions about our capabilities, we're here to help. Reach out to us directly or fill out the form.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-start p-6 bg-neutral-50 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors duration-300">
                                        <div className="flex-shrink-0">
                                            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-sm text-primary-600">
                                                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="ml-6">
                                            <h3 className="text-lg font-bold text-neutral-900">Call Us</h3>
                                            <p className="mt-2 text-base text-neutral-600">
                                                <a href="tel:+15551234567" className="hover:text-primary-600 transition-colors">
                                                    +1 (555) 123-4567
                                                </a>
                                            </p>
                                            <p className="text-sm text-neutral-400 mt-1">Mon-Fri 8am to 6pm EST</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start p-6 bg-neutral-50 rounded-xl border border-neutral-100 hover:border-primary-200 transition-colors duration-300">
                                        <div className="flex-shrink-0">
                                            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white shadow-sm text-primary-600">
                                                <EnvelopeIcon className="h-6 w-6" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="ml-6">
                                            <h3 className="text-lg font-bold text-neutral-900">Email Us</h3>
                                            <p className="mt-2 text-base text-neutral-600">
                                                <a href="mailto:info@tddesign.com" className="hover:text-primary-600 transition-colors">
                                                    info@tddesign.com
                                                </a>
                                            </p>
                                            <p className="text-sm text-neutral-400 mt-1">We typically respond within 24 hours.</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-8 sm:p-10 border border-neutral-100 shadow-2xl relative"
                            >
                                <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-primary-50 rounded-full opacity-50 blur-xl" />
                                <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 bg-accent-silver/20 rounded-full opacity-50 blur-xl" />

                                <h2 className="text-2xl font-bold text-neutral-900 mb-8 relative z-10">Send a Message</h2>
                                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-semibold leading-6 text-neutral-900">
                                                Full Name
                                            </label>
                                            <div className="mt-2.5">
                                                <input
                                                    type="text"
                                                    name="name"
                                                    id="name"
                                                    autoComplete="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-lg border-0 px-3.5 py-2 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 bg-neutral-50 focus:bg-white transition-colors"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-neutral-900">
                                                Phone Number
                                            </label>
                                            <div className="mt-2.5">
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    id="phone"
                                                    autoComplete="tel"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-lg border-0 px-3.5 py-2 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 bg-neutral-50 focus:bg-white transition-colors"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold leading-6 text-neutral-900">
                                            Email Address
                                        </label>
                                        <div className="mt-2.5">
                                            <input
                                                type="email"
                                                name="email"
                                                id="email"
                                                autoComplete="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="block w-full rounded-lg border-0 px-3.5 py-2 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 bg-neutral-50 focus:bg-white transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="company" className="block text-sm font-semibold leading-6 text-neutral-900">
                                            Company
                                        </label>
                                        <div className="mt-2.5">
                                            <input
                                                type="text"
                                                name="company"
                                                id="company"
                                                autoComplete="organization"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="block w-full rounded-lg border-0 px-3.5 py-2 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 bg-neutral-50 focus:bg-white transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-semibold leading-6 text-neutral-900">
                                            Message
                                        </label>
                                        <div className="mt-2.5">
                                            <textarea
                                                name="message"
                                                id="message"
                                                rows={4}
                                                required
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="block w-full rounded-lg border-0 px-3.5 py-2 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-200 placeholder:text-neutral-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 bg-neutral-50 focus:bg-white transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-primary w-full justify-center"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
