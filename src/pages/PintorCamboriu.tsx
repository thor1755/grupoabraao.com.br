import Header from '@/components/Header';
import FooterPintor from '@/components/FooterPintor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import { Phone, Home, Shield, Clock, CheckCircle, Star, Award, Users, Paintbrush, Building, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const PintorCamboriu = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Preciso de serviços de pintura em Camboriú. Pode fazer um orçamento?';
    
    // Dispara evento único: whatsapp_click_pintor_camboriu
    trackWhatsAppClick(whatsappUrl, {
      service_type: 'pintor',
      location: 'camboriu',
      page_type: 'landing_page'
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  const services = [
    {
      icon: <Home className="text-thor-orange" size={48} />,
      title: "Pintura Residencial",
      description: "Pintura interna e externa para residências com acabamento profissional e qualidade garantida.",
      features: [
        "Pintura de paredes e tetos",
        "Preparação de superfícies",
        "Acabamentos especiais",
        "Pintura externa",
        "Texturas e efeitos"
      ]
    },
    {
      icon: <Building className="text-thor-blue" size={48} />,
      title: "Pintura Predial",
      description: "Pintura para edifícios comerciais e industriais com alta durabilidade e resistência.",
      features: [
        "Pintura de fachadas",
        "Pintura industrial",
        "Sistemas especiais",
        "Manutenção preventiva",
        "Acabamento profissional"
      ]
    },
    {
      icon: <Award className="text-green-600" size={48} />,
      title: "Orçamento Gratuito",
      description: "Orçamento sem compromisso para todos os serviços de pintura com preços competitivos.",
      features: [
        "Orçamento detalhado",
        "Sem compromisso",
        "Preços competitivos",
        "Resposta rápida",
        "Transparência total"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por profissionais certificados e com ampla experiência em pintura."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências em pintura. Nosso time está sempre pronto."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Garantia Total",
      description: "Todos os nossos serviços possuem garantia de qualidade. Sua satisfação é nossa prioridade."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Pintor"
        serviceDescription="Pintor profissional em Camboriú. Pintura residencial e predial, acabamentos e texturas"
      />
      <SEO
        title="Pintor Profissional em Camboriú - Grupo Abraão | 24h"
        description="Pintor profissional em Camboriú. Pintura residencial e predial, acabamentos e texturas. Atendimento 24 horas. Orçamento gratuito!"
        keywords="pintor camboriu, pintura residencial camboriu, pintura predial camboriu, pintor profissional camboriu, pintor 24h camboriu"
        canonicalUrl="/pintor-em-camboriu"
      />
      
      <Header />

      {/* Hero Section */}
      <section id="inicio" className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-blue/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
                <span className="text-thor-blue">Pintor</span><br/>
                <span className="text-gray-600">em Camboriú</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Abraão</strong> - Pintor profissional em Camboriú com 
                <span className="text-thor-blue font-semibold"> 15 anos de experiência</span>. 
                Pintura residencial e predial com qualidade garantida.
              </p>
              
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
                  <Shield className="text-thor-orange" size={16} />
                  <span>Garantia Total</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="text-green-600" size={16} />
                  <span>Profissionais Certificados</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-slide-in">
              <div className="relative">
                <img 
                  src="/lovable-uploads/pintor/empresa-de-pintor.jpg" 
                  alt="Pintor profissional do Grupo Abraão trabalhando em Camboriú"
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

      {/* Why Choose Us */}
      <section id="sobre" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Por que escolher o <span className="text-thor-blue">Grupo Abraão</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profissionais qualificados com mais de 15 anos de experiência em pintura
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {item.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-blue">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas em pintura para residências e empresas
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                  <p className="text-gray-600">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="text-green-600" size={16} />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={handleWhatsAppClick}
                    className="w-full bg-thor-blue hover:bg-thor-blue/90 text-white"
                  >
                    Solicitar Orçamento
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Sobre o <span className="text-thor-blue">Grupo Abraão</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de pintura em Camboriú. 
                Nossa equipe de profissionais trabalha com dedicação e qualidade para entregar o melhor resultado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-600" size={24} />
                  <span className="text-gray-700 font-semibold">15 anos de experiência</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-thor-blue" size={24} />
                  <span className="text-gray-700 font-semibold">Garantia de qualidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Atendimento 24 horas</span>
                </div>
              </div>

              <div className="bg-thor-blue/10 border border-thor-blue/20 rounded-lg p-4">
                <p className="text-thor-blue font-semibold text-lg">
                  📞 (47) 99669-2488 - Orçamento Gratuito
                </p>
                <p className="text-gray-600 text-sm">
                  Consulte-nos para serviços de pintura
                </p>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/lovable-uploads/pintor/empresa-de-pintor3.jpg" 
                  alt="Equipe de profissionais de pintura do Grupo Abraão trabalhando em Camboriú"
                  className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-thor-blue bg-opacity-20 rounded-2xl"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-thor-blue/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-blue">15+</p>
                  <p className="text-sm text-gray-600">Anos de Experiência</p>
                </div>
                <div className="bg-thor-orange/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-orange">400+</p>
                  <p className="text-sm text-gray-600">Pinturas Realizadas</p>
                </div>
                <div className="bg-green-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-green-600">100%</p>
                  <p className="text-sm text-gray-600">Garantia</p>
                </div>
                <div className="bg-gray-600/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-gray-600">24h</p>
                  <p className="text-sm text-gray-600">Atendimento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-blue">Trabalhos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Veja alguns dos nossos projetos de pintura realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/pintor/people-renovating-house-concept_53876-20664.jpg" 
                  alt="Pintura residencial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Pintura Residencial</h3>
                <p className="text-gray-600 text-sm">Pintura interna e externa com acabamento profissional e qualidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/pintor/reforma-de-apto.jpg" 
                  alt="Pintura predial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Pintura Predial</h3>
                <p className="text-gray-600 text-sm">Pintura para edifícios com alta durabilidade e resistência</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/pintor/empresa-de-pintor.jpg" 
                  alt="Acabamentos especiais"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Acabamentos Especiais</h3>
                <p className="text-gray-600 text-sm">Texturas, efeitos e acabamentos especiais com qualidade garantida</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-20 bg-gradient-to-r from-thor-blue to-thor-blue/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">🎨 PRECISA DE SERVIÇOS DE PINTURA?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um orçamento gratuito. Atendimento rápido e profissional em Camboriú.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-blue hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGAR AGORA: (47) 99669-2488
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              WHATSAPP ORÇAMENTO
            </Button>
          </div>
        </div>
      </section>

      <FooterPintor />
      <WhatsAppFloat />
    </div>
  );
};

export default PintorCamboriu;
