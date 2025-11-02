import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const OrcamentoPintura = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Orçamento de Pintura"
        serviceDescription="Orçamento gratuito para pintura em Balneário Camboriú. Pintor com preços competitivos"
      />
      <SEO
        title="Orçamento de Pintura em Balneário Camboriú - Grupo Abraão"
        description="Orçamento gratuito para pintura em Balneário Camboriú. Pintor com preços competitivos e qualidade garantida!"
        keywords="orcamento pintura balneario camboriu, pintor preços balneario camboriu, orcamento pintor gratuito balneario camboriu, pintor qualificado balneario camboriu"
        canonicalUrl="/pintor-em-balneario-camboriu/orcamento"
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

export default OrcamentoPintura;