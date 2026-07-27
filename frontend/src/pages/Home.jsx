import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import AICapabilities from '../components/landing/AICapabilities';
import SupportedFiles from '../components/landing/SupportedFiles';
import FAQ from '../components/landing/FAQ';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

const Home = () => {
    return (
        <div className="w-full">
            <Hero />
            <SupportedFiles />
            <Features />
            <HowItWorks />
            <AICapabilities />
            <FAQ />
            <CTA />
            <Footer />
        </div>
    );
};

export default Home;
