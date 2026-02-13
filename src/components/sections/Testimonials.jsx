import { StarIcon } from '@heroicons/react/20/solid';

const testimonials = [
    {
        content: "TD Design's ability to handle our most complex aerospace molds with zero tolerance for error is why they've been our partner for over a decade.",
        author: "James Wilson",
        role: "Senior Engineer",
        company: "Aerospace Dynamics",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
        content: "The level of precision and communication during our medical device launch was unparalleled. They didn't just build a mold, they improved our design.",
        author: "Sarah Chen",
        role: "Product Manager",
        company: "MedTech Solutions",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
        content: "Rapid tooling that actually works. We got T1 samples in 3 weeks that were production quality. Incredible speed without sacrificing precision.",
        author: "Michael Ross",
        role: "Director of Manufacturing",
        company: "AutoParts Corp",
        image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-neutral-900 text-white overflow-hidden">
            <div className="container-custom">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-neutral-400">
                        See why Fortune 500 companies trust TD Design with their most critical components.
                    </p>
                </div>
                <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.author} className="rounded-2xl bg-neutral-800/50 p-8 ring-1 ring-white/10 hover:bg-neutral-800 transition-colors duration-300">
                                <div className="flex gap-x-1 text-primary-500 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon key={i} className="h-5 w-5 flex-none" aria-hidden="true" />
                                    ))}
                                </div>
                                <blockquote className="text-neutral-300 leading-7">
                                    "{testimonial.content}"
                                </blockquote>
                                <div className="mt-6 flex items-center gap-x-4 border-t border-white/10 pt-6">
                                    <img className="h-10 w-10 rounded-full bg-neutral-800" src={testimonial.image} alt="" />
                                    <div>
                                        <div className="font-semibold text-white">{testimonial.author}</div>
                                        <div className="text-sm text-neutral-500">{testimonial.role}, {testimonial.company}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
