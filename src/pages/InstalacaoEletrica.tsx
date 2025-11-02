import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const InstalacaoEletrica = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Instalação Elétrica"
        serviceDescription="Instalação elétrica em Balneário Camboriú. Instalações elétricas residenciais e comerciais"
      />
      <SEO
        title="Instalação Elétrica em Balneário Camboriú - Grupo Abraão"
        description="Instalação elétrica em Balneário Camboriú. Instalações elétricas residenciais e comerciais. Qualidade garantida!"
        keywords="instalacao eletrica balneario camboriu, instalacao eletrica residencial balneario camboriu, instalacao eletrica comercial balneario camboriu, eletricista instalacao balneario camboriu, projeto eletrico balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu/instalacao"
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

export default InstalacaoEletrica;