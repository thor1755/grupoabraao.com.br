import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Emergencia = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Emergência Hidráulica"
        serviceDescription="Emergência hidráulica em Balneário Camboriú. Atendimento 24 horas para vazamentos e problemas urgentes"
      />
      <SEO
        title="Emergência Hidráulica em Balneário Camboriú - Grupo Abraão | 24h"
        description="Emergência hidráulica em Balneário Camboriú. Atendimento 24 horas para vazamentos e problemas urgentes. Resposta rápida e profissional!"
        keywords="emergencia hidraulica balneario camboriu, vazamento emergencia balneario camboriu, encanador emergencia balneario camboriu, emergencia 24h balneario camboriu, vazamento urgente balneario camboriu"
        canonicalUrl="/emergencia-hidraulica-em-balneario-camboriu"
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

export default Emergencia;