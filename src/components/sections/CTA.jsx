import { Link } from 'react-router-dom';

export default function CTA() {
    return (
        <section className="relative isolate overflow-hidden bg-neutral-900 py-24 sm:py-32">
            {/* Background patterns */}
            <div className="absolute inset-0 -z-10 opacity-10" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl" aria-hidden="true">
                <div className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-primary-800 to-primary-600 opacity-20" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }} />
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                <div className="mx-auto max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Clean Excellence. Precision Engineering.
                        <br />
                        Start Your Project Today.
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-400">
                        Get a comprehensive quote within 24 hours. Our engineering team is ready to analyze your design for manufacturability.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link to="/contact" className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 transition-colors duration-300">
                            Request a Quote
                        </Link>
                        <Link to="/services" className="text-sm font-semibold leading-6 text-white hover:text-primary-400 transition-colors">
                            Explore capabilities <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
