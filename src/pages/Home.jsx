import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/home/Hero";
import TechStack from "../components/sections/home/TechStack";
import Services from "../components/sections/home/Services";
import WhyChoose from "../components/sections/home/WhyChoose";
import Industries from "../components/sections/home/Industries";
import HiringModels from "../components/sections/talent/HiringModels";
import SuccessStories from "../components/sections/home/SuccessStories";
import Testimonials from "../components/sections/home/Testimonials";
import GlobalPresence from "../components/sections/home/GlobalPresence";
import FinalCTA from "../components/sections/home/FinalCTA";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <div className="bg-[#050816] min-h-screen text-white font-sans overflow-x-hidden selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <TechStack />
      <Services />
      <WhyChoose />
      <Industries />
      <HiringModels />
      <SuccessStories />
      <Testimonials />
      <GlobalPresence />
      <FinalCTA />
      <Footer />
    </div>
  );
}