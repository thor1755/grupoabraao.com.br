import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const OrcamentoTelhado = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Orçamento de Telhado"
        serviceDescription="Orçamento gratuito para serviços de telhado em Balneário Camboriú. Empresa de telhados com preços competitivos"
      />
      <SEO
        title="Orçamento de Telhado em Balneário Camboriú - Grupo Abraão"
        description="Orçamento gratuito para serviços de telhado em Balneário Camboriú. Empresa de telhados com preços competitivos e qualidade garantida!"
        keywords="orcamento telhado balneario camboriu, orcamento construcao telhado balneario camboriu, orcamento reforma telhado balneario camboriu, empresa telhado orcamento balneario camboriu, orcamento telhado gratuito balneario camboriu"
        canonicalUrl="/empresa-de-telhados-em-balneario-camboriu/orcamento"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterTelhados />
      <WhatsAppFloat />
    </div>
  );
};

export default OrcamentoTelhado;