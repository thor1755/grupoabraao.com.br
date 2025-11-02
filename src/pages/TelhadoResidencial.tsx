import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const TelhadoResidencial = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Telhado Residencial"
        serviceDescription="Telhado residencial em Balneário Camboriú. Construção e reforma de telhados para residências"
      />
      <SEO
        title="Telhado Residencial em Balneário Camboriú - Grupo Abraão"
        description="Telhado residencial em Balneário Camboriú. Construção e reforma de telhados para residências. Qualidade garantida!"
        keywords="telhado residencial balneario camboriu, construcao telhado residencial balneario camboriu, reforma telhado residencial balneario camboriu, telhado casa balneario camboriu"
        canonicalUrl="/empresa-de-telhados-em-balneario-camboriu/telhado-residencial"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterTelhados />
      <WhatsAppFloat />
    </div>
  );
};

export default TelhadoResidencial;