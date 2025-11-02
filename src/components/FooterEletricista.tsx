import { Phone, Mail, MapPin } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const FooterEletricista = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detectar cidade baseada na URL
  const city = (path.includes('camboriu') && !path.includes('balneario')) ? 'Camboriú' : 'Balneário Camboriú';
  const isCamboriu = (path.includes('camboriu') && !path.includes('balneario'));
  // Sempre usar rotas de Balneário Camboriú para sitelinks, pois as rotas filhas de Camboriú não existem
  const basePath = '/eletricista-em-balneario-camboriu';
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/5547999705552?text=Olá! Preciso de um eletricista em ${city}.`;
    
    // Detecta localização
    let location_city = 'balneario_camboriu';
    if (path.includes('palhoca')) {
      location_city = 'palhoca';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      location_city = 'camboriu';
    }
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'footer_button',
      service_type: 'eletricista',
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
              Eletricista especializado em {city}. Serviços elétricos com 
              qualidade, segurança e garantia. Atendimento 24 horas para emergências.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-thor-orange" size={16} />
              <span className="text-gray-300">{city} - SC</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Phone className="text-thor-orange" size={16} />
              <span className="text-gray-300">(47) 99669-2488</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-thor-orange" size={16} />
              <span className="text-gray-300">contato@grupoabraao.com.br</span>
            </div>
          </div>

          {/* Sitelinks - Ocultar para página de Camboriú */}
          {!isCamboriu && (
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4 text-white">Serviços Específicos</h3>
              <ul className="space-y-2">
                <li>
                  <a href={`${basePath}/curto-circuito`} className="text-white hover:text-thor-orange transition-colors cursor-pointer block">
                    • Curto-Circuito
                  </a>
                </li>
                <li>
                  <a href={`${basePath}/emergencia`} className="text-white hover:text-thor-orange transition-colors cursor-pointer block">
                    • Emergência 24h
                  </a>
                </li>
                <li>
                  <a href={`${basePath}/instalacao`} className="text-white hover:text-thor-orange transition-colors cursor-pointer block">
                    • Instalação Elétrica
                  </a>
                </li>
                <li>
                  <a href={`${basePath}/orcamento`} className="text-white hover:text-thor-orange transition-colors cursor-pointer block">
                    • Orçamento
                  </a>
                </li>
                <li>
                  <a href={`${basePath}/vagas-de-emprego-para-eletricista`} className="text-white hover:text-thor-orange transition-colors cursor-pointer block">
                    • Vagas de Emprego
                  </a>
                </li>
              </ul>
            </div>
          )}

          {/* Contact */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 text-white">Contato</h3>
            <div className="space-y-4">
              <button
                onClick={handlePhoneClick}
                className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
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

export default FooterEletricista;
