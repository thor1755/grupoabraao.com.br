import { useLocation } from 'react-router-dom';

interface StructuredDataProps {
  serviceType?: string;
  serviceDescription?: string;
}

const StructuredData = ({ serviceType, serviceDescription }: StructuredDataProps) => {
  const location = useLocation();
  
  // Detectar cidade baseada na URL
  const city = location.pathname.includes('camboriu') && !location.pathname.includes('balneario')
    ? 'Camboriú'
    : 'Balneário Camboriú';
  
  // Configuração base da empresa
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Grupo Abraão - Serviços de manutenção residencial",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Jerusalem n 530 sala 09",
      "addressLocality": "Areias - Camboriú",
      "addressRegion": "SC",
      "addressCountry": "BR"
    },
    "telephone": "+5547999705552",
    "url": `https://grupoabraao.com.br${location.pathname}`,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Saturday",
          "Sunday",
          "PublicHolidays"
        ],
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-26.9909",
      "longitude": "-48.6348"
    },
    "areaServed": {
      "@type": "City",
      "name": city
    }
  };

  // Schema específico para serviços se fornecido
  const serviceSchema = serviceType ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": serviceType,
    "description": serviceDescription || `${serviceType} em ${city}`,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Grupo Abraão - Serviços de manutenção residencial",
      "telephone": "+5547999705552"
    },
    "areaServed": {
      "@type": "City",
      "name": city
    }
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://grupoabraao.com.br/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": serviceType || "Serviços",
        "item": `https://grupoabraao.com.br${location.pathname}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {serviceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
};

export default StructuredData;

