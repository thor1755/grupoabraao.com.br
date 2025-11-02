import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Pedreiro = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Pedreiro"
        serviceDescription="Pedreiro profissional em Balneário Camboriú. Serviços de construção e reforma"
      />
      <SEO
        title="Pedreiro Profissional em Balneário Camboriú - Grupo Abraão"
        description="Pedreiro profissional em Balneário Camboriú. Serviços de construção e reforma 24h com qualidade garantida. Construções, reformas, reboco, pisos e acabamentos."
        keywords="pedreiro balneario camboriu, pedreiro profissional balneario camboriu, construcao balneario camboriu, reforma balneario camboriu, pedreiro 24h balneario camboriu, construcao civil balneario camboriu"
        canonicalUrl="/pedreiro-em-balneario-camboriu"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterPedreiro />
      <WhatsAppFloat />
    </div>
  );
};

export default Pedreiro;