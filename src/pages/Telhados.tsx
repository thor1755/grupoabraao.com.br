import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Telhados = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Empresa de Telhados"
        serviceDescription="Empresa de telhados em Balneário Camboriú. Construção, reforma e manutenção de telhados residenciais e prediais"
      />
      <SEO
        title="Empresa de Telhados em Balneário Camboriú - Grupo Abraão"
        description="Empresa de telhados em Balneário Camboriú. Construção, reforma e manutenção de telhados residenciais e prediais. Qualidade garantida!"
        keywords="empresa telhados balneario camboriu, construcao telhado balneario camboriu, reforma telhado balneario camboriu, manutencao telhado balneario camboriu, telhado residencial balneario camboriu"
        canonicalUrl="/empresa-de-telhados-em-balneario-camboriu"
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

export default Telhados;