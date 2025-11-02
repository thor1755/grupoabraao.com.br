import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Eletricista = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Eletricista"
        serviceDescription="Eletricista profissional em Balneário Camboriú. Instalações elétricas, reparos e manutenção"
      />
      <SEO
        title="Eletricista Profissional em Balneário Camboriú - Grupo Abraão | 24h"
        description="Eletricista profissional em Balneário Camboriú. Instalações elétricas, reparos e manutenção. Atendimento 24 horas. Orçamento gratuito!"
        keywords="eletricista balneario camboriu, instalacao eletrica balneario camboriu, reparo eletrico balneario camboriu, eletricista profissional balneario camboriu, eletricista 24h balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu"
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

export default Eletricista;