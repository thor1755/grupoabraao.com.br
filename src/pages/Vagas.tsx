import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterHome from '@/components/FooterHome';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Vagas = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Vagas de Emprego"
        serviceDescription="Vagas de emprego em Balneário Camboriú. Oportunidades de trabalho na construção civil"
      />
      <SEO
        title="Vagas de Emprego em Balneário Camboriú - Grupo Abraão"
        description="Vagas de emprego em Balneário Camboriú. Oportunidades de trabalho na construção civil. Entre em contato!"
        keywords="vagas emprego balneario camboriu, emprego construcao civil balneario camboriu, trabalho balneario camboriu, vagas construcao balneario camboriu, emprego balneario camboriu"
        canonicalUrl="/vagas-de-emprego"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterHome />
      <WhatsAppFloat />
    </div>
  );
};

export default Vagas;