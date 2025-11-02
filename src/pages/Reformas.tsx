import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Reformas = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Reformas"
        serviceDescription="Reformas em Balneário Camboriú. Reforma de casas, apartamentos e imóveis comerciais"
      />
      <SEO
        title="Reformas em Balneário Camboriú - Grupo Abraão"
        description="Reformas em Balneário Camboriú. Reforma de casas, apartamentos e imóveis comerciais. Qualidade garantida!"
        keywords="reformas balneario camboriu, reforma casa balneario camboriu, reforma apartamento balneario camboriu, reforma comercial balneario camboriu, pedreiro reforma balneario camboriu"
        canonicalUrl="/reformas-em-balneario-camboriu"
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

export default Reformas;