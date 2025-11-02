/**
 * Utilitário para disparar eventos no Google Tag Manager
 */

// Declaração do tipo para o dataLayer
declare global {
  interface Window {
    dataLayer: any[];
  }
}

/**
 * Gera o nome do evento único baseado no serviço e localização
 * Formato: whatsapp_click_{servico}_{localizacao}
 * Exemplo: whatsapp_click_eletricista_camboriu
 */
export const generateWhatsAppEventName = (serviceType: string, location: string): string => {
  // Normaliza os valores
  const normalizedService = serviceType.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const normalizedLocation = location.toLowerCase()
    .replace(/ /g, '_')
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9_]/g, '');
  
  return `whatsapp_click_${normalizedService}_${normalizedLocation}`;
};

/**
 * Detecta serviço e localização baseado no pathname da URL
 */
export const detectServiceAndLocation = (pathname: string): { service: string; location: string } => {
  const path = pathname.toLowerCase();
  let service = 'manutencao';
  let location = 'balneario_camboriu';
  
  // Detectar localização
  if (path.includes('palhoca')) {
    location = 'palhoca';
  } else if (path.includes('camboriu') && !path.includes('balneario')) {
    location = 'camboriu';
  } else if (path.includes('balneario')) {
    location = 'balneario_camboriu';
  }
  
  // Detectar serviço
  if (path.includes('eletricista')) {
    service = 'eletricista';
  } else if (path.includes('pedreiro')) {
    service = 'pedreiro';
  } else if (path.includes('telhado') || path.includes('telhados')) {
    service = 'telhado';
  } else if (path.includes('marido-de-aluguel') || path.includes('maridoaluguel')) {
    service = 'marido_aluguel';
  } else if (path.includes('pintor') || path.includes('pintura')) {
    service = 'pintor';
  } else if (path.includes('encanador')) {
    service = 'encanador';
  }
  
  return { service, location };
};

/**
 * Dispara um evento no Google Tag Manager dataLayer
 * @param eventName - Nome do evento
 * @param eventData - Dados adicionais do evento (opcional)
 */
export const pushToDataLayer = (eventName: string, eventData?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    try {
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
      console.log('Evento GTM disparado:', eventName, eventData);
    } catch (error) {
      console.warn('Erro ao disparar evento no GTM:', error);
    }
  } else {
    console.warn('dataLayer não disponível');
  }
};

/**
 * Dispara evento de conversão do Google Ads via GTM quando WhatsApp é clicado
 * Gera automaticamente um evento único baseado no serviço e localização
 * @param whatsappUrl - URL do WhatsApp
 * @param additionalData - Dados adicionais (tipo de serviço, página, etc.)
 * @param customEventName - Nome customizado do evento (opcional). Se não fornecido, será gerado automaticamente
 */
export const trackWhatsAppClick = (
  whatsappUrl: string, 
  additionalData?: Record<string, any>,
  customEventName?: string
) => {
  let eventName: string;
  
  // Se for fornecido um nome customizado, usa ele. Senão, gera automaticamente
  if (customEventName) {
    eventName = customEventName;
  } else if (additionalData?.service_type && additionalData?.location) {
    // Gera evento baseado nos dados fornecidos
    eventName = generateWhatsAppEventName(additionalData.service_type, additionalData.location);
  } else if (typeof window !== 'undefined' && window.location) {
    // Tenta detectar automaticamente baseado na URL
    const { service, location } = detectServiceAndLocation(window.location.pathname);
    eventName = generateWhatsAppEventName(service, location);
  } else {
    // Fallback para evento genérico
    eventName = 'whatsapp_click';
  }

  // Dispara evento de conversão para o Google Ads
  pushToDataLayer(eventName, {
    event_category: 'Conversão',
    event_label: 'Clique WhatsApp',
    conversion_type: 'whatsapp',
    whatsapp_url: whatsappUrl,
    ...additionalData
  });

  // Redireciona para WhatsApp após um pequeno delay para garantir que o evento seja enviado
  setTimeout(() => {
    try {
      if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        window.location.href = whatsappUrl;
      } else {
        window.open(whatsappUrl, '_blank');
      }
    } catch (error) {
      console.warn('Erro ao abrir WhatsApp:', error);
      window.location.href = whatsappUrl;
    }
  }, 100);
};

/**
 * Dispara evento de conversão do Google Ads (para uso com tags de conversão do Google Ads)
 */
export const trackGoogleAdsConversion = (conversionId?: string) => {
  // Dispara evento genérico de conversão que pode ser capturado pelas tags do GTM
  pushToDataLayer('conversion', {
    event_category: 'Conversão',
    event_label: 'Conversão Google Ads',
    conversion_type: 'google_ads',
    conversion_id: conversionId
  });
};

