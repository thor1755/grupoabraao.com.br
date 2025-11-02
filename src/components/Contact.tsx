
import { Phone, MapPin, Clock, MessageCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Contact = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detectar cidade baseada na URL
  const city = (path.includes('camboriu') && !path.includes('balneario')) ? 'Camboriú' : 'Balneário Camboriú';
  
  const isEletricista = path.includes('eletricista');
  const isPedreiro = path.includes('pedreiro') || path.includes('reforma') || path.includes('construcao');
  const isTelhado = path.includes('telhado') || path.includes('telhados');
  const isMaridoAluguel = path.includes('marido-de-aluguel') || path.includes('maridoaluguel') || path.includes('marido de aluguel');
  const isPintor = path.includes('pintor') || path.includes('pintura');
  
  const handleWhatsAppClick = () => {
    let message;
    let serviceType = 'encanador';
    
    if (isEletricista) {
      serviceType = 'eletricista';
      message = `Olá! Preciso de um eletricista em ${city}. Pode fazer um orçamento?`;
    } else if (isPedreiro) {
      serviceType = 'pedreiro';
      message = `Olá! Preciso de um pedreiro em ${city}. Pode fazer um orçamento?`;
    } else if (isTelhado) {
      serviceType = 'telhado';
      message = `Olá! Preciso de serviços de telhado em ${city}. Pode fazer um orçamento?`;
    } else if (isMaridoAluguel) {
      serviceType = 'marido_aluguel';
      message = `Olá! Preciso de serviços de marido de aluguel em ${city}. Pode fazer um orçamento?`;
    } else if (isPintor) {
      serviceType = 'pintor';
      message = `Olá! Preciso de um pintor em ${city}. Pode fazer um orçamento?`;
    } else {
      message = `Olá! Preciso de um encanador em ${city}. Pode fazer um orçamento?`;
    }
    
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
    
    // Normaliza a localização para o formato do evento
    const normalizedLocation = city.toLowerCase()
      .replace(/ /g, '_')
      .replace(/[àáâãäå]/g, 'a')
      .replace(/ç/g, 'c');
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'contact_section',
      service_type: serviceType,
      location: normalizedLocation,
      page_path: location.pathname
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  return (
    <section id="contato" className="py-20 bg-gray-50 font-inter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
            Entre em <span className="text-thor-blue">Contato</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {isEletricista 
              ? <>Precisa de um eletricista em {city}? Entre em contato conosco! Atendimento 24 horas para emergências.</>
              : isPedreiro 
              ? <>Precisa de um pedreiro em {city}? Entre em contato conosco! Atendimento 24 horas.</>
              : isTelhado
              ? <>Precisa de serviços de telhado em {city}? Entre em contato conosco! Atendimento 24 horas.</>
              : isMaridoAluguel
              ? <>Precisa de um marido de aluguel em {city}? Entre em contato conosco! Atendimento 24 horas.</>
              : isPintor
              ? <>Precisa de um pintor em {city}? Entre em contato conosco! Atendimento 24 horas.</>
              : <>Precisa de um encanador em {city}? Entre em contato conosco! Atendimento 24 horas para emergências.</>}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-6 mb-8">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <Phone className="text-thor-blue" size={24} />
                    Telefone e WhatsApp
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-gray-900 mb-2">(47) 99669-2488</p>
                  <p className="text-gray-600 mb-4">
                    Ligue ou chame no WhatsApp para atendimento rápido
                  </p>
                  <div className="flex gap-3">
                    <Button 
                      onClick={handlePhoneClick}
                      variant="outline"
                      className="border-thor-blue text-thor-blue hover:bg-thor-blue hover:text-white"
                    >
                      <Phone size={16} className="mr-2" />
                      Ligar
                    </Button>
                    <Button 
                      onClick={handleWhatsAppClick}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <MessageCircle size={16} className="mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <MapPin className="text-thor-orange" size={24} />
                    Área de Atendimento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-semibold text-gray-900 mb-2">
                    {city} - SC
                  </p>
                  <p className="text-gray-600">
                    Atendemos toda a cidade de {city} e região, 
                    com deslocamento rápido para emergências.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <Clock className="text-thor-blue" size={24} />
                    Horário de Atendimento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Segunda a Sexta:</span>
                      <span className="font-semibold">24 horas</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Sábados e Domingos:</span>
                      <span className="font-semibold">24 horas</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Feriados:</span>
                      <span className="font-semibold">24 horas</span>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-red-50 rounded-lg">
                    <p className="text-red-800 font-semibold text-sm">
                      🚨 Atendimento de emergência 24h todos os dias!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div>
            <div className="bg-gradient-to-br from-thor-blue to-blue-600 text-white rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4 font-poppins">
                Precisa de Atendimento Urgente?
              </h3>
              <p className="text-lg mb-6 opacity-90">
                {isEletricista 
                  ? <>Nossos eletricistas profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>
                  : isPedreiro 
                  ? <>Nossos pedreiros profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>
                  : isTelhado
                  ? <>Nossos profissionais especializados em telhados estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>
                  : isMaridoAluguel
                  ? <>Nossos maridos de aluguel profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>
                  : isPintor
                  ? <>Nossos pintores profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>
                  : <>Nossos encanadores profissionais estão prontos para atender você 
                  em qualquer horário. Orçamento gratuito e sem compromisso!</>}
              </p>
              <div className="space-y-4">
                <Button 
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Chamar no WhatsApp Agora
                </Button>
                <Button 
                  onClick={handlePhoneClick}
                  className="w-full bg-white/10 border-2 border-white text-white hover:bg-white hover:text-thor-blue py-4 text-lg font-semibold backdrop-blur-sm"
                >
                  <Phone className="mr-2" size={20} />
                  Ligar: (47) 99669-2488
                </Button>
              </div>
            </div>

            {/* Service Areas */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-xl font-poppins">
                  Principais Bairros Atendidos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                  <div>• Centro</div>
                  <div>• Barra Sul</div>
                  <div>• Pioneiros</div>
                  <div>• Estados</div>
                  <div>• Nações</div>
                  <div>• Nova Esperança</div>
                  <div>• Vila Real</div>
                  <div>• Municípios</div>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  E outros bairros de {city}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emergency Banner - Não exibir para pedreiro, telhados, marido de aluguel e pintor */}
        {!isPedreiro && !isTelhado && !isMaridoAluguel && !isPintor && (
          <div className="mt-16 bg-red-600 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">🚨 EMERGÊNCIA 24 HORAS</h3>
            <p className="text-lg mb-6">
              {isEletricista 
                ? <>Curto-circuito, falta de energia ou qualquer problema elétrico urgente? 
                <br className="hidden sm:block" />
                Ligamos e atendemos imediatamente!</>
                : <>Vazamentos, entupimentos graves ou qualquer problema hidráulico urgente? 
                <br className="hidden sm:block" />
                Ligamos e atendemos imediatamente!</>}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handlePhoneClick}
                className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold"
              >
                <Phone className="mr-2" size={20} />
                LIGUE AGORA: (47) 99669-2488
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
              >
                <MessageCircle className="mr-2" size={20} />
                WHATSAPP EMERGÊNCIA
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
