import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const OrcamentoEletrico = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Orçamento Elétrico"
        serviceDescription="Orçamento gratuito para serviços elétricos em Balneário Camboriú. Eletricista com preços competitivos"
      />
      <SEO
        title="Orçamento Elétrico em Balneário Camboriú - Grupo Abraão"
        description="Orçamento gratuito para serviços elétricos em Balneário Camboriú. Eletricista com preços competitivos e qualidade garantida!"
        keywords="orcamento eletrico balneario camboriu, orcamento eletricista balneario camboriu, orcamento servicos eletricos balneario camboriu, eletricista orcamento balneario camboriu, orcamento eletrico gratuito balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu/orcamento"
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

export default OrcamentoEletrico;