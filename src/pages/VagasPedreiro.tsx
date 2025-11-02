import Header from '@/components/Header';
import FooterPedreiro from '@/components/FooterPedreiro';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Users, Shield, CheckCircle, Award, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const VagasPedreiro = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Tenho interesse em vagas para pedreiro em Balneário Camboriú.';
    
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

  const jobBenefits = [
    {
      icon: <Briefcase className="text-thor-orange" size={32} />,
      title: "Vagas Disponíveis",
      description: "Vagas para pedreiro com experiência em construção civil."
    },
    {
      icon: <Shield className="text-green-600" size={32} />,
      title: "Segurança",
      description: "Ambiente de trabalho seguro e equipamentos de proteção."
    },
    {
      icon: <Award className="text-thor-blue" size={32} />,
      title: "Crescimento",
      description: "Oportunidades de crescimento e desenvolvimento profissional."
    },
    {
      icon: <Users className="text-red-600" size={32} />,
      title: "Equipe",
      description: "Trabalhe em equipe com profissionais qualificados."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Vagas para Pedreiro em Balneário Camboriú - Grupo Abraão"
        description="Vagas para pedreiro em Balneário Camboriú. Oportunidades de trabalho com segurança e crescimento profissional. Entre em contato!"
        keywords="vagas pedreiro balneario camboriu, emprego pedreiro balneario camboriu, trabalho pedreiro balneario camboriu, vagas construcao civil balneario camboriu, pedreiro vaga balneario camboriu"
        canonicalUrl="/pedreiro-em-balneario-camboriu/vagas-de-pedreiro"
      />
      
      <Header />

      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-orange/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-thor-orange text-white px-6 py-3 rounded-full text-lg font-semibold mb-6">
              <Users size={24} />
              VAGAS PARA PEDREIRO
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className="text-thor-orange">Vagas para</span><br/>
              <span className="text-gray-600">Pedreiro</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              <strong>Grupo Abraão</strong> - Vagas para pedreiro com 
              <span className="text-thor-orange font-semibold"> segurança e crescimento profissional</span>. 
              Oportunidades de trabalho em Balneário Camboriú.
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
                WhatsApp Vagas
              </Button>
            </div>
          </div>

          {/* Job Image */}
          <div className="relative max-w-4xl mx-auto">
            <img 
              src="/lovable-uploads/pedreiro/GrupoThor6.jpg" 
              alt="Vagas para pedreiro do Grupo Abraão em Balneário Camboriú"
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-center">
                <p className="text-2xl font-bold">VAGAS</p>
                <p className="text-sm">Disponíveis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
              Vantagens de <span className="text-thor-orange">Trabalhar Conosco</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Benefícios e oportunidades para pedreiros
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {jobBenefits.map((benefit, index) => (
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
              Por que trabalhar no <span className="text-thor-orange">Grupo Abraão</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empresa consolidada com mais de 15 anos de experiência no mercado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Shield className="text-thor-orange" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Segurança</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Ambiente de trabalho seguro com equipamentos de proteção</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Award className="text-thor-blue" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Crescimento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Oportunidades de crescimento e desenvolvimento profissional</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
                <CardTitle className="text-xl font-semibold">Estabilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Empresa consolidada com projetos constantes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-thor-orange to-thor-orange/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">👷 VAGAS PARA PEDREIRO!</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco para saber mais sobre as vagas disponíveis. Trabalhe conosco em Balneário Camboriú.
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
              WHATSAPP VAGAS
            </Button>
          </div>
        </div>
      </section>

      <FooterPedreiro />
      <WhatsAppFloat />
    </div>
  );
};

export default VagasPedreiro;
