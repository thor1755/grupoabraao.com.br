import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const PinturaPredial = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Pintura Predial"
        serviceDescription="Pintura predial em Balneário Camboriú. Pintura de fachadas e edifícios comerciais"
      />
      <SEO
        title="Pintura Predial em Balneário Camboriú - Grupo Abraão"
        description="Pintura predial em Balneário Camboriú. Pintura de fachadas e edifícios comerciais. Qualidade garantida!"
        keywords="pintura predial balneario camboriu, pintura fachada balneario camboriu, pintura edificio balneario camboriu, pintura comercial balneario camboriu, pintor predial balneario camboriu"
        canonicalUrl="/pintor-em-balneario-camboriu/pintura-predial"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterPintor />
      <WhatsAppFloat />
    </div>
  );
};

export default PinturaPredial;