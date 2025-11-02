import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const CurtoCircuito = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Curto-Circuito"
        serviceDescription="Reparo de curto-circuito em Balneário Camboriú. Eletricista especializado em problemas elétricos"
      />
      <SEO
        title="Curto-Circuito em Balneário Camboriú - Grupo Abraão | 24h"
        description="Reparo de curto-circuito em Balneário Camboriú. Eletricista especializado em problemas elétricos. Atendimento 24 horas!"
        keywords="curto circuito balneario camboriu, reparo curto circuito balneario camboriu, eletricista curto circuito balneario camboriu, problema eletrico balneario camboriu, curto circuito emergencia balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu/curto-circuito"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterEletricista />
      <WhatsAppFloat />
    </div>
  );
};

export default CurtoCircuito;