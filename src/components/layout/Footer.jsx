import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="container-custom py-12 lg:py-16">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <Link to="/" className="text-2xl font-bold tracking-tighter">TD DESIGN</Link>
                        <p className="text-sm leading-6 text-neutral-400">
                            Precision engineering and mold manufacturing for medical, automotive, and industrial applications.
                        </p>
                        <div className="flex space-x-6">
                            {/* Social links placeholder */}
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Solutions</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link to="/services" className="text-sm leading-6 text-neutral-400 hover:text-white">Injection Molding</Link></li>
                                    <li><Link to="/capabilities" className="text-sm leading-6 text-neutral-400 hover:text-white">Mold Custom Tooling</Link></li>
                                    <li><Link to="/services" className="text-sm leading-6 text-neutral-400 hover:text-white">Die Casting</Link></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">Support</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link to="/contact" className="text-sm leading-6 text-neutral-400 hover:text-white">Quote Request</Link></li>
                                    <li><Link to="/resources" className="text-sm leading-6 text-neutral-400 hover:text-white">Design Guidelines</Link></li>
                                    <li><Link to="/contact" className="text-sm leading-6 text-neutral-400 hover:text-white">Locations</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link to="/about" className="text-sm leading-6 text-neutral-400 hover:text-white">About Us</Link></li>
                                    <li><Link to="/case-studies" className="text-sm leading-6 text-neutral-400 hover:text-white">Case Studies</Link></li>
                                    <li><Link to="/careers" className="text-sm leading-6 text-neutral-400 hover:text-white">Careers</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-neutral-400">&copy; {new Date().getFullYear()} TD Design. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
