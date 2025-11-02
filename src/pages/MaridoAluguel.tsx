import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterMaridoAluguel from '@/components/FooterMaridoAluguel';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';

const MaridoAluguel = () => {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Marido de Aluguel"
        serviceDescription="Marido de aluguel em Balneário Camboriú. Serviços gerais de manutenção e reparos residenciais"
      />
      <SEO
        title="Marido de Aluguel em Balneário Camboriú - Grupo Abraão | 24h"
        description="Marido de aluguel em Balneário Camboriú. Serviços gerais de manutenção e reparos residenciais. Atendimento 24 horas. Orçamento gratuito!"
        keywords="marido de aluguel balneario camboriu, servicos gerais balneario camboriu, manutencao residencial balneario camboriu, reparos domesticos balneario camboriu, marido de aluguel 24h balneario camboriu"
        canonicalUrl="/marido-de-aluguel-em-balneario-camboriu"
      />
      
      <Header />
      <Hero />
      <Services />
      <About />
      <Contact />
      <FooterMaridoAluguel />
      <WhatsAppFloat />
    </div>
  );
};

export default MaridoAluguel;