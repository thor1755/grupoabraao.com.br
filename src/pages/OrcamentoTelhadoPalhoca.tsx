import Header from '@/components/Header';
import FooterTelhadosPalhoca from '@/components/FooterTelhadosPalhoca';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Calculator, Clock, Shield, CheckCircle, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const OrcamentoTelhadoPalhoca = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de um orçamento para telhado em Palhoça.';
    
    // Fallback direto para dispositivos móveis
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, '_blank');
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+5547999705552';
  };

  const budgetBenefits = [
    {
      icon: <Calculator className="text-thor-orange" size={32} />,
      title: "Gratuito",
      description: "Orçamento detalhado sem compromisso para todos os serviços."
    },
    {
      icon: <Clock className="text-thor-blue" size={32} />,
      title: "Rápido",
      description: "Resposta em até 24 horas após o contato."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Transparente",
      description: "Orçamento detalhado e sem surpresas."
    },
    {
      icon: <Award className="text-thor-orange" size={32} />,
      title: "Competitivo",
      description: "Melhores preços do mercado com qualidade garantida."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Orçamento de Telhado em Palhoça - Grupo Abraão"
        description="Orçamento de telhado gratuito em Palhoça. Empresa especializada com preços competitivos. Orçamento sem compromisso!"
        keywords="orcamento telhado palhoca, orcamento empresa telhado palhoca, orcamento servicos telhado palhoca, telhado orcamento palhoca, orcamento telhado gratuito palhoca"
        canonicalUrl="/empresa-de-telhados-em-palhoca/orcamento-de-telhado"
      />
      
      <Header />

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-orange/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-thor-orange text-white px-6 py-3 rounded-full text-lg font-semibold mb-6">
              <Calculator size={24} />
              ORÇAMENTO GRATUITO
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className="text-thor-orange">Orçamento</span><br/>
              <span className="text-gray-600">de Telhado</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              <strong>Grupo Abraão</strong> - Orçamento gratuito para serviços de telhado em 
              <span className="text-thor-orange font-semibold"> Palhoça</span>. 
              Empresa especializada com preços competitivos e qualidade garantida.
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
                WhatsApp Orçamento
              </Button>
            </div>
          </div>

          {/* Budget Image */}
          <div className="relative max-w-4xl mx-auto">
            <img 
              src="/lovable-uploads/telhados/orcamento-telhado.jpg" 
              alt="Orçamento de telhado do Grupo Abraão em Palhoça"
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-center">
                <p className="text-2xl font-bold">GRATUITO</p>
                <p className="text-sm">Orçamento</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Budget Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Vantagens do <span className="text-thor-orange">Orçamento</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Orçamento detalhado e transparente para todos os serviços de telhado em Palhoça
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {budgetBenefits.map((benefit, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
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
              Profissionais qualificados com mais de 15 anos de experiência em serviços de telhado em Palhoça
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Shield className="text-thor-orange" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Qualidade Garantida</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Todos os serviços seguem normas técnicas de qualidade</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Clock className="text-thor-blue" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Pontualidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Cumprimos prazos e horários acordados</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Garantia Total</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Todos os nossos serviços possuem garantia de qualidade</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">💰 ORÇAMENTO GRATUITO!</h3>
          <p className="text-xl mb-8 opacity-90">
            Solicite seu orçamento de telhado gratuito. Resposta em até 24 horas para serviços em Palhoça.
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
              WHATSAPP ORÇAMENTO
            </Button>
          </div>
        </div>
      </section>

      <FooterTelhadosPalhoca />
      <WhatsAppFloat />
    </div>
  );
};

export default OrcamentoTelhadoPalhoca;
