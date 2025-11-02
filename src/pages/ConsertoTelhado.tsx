import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const ConsertoTelhado = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Conserto de Telhado"
        serviceDescription="Conserto de telhado em Balneário Camboriú. Reparo de vazamentos, impermeabilização e manutenção de telhados"
      />
      <SEO
        title="Conserto de Telhado em Balneário Camboriú - Grupo Abraão | 24h"
        description="Conserto de telhado em Balneário Camboriú. Reparo de vazamentos, impermeabilização e manutenção de telhados. Atendimento 24 horas. Orçamento gratuito!"
        keywords="conserto telhado balneario camboriu, reparo telhado balneario camboriu, telhado vazando balneario camboriu, impermeabilizacao telhado balneario camboriu, conserto telhado 24h balneario camboriu"
        canonicalUrl="/empresa-de-telhados-em-balneario-camboriu/conserto-de-telhado"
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

export default ConsertoTelhado;