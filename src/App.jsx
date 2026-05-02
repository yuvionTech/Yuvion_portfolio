import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import TrustSection from './components/TrustSection';
import TargetAudience from './components/TargetAudience';
import Cta from './components/Cta';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import DemoModal from './components/DemoModal';

function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <div className="min-h-screen bg-white relative selection:bg-[var(--color-primary)] selection:text-black">
      <Navbar onDemoClick={openDemoModal} />
      
      <main>
        {/* Funnel Start: Awareness & Hook */}
        <Hero onDemoClick={openDemoModal} />
        
        {/* Funnel Step: The Solution */}
        <Services onDemoClick={openDemoModal} />
        
        {/* New Portfolio Gallery */}
        <Gallery />
        
        {/* Funnel Step: Trust & Social Proof */}
        <TrustSection />
        
        {/* Funnel Step: Differentiation */}
        <WhyChooseUs />
        
        {/* Funnel Step: Process Clarity */}
        <HowItWorks />
        
        {/* Funnel Step: Personalization/Targeting */}
        <TargetAudience />
        
        {/* Funnel Step: Final Push */}
        <Cta onDemoClick={openDemoModal} />
        
        {/* Funnel End: Conversion */}
        <Contact />
      </main>
      
      <Footer />
      
      <WhatsAppButton />
      <DemoModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />
    </div>
  );
}

export default App;
