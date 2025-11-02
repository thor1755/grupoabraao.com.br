import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const Instalacao = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Instalação Hidráulica"
        serviceDescription="Instalação hidráulica em Balneário Camboriú. Instalações de banheiros, cozinhas e sistemas hidráulicos"
      />
      <SEO
        title="Instalação Hidráulica em Balneário Camboriú - Grupo Abraão"
        description="Instalação hidráulica em Balneário Camboriú. Instalações de banheiros, cozinhas e sistemas hidráulicos. Qualidade garantida!"
        keywords="instalacao hidraulica balneario camboriu, instalacao banheiro balneario camboriu, instalacao cozinha balneario camboriu, instalacao sistema hidraulico balneario camboriu, encanador instalacao balneario camboriu"
        canonicalUrl="/instalacao-hidraulica-em-balneario-camboriu"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default Instalacao;