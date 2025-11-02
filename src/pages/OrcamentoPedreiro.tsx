import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const OrcamentoPedreiro = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Orçamento de Pedreiro"
        serviceDescription="Orçamento gratuito para serviços de pedreiro em Balneário Camboriú. Pedreiro com preços competitivos"
      />
      <SEO
        title="Orçamento de Pedreiro em Balneário Camboriú - Grupo Abraão"
        description="Orçamento gratuito para serviços de pedreiro em Balneário Camboriú. Pedreiro com preços competitivos e qualidade garantida!"
        keywords="orcamento pedreiro balneario camboriu, orcamento construcao balneario camboriu, orcamento reforma balneario camboriu, pedreiro orcamento balneario camboriu, orcamento pedreiro gratuito balneario camboriu"
        canonicalUrl="/pedreiro-em-balneario-camboriu/orcamento"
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

export default OrcamentoPedreiro;