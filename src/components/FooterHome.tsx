import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { trackWhatsAppClick } from '@/lib/gtm';

const FooterHome = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de serviços de manutenção em Balneário Camboriú.';
    
    // Dispara evento único: whatsapp_click_manutencao_balneario_camboriu
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'footer_button',
      service_type: 'manutencao',
      location: 'balneario_camboriu',
      page_path: '/'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 font-inter">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <img 
              src="/lovable-uploads/logo-optimized.png" 
              alt="Grupo Abraão - Manutenção em Balneário Camboriú"
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-300 mb-4 leading-relaxed">
              Soluções completas em manutenção residencial e comercial em Balneário Camboriú. 
              Atendimento 24 horas para hidráulica, elétrica e reformas.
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
              <li>• Manutenção Residencial</li>
              <li>• Manutenção Comercial</li>
              <li>• Reformas e Pinturas</li>
              <li>• Atendimento 24 horas</li>
            </ul>
            
            {/* Main Links */}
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
                    • Encanador BC
                  </a>
                </li>
                <li>
                  <a href="/eletricista-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Eletricista BC
                  </a>
                </li>
                <li>
                  <a href="/pedreiro-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Pedreiro BC
                  </a>
                </li>
                <li>
                  <a href="/empresa-de-telhados-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Telhados BC
                  </a>
                </li>
                <li>
                  <a href="/marido-de-aluguel-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Marido de Aluguel BC
                  </a>
                </li>
                <li>
                  <a href="/pintor-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Pintor BC
                  </a>
                </li>
                <li>
                  <a href="/conserto-de-telhados-em-balneario-camboriu" className="hover:text-white transition-colors">
                    • Conserto de Telhado BC
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Camboriú Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços em Camboriú</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="/encanador-em-camboriu" className="hover:text-white transition-colors">
                  • Encanador Camboriú
                </a>
              </li>
              <li>
                <a href="/eletricista-em-camboriu" className="hover:text-white transition-colors">
                  • Eletricista Camboriú
                </a>
              </li>
              <li>
                <a href="/pedreiro-em-camboriu" className="hover:text-white transition-colors">
                  • Pedreiro Camboriú
                </a>
              </li>
              <li>
                <a href="/pintor-em-camboriu" className="hover:text-white transition-colors">
                  • Pintor Camboriú
                </a>
              </li>
              <li>
                <a href="/conserto-de-telhados-em-camboriu" className="hover:text-white transition-colors">
                  • Conserto de Telhado Camboriú
                </a>
              </li>
              <li>
                <a href="/marido-de-aluguel-em-camboriu" className="hover:text-white transition-colors">
                  • Marido de Aluguel Camboriú
                </a>
              </li>
            </ul>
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
              © {currentYear} Grupo Abraão - Manutenção em Balneário Camboriú. Todos os direitos reservados.
            </div>
            <div className="text-gray-400 text-sm">
              Desenvolvido com ❤️ para atender Balneário Camboriú
            </div>
          </div>
        </div>

        {/* SEO Keywords Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center">
          <p>
            Palavras-chave: manutenção em balneario camboriu, reformas em balneario camboriu, 
            encanador em balneario camboriu, eletricista em balneario camboriu, 
            serviços de manutenção em balneario camboriu
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterHome;
