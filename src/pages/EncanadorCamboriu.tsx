import Header from '@/components/Header';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import FooterEncanador from '@/components/FooterEncanador';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import { Phone, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackWhatsAppClick } from '@/lib/gtm';

const EncanadorCamboriu = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de um encanador em Camboriú.';
    
    // Dispara evento único: whatsapp_click_encanador_camboriu
    trackWhatsAppClick(whatsappUrl, {
      service_type: 'encanador',
      location: 'camboriu',
      page_type: 'landing_page'
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Encanador"
        serviceDescription="Encanador profissional em Camboriú. Desentupimentos, consertos de vazamentos e instalações hidráulicas"
      />
      <SEO
        title="Encanador Profissional em Camboriú - Grupo Abraão | 24h"
        description="Encanador profissional em Camboriú. Desentupimentos, consertos de vazamentos e instalações hidráulicas. Atendimento 24 horas. Orçamento gratuito!"
        keywords="encanador camboriu, desentupimento camboriu, conserto vazamento camboriu, instalacao hidraulica camboriu, encanador 24h camboriu"
        canonicalUrl="/encanador-em-camboriu"
      />
      
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
                <span className="text-thor-blue">Encanador</span> em<br/>
                <span className="text-gray-600">Camboriú</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Abraão</strong> - Serviços de encanamento profissional com 
                <span className="text-thor-orange font-semibold"> atendimento 24 horas</span>. 
                Desentupimentos, consertos de vazamentos e instalações hidráulicas.
              </p>

              {/* Features */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handlePhoneClick}
                  className="bg-thor-blue hover:bg-thor-blue/90 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="mr-2" size={20} />
                  LIGAR AGORA
                </Button>
                <Button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="mr-2" size={20} />
                  WhatsApp Orçamento
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="text-thor-blue" size={16} />
                  <span>Atendimento 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-thor-orange" size={16} />
                  <span>Garantia Total</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={16} />
                  <span>Profissionais Certificados</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-slide-in">
              <div className="relative">
                <img 
                  src="/lovable-uploads/eletricista/eletricista - GrupoThor3.jpg" 
                  alt="Encanador profissional do Grupo Abraão trabalhando em Camboriú"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-blue">24h</p>
                    <p className="text-sm text-gray-600">Atendimento</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <About />
      <Contact />
      <FooterEncanador />
      <WhatsAppFloat />
    </div>
  );
};

export default EncanadorCamboriu;
