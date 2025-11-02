
import { Wrench, Droplets, Settings, HomeIcon, Clock, Shield, Zap, Hammer, Building2, Paintbrush, Lightbulb, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Services = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detectar cidade baseada na URL
  const city = (path.includes('camboriu') && !path.includes('balneario')) ? 'Camboriú' : 'Balneário Camboriú';
  
  const isEletricista = path.includes('eletricista');
  const isPedreiro = path.includes('pedreiro') || path.includes('reforma') || path.includes('construcao');
  const isTelhado = path.includes('telhado') || path.includes('telhados');
  const isMaridoAluguel = path.includes('marido-de-aluguel') || path.includes('maridoaluguel') || path.includes('marido de aluguel');
  const isPintor = path.includes('pintor') || path.includes('pintura');
  
  const services = isEletricista ? [
    {
      icon: <Zap className="text-thor-blue" size={40} />,
      title: `Instalações Elétricas em ${city}`,
      description: "Instalações elétricas completas para residências e empresas, seguindo todas as normas técnicas de segurança.",
      features: ["Instalação de quadros elétricos", "Fiação elétrica completa", "Tomadas e interruptores", "Luminárias e lustres"],
      image: "/lovable-uploads/eletricista/eletricista - GrupoThor3.jpg"
    },
    {
      icon: <Wrench className="text-thor-orange" size={40} />,
      title: `Manutenção Elétrica em ${city}`,
      description: "Manutenção preventiva e corretiva em instalações elétricas. Inspeções, testes e reparos com qualidade garantida.",
      features: ["Inspeção de instalações", "Teste de disjuntores", "Verificação de aterramento", "Reparos elétricos"],
      image: "/lovable-uploads/eletricista/eletricista - GrupoThor4.jpg"
    },
    {
      icon: <Shield className="text-thor-blue" size={40} />,
      title: "Emergências Elétricas 24h",
      description: "Atendimento emergencial para problemas elétricos urgentes. Curto-circuito, falta de energia e outros problemas críticos.",
      features: ["Curto-circuito", "Falta de energia", "Problemas em chuveiros", "Tomadas queimadas"],
      image: "/lovable-uploads/eletricista/eletricista - GrupoThor6.jpg"
    },
    {
      icon: <Settings className="text-thor-orange" size={40} />,
      title: "Reparos e Consertos Elétricos",
      description: "Consertos rápidos e eficientes em sistemas elétricos residenciais e comerciais com garantia de qualidade.",
      features: ["Reparo de tomadas", "Substituição de disjuntores", "Correção de curto-circuito", "Instalação de chuveiros"],
      image: "/lovable-uploads/eletricista/eletricista - GrupoThor3.jpg"
    }
  ] : isPedreiro ? [
    {
      icon: <Hammer className="text-thor-orange" size={40} />,
      title: `Construção em ${city}`,
      description: "Construção de casas, edifícios e obras civis. Projetos completos com qualidade e garantia.",
      features: ["Construção de casas", "Edificações", "Fundações e estruturas", "Obras comerciais"],
      image: "/lovable-uploads/pedreiro/GrupoThor6.jpg"
    },
    {
      icon: <Wrench className="text-thor-blue" size={40} />,
      title: `Reformas em ${city}`,
      description: "Reforma completa de casas, apartamentos e imóveis comerciais. Modernização e revitalização de espaços.",
      features: ["Reforma de casas", "Reforma de apartamentos", "Acabamentos", "Melhorias e ampliações"],
      image: "/lovable-uploads/pedreiro/Empresa-de-Reformas-Grupo Thor (6).jpg"
    },
    {
      icon: <Settings className="text-thor-orange" size={40} />,
      title: "Reboco e Acabamentos",
      description: "Reboco, chapisco, contrapiso e acabamentos com profissionais qualificados e materiais de qualidade.",
      features: ["Reboco interno e externo", "Chapisco", "Contrapiso", "Acabamentos em geral"],
      image: "/lovable-uploads/pedreiro/Empresa-de-Reformas-Grupo Thor (13).jpg"
    },
    {
      icon: <HomeIcon className="text-thor-blue" size={40} />,
      title: "Pisos e Revestimentos",
      description: "Instalação de pisos, cerâmicas, porcelanatos e revestimentos com precisão e qualidade garantida.",
      features: ["Instalação de pisos", "Cerâmicas e porcelanatos", "Revestimentos", "Acabamento de pisos"],
      image: "/lovable-uploads/pedreiro/Empresa-de-Reformas-Grupo Thor (5).jpg"
    }
  ] : isTelhado ? [
    {
      icon: <Building2 className="text-thor-orange" size={40} />,
      title: `Construção de Telhados em ${city}`,
      description: "Construção de telhados residenciais e prediais com materiais de qualidade e acabamento profissional.",
      features: ["Telhados residenciais", "Telhados prediais", "Estruturas metálicas", "Telhas cerâmicas e metálicas"],
      image: "/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (11).jpg"
    },
    {
      icon: <Wrench className="text-thor-blue" size={40} />,
      title: `Reforma de Telhados em ${city}`,
      description: "Reforma completa de telhados antigos ou danificados. Substituição de telhas, reparos estruturais e melhorias.",
      features: ["Substituição de telhas", "Reparos estruturais", "Melhorias e ampliações", "Impermeabilização"],
      image: "/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (10).jpg"
    },
    {
      icon: <Settings className="text-thor-orange" size={40} />,
      title: "Conserto e Manutenção de Telhados",
      description: "Conserto rápido de vazamentos, troca de telhas quebradas e manutenção preventiva para evitar problemas.",
      features: ["Conserto de vazamentos", "Troca de telhas", "Manutenção preventiva", "Inspeção de telhados"],
      image: "/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (9).jpg"
    },
    {
      icon: <Shield className="text-thor-blue" size={40} />,
      title: "Impermeabilização de Telhados",
      description: "Impermeabilização profissional de telhados para garantir proteção contra infiltrações e umidade.",
      features: ["Impermeabilização", "Proteção contra infiltração", "Membranas asfálticas", "Pintura reflexiva"],
      image: "/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor (8).jpg"
    }
  ] : isMaridoAluguel ? [
    {
      icon: <Wrench className="text-thor-orange" size={40} />,
      title: `Reparos e Manutenção em ${city}`,
      description: "Reparos gerais, manutenção preventiva e correção de problemas residenciais com agilidade e qualidade.",
      features: ["Reparos em móveis e estruturas", "Manutenção de portas e janelas", "Correção de problemas diversos", "Instalação de acessórios"],
      image: "/lovable-uploads/marido de aluguel/grupo thor - empresa de marido de aluguel (6).jpg"
    },
    {
      icon: <Paintbrush className="text-thor-blue" size={40} />,
      title: "Pintura e Acabamento",
      description: "Serviços de pintura interna e externa com acabamento profissional. Preparação de superfícies e aplicação de tintas.",
      features: ["Pintura de paredes e tetos", "Preparação de superfícies", "Acabamentos especiais", "Texturas e efeitos"],
      image: "/lovable-uploads/marido de aluguel/grupo thor - empresa de marido de aluguel (7).jpg"
    },
    {
      icon: <Lightbulb className="text-thor-orange" size={40} />,
      title: "Instalações Elétricas Básicas",
      description: "Instalações elétricas básicas, troca de lâmpadas, lustres e pequenos reparos elétricos residenciais.",
      features: ["Troca de lâmpadas e lustres", "Instalação de tomadas", "Reparos em interruptores", "Instalação de ventiladores"],
      image: "/lovable-uploads/marido de aluguel/grupo thor - empresa de marido de aluguel (8).jpg"
    },
    {
      icon: <Settings className="text-thor-blue" size={40} />,
      title: "Montagem e Instalações",
      description: "Montagem de móveis, instalação de cortinas, persianas, quadros e outros acessórios residenciais.",
      features: ["Montagem de móveis", "Instalação de cortinas", "Fixação de quadros", "Instalações diversas"],
      image: "/lovable-uploads/marido de aluguel/grupo thor - empresa de marido de aluguel (1).jpg"
    }
  ] : isPintor ? [
    {
      icon: <Paintbrush className="text-thor-blue" size={40} />,
      title: `Pintura Residencial em ${city}`,
      description: "Pintura completa de casas e apartamentos. Pintura interna, externa, tetos e acabamentos profissionais.",
      features: ["Pintura interna", "Pintura externa", "Teto e paredes", "Acabamentos especiais"],
      image: "/lovable-uploads/pintor/empresa-de-pintor.jpg"
    },
    {
      icon: <Building className="text-thor-orange" size={40} />,
      title: `Pintura Predial em ${city}`,
      description: "Pintura de fachadas, prédios comerciais e edifícios. Acabamento profissional e durabilidade.",
      features: ["Pintura de fachadas", "Prédios comerciais", "Edifícios", "Texturas e acabamentos"],
      image: "/lovable-uploads/pintor/empresa-de-pintor3.jpg"
    },
    {
      icon: <Settings className="text-thor-blue" size={40} />,
      title: "Preparação e Acabamento",
      description: "Preparação de superfícies, massa corrida, lixamento e acabamentos antes da pintura.",
      features: ["Preparação de superfícies", "Massa corrida", "Lixamento", "Primer e selador"],
      image: "/lovable-uploads/pintor/reforma-de-apto.jpg"
    },
    {
      icon: <Shield className="text-thor-orange" size={40} />,
      title: "Texturas e Efeitos",
      description: "Aplicação de texturas, efeitos decorativos e pinturas especiais para ambientes diferenciados.",
      features: ["Texturas decorativas", "Efeitos especiais", "Pinturas personalizadas", "Acabamentos exclusivos"],
      image: "/lovable-uploads/pintor/people-renovating-house-concept_53876-20664.jpg"
    }
  ] : [
    {
      icon: <Droplets className="text-thor-blue" size={40} />,
      title: `Desentupimentos em ${city}`,
      description: "Desentupimento de pias, ralos, vasos sanitários, caixas de gordura e esgoto. Utilizamos equipamentos modernos para resolver qualquer entupimento.",
      features: ["Desentupimento de pias", "Ralos e vasos sanitários", "Caixas de gordura", "Redes de esgoto"],
      image: "/lovable-uploads/4f53e09e-b181-4ab3-b37e-b178bb36d6a7.png"
    },
    {
      icon: <Wrench className="text-thor-orange" size={40} />,
      title: `Consertos de Vazamentos em ${city}`,
      description: "Detecção e reparo de vazamentos em tubulações, torneiras, chuveiros e registros. Serviço rápido para evitar desperdícios.",
      features: ["Vazamentos em tubulações", "Torneiras e chuveiros", "Registros e válvulas", "Detecção de vazamentos ocultos"],
      image: "/lovable-uploads/c69c3910-1e08-4056-aa7b-6b946e0ae14f.png"
    },
    {
      icon: <Settings className="text-thor-blue" size={40} />,
      title: `Instalação Hidráulica em ${city}`,
      description: "Instalação completa de sistemas hidráulicos, tubulações, conexões e acessórios para residências e empresas.",
      features: ["Instalação de tubulações", "Conexões hidráulicas", "Sistemas de água quente", "Redes prediais"],
      image: "/lovable-uploads/583217e9-068f-4040-ac33-7ce0b55b57a9.png"
    },
    {
      icon: <HomeIcon className="text-thor-orange" size={40} />,
      title: "Manutenção Predial",
      description: "Manutenção preventiva e corretiva em sistemas hidráulicos de condomínios, casas e estabelecimentos comerciais.",
      features: ["Manutenção preventiva", "Inspeção de sistemas", "Limpeza de caixas d'água", "Reformas hidráulicas em geral"],
      image: "/lovable-uploads/fe7528bd-adf2-4a8a-bde5-0bfa3d9ea79f.png"
    }
  ];

  const handleWhatsAppClick = () => {
    let message;
    let serviceType = 'encanador';
    let location_city = 'balneario_camboriu';
    
    // Detectar serviço
    if (isEletricista) {
      serviceType = 'eletricista';
      message = 'Olá! Gostaria de solicitar um orçamento para serviços elétricos.';
    } else if (isPedreiro) {
      serviceType = 'pedreiro';
      message = 'Olá! Gostaria de solicitar um orçamento para serviços de pedreiro.';
    } else if (isTelhado) {
      serviceType = 'telhado';
      message = 'Olá! Gostaria de solicitar um orçamento para serviços de telhado.';
    } else if (isMaridoAluguel) {
      serviceType = 'marido_aluguel';
      message = 'Olá! Gostaria de solicitar um orçamento para serviços de marido de aluguel.';
    } else if (isPintor) {
      serviceType = 'pintor';
      message = 'Olá! Gostaria de solicitar um orçamento para serviços de pintura.';
    } else {
      message = 'Olá! Gostaria de solicitar um orçamento para serviços de encanamento.';
    }
    
    // Detectar localização
    if (path.includes('palhoca')) {
      location_city = 'palhoca';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      location_city = 'camboriu';
    }
    
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'services_section',
      service_type: serviceType,
      location: location_city,
      page_path: location.pathname
    });
  };

  return (
    <section id="servicos" className="py-20 bg-gray-50 font-inter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-4">
            {isEletricista ? (
              <>Serviços de <span className="text-thor-blue">Eletricista</span> em {city}</>
            ) : isPedreiro ? (
              <>Serviços de <span className="text-thor-orange">Pedreiro</span> em {city}</>
            ) : isTelhado ? (
              <>Serviços de <span className="text-thor-orange">Telhado</span> em {city}</>
            ) : isMaridoAluguel ? (
              <>Serviços de <span className="text-thor-blue">Marido de Aluguel</span> em {city}</>
            ) : isPintor ? (
              <>Serviços de <span className="text-thor-blue">Pintor</span> em {city}</>
            ) : (
              <>Serviços de <span className="text-thor-blue">Encanamento</span> em {city}</>
            )}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {isEletricista ? (
              <>Oferecemos serviços completos de eletricista com profissionais 
              qualificados e equipamentos modernos para atender toda {city}.</>
            ) : isPedreiro ? (
              <>Oferecemos serviços completos de pedreiro e construção com profissionais 
              qualificados e anos de experiência para atender toda {city}.</>
            ) : isTelhado ? (
              <>Oferecemos serviços completos de telhado com profissionais 
              qualificados e materiais de qualidade para atender toda {city}.</>
            ) : isMaridoAluguel ? (
              <>Oferecemos serviços completos de marido de aluguel com profissionais 
              qualificados e versatilidade para atender toda {city}.</>
            ) : isPintor ? (
              <>Oferecemos serviços completos de pintura com pintores profissionais 
              qualificados e tintas de qualidade para atender toda {city}.</>
            ) : (
              <>Oferecemos serviços completos de encanamento com encanadores profissionais 
              qualificados e equipamentos modernos para atender toda {city}.</>
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-md overflow-hidden">
              <div className="relative h-48 mb-4">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  {service.icon}
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {service.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-600 text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-2 h-2 bg-thor-blue rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Differentials */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-8 font-poppins">
            {isEletricista ? (
              <>Por que escolher os <span className="text-thor-blue">Eletricistas Profissionais</span> do Grupo Abraão?</>
            ) : isPedreiro ? (
              <>Por que escolher os <span className="text-thor-orange">Pedreiros Profissionais</span> do Grupo Abraão?</>
            ) : isTelhado ? (
              <>Por que escolher a <span className="text-thor-orange">Empresa de Telhados</span> do Grupo Abraão?</>
            ) : isMaridoAluguel ? (
              <>Por que escolher o <span className="text-thor-blue">Marido de Aluguel</span> do Grupo Abraão?</>
            ) : isPintor ? (
              <>Por que escolher os <span className="text-thor-blue">Pintores Profissionais</span> do Grupo Abraão?</>
            ) : (
              <>Por que escolher os <span className="text-thor-blue">Encanadores Profissionais</span> do Grupo Thor?</>
            )}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <Clock className="text-thor-orange mx-auto mb-4" size={48} />
              <h4 className="font-semibold text-lg mb-2">Atendimento 24 Horas</h4>
              <p className="text-gray-600">
                Emergências não esperam! Atendemos 24h por dia, 7 dias por semana, 
                inclusive feriados e finais de semana.
              </p>
            </div>
            
            <div className="text-center">
              <Shield className="text-thor-blue mx-auto mb-4" size={48} />
              <h4 className="font-semibold text-lg mb-2">Garantia nos Serviços</h4>
              <p className="text-gray-600">
                Todos os nossos serviços possuem garantia. Trabalhamos com 
                materiais de qualidade e mão de obra especializada.
              </p>
            </div>
            
            <div className="text-center">
              <Wrench className="text-thor-orange mx-auto mb-4" size={48} />
              <h4 className="font-semibold text-lg mb-2">Equipamentos Modernos</h4>
              <p className="text-gray-600">
                {isEletricista ? (
                  <>Utilizamos equipamentos de última geração para detectar e 
                  solucionar problemas elétricos com precisão e agilidade.</>
                ) : isPedreiro ? (
                  <>Utilizamos materiais de primeira qualidade e técnicas modernas 
                  para entregar construções e reformas com excelência e durabilidade.</>
                ) : isTelhado ? (
                  <>Utilizamos materiais de primeira qualidade e técnicas especializadas 
                  para construir e reformar telhados com durabilidade e proteção garantida.</>
                ) : isMaridoAluguel ? (
                  <>Trabalhamos com versatilidade e conhecimento em diversas áreas para 
                  resolver qualquer problema residencial com eficiência e qualidade.</>
                ) : isPintor ? (
                  <>Utilizamos tintas de primeira qualidade e técnicas profissionais 
                  para entregar pinturas com acabamento perfeito e durabilidade garantida.</>
                ) : (
                  <>Utilizamos equipamentos de última geração para detectar e 
                  solucionar problemas hidráulicos com precisão e agilidade.</>
                )}
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Solicitar Orçamento Gratuito
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
