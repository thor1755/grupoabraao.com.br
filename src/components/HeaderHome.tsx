import { Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackWhatsAppClick } from '@/lib/gtm';

const HeaderHome = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de serviços de manutenção em Balneário Camboriú.';
    
    // Dispara evento único: whatsapp_click_manutencao_balneario_camboriu
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'header_home_button',
      service_type: 'manutencao',
      location: 'balneario_camboriu',
      page_path: '/'
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full bg-white shadow-lg z-[99999] font-inter">
      {/* Top bar com informações de contato - oculta em mobile para economizar espaço */}
      <div className="bg-thor-blue text-white py-2 px-4 hidden lg:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Balneário Camboriú - SC</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>(47) 99970-5552</span>
          </div>
        </div>
      </div>

      {/* Main navigation - apenas logo e WhatsApp */}
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src="/lovable-uploads/logo-optimized.png" 
            alt="Grupo Abraão - Manutenção em Balneário Camboriú"
            className="h-10 sm:h-12 w-auto"
          />
          <span className="text-xs sm:text-sm text-thor-gray ml-2 sm:ml-3 hidden xs:inline">
            Manutenção em BC
          </span>
        </div>

        {/* Botão WhatsApp sempre visível */}
        <Button 
          onClick={handleWhatsAppClick}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium"
        >
          WhatsApp
        </Button>
      </nav>
    </header>
  );
};

export default HeaderHome;
