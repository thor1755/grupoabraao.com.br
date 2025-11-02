# Eventos Únicos por Página - Google Tag Manager

## 📋 Nomes dos Eventos Gerados

O sistema agora gera automaticamente eventos únicos baseados no **serviço** e **localização**. Cada combinação gera um evento diferente para que você possa criar conversões separadas no Google Ads.

### Formato do Evento
```
whatsapp_click_{servico}_{localizacao}
```

### Exemplos de Eventos por Página

#### Camboriú:
- **Eletricista**: `whatsapp_click_eletricista_camboriu`
- **Encanador**: `whatsapp_click_encanador_camboriu`
- **Pedreiro**: `whatsapp_click_pedreiro_camboriu`
- **Pintor**: `whatsapp_click_pintor_camboriu`
- **Telhado**: `whatsapp_click_telhado_camboriu`
- **Marido de Aluguel**: `whatsapp_click_marido_aluguel_camboriu`

#### Balneário Camboriú:
- **Eletricista**: `whatsapp_click_eletricista_balneario_camboriu`
- **Encanador**: `whatsapp_click_encanador_balneario_camboriu`
- **Pedreiro**: `whatsapp_click_pedreiro_balneario_camboriu`
- **Pintor**: `whatsapp_click_pintor_balneario_camboriu`
- **Telhado**: `whatsapp_click_telhado_balneario_camboriu`
- **Marido de Aluguel**: `whatsapp_click_marido_aluguel_balneario_camboriu`

#### Palhoça:
- **Eletricista**: `whatsapp_click_eletricista_palhoca`
- **Encanador**: `whatsapp_click_encanador_palhoca`
- **Pedreiro**: `whatsapp_click_pedreiro_palhoca`
- **Pintor**: `whatsapp_click_pintor_palhoca`
- **Telhado**: `whatsapp_click_telhado_palhoca`
- **Marido de Aluguel**: `whatsapp_click_marido_aluguel_palhoca`

#### Home/Página Principal:
- **Manutenção**: `whatsapp_click_manutencao_balneario_camboriu`

## 🎯 Como Configurar no Google Tag Manager

### Passo 1: Criar Triggers (Gatilhos) para Cada Evento

Para cada evento único que você quiser rastrear, crie um trigger:

1. Vá em **Triggers** > **New**
2. Nome: use o nome do evento (ex: `whatsapp_click_eletricista_camboriu`)
3. Tipo: **Custom Event**
4. Event name: cole o nome exato do evento (ex: `whatsapp_click_eletricista_camboriu`)
5. Salve

**Repita isso para cada combinação de serviço + localização que você quiser rastrear.**

### Passo 2: Criar Tags de Conversão do Google Ads

Para cada trigger criado, crie uma tag de conversão:

1. Vá em **Tags** > **New**
2. Nome: `Google Ads - Conversão {Serviço} {Localização}` (ex: `Google Ads - Conversão Eletricista Camboriú`)
3. Tipo: **Google Ads: Conversion Tracking**
4. Configuration Tag: (selecione sua tag de configuração do Google Ads)
5. Conversion ID: (seu ID de conversão do Google Ads)
6. Conversion Label: (pode ser o mesmo para todos ou criar labels únicos por página)
7. Trigger: Selecione o trigger correspondente (ex: `whatsapp_click_eletricista_camboriu`)
8. Salve

### Exemplo Completo: Eletricista Camboriú

**Trigger:**
- Nome: `whatsapp_click_eletricista_camboriu`
- Tipo: Custom Event
- Event name: `whatsapp_click_eletricista_camboriu`

**Tag:**
- Nome: `Google Ads - Conversão Eletricista Camboriú`
- Tipo: Google Ads: Conversion Tracking
- Conversion ID: `AW-1234567890`
- Conversion Label: `abc123` (ou um label específico)
- Trigger: `whatsapp_click_eletricista_camboriu`

## 🔍 Como Descobrir os Eventos Gerados

### Método 1: Console do Navegador

1. Abra o console do navegador (F12)
2. Clique em um botão de WhatsApp
3. Veja no console: `Evento GTM disparado: whatsapp_click_eletricista_camboriu {...}`

### Método 2: GTM Preview Mode

1. Abra o Preview Mode do GTM
2. Navegue até uma página do site
3. Clique em um botão de WhatsApp
4. Veja na lista de eventos o nome exato do evento disparado

### Método 3: Data Layer

No console do navegador, execute:
```javascript
console.log(window.dataLayer);
```

Procure pelos eventos que começam com `whatsapp_click_`.

## 📝 Notas Importantes

1. **Eventos Automáticos**: Os componentes compartilhados (Header, WhatsAppFloat, Contact) detectam automaticamente o serviço e localização baseado na URL, então você não precisa atualizar cada página individualmente.

2. **Páginas Específicas**: Algumas páginas podem ter eventos específicos configurados manualmente. Esses também seguirão o mesmo padrão.

3. **Normalização**: Os nomes dos eventos são normalizados automaticamente:
   - Espaços viram underscores (`_`)
   - Acentos são removidos (ç → c, á → a, etc.)
   - Caracteres especiais são removidos

4. **Case Insensitive**: Os nomes são sempre em minúsculas.

## ✅ Testando

1. Use o Preview Mode do GTM
2. Navegue para diferentes páginas
3. Clique nos botões de WhatsApp
4. Verifique se cada página dispara o evento correto
5. Confirme que as tags estão sendo acionadas

## 🎯 Estratégia de Conversões

Você pode criar estratégias diferentes:

### Opção 1: Uma conversão por página
- Cada evento tem sua própria tag de conversão
- Permite rastrear qual página converte melhor

### Opção 2: Conversões agrupadas
- Vários eventos acionam a mesma tag de conversão
- Exemplo: todos os eventos de Camboriú acionam uma conversão "Camboriú"

### Opção 3: Híbrida
- Algumas páginas importantes têm conversões próprias
- Outras compartilham conversões por serviço ou localização

**Recomendação**: Comece criando conversões para as páginas mais importantes (ex: eletricista camboriu, encanador balneario) e depois expanda conforme necessário.

