import Header from '@/components/Header';
import FooterEletricista from '@/components/FooterEletricista';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SEO from '@/components/SEO';
import { Phone, Briefcase, Users, MapPin, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const VagasEletricista = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Tenho interesse na vaga de eletricista em Balneário Camboriú. Como posso me candidatar?';
    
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
      title: "Salário Competitivo",
      description: "Salário de R$ 2.000 a R$ 5.000 com benefícios completos."
    },
    {
      icon: <Users className="text-thor-blue" size={32} />,
      title: "Equipe Qualificada",
      description: "Trabalhe com uma equipe experiente e profissional."
    },
    {
      icon: <MapPin className="text-green-600" size={32} />,
      title: "Balneário Camboriú",
      description: "Trabalhe na melhor cidade do litoral catarinense."
    },
    {
      icon: <Award className="text-thor-orange" size={32} />,
      title: "Crescimento",
      description: "Oportunidades de crescimento e desenvolvimento profissional."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Vaga de Eletricista em Balneário Camboriú - SC | Grupo Abraão"
        description="Vaga de eletricista em Balneário Camboriú com salário R$ 2.000 a R$ 5.000. Benefícios completos e oportunidades de crescimento. Candidate-se já!"
        keywords="vaga eletricista balneario camboriu, emprego eletricista balneario camboriu, trabalho eletricista balneario camboriu, vaga eletricista sc, eletricista balneario camboriu"
        canonicalUrl="/eletricista-em-balneario-camboriu/vagas-de-emprego-para-eletricista"
      />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 bg-gradient-to-br from-thor-blue/10 to-white font-inter">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-thor-blue text-white px-6 py-3 rounded-full text-lg font-semibold mb-6">
              <Briefcase size={24} />
              VAGAS DE EMPREGO
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 mb-6 leading-tight">
              <span className="text-thor-blue">Vaga de</span><br/>
              Eletricista
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              <strong>Grupo Abraão</strong> - Vaga de eletricista com 
              <span className="text-thor-blue font-semibold"> salário R$ 2.000 a R$ 5.000</span>. 
              Benefícios completos e oportunidades de crescimento em Balneário Camboriú.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                WhatsApp Candidatura
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Job Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
                <span className="text-thor-blue">Vaga de</span> Eletricista
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                O <strong>Grupo Abraão</strong> está contratando eletricista para trabalhar em Balneário Camboriú. 
                Oferecemos salário competitivo, benefícios completos e oportunidades de crescimento profissional.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="text-thor-blue" size={24} />
                  <span className="text-gray-700 font-semibold">Horário Comercial</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-green-600" size={24} />
                  <span className="text-gray-700 font-semibold">Balneário Camboriú - SC</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="text-thor-orange" size={24} />
                  <span className="text-gray-700 font-semibold">Experiência Desejada</span>
                </div>
              </div>

              <div className="bg-thor-blue/10 border border-thor-blue/20 rounded-lg p-4">
                <p className="text-thor-blue font-semibold text-lg">
                  📞 (47) 99970-5552 - Informações sobre a Vaga
                </p>
                <p className="text-gray-600 text-sm">
                  Entre em contato para mais informações sobre a vaga
                </p>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/lovable-uploads/eletricista/Eletricista em Balneario Camboriu - Manutenção Rapida (7).jpg" 
                alt="Eletricista trabalhando em Balneário Camboriú"
                className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-thor-blue text-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold">R$ 2k</p>
                  <p className="text-sm">a R$ 5k</p>
                </div>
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
              Benefícios da <span className="text-thor-blue">Vaga</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Confira os benefícios que oferecemos para nossos colaboradores
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {jobBenefits.map((benefit, index) => (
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
      <section className="py-20 bg-gradient-to-r from-thor-blue to-thor-blue/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 font-poppins">💼 INTERESSADO NA VAGA?</h3>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e candidate-se à vaga de eletricista.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handlePhoneClick}
              className="bg-white text-thor-blue hover:bg-gray-100 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              LIGAR AGORA: (47) 99970-5552
            </Button>
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 text-lg font-bold"
            >
              <Phone className="mr-2" size={20} />
              WHATSAPP CANDIDATURA
            </Button>
          </div>
        </div>
      </section>

      <FooterEletricista />
      <WhatsAppFloat />
    </div>
  );
};

export default VagasEletricista;


















