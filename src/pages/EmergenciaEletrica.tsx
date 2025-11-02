import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const EmergenciaEletrica = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Emergência Elétrica"
        serviceDescription="Emergência elétrica em Balneário Camboriú. Atendimento 24 horas para problemas elétricos urgentes"
      />
      <SEO
        title="Emergência Elétrica em Balneário Camboriú - Grupo Abraão | 24h"
        description="Emergência elétrica em Balneário Camboriú. Atendimento 24 horas para problemas elétricos urgentes. Resposta rápida e profissional!"
        keywords="emergencia eletrica balneario camboriu, eletricista emergencia balneario camboriu, curto circuito balneario camboriu, falta de energia balneario camboriu, emergencia eletrica 24h balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu/emergencia"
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

export default EmergenciaEletrica;