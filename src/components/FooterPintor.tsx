import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const FooterPintor = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detecta localização
  let city = 'Balneário Camboriú';
  let location_city = 'balneario_camboriu';
  if (path.includes('palhoca')) {
    city = 'Palhoça';
    location_city = 'palhoca';
  } else if (path.includes('camboriu') && !path.includes('balneario')) {
    city = 'Camboriú';
    location_city = 'camboriu';
  }
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/5547999705552?text=Olá! Preciso de serviços de pintura em ${city}.`;
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'footer_button',
      service_type: 'pintor',
      location: location_city,
      page_path: location.pathname
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  return (
    <footer className="bg-gray-900 text-white py-12 font-inter">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 font-poppins">Grupo Abraão</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Pintor profissional em Balneário Camboriú. Pintura residencial e predial com 
              qualidade, segurança e garantia. Atendimento 24 horas para emergências.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-thor-blue" size={16} />
              <span className="text-gray-300">Balneário Camboriú - SC</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Phone className="text-thor-blue" size={16} />
              <span className="text-gray-300">(47) 99669-2488</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-thor-blue" size={16} />
              <span className="text-gray-300">contato@grupoabraao.com.br</span>
            </div>
          </div>

          {/* Sitelinks */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 text-white">Serviços Específicos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/pintor-em-balneario-camboriu/orcamento-de-pintura" className="text-white hover:text-thor-blue transition-colors cursor-pointer block">
                  • Orçamento de Pintura
                </Link>
              </li>
              <li>
                <Link to="/pintor-em-balneario-camboriu/agendar-avaliacao" className="text-white hover:text-thor-blue transition-colors cursor-pointer block">
                  • Agendar Avaliação
                </Link>
              </li>
              <li>
                <Link to="/pintor-em-balneario-camboriu/pintura-predial" className="text-white hover:text-thor-blue transition-colors cursor-pointer block">
                  • Pintura Predial
                </Link>
              </li>
              <li>
                <Link to="/pintor-em-balneario-camboriu/pintura-residencial" className="text-white hover:text-thor-blue transition-colors cursor-pointer block">
                  • Pintura Residencial
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 text-white">Contato</h3>
            <div className="space-y-4">
              <button
                onClick={handlePhoneClick}
                className="w-full bg-thor-blue hover:bg-thor-blue/90 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={16} />
                Ligar
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={16} />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Grupo Abraão. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterPintor;
