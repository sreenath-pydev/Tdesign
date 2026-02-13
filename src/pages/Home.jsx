import SEO from '../components/common/SEO';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Stats from '../components/sections/Stats';
import FeaturedProject from '../components/sections/FeaturedProject';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import CompanyOverview from '../components/sections/CompanyOverview';
import WhyChooseUs from '../components/sections/WhyChooseUs';

export default function Home() {
    return (
        <>
            <SEO
                title="TD DESIGN | Precision Mold Design & Manufacturing"
                description="Specializing in delivering world-class mold design and manufacturing solutions. Plastic injection molds, die-casting, and custom tooling with precision engineering."
            />

            <Hero />
            <CompanyOverview />
            <Services />
            <WhyChooseUs />
            <Stats />
            <FeaturedProject />
            <Testimonials />
            <CTA />
        </>
    )
}

