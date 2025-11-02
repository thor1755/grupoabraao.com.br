import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Orcamento = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Orçamento Hidráulico"
        serviceDescription="Orçamento gratuito para serviços hidráulicos em Balneário Camboriú. Encanador com preços competitivos"
      />
      <SEO
        title="Orçamento Hidráulico em Balneário Camboriú - Grupo Abraão"
        description="Orçamento gratuito para serviços hidráulicos em Balneário Camboriú. Encanador com preços competitivos e qualidade garantida!"
        keywords="orcamento hidraulico balneario camboriu, orcamento encanador balneario camboriu, orcamento servicos hidraulicos balneario camboriu, encanador orcamento balneario camboriu, orcamento hidraulico gratuito balneario camboriu"
        canonicalUrl="/orcamento-hidraulico-em-balneario-camboriu"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default Orcamento;