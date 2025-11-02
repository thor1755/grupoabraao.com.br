# Configuração do Google Tag Manager para Conversões do Google Ads

## ✅ O que foi implementado

1. **Função utilitária** (`src/lib/gtm.ts`):
   - `pushToDataLayer()`: Dispara eventos genéricos no GTM
   - `trackWhatsAppClick()`: Dispara evento específico quando WhatsApp é clicado
   - `trackGoogleAdsConversion()`: Dispara evento de conversão do Google Ads

2. **Componentes atualizados**:
   - `EletricistaCamboriu.tsx`
   - `WhatsAppFloat.tsx`
   - `Header.tsx`
   - `Contact.tsx`

3. **CSP (Content Security Policy)**:
   - Arquivo `.htaccess` atualizado para permitir scripts do Google Tag Manager e Google Ads

## 📋 Como configurar no Google Tag Manager

⚠️ **IMPORTANTE**: Agora cada página dispara um evento único! Veja o arquivo `EVENTOS_GTM.md` para a lista completa de eventos gerados.

### Passo 1: Criar Variáveis do Data Layer (Importante!)

Antes de criar o trigger, vamos criar variáveis para capturar os dados adicionais:

1. Vá em **Variables** > **New**
2. Crie as seguintes variáveis do tipo **Data Layer Variable**:

**Variável 1:**
- Nome: `DLV - Event Category`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `event_category`
- Tipo de dados: **Texto**

**Variável 2:**
- Nome: `DLV - Event Label`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `event_label`
- Tipo de dados: **Texto**

**Variável 3:**
- Nome: `DLV - Service Type`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `service_type`
- Tipo de dados: **Texto**

**Variável 4:**
- Nome: `DLV - Location`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `location`
- Tipo de dados: **Texto**

**Variável 5:**
- Nome: `DLV - Button Type`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `button_type`
- Tipo de dados: **Texto**

**Variável 6:**
- Nome: `DLV - Page Path`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `page_path`
- Tipo de dados: **Texto**

**Variável 7:**
- Nome: `DLV - WhatsApp URL`
- Tipo: **Data Layer Variable**
- Data Layer Variable Name: `whatsapp_url`
- Tipo de dados: **Texto**

### Passo 2: Criar a Trigger (Gatilho)

1. Acesse seu Google Tag Manager
2. Vá em **Triggers** > **New**
3. Nome: `whatsapp_click`
4. Tipo: **Custom Event**
5. **Event name: `whatsapp_click`** ⭐ Esta é a variável `_event` que você viu no debug!
6. Salve

### Passo 2: Criar a Tag de Configuração do Google Ads (OBRIGATÓRIO!)

⚠️ **IMPORTANTE**: Você PRECISA criar esta tag ANTES das tags de conversão, caso contrário verá o erro **"Nenhuma tag do Google foi encontrada neste contêiner"**.

1. Vá em **Tags** > **New** (ou clique no botão **"Criar tag"** no aviso)
2. Nome: `Google Ads - Tag de Configuração`
3. Tipo: **Google Tag** (ou "Configuração do Google Ads")
4. **ID da tag/Conversion ID**: `AW-17265608949` (use o código `17265608949` que aparece na sua tela)
5. **Trigger**: Selecione **"All Pages"** (todas as páginas)
6. Clique em **Salvar**

📖 **Para instruções detalhadas, veja o arquivo `RESOLVER_TAG_GLOBAL.md`**

### Passo 3: Criar as Tags de Conversão do Google Ads

Agora que a tag de configuração existe, você pode criar as tags de conversão:

1. Vá em **Tags** > **New**
2. Nome: Ex: `Google Ads - Conversão Eletricista Camboriú`
3. Tipo: **Google Ads: Conversion Tracking**
4. **Configuration Tag**: Selecione a tag criada no Passo 2 (`Google Ads - Tag de Configuração`)
   - Se não aparecer essa opção, preencha:
     - **Conversion ID**: `AW-17265608949`
     - **Conversion Label**: (obtenha no Google Ads > Conversões > [sua ação] > Copiar Label)
5. Trigger: Selecione o trigger do evento (ex: `whatsapp_click_eletricista_camboriu`)
6. Salve

### Passo 4: Criar Tag de Conversão Alternativa (Opcional)

Se você quiser capturar dados adicionais, crie uma tag de evento:

1. Vá em **Tags** > **New**
2. Nome: `Google Ads - Conversão WhatsApp (Event)`
3. Tipo: **Google Analytics: GA4 Event** (se estiver usando GA4) ou **Custom HTML**
4. Para Custom HTML, use:

```html
<script>
  gtag('event', 'conversion', {
    'send_to': 'AW-SEU_ID_CONVERSAO/SEU_LABEL_CONVERSAO',
    'event_category': '{{event_category}}',
    'event_label': '{{event_label}}'
  });
</script>
```

5. Variáveis:
   - `event_category`: `{{Event Category}}`
   - `event_label`: `{{Event Label}}`
6. Trigger: `whatsapp_click`
7. Salve

### Passo 5: Criar Variáveis (Opcional mas Recomendado)

Para capturar os dados adicionais enviados:

1. Vá em **Variables** > **New**
2. Crie variáveis para:
   - `service_type` → `{{service_type}}`
   - `location` → `{{location}}`
   - `button_type` → `{{button_type}}`
   - `page_path` → `{{page_path}}`

3. Nos triggers, você pode usar essas variáveis para filtrar ou segmentar conversões

### Passo 6: Publicar

1. Clique em **Submit**
2. Adicione um nome/descrição para a versão
3. **Publish**

## 🔍 Eventos disparados

Quando um usuário clica no botão de WhatsApp, o seguinte evento é enviado para o `dataLayer`:

```javascript
{
  event: 'whatsapp_click',
  event_category: 'Conversão',
  event_label: 'Clique WhatsApp',
  conversion_type: 'whatsapp',
  whatsapp_url: 'https://wa.me/...',
  service_type: 'eletricista', // ou 'encanador', 'pedreiro', etc.
  location: 'camboriu', // ou 'palhoca', 'balneario_camboriu'
  page_path: '/eletricista-em-camboriu',
  button_type: 'header_button' // ou 'float_button', 'contact_section', 'landing_page'
}
```

## ✅ Testando

1. Abra o console do navegador (F12)
2. Clique em um botão de WhatsApp
3. Você deve ver no console: `Evento GTM disparado: whatsapp_click {...}`
4. Abra o GTM Preview Mode e verifique se o evento está sendo capturado
5. Teste se a conversão está sendo registrada no Google Ads (pode levar alguns minutos)

## 🔧 Solução de Problemas

### Evento não está aparecendo no GTM

1. Verifique se o GTM está carregado: `console.log(window.dataLayer)`
2. Verifique o console por erros
3. Verifique a CSP no `.htaccess` se o erro persistir

### CSP bloqueando scripts

O arquivo `.htaccess` já foi atualizado, mas se ainda houver problemas:

1. Verifique se o servidor Apache tem o módulo `mod_headers` ativado
2. Teste removendo temporariamente a CSP para confirmar
3. Verifique os logs do servidor

### Conversão não aparece no Google Ads

1. Aguarde 24-48 horas para os dados aparecerem
2. Verifique se o Conversion ID e Label estão corretos
3. Use o Google Tag Assistant para debug
4. Verifique se o evento está sendo enviado no Preview Mode do GTM

## 📝 Notas Importantes

- O evento é disparado **antes** do redirecionamento para o WhatsApp (delay de 100ms)
- Todos os botões de WhatsApp no site agora disparam eventos
- Os dados adicionais (service_type, location, etc.) ajudam na segmentação no Google Ads
- Certifique-se de publicar as alterações no GTM após configurar

