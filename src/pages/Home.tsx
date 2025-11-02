import HeaderHome from '@/components/HeaderHome';
import FooterHome from '@/components/FooterHome';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import { Phone, Wrench, Home as HomeIcon, Building, Clock, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const Home = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de serviços de manutenção e reforma em Balneário Camboriú.';
    
    // Dispara evento único: whatsapp_click_manutencao_balneario_camboriu
    trackWhatsAppClick(whatsappUrl, {
      service_type: 'manutencao',
      location: 'balneario_camboriu',
      page_type: 'home'
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  const mainServices = [
    {
      icon: <Wrench className="text-thor-blue" size={48} />,
      title: "Manutenção Residencial",
      description: "Serviços completos de manutenção para sua casa. Hidráulica, elétrica, pintura e reformas gerais.",
      services: ["Hidráulica", "Elétrica", "Pintura", "Reformas"],
      href: "/encanador-em-balneario-camboriu"
    },
    {
      icon: <Building className="text-thor-orange" size={48} />,
      title: "Manutenção Comercial",
      description: "Soluções profissionais para empresas, condomínios e estabelecimentos comerciais.",
      services: ["Predial", "Industrial", "Condominial", "Comercial"],
      href: "/encanador-em-balneario-camboriu"
    }
  ];

  const specialties = [
    {
      icon: <Wrench className="text-thor-blue" size={32} />,
      title: "Hidráulica",
      description: "Desentupimentos, instalações e reparos hidráulicos com profissionais qualificados."
    },
    {
      icon: <HomeIcon className="text-thor-orange" size={32} />,
      title: "Reformas",
      description: "Reformas completas de banheiros, cozinhas e ambientes residenciais e comerciais."
    },
    {
      icon: <Clock className="text-green-600" size={32} />,
      title: "Emergências",
      description: "Atendimento 24 horas para emergências hidráulicas e elétricas."
    },
    {
      icon: <CheckCircle className="text-thor-blue" size={32} />,
      title: "Preventiva",
      description: "Manutenção preventiva para evitar problemas futuros e garantir segurança."
    }
  ];

  const areas = [
    "Centro", "Barra Sul", "Pioneiros", "Estados", 
    "Nações", "Vila Real", "Praia Central", "Municípios"
  ];

  return (
    <div className="min-h-screen bg-white">
      <StructuredData 
        serviceType="Serviços de Manutenção Residencial"
        serviceDescription="Serviços completos de manutenção residencial e comercial em Balneário Camboriú"
      />
      <SEO
        title="Grupo Abraão - Manutenção e Reformas em Balneário Camboriú | 24h"
        description="Serviços completos de manutenção residencial e comercial em Balneário Camboriú. Encanador, eletricista, reformas e pinturas. Atendimento 24 horas. Orçamento gratuito!"
        keywords="manutenção balneario camboriu, reformas balneario camboriu, encanador balneario camboriu, eletricista balneario camboriu, serviços manutenção, pintura balneario camboriu"
        canonicalUrl="/"
      />
      <HeaderHome />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className="text-thor-blue">Grupo Abraão</span><br/>
              Manutenção e Reformas
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              <strong>Soluções Completas</strong> em manutenção residencial e comercial. 
              <span className="text-thor-orange font-semibold"> Atendimento 24 horas</span> no centro e toda região de Balneário Camboriú.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={handlePhoneClick}
                className="bg-thor-blue hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2" size={20} />
                Ligar Agora
              </Button>
              <Button 
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="mr-2" size={20} />
                Orçamento no WhatsApp
              </Button>
            </div>

            <div className="bg-white rounded-lg p-4 inline-block shadow-md">
              <p className="text-gray-700 font-semibold">
                📍 Balneário Camboriú e Região
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-blue">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Escolha o serviço que você precisa para sua residência ou empresa
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {mainServices.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden">
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={index === 0 ? "/lovable-uploads/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" : "/lovable-uploads/37dbd6fd-60fe-46bf-8fba-c731672b2094.png"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3">
                    {service.icon}
                  </div>
                </div>

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-poppins text-gray-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {service.services.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="text-green-600 flex-shrink-0" size={16} />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>

                  <a 
                    href={service.href}
                    className="inline-flex items-center gap-2 text-thor-blue hover:text-blue-700 font-semibold group-hover:gap-3 transition-all duration-300"
                  >
                    Ver Mais Detalhes
                    <ArrowRight size={16} />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Por que escolher o <span className="text-thor-blue">Grupo Abraão</span>?
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-thor-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Profissionais Qualificados</h3>
              <p className="text-gray-600">
                Equipe experiente em serviços elétricos e hidráulicos
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-thor-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Atendimento 24h</h3>
              <p className="text-gray-600">
                Emergências atendidas a qualquer hora do dia
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Orçamento Transparente</h3>
              <p className="text-gray-600">
                Preços justos e sem surpresas
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-thor-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <HomeIcon className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Garantia dos Serviços</h3>
              <p className="text-gray-600">
                Todos os serviços com garantia de qualidade
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossas <span className="text-thor-orange">Especialidades</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {specialty.icon}
                  </div>
                  <CardTitle className="text-lg font-semibold">{specialty.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{specialty.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                Área de <span className="text-thor-blue">Atendimento</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Atendemos toda <strong>Balneário Camboriú</strong> e região com rapidez e qualidade. 
                Nossa equipe está preparada para deslocamento rápido em qualquer bairro.
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                {areas.map((area, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="text-thor-blue flex-shrink-0" size={16} />
                    <span className="text-gray-700">{area}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">📍 Cobertura Completa</p>
                <p className="text-gray-600 text-sm">
                  Atendimento em todos os bairros de Balneário Camboriú e região metropolitana
                </p>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/lovable-uploads/2e9ce706-b149-4ea6-bceb-972d0b92508e.png" 
                alt="Área de atendimento do Grupo Abraão em Balneário Camboriú"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-thor-blue text-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold">24h</p>
                  <p className="text-sm">Atendimento</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-thor-orange text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-xl font-bold">100%</p>
                  <p className="text-xs">Cobertura</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">Precisa de Atendimento Agora?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato e receba um orçamento sem compromisso!
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <h4 className="font-semibold text-lg mb-2">Área de Atendimento</h4>
              <p className="opacity-90">Balneário Camboriú e Região</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <h4 className="font-semibold text-lg mb-2">Horário de Atendimento</h4>
              <p className="opacity-90">24 horas por dia, 7 dias por semana</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-blue hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              Ligar Agora
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
            >
              <MessageCircle className="mr-2" size={20} />
              Orçamento no WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Services Footer */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-4">
            Vazamentos • Desentupimentos • Instalações • Reparos • Emergências 24h
          </p>
        </div>
      </section>

      <FooterHome />
      <WhatsAppFloat />
    </div>
  );
};

export default Home;
