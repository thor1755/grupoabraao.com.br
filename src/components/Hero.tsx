import { Phone, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Hero = () => {
  const location = useLocation();
  
  // Detectar tipo de serviço baseado na URL
  const getServiceInfo = () => {
    const path = location.pathname.toLowerCase();
    
    if (path.includes('eletricista')) {
      return {
        title: 'Eletricista',
        color: 'text-thor-blue',
        bgColor: 'from-thor-blue/10',
        description: 'Serviços elétricos profissionais com atendimento 24 horas. Instalações, reparos e manutenção elétrica.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Eletricistas qualificados'],
        whatsappText: 'Olá! Preciso de um eletricista em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/eletricista/eletricista - GrupoThor3.jpg',
        imageAlt: 'Eletricista profissional do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    } else if (path.includes('pedreiro')) {
      return {
        title: 'Pedreiro',
        color: 'text-thor-orange',
        bgColor: 'from-thor-orange/10',
        description: 'Serviços de construção e reforma com atendimento 24 horas. Construções, reformas, reboco e acabamentos.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Pedreiros qualificados'],
        whatsappText: 'Olá! Preciso de um pedreiro em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/pedreiro/GrupoThor6.jpg',
        imageAlt: 'Pedreiro profissional do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    } else if (path.includes('pintor') || path.includes('pintura')) {
      return {
        title: 'Pintor',
        color: 'text-thor-blue',
        bgColor: 'from-thor-blue/10',
        description: 'Pintura residencial e predial com atendimento 24 horas. Pintura interna, externa, acabamentos e texturas.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Pintores qualificados'],
        whatsappText: 'Preciso de serviços de pintura em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/pintor/empresa-de-pintor.jpg',
        imageAlt: 'Pintor profissional do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    } else if (path.includes('telhado') || path.includes('telhados')) {
      return {
        title: 'Empresa de Telhados',
        color: 'text-thor-orange',
        bgColor: 'from-thor-orange/10',
        description: 'Construção, reforma e manutenção de telhados com atendimento 24 horas. Telhados residenciais e prediais.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Profissionais qualificados'],
        whatsappText: 'Olá! Preciso de serviços de telhado em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor.jpg',
        imageAlt: 'Empresa de telhados do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    } else if (path.includes('marido-de-aluguel') || path.includes('maridoaluguel')) {
      return {
        title: 'Marido de Aluguel',
        color: 'text-thor-blue',
        bgColor: 'from-thor-blue/10',
        description: 'Serviços gerais de manutenção e reparos residenciais com atendimento 24 horas. Soluções completas para sua casa.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Profissionais qualificados'],
        whatsappText: 'Olá! Preciso de serviços de marido de aluguel em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/pedreiro/GrupoThor6.jpg',
        imageAlt: 'Marido de aluguel do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    } else {
      // Padrão: Encanador
      return {
        title: 'Encanador',
        color: 'text-thor-blue',
        bgColor: 'from-blue-50',
        description: 'Serviços de encanamento profissional com atendimento 24 horas. Desentupimentos, consertos de vazamentos e instalações hidráulicas.',
        features: ['Atendimento 24h', 'Orçamento gratuito', 'Garantia nos serviços', 'Encanadores qualificados'],
        whatsappText: 'Olá! Preciso de um encanador em Balneário Camboriú. Pode fazer um orçamento?',
        image: '/lovable-uploads/2e9ce706-b149-4ea6-bceb-972d0b92508e.png',
        imageAlt: 'Encanador profissional do Grupo Abraão trabalhando em Balneário Camboriú'
      };
    }
  };

  const serviceInfo = getServiceInfo();
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(serviceInfo.whatsappText)}`;
    
    // Detecta serviço e localização automaticamente
    const path = location.pathname.toLowerCase();
    let service = 'encanador';
    let location_city = 'balneario_camboriu';
    
    // Detectar serviço
    if (path.includes('eletricista')) {
      service = 'eletricista';
    } else if (path.includes('pedreiro')) {
      service = 'pedreiro';
    } else if (path.includes('pintor') || path.includes('pintura')) {
      service = 'pintor';
    } else if (path.includes('telhado') || path.includes('telhados')) {
      service = 'telhado';
    } else if (path.includes('marido-de-aluguel') || path.includes('maridoaluguel')) {
      service = 'marido_aluguel';
    }
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'hero_button',
      service_type: service,
      location: location_city,
      page_path: location.pathname
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  return (
    <section id="inicio" className={`pt-20 md:pt-32 pb-20 bg-gradient-to-br ${serviceInfo.bgColor} to-white font-inter`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className={serviceInfo.color}>{serviceInfo.title}</span> em<br/>
              Balneário Camboriú
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              <strong>Grupo Abraão</strong> - {serviceInfo.description}
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {serviceInfo.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2" size={20} />
                Chamar no WhatsApp
              </Button>
              <Button 
                onClick={handlePhoneClick}
                variant="outline"
                className="border-2 border-thor-blue text-thor-blue hover:bg-thor-blue hover:text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300"
              >
                <Phone className="mr-2" size={20} />
                (47) 99669-2488
              </Button>
            </div>

            {/* Emergency banner */}
            <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
              <Clock className="text-red-600" size={24} />
              <div>
                <p className="text-red-800 font-semibold">Emergência?</p>
                <p className="text-red-600 text-sm">Atendemos 24 horas, inclusive finais de semana</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="animate-slide-in">
            <div className="relative">
              <img 
                src={serviceInfo.image} 
                alt={serviceInfo.imageAlt}
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className={`text-2xl font-bold ${serviceInfo.color}`}>24h</p>
                  <p className="text-sm text-gray-600">Atendimento</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-thor-orange text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-xl font-bold">500+</p>
                  <p className="text-xs">Clientes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;