import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Desentupimento = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Desentupimento"
        serviceDescription="Desentupimento em Balneário Camboriú. Serviços de desentupimento de esgotos, ralos e pias"
      />
      <SEO
        title="Desentupimento em Balneário Camboriú - Grupo Abraão | 24h"
        description="Desentupimento em Balneário Camboriú. Serviços de desentupimento de esgotos, ralos e pias. Atendimento 24 horas. Orçamento gratuito!"
        keywords="desentupimento balneario camboriu, desentupimento esgoto balneario camboriu, desentupimento ralo balneario camboriu, desentupimento pia balneario camboriu, desentupimento 24h balneario camboriu"
        canonicalUrl="/desentupimento-em-balneario-camboriu"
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

export default Desentupimento;