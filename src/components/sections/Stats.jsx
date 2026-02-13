export default function Stats() {
    return (
        <section className="py-16 bg-neutral-900 text-white border-y border-neutral-800">
            <div className="container-custom">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-neutral-800">
                    <div className="p-4">
                        <div className="text-4xl font-bold text-primary-500 mb-2">30+</div>
                        <div className="text-sm text-neutral-400">Years of Excellence</div>
                    </div>
                    <div className="p-4">
                        <div className="text-4xl font-bold text-primary-500 mb-2">50M+</div>
                        <div className="text-sm text-neutral-400">Parts Manufactured</div>
                    </div>
                    <div className="p-4">
                        <div className="text-4xl font-bold text-primary-500 mb-2">100%</div>
                        <div className="text-sm text-neutral-400">On-Time Delivery</div>
                    </div>
                    <div className="p-4">
                        <div className="text-4xl font-bold text-primary-500 mb-2">ISO</div>
                        <div className="text-sm text-neutral-400">13485:2016 Certified</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
