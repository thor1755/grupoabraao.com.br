import Header from '@/components/Header';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Calendar, CheckCircle, Clock, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AgendarAvaliacao = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Gostaria de agendar uma avaliação para pintura em Balneário Camboriú.';
    
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, '_blank');
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547999705552';
  };

  const evaluationBenefits = [
    {
      icon: <Calendar className="text-thor-blue" size={32} />,
      title: "Agendamento Flexível",
      description: "Agendamos no horário que for melhor para você."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Avaliação Rápida",
      description: "Avaliação completa em até 1 hora."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Sem Compromisso",
      description: "Avaliação gratuita e sem compromisso."
    },
    {
      icon: <Award className="text-thor-blue" size={32} />,
      title: "Profissional",
      description: "Avaliação feita por profissionais certificados."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Agendar Avaliação de Pintura em Balneário Camboriú - Grupo Abraão"
        description="Agende uma avaliação gratuita de pintura em Balneário Camboriú. Profissionais certificados fazem avaliação completa sem compromisso. Agendamento flexível!"
        keywords="agendar avaliação pintura balneario camboriu, avaliação gratuita pintura balneario camboriu, agendamento pintor balneario camboriu, avaliação pintura residencial balneario camboriu"
        canonicalUrl="/pintor-em-balneario-camboriu/agendar-avaliacao"
      />
      
      <Header />

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-orange/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-thor-orange text-white px-6 py-3 rounded-full text-lg font-semibold mb-6">
              <Calendar size={24} />
              AGENDAR AVALIAÇÃO
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className="text-thor-orange">Agendar</span><br/>
              Avaliação
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              <strong>Grupo Abraão</strong> - Agende uma avaliação gratuita de pintura com 
              <span className="text-thor-orange font-semibold"> profissionais certificados</span>. 
              Avaliação completa sem compromisso em Balneário Camboriú.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handlePhoneClick}
                className="bg-thor-orange hover:bg-thor-orange/90 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2" size={20} />
                LIGAR AGORA
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2" size={20} />
                WhatsApp Agendar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                <span className="text-thor-orange">Avaliação</span> Gratuita
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Abraão</strong> oferece avaliação gratuita para todos os serviços de pintura. 
                Nossa equipe de profissionais certificados faz uma análise completa do seu projeto.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={24} />
                  <span className="text-gray-700 font-semibold">Avaliação Completa</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-thor-blue" size={24} />
                  <span className="text-gray-700 font-semibold">Em até 1 hora</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Sem Compromisso</span>
                </div>
              </div>

              <div className="bg-thor-orange/10 border border-thor-orange/20 rounded-lg p-4">
                <p className="text-thor-orange font-semibold text-lg">
                  📞 (47) 99970-5552 - Agendamento
                </p>
                <p className="text-gray-600 text-sm">
                  Consulte-nos para agendar sua avaliação
                </p>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/lovable-uploads/pintor/empresa-de-pintor3.jpg" 
                alt="Avaliação de pintura em Balneário Camboriú"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-thor-orange text-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold">GRÁTIS</p>
                  <p className="text-sm">Avaliação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Vantagens da <span className="text-thor-orange">Avaliação</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nossa avaliação oferece as melhores condições para você
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {evaluationBenefits.map((benefit, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-lg font-semibold">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">📅 AGENDE SUA AVALIAÇÃO GRATUITA</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e agende sua avaliação gratuita de pintura.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-orange hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGAR AGORA: (47) 99970-5552
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              WHATSAPP AGENDAR
            </Button>
          </div>
        </div>
      </section>

      <FooterPintor />
      <WhatsAppFloat />
    </div>
  );
};

export default AgendarAvaliacao;

















