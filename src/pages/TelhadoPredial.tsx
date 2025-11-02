import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const TelhadoPredial = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Telhado Predial"
        serviceDescription="Telhado predial em Balneário Camboriú. Construção e reforma de telhados para prédios comerciais"
      />
      <SEO
        title="Telhado Predial em Balneário Camboriú - Grupo Abraão"
        description="Telhado predial em Balneário Camboriú. Construção e reforma de telhados para prédios comerciais. Qualidade garantida!"
        keywords="telhado predial balneario camboriu, construcao telhado predial balneario camboriu, reforma telhado predial balneario camboriu, telhado comercial balneario camboriu, empresa telhado predial balneario camboriu"
        canonicalUrl="/empresa-de-telhados-em-balneario-camboriu/telhado-predial"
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

export default TelhadoPredial;