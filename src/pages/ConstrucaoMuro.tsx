import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const ConstrucaoMuro = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Construção de Muro"
        serviceDescription="Construção de muro em Balneário Camboriú. Muros de concreto, blocos e pedra com qualidade"
      />
      <SEO
        title="Construção de Muro em Balneário Camboriú - Grupo Abraão"
        description="Construção de muro em Balneário Camboriú. Muros de concreto, blocos e pedra com qualidade e durabilidade. Orçamento gratuito!"
        keywords="construcao muro balneario camboriu, muro concreto balneario camboriu, muro blocos balneario camboriu, muro pedra balneario camboriu, pedreiro muro balneario camboriu"
        canonicalUrl="/pedreiro-em-balneario-camboriu/construcao-de-muro"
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

export default ConstrucaoMuro;