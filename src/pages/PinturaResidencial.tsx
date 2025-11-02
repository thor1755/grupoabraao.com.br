import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const PinturaResidencial = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Pintura Residencial"
        serviceDescription="Pintura residencial em Balneário Camboriú. Serviços de pintura para casas e apartamentos"
      />
      <SEO
        title="Pintura Residencial em Balneário Camboriú - Grupo Abraão"
        description="Pintura residencial em Balneário Camboriú. Serviços de pintura para casas e apartamentos. Qualidade garantida!"
        keywords="pintura residencial balneario camboriu, pintor residencial balneario camboriu, pintura casa balneario camboriu, pintura apartamento balneario camboriu"
        canonicalUrl="/pintor-em-balneario-camboriu/pintura-residencial"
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

export default PinturaResidencial;