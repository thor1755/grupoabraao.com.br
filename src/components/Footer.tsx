
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Footer = () => {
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
    const whatsappUrl = `https://wa.me/5547999705552?text=Olá! Preciso de um encanador em ${city}.`;
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'footer_button',
      service_type: 'encanador',
      location: location_city,
      page_path: location.pathname
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 font-inter">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <img 
              src="/lovable-uploads/logo-optimized.png" 
              alt="Grupo Thor - Encanador em Balneário Camboriú"
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-300 mb-4 leading-relaxed">
              Encanadores profissionais em Balneário Camboriú. Atendimento 24 horas 
              para desentupimentos, consertos de vazamentos e instalações hidráulicas.
            </p>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin size={16} />
              <span>Balneário Camboriú - SC</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Nossos Serviços</h4>
            <ul className="space-y-2 text-gray-300">
              <li>• Desentupimentos em Balneário Camboriú</li>
              <li>• Consertos de vazamentos</li>
              <li>• Instalação hidráulica</li>
              <li>• Manutenção predial</li>
              <li>• Encanadores profissionais 24h</li>
            </ul>
            
            {/* Sitelinks */}
            <div className="mt-6">
              <h5 className="text-md font-semibold mb-3 text-thor-orange">Serviços Específicos</h5>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="/" className="hover:text-white transition-colors">
                    • Home
                  </a>
                </li>
                <li>
                  <a href="/encanador-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Encanador
                  </a>
                </li>
                <li>
                  <a href="/desentupimento" className="hover:text-white transition-colors">
                    • Desentupimento
                  </a>
                </li>
                <li>
                  <a href="/emergencia" className="hover:text-white transition-colors">
                    • Emergência
                  </a>
                </li>
                <li>
                  <a href="/instalacao" className="hover:text-white transition-colors">
                    • Instalação
                  </a>
                </li>
                <li>
                  <a href="/orcamento" className="hover:text-white transition-colors">
                    • Orçamento
                  </a>
                </li>
                <li>
                  <a href="/vagas-de-emprego-para-encanador" className="hover:text-white transition-colors">
                    • Vagas
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="text-thor-blue" size={18} />
                <span>(47) 99669-2488</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-thor-orange" size={18} />
                <span>Atendimento 24 horas</span>
              </div>
              <button 
                onClick={handleWhatsAppClick}
                className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {currentYear} Grupo Thor - Encanador em Balneário Camboriú. Todos os direitos reservados.
            </div>
            <div className="text-gray-400 text-sm">
              Desenvolvido com ❤️ para atender Balneário Camboriú
            </div>
          </div>
        </div>

        {/* SEO Keywords Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center">
          <p>
            Palavras-chave: encanador em balneario camboriu, desentupimentos em balneario camboriu, 
            consertos de vazamentos em balneario camboriu, instalação hidraulica em balneario camboriu, 
            encanadores profissionais em balneario camboriu
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
