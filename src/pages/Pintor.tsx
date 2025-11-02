import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Pintor = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Pintor"
        serviceDescription="Pintor profissional em Balneário Camboriú. Pintura residencial e predial, acabamentos e texturas"
      />
      <SEO
        title="Pintor Profissional em Balneário Camboriú - Grupo Abraão | 24h"
        description="Pintor profissional em Balneário Camboriú. Pintura residencial e predial, acabamentos e texturas. Atendimento 24 horas. Orçamento gratuito!"
        keywords="pintor balneario camboriu, pintura residencial balneario camboriu, pintura predial balneario camboriu, pintor profissional balneario camboriu, pintor 24h balneario camboriu"
        canonicalUrl="/pintor-em-balneario-camboriu"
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

export default Pintor;