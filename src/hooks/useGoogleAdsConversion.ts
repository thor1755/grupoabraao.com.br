// Hook para gerenciar conversões do Google Ads
export const useGoogleAdsConversion = () => {
  const handleWhatsAppConversion = (whatsappUrl: string) => {
    // Primeiro, registra a conversão do Google Ads
    try {
      if (typeof window !== 'undefined' && (window as any).gtag_report_conversion_telhados) {
        (window as any).gtag_report_conversion_telhados(whatsappUrl);
      } else if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'conversion', {
          'send_to': 'AW-17265608949/kxOxCNu95LEbEPWR8ahA'
        });
      }
    } catch (error) {
      console.warn('Erro na conversão do Google Ads:', error);
    }
    
    // Depois, redireciona para WhatsApp (com delay para garantir que a conversão seja registrada)
    setTimeout(() => {
      try {
        // Para dispositivos móveis, usar window.location.href
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
          window.location.href = whatsappUrl;
        } else {
          window.open(whatsappUrl, '_blank');
        }
      } catch (error) {
        console.warn('Erro ao abrir WhatsApp:', error);
        // Fallback final
        window.location.href = whatsappUrl;
      }
    }, 100);
  };

  return { handleWhatsAppConversion };
};
