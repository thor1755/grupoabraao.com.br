
import { Award, Users, Clock, MapPin, CheckCircle, Star } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const About = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detectar cidade baseada na URL
  const city = (path.includes('camboriu') && !path.includes('balneario')) ? 'Camboriú' : 'Balneário Camboriú';
  
  const isEletricista = path.includes('eletricista');
  const isPedreiro = path.includes('pedreiro') || path.includes('reforma') || path.includes('construcao');
  const isTelhado = path.includes('telhado') || path.includes('telhados');
  const isMaridoAluguel = path.includes('marido-de-aluguel') || path.includes('maridoaluguel') || path.includes('marido de aluguel');
  const isPintor = path.includes('pintor') || path.includes('pintura');
  
  const stats = [
    { icon: <Users className="text-thor-blue" size={32} />, number: "500+", label: "Clientes Atendidos" },
    { icon: <Clock className="text-thor-orange" size={32} />, number: "24h", label: "Atendimento Diário" },
    { icon: <Award className="text-thor-blue" size={32} />, number: "15", label: "Anos de Experiência" },
    { icon: <Star className="text-thor-orange" size={32} />, number: "4.9", label: "Avaliação Média" }
  ];

  const qualities = isEletricista ? [
    "Eletricistas profissionais certificados",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Materiais de primeira qualidade",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ] : isPedreiro ? [
    "Pedreiros profissionais certificados",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Materiais de primeira qualidade",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ] : isTelhado ? [
    "Profissionais especializados em telhados",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Materiais de primeira qualidade",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ] : isMaridoAluguel ? [
    "Profissionais versáteis e experientes",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Soluções práticas e eficazes",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ] : isPintor ? [
    "Pintores profissionais certificados",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Tintas de primeira qualidade",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ] : [
    "Encanadores profissionais certificados",
    "Atendimento rápido e eficiente",
    "Orçamento gratuito e sem compromisso",
    "Materiais de primeira qualidade",
    "Garantia em todos os serviços",
    "Preços justos e transparentes"
  ];

  return (
    <section id="sobre" className="py-20 bg-white font-inter">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold font-poppins text-gray-900 mb-6">
              Sobre o <span className={(isPedreiro || isTelhado) ? 'text-thor-orange' : 'text-thor-blue'}>
                {(isEletricista || isPedreiro || isTelhado || isMaridoAluguel || isPintor) ? 'Grupo Abraão' : 'Grupo Thor'}
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {isEletricista ? (
                <>O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de eletricista 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              ) : isPedreiro ? (
                <>O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de pedreiro e construção 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              ) : isTelhado ? (
                <>O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de telhado 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              ) : isMaridoAluguel ? (
                <>O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de marido de aluguel 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              ) : isPintor ? (
                <>O <strong>Grupo Abraão</strong> é uma empresa especializada em serviços de pintura 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              ) : (
                <>O <strong>Grupo Thor</strong> é uma empresa especializada em serviços de encanamento 
                em <strong>{city}</strong>, oferecendo soluções completas para 
                residências, comércios e condomínios.</>
              )}
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {isEletricista ? (
                <>Com anos de experiência no mercado, nossa equipe de <strong>eletricistas profissionais</strong> 
                está preparada para atender desde pequenos reparos até grandes projetos de instalação 
                elétrica, sempre com agilidade, qualidade e preços justos.</>
              ) : isPedreiro ? (
                <>Com anos de experiência no mercado, nossa equipe de <strong>pedreiros profissionais</strong> 
                está preparada para atender desde pequenos reparos até grandes projetos de construção 
                e reforma, sempre com agilidade, qualidade e preços justos.</>
              ) : isTelhado ? (
                <>Com anos de experiência no mercado, nossa equipe de <strong>profissionais especializados</strong> 
                está preparada para atender desde pequenos consertos até grandes projetos de construção 
                e reforma de telhados, sempre com agilidade, qualidade e preços justos.</>
              ) : isMaridoAluguel ? (
                <>Com anos de experiência no mercado, nossa equipe de <strong>maridos de aluguel profissionais</strong> 
                está preparada para atender desde pequenos reparos até serviços diversos de manutenção 
                residencial, sempre com versatilidade, qualidade e preços justos.</>
              ) : isPintor ? (
                <>Com anos de experiência no mercado, nossa equipe de <strong>pintores profissionais</strong> 
                está preparada para atender desde pequenos reparos até grandes projetos de pintura 
                residencial e predial, sempre com agilidade, qualidade e preços justos.</>
              ) : (
                <>Com anos de experiência no mercado, nossa equipe de <strong>encanadores profissionais</strong> 
                está preparada para atender desde pequenos reparos até grandes projetos de instalação 
                hidráulica, sempre com agilidade, qualidade e preços justos.</>
              )}
            </p>

            {/* Qualities */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {qualities.map((quality, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                  <span className="text-gray-700">{quality}</span>
                </div>
              ))}
            </div>

            {/* Location */}
            <div className="bg-blue-50 rounded-lg p-4 flex items-center gap-3">
              <MapPin className="text-thor-blue" size={24} />
              <div>
                <p className="font-semibold text-gray-900">Atendemos toda {city}</p>
                <p className="text-gray-600 text-sm">
                  Cobertura completa da cidade e região, com deslocamento rápido
                </p>
              </div>
            </div>
          </div>

          {/* Image and Stats */}
          <div>
            <div className="relative mb-8">
              <img 
                src={
                  isEletricista ? "/lovable-uploads/eletricista/eletricista - GrupoThor4.jpg" 
                  : isPedreiro ? "/lovable-uploads/pedreiro/Empresa-de-Reformas-Grupo Thor (13).jpg"
                  : isTelhado ? "/lovable-uploads/telhados/Empresa de Telhados - Grupo Thor.jpg"
                  : isMaridoAluguel ? "/lovable-uploads/marido de aluguel/grupo thor - empresa de marido de aluguel (2).jpg"
                  : isPintor ? "/lovable-uploads/pintor/empresa-de-pintor.jpg"
                  : "/lovable-uploads/37dbd6fd-60fe-46bf-8fba-c731672b2094.png"
                }
                alt={
                  isEletricista ? `Equipe de eletricistas profissionais do Grupo Abraão trabalhando em ${city}` 
                  : isPedreiro ? `Equipe de pedreiros profissionais do Grupo Abraão trabalhando em ${city}`
                  : isTelhado ? `Equipe de profissionais especializados em telhados do Grupo Abraão trabalhando em ${city}`
                  : isMaridoAluguel ? `Equipe de maridos de aluguel profissionais do Grupo Abraão trabalhando em ${city}`
                  : isPintor ? `Equipe de pintores profissionais do Grupo Abraão trabalhando em ${city}`
                  : `Equipe de encanadores profissionais do Grupo Thor trabalhando em ${city}`
                }
                className="w-full h-[350px] object-cover rounded-2xl shadow-lg"
              />
              <div className={`absolute inset-0 ${(isPedreiro || isTelhado) ? 'bg-thor-orange' : 'bg-thor-blue'} bg-opacity-20 rounded-2xl`}></div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex justify-center mb-3">
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="mt-16 bg-gradient-to-r from-thor-blue to-blue-600 text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4 font-poppins">Nossa Missão</h3>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto">
            {isEletricista ? (
              <>Oferecer serviços de eletricista de excelência em {city}, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            ) : isPedreiro ? (
              <>Oferecer serviços de pedreiro e construção de excelência em {city}, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            ) : isTelhado ? (
              <>Oferecer serviços de telhado de excelência em {city}, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            ) : isMaridoAluguel ? (
              <>Oferecer serviços de marido de aluguel de excelência em {city}, 
              com atendimento humanizado, soluções versáteis e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            ) : isPintor ? (
              <>Oferecer serviços de pintura de excelência em {city}, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            ) : (
              <>Oferecer serviços de encanamento de excelência em {city}, 
              com atendimento humanizado, soluções eficazes e preços acessíveis, 
              garantindo a satisfação total de nossos clientes.</>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
