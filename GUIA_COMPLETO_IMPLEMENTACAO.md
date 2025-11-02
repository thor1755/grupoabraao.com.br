# Guia Completo: Implementação de Eventos WhatsApp + Google Tag Manager

Este documento contém todas as orientações necessárias para implementar rastreamento de conversões do Google Ads via Google Tag Manager em botões de WhatsApp, incluindo a correção de problemas de Content Security Policy (CSP).

---

## 📋 Índice

1. [Configuração do Content Security Policy (CSP)](#1-configuração-do-content-security-policy-csp)
2. [Arquivo de Utilitários GTM (gtm.ts)](#2-arquivo-de-utilitários-gtm-gtmts)
3. [Implementação em Páginas de Serviço](#3-implementação-em-páginas-de-serviço)
4. [Implementação em Componentes Reutilizáveis](#4-implementação-em-componentes-reutilizáveis)
5. [Checklist de Implementação](#5-checklist-de-implementação)

---

## 1. Configuração do Content Security Policy (CSP)

### ❌ Problema Encontrado

O Google Tag Manager pode apresentar o erro:
```
A diretiva connect-src da Política de Segurança de Conteúdo da página bloqueou 
uma solicitação para https://www.google.com/ccm/collect
```

Isso acontece porque o Google precisa fazer requisições para `https://www.google.com/ccm/collect` para enviar dados de conversão, mas a CSP atual não permite essa conexão.

### ✅ Solução: Atualizar o arquivo `.htaccess`

Localize o arquivo `public/.htaccess` e adicione/atualize a diretiva `Content-Security-Policy`:

```apache
# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    
    # Content Security Policy - Permite scripts do Google Tag Manager e Google Ads
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.gstatic.com https://www.google.com; script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.gstatic.com https://www.google.com; connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.gstatic.com https://www.google.com https://googleads.g.doubleclick.net https://www.google-analytics.com https://*.google.com; img-src 'self' data: https: https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://www.gstatic.com; frame-src 'self' https://www.googletagmanager.com https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;"
</IfModule>
```

### 📝 Pontos Importantes:

- **`connect-src`**: Deve incluir `https://www.google.com` e `https://*.google.com` para permitir conexões com endpoints do Google
- **`script-src`**: Deve permitir scripts de todos os domínios do Google relacionados ao GTM e Google Ads
- **`img-src`**: Permite imagens de todos os domínios HTTPS (incluindo tracking pixels)
- **`frame-src`**: Permite iframes do GTM

### ⚠️ Nota para Hospedagens Especiais:

- **Netlify**: Configure via arquivo `netlify.toml` ou `_headers`
- **Vercel**: Configure via arquivo `vercel.json`
- **Apache**: Use o `.htaccess` como mostrado acima
- **Nginx**: Configure diretamente no servidor (não via arquivo de projeto)

---

## 2. Arquivo de Utilitários GTM (gtm.ts)

### 📁 Localização: `src/lib/gtm.ts`

Crie este arquivo para centralizar toda a lógica de rastreamento:

```typescript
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
```

### 🔑 Funcionalidades Principais:

1. **`generateWhatsAppEventName`**: Gera nomes de eventos únicos e normalizados
   - Remove acentos e caracteres especiais
   - Formato: `whatsapp_click_{servico}_{localizacao}`

2. **`detectServiceAndLocation`**: Detecta automaticamente serviço e localização pela URL
   - Útil para componentes reutilizáveis que não sabem a página atual

3. **`pushToDataLayer`**: Função genérica para disparar eventos no GTM
   - Inclui tratamento de erros
   - Funciona apenas no cliente (não tenta no servidor)

4. **`trackWhatsAppClick`**: Função principal que:
   - Gera ou recebe nome de evento customizado
   - Adiciona dados adicionais ao evento
   - Redireciona para WhatsApp após disparar o evento
   - Detecta dispositivos móveis para abrir no app nativo

---

## 3. Implementação em Páginas de Serviço

### Exemplo 1: Página Dedicada (Ex: `EletricistaCamboriu.tsx`)

```typescript
import { trackWhatsAppClick } from '@/lib/gtm';

const EletricistaCamboriu = () => {
  const handleWhatsAppClick = () => {
    const whatsappUrl = 'https://wa.me/5547999705552?text=Olá! Preciso de um eletricista em Camboriú.';
    
    // Dispara evento único para esta página: whatsapp_click_eletricista_camboriu
    trackWhatsAppClick(whatsappUrl, {
      service_type: 'eletricista',
      location: 'camboriu',
      page_type: 'landing_page'
    });
  };

  return (
    <div>
      <button onClick={handleWhatsAppClick}>
        WhatsApp Orçamento
      </button>
    </div>
  );
};
```

### ✅ Pontos Importantes:

- **Nome do evento gerado**: `whatsapp_click_eletricista_camboriu`
- **Dados enviados**: `service_type`, `location`, `page_type`
- Use valores normalizados (sem espaços, sem acentos) para `service_type` e `location`

### Exemplo 2: Evento Customizado

Se você quiser um nome de evento totalmente customizado:

```typescript
trackWhatsAppClick(whatsappUrl, {
  service_type: 'eletricista',
  location: 'camboriu',
  page_type: 'landing_page'
}, 'meu_evento_customizado'); // Terceiro parâmetro: nome customizado
```

---

## 4. Implementação em Componentes Reutilizáveis

### Exemplo 1: Botão Flutuante (WhatsAppFloat.tsx)

```typescript
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick, detectServiceAndLocation } from '@/lib/gtm';

const WhatsAppFloat = () => {
  const location = useLocation();
  
  const getWhatsAppMessage = () => {
    const path = location.pathname;
    let city = 'Balneário Camboriú';
    
    // Detectar cidade baseada na URL
    if (path.includes('palhoca')) {
      city = 'Palhoça';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      city = 'Camboriú';
    }
    
    // Detectar tipo de serviço e retornar mensagem apropriada
    if (path.includes('eletricista')) {
      return `Olá! Preciso de um eletricista em ${city}.`;
    } else if (path.includes('pedreiro')) {
      return `Olá! Preciso de um pedreiro em ${city}.`;
    }
    // ... outros serviços
    else {
      return `Olá! Preciso de um encanador em ${city}.`;
    }
  };

  const handleWhatsAppClick = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    try {
      const message = getWhatsAppMessage();
      const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
      
      // Usa a função de detecção do gtm.ts para garantir consistência
      const { service, location: detectedLocation } = detectServiceAndLocation(location.pathname);
      
      // Dispara evento único no GTM para conversão do Google Ads
      trackWhatsAppClick(whatsappUrl, {
        button_type: 'float_button',
        page_path: location.pathname,
        service_type: service,
        location: detectedLocation
      });
    } catch (error) {
      console.error('Erro ao processar clique WhatsApp Float:', error);
      // Fallback: ainda tenta abrir o WhatsApp mesmo com erro
      const message = getWhatsAppMessage();
      const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg"
    >
      {/* Ícone WhatsApp */}
    </button>
  );
};
```

### Exemplo 2: Componente de Contato (Contact.tsx)

```typescript
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Contact = () => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  
  // Detectar cidade e tipo de serviço
  let city = 'Balneário Camboriú';
  if (path.includes('palhoca')) {
    city = 'Palhoça';
  } else if (path.includes('camboriu') && !path.includes('balneario')) {
    city = 'Camboriú';
  }
  
  const isEletricista = path.includes('eletricista');
  const isPedreiro = path.includes('pedreiro');
  // ... outras detecções
  
  const handleWhatsAppClick = () => {
    let message;
    let serviceType = 'encanador';
    
    if (isEletricista) {
      serviceType = 'eletricista';
      message = `Olá! Preciso de um eletricista em ${city}. Pode fazer um orçamento?`;
    } else if (isPedreiro) {
      serviceType = 'pedreiro';
      message = `Olá! Preciso de um pedreiro em ${city}. Pode fazer um orçamento?`;
    }
    // ... outros serviços
    else {
      message = `Olá! Preciso de um encanador em ${city}. Pode fazer um orçamento?`;
    }
    
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
    
    // Normaliza a localização para o formato do evento
    const normalizedLocation = city.toLowerCase()
      .replace(/ /g, '_')
      .replace(/[àáâãäå]/g, 'a')
      .replace(/ç/g, 'c');
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'contact_section',
      service_type: serviceType,
      location: normalizedLocation,
      page_path: location.pathname
    });
  };

  return (
    <section id="contato">
      <button onClick={handleWhatsAppClick}>
        Solicitar Orçamento via WhatsApp
      </button>
    </section>
  );
};
```

### Exemplo 3: Componente Header (Header.tsx)

```typescript
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Header = () => {
  const location = useLocation();
  
  const handleWhatsAppClick = () => {
    const message = getWhatsAppMessage(); // Sua função existente
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(message)}`;
    
    const path = location.pathname;
    let city = 'balneario_camboriu';
    let serviceType = 'manutencao';
    
    // Detectar cidade
    if (path.includes('palhoca')) {
      city = 'palhoca';
    } else if (path.includes('camboriu') && !path.includes('balneario')) {
      city = 'camboriu';
    }
    
    // Detectar serviço
    if (path.includes('eletricista')) {
      serviceType = 'eletricista';
    } else if (path.includes('pedreiro')) {
      serviceType = 'pedreiro';
    }
    // ... outros serviços
    
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'header_button',
      page_path: location.pathname,
      service_type: serviceType,
      location: city
    });
  };

  return (
    <header>
      <button onClick={handleWhatsAppClick}>
        WhatsApp
      </button>
    </header>
  );
};
```

### Exemplo 4: Componente Hero (Hero.tsx)

```typescript
import { useLocation } from 'react-router-dom';
import { trackWhatsAppClick } from '@/lib/gtm';

const Hero = () => {
  const location = useLocation();
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/5547999705552?text=${encodeURIComponent(serviceInfo.whatsappText)}`;
    
    // Detecta serviço e localização automaticamente
    const path = location.pathname.toLowerCase();
    let service = 'encanador';
    let location_city = 'balneario_camboriu';
    
    // Detectar serviço
    if (path.includes('eletricista')) {
      service = 'eletricista';
    } else if (path.includes('pedreiro')) {
      service = 'pedreiro';
    }
    // ... outros serviços
    
    // Dispara evento único no GTM para conversão do Google Ads
    trackWhatsAppClick(whatsappUrl, {
      button_type: 'hero_button',
      service_type: service,
      location: location_city,
      page_path: location.pathname
    });
  };

  return (
    <section>
      <button onClick={handleWhatsAppClick}>
        WhatsApp Orçamento
      </button>
    </section>
  );
};
```

---

## 5. Checklist de Implementação

### ✅ Passo 1: Configuração Inicial

- [ ] Criar arquivo `src/lib/gtm.ts` com todas as funções
- [ ] Verificar se o Google Tag Manager está instalado no `index.html`
- [ ] Atualizar arquivo `public/.htaccess` com a CSP corrigida

### ✅ Passo 2: Implementação nas Páginas

- [ ] Identificar todas as páginas de serviço
- [ ] Importar `trackWhatsAppClick` em cada página
- [ ] Atualizar `handleWhatsAppClick` para usar `trackWhatsAppClick`
- [ ] Passar `service_type` e `location` corretos
- [ ] Testar cada página individualmente

### ✅ Passo 3: Implementação nos Componentes

- [ ] **WhatsAppFloat**: Atualizar para usar `detectServiceAndLocation`
- [ ] **Header**: Atualizar todos os botões WhatsApp
- [ ] **Footer**: Atualizar todos os botões WhatsApp (se houver)
- [ ] **Hero**: Atualizar botão principal
- [ ] **Contact**: Atualizar seção de contato
- [ ] **Services**: Atualizar seção de serviços

### ✅ Passo 4: Testes

- [ ] Testar no Preview Mode do GTM
- [ ] Verificar se os eventos aparecem no Console
- [ ] Confirmar que os eventos têm nomes únicos por página/serviço
- [ ] Testar em dispositivos móveis
- [ ] Verificar se o redirecionamento para WhatsApp funciona

### ✅ Passo 5: Configuração no Google Tag Manager

- [ ] Criar Trigger para cada evento único (ex: `whatsapp_click_eletricista_camboriu`)
- [ ] Criar Tag de Configuração do Google Ads
- [ ] Criar Tags de Conversão vinculadas aos triggers
- [ ] Publicar versão no GTM

---

## 📊 Estrutura de Dados dos Eventos

Todos os eventos enviados para o GTM seguem esta estrutura:

```typescript
{
  event: "whatsapp_click_{servico}_{localizacao}", // Nome do evento
  event_category: "Conversão",
  event_label: "Clique WhatsApp",
  conversion_type: "whatsapp",
  whatsapp_url: "https://wa.me/5547999705552?text=...",
  service_type: "eletricista", // ou "pedreiro", "encanador", etc.
  location: "camboriu", // ou "palhoca", "balneario_camboriu"
  button_type: "hero_button", // ou "float_button", "contact_section", etc.
  page_path: "/eletricista-em-camboriu",
  page_type: "landing_page" // opcional
}
```

### Variáveis Disponíveis no GTM

Use estas variáveis no Google Tag Manager:

- `{{event}}` - Nome do evento (ex: `whatsapp_click_eletricista_camboriu`)
- `{{event_category}}` - Sempre "Conversão"
- `{{event_label}}` - Sempre "Clique WhatsApp"
- `{{service_type}}` - Tipo de serviço
- `{{location}}` - Localização
- `{{button_type}}` - Tipo de botão clicado
- `{{page_path}}` - Caminho da página
- `{{whatsapp_url}}` - URL completa do WhatsApp

---

## 🔧 Troubleshooting

### Problema: Eventos não aparecem no GTM

**Soluções:**
1. Verificar se o GTM está carregado (console: `window.dataLayer`)
2. Verificar se a CSP não está bloqueando (console do navegador)
3. Verificar se os eventos estão sendo disparados (console.log no código)
4. Limpar cache do navegador

### Problema: CSP bloqueando conexões

**Solução:**
- Verificar se o `.htaccess` foi atualizado corretamente
- Verificar se o servidor suporta `mod_headers`
- Para outras hospedagens, usar métodos específicos da plataforma

### Problema: Eventos com mesmo nome em páginas diferentes

**Solução:**
- Verificar se está passando `service_type` e `location` corretos
- Usar a função `detectServiceAndLocation` para garantir consistência
- Verificar os logs no console para ver qual evento está sendo gerado

---

## 📝 Notas Finais

- **Normalização é importante**: Use sempre valores normalizados (sem acentos, sem espaços) para `service_type` e `location`
- **Consistência**: Use sempre as mesmas funções (`trackWhatsAppClick`, `detectServiceAndLocation`) em todos os lugares
- **Testes**: Sempre teste em Preview Mode do GTM antes de publicar
- **Documentação**: Mantenha uma lista dos eventos criados para facilitar configuração no GTM

---

## 🎯 Eventos Gerados Automaticamente

Com base no serviço e localização, os seguintes eventos podem ser gerados:

### Formato: `whatsapp_click_{servico}_{localizacao}`

Exemplos:
- `whatsapp_click_eletricista_camboriu`
- `whatsapp_click_pedreiro_balneario_camboriu`
- `whatsapp_click_encanador_palhoca`
- `whatsapp_click_telhado_camboriu`
- `whatsapp_click_pintor_balneario_camboriu`
- `whatsapp_click_marido_aluguel_camboriu`
- `whatsapp_click_manutencao_balneario_camboriu` (home page)

---

**Documento criado em:** [Data]
**Versão:** 1.0
**Autor:** Implementação Grupo Abraão

