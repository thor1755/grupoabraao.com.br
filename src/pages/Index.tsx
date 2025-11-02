import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Encanador"
        serviceDescription="Encanador profissional em Balneário Camboriú. Desentupimentos, consertos de vazamentos e instalações hidráulicas"
      />
      <SEO
        title="Encanador Profissional em Balneário Camboriú - Grupo Abraão | 24h"
        description="Encanador profissional em Balneário Camboriú. Desentupimentos, consertos de vazamentos e instalações hidráulicas. Atendimento 24 horas. Orçamento gratuito!"
        keywords="encanador balneario camboriu, desentupimento balneario camboriu, conserto vazamento balneario camboriu, instalacao hidraulica balneario camboriu, encanador 24h balneario camboriu"
        canonicalUrl="/encanador-em-balneario-camboriu"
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

export default Index;
