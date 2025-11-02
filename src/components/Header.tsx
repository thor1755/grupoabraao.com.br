import { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const getWhatsAppMessage = () => {
    const path = location.pathname;
    let city = 'Balneário Camboriú';
    
    // Detectar cidade baseada na URL
    if (path.includes('palhoca')) {
      city = 'Palhoça';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      city = 'Camboriú';
    }
    
    if (path.includes('eletricista')) {
      return `Olá! Preciso de um eletricista em ${city}.`;
    } else if (path.includes('pedreiro')) {
      return `Olá! Preciso de um pedreiro em ${city}.`;
    } else if (path.includes('telhados')) {
      return `Olá! Preciso de serviços de telhado em ${city}.`;
    } else if (path.includes('marido-de-aluguel')) {
      return `Olá! Preciso de serviços de marido de aluguel em ${city}.`;
    } else if (path.includes('pintor')) {
      return `Olá! Preciso de um pintor em ${city}.`;
    } else if (path === '/' || path.includes('home')) {
      return `Olá! Preciso de serviços de manutenção em ${city}.`;
    } else {
      return `Olá! Preciso de um encanador em ${city}.`;
    }
  };

  const handleWhatsAppClick = () => {
    const message = getWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
    
    // Detecta serviço e localização para gerar evento único
    const path = location.pathname;
    let city = 'balneario_camboriu';
    let serviceType = 'manutencao';
    
    // Detectar cidade baseada na URL
    if (path.includes('palhoca')) {
      city = 'palhoca';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      city = 'camboriu';
    }
    
    // Detectar serviço
    if (path.includes('eletricista')) {
      serviceType = 'eletricista';
    } else if (path.includes('pedreiro')) {
      serviceType = 'pedreiro';
    } else if (path.includes('telhados') || path.includes('telhado')) {
      serviceType = 'telhado';
    } else if (path.includes('marido-de-aluguel')) {
      serviceType = 'marido_aluguel';
    } else if (path.includes('pintor')) {
      serviceType = 'pintor';
    } else if (path !== '/' && !path.includes('home')) {
      serviceType = 'encanador';
    }
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'header_button',
      page_path: location.pathname,
      service_type: serviceType,
      location: city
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
              <span>{location.pathname.includes('palhoca') ? 'Palhoça - SC' : 'Balneário Camboriú - SC'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>(47) 99669-2488</span>
          </div>
        </div>
      </div>

      {/* Main navigation - melhorado para mobile */}
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src="/lovable-uploads/logo-optimized.png" 
            alt="Grupo Thor - Encanador em Balneário Camboriú"
            className="h-10 sm:h-12 w-auto"
          />
          <span className="text-xs sm:text-sm text-thor-gray ml-2 sm:ml-3 hidden xs:inline">
            Encanador em BC
          </span>
        </div>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-8">
          <a 
            href="/"
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Home
          </a>
          <button 
            onClick={() => scrollToSection('inicio')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Início
          </button>
          <button 
            onClick={() => scrollToSection('servicos')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Serviços
          </button>
          <button 
            onClick={() => scrollToSection('sobre')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Sobre
          </button>
          <button 
            onClick={() => scrollToSection('contato')}
            className="text-gray-700 hover:text-thor-blue transition-colors"
          >
            Contato
          </button>
          <Button 
            onClick={handleWhatsAppClick}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium"
          >
            WhatsApp
          </Button>
        </div>

        {/* Mobile menu - sempre visível em telas menores */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Botão WhatsApp sempre visível em mobile */}
          <Button 
            onClick={handleWhatsAppClick}
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-full text-xs font-medium"
          >
            WhatsApp
          </Button>
          
          {/* Menu hamburger */}
          <button
            className="p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu - melhorado e com z-index alto */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg fixed top-full left-0 right-0 w-full z-[99998]">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <a 
              href="/"
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Home
            </a>
            <button 
              onClick={() => scrollToSection('inicio')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="block w-full text-left text-gray-700 hover:text-thor-blue transition-colors py-3 px-2 hover:bg-gray-50 rounded-md"
            >
              Contato
            </button>
            
            {/* Informações de contato no menu mobile */}
            <div className="border-t pt-3 mt-3 space-y-2">
              <div className="flex items-center gap-2 text-gray-600 px-2">
                <MapPin size={16} />
                <span className="text-sm">{location.pathname.includes('palhoca') ? 'Palhoça - SC' : 'Balneário Camboriú - SC'}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 px-2">
                <Phone size={16} />
                <span className="text-sm">(47) 99669-2488</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
