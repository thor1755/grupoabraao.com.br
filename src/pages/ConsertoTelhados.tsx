import Header from '@/components/Header';
import FooterTelhados from '@/components/FooterTelhados';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import StructuredData from '@/components/StructuredData';
import { Phone, Home, Shield, Clock, CheckCircle, Star, Award, Users, Wrench, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trackWhatsAppClick } from '@/lib/gtm';

const ConsertoTelhados = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Preciso de conserto de telhado em Balneário Camboriú. Pode fazer um orçamento?';
    
    // Dispara evento único: whatsapp_click_telhado_balneario_camboriu
    trackWhatsAppClick(whatsappUrl, {
      service_type: 'telhado',
      location: 'balneario_camboriu',
      page_type: 'landing_page'
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547996692488';
  };

  const services = [
    {
      icon: <Wrench className="text-thor-orange" size={48} />,
      title: "Conserto de Telhado",
      description: "Reparos e correções em telhados existentes com materiais de qualidade e acabamento perfeito.",
      features: [
        "Reparo de vazamentos",
        "Troca de telhas danificadas",
        "Manutenção de calhas e rufos",
        "Correção de estrutura",
        "Garantia do serviço"
      ]
    },
    {
      icon: <Shield className="text-thor-blue" size={48} />,
      title: "Manutenção Preventiva",
      description: "Manutenção preventiva para evitar problemas futuros e prolongar a vida útil do telhado.",
      features: [
        "Inspeção completa",
        "Limpeza de calhas",
        "Verificação de telhas",
        "Manutenção de rufos",
        "Relatório detalhado"
      ]
    },
    {
      icon: <Award className="text-green-600" size={48} />,
      title: "Emergências 24h",
      description: "Atendimento emergencial para problemas urgentes em telhados com resposta rápida.",
      features: [
        "Atendimento 24 horas",
        "Resposta em até 2 horas",
        "Reparos emergenciais",
        "Equipe especializada",
        "Garantia de qualidade"
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Profissionais Certificados",
      description: "Equipe formada por profissionais certificados e com ampla experiência em conserto de telhados."
    },
    {
      icon: <Clock className="text-thor-orange" size={32} />,
      title: "Atendimento 24h",
      description: "Disponibilidade total para emergências em telhados. Nosso time está sempre pronto."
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
        serviceType="Conserto de Telhados"
        serviceDescription="Conserto de telhados em Balneário Camboriú. Reparos, manutenção preventiva e emergências"
      />
      <SEO
        title="Conserto de Telhados em Balneário Camboriú - Grupo Abraão | 24h"
        description="Conserto de telhados em Balneário Camboriú. Reparos, manutenção preventiva e emergências. 15 anos de experiência com qualidade garantida."
        keywords="conserto telhados balneario camboriu, reparo telhado balneario camboriu, manutencao telhado balneario camboriu, emergencia telhado balneario camboriu, conserto telhados sc"
        canonicalUrl="/conserto-de-telhados-em-balneario-camboriu"
      />
      
      <Header />

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-orange/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins mb-6 leading-tight">
                <span className="text-thor-orange">Conserto de Telhados</span><br/>
                <span className="text-gray-600">em Balneário Camboriú</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                <strong>Grupo Abraão</strong> - Conserto de telhados em Balneário Camboriú com 
                <span className="text-thor-orange font-semibold"> 15 anos de experiência</span>. 
                Reparos, manutenção e emergências com qualidade garantida.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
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
                  WhatsApp Orçamento
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="text-thor-orange" size={16} />
                  <span>Atendimento 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="text-thor-blue" size={16} />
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
                  src="/lovable-uploads/telhados/conserto de telhados-melhorado.webp" 
                  alt="Conserto de telhados do Grupo Abraão trabalhando em Balneário Camboriú"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-thor-orange">24h</p>
                    <p className="text-sm text-gray-600">Atendimento</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Por que escolher o <span className="text-thor-orange">Grupo Abraão</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profissionais qualificados com mais de 15 anos de experiência em conserto de telhados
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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Nossos <span className="text-thor-orange">Serviços</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas em conserto de telhados para residências e empresas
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
                    className="w-full bg-thor-orange hover:bg-thor-orange/90 text-white"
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
                Sobre o <span className="text-thor-orange">Grupo Abraão</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Abraão</strong> é uma empresa especializada em conserto de telhados em Balneário Camboriú. 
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

              <div className="bg-thor-orange/10 border border-thor-orange/20 rounded-lg p-4">
                <p className="text-thor-orange font-semibold text-lg">
                  📞 (47) 99970-5552 - Orçamento Gratuito
                </p>
                <p className="text-gray-600 text-sm">
                  Consulte-nos para conserto de telhados
                </p>
              </div>
            </div>

            {/* Image and Stats */}
            <div>
              <div className="relative mb-8">
                <img 
                  src="/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (5).jpg" 
                  alt="Equipe de profissionais de conserto de telhados do Grupo Abraão trabalhando em Balneário Camboriú"
                  className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-thor-orange bg-opacity-20 rounded-2xl"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-thor-orange/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-orange">15+</p>
                  <p className="text-sm text-gray-600">Anos de Experiência</p>
                </div>
                <div className="bg-thor-blue/10 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-thor-blue">500+</p>
                  <p className="text-sm text-gray-600">Consertos Realizados</p>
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
              Nossos <span className="text-thor-orange">Trabalhos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Veja alguns dos nossos consertos de telhados realizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (6).jpg" 
                  alt="Conserto de telhado residencial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Conserto Residencial</h3>
                <p className="text-gray-600 text-sm">Conserto de telhado residencial com qualidade garantida e acabamento perfeito</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (7).jpg" 
                  alt="Conserto de telhado predial"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Conserto Predial</h3>
                <p className="text-gray-600 text-sm">Conserto de telhado predial com alta durabilidade e resistência</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (8).jpg" 
                  alt="Manutenção de telhado"
                  className="w-full h-[250px] object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Manutenção Preventiva</h3>
                <p className="text-gray-600 text-sm">Manutenção preventiva de telhados com qualidade e durabilidade</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">🔧 PRECISA DE CONSERTO DE TELHADO?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um orçamento gratuito. Atendimento rápido e profissional em Balneário Camboriú.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-orange hover:bg-gray-100 px-8 py-4 text-lg font-bold"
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

      <FooterTelhados />
      <WhatsAppFloat />
    </div>
  );
};

export default ConsertoTelhados;
