# Instruções de Deploy para Hostinger

## 📋 Pré-requisitos

1. Node.js instalado (versão 16 ou superior)
2. npm ou yarn
3. Conta na Hostinger com acesso FTP/cPanel

## 🚀 Passos para Deploy

### 1. Build do Projeto

```bash
# Instalar dependências
npm install

# Fazer build para produção
npm run build
```

### 2. Estrutura de Arquivos

Após o build, você terá uma pasta `dist` com os seguintes arquivos:
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── outros assets...
├── .htaccess
└── favicon.ico
```

### 3. Upload para Hostinger

#### Via cPanel File Manager:
1. Acesse o cPanel da Hostinger
2. Vá em "File Manager"
3. Navegue até a pasta `public_html`
4. Faça upload de todos os arquivos da pasta `dist` diretamente para `public_html/`

#### Via FTP:
1. Conecte via FTP ao servidor da Hostinger
2. Navegue até `public_html`
3. Faça upload dos arquivos da pasta `dist`

### 4. URLs das Páginas

Após o deploy, as páginas estarão disponíveis em:

#### 🏠 Página Principal
- **Home**: `https://grupoabraao.com.br/`

#### 🚰 Encanador
- **Encanador**: `https://grupoabraao.com.br/encanador-em-balneario-camboriu`
- **Desentupimento**: `https://grupoabraao.com.br/desentupimento`
- **Emergência 24h**: `https://grupoabraao.com.br/emergencia`
- **Instalação**: `https://grupoabraao.com.br/instalacao`
- **Orçamento**: `https://grupoabraao.com.br/orcamento`
- **Vagas**: `https://grupoabraao.com.br/vagas-de-emprego-para-encanador`

#### ⚡ Eletricista
- **Eletricista**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu`
- **Curto-Circuito**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu/curto-circuito`
- **Emergência Elétrica**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu/emergencia`
- **Instalação Elétrica**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu/instalacao`
- **Orçamento Elétrico**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu/orcamento`
- **Vagas Eletricista**: `https://grupoabraao.com.br/eletricista-em-balneario-camboriu/vagas-de-emprego-para-eletricista`

#### 🔨 Pedreiro
- **Pedreiro**: `https://grupoabraao.com.br/pedreiro-em-balneario-camboriu`
- **Orçamento Pedreiro**: `https://grupoabraao.com.br/pedreiro-em-balneario-camboriu/orcamento`
- **Construção de Muro**: `https://grupoabraao.com.br/pedreiro-em-balneario-camboriu/construcao-de-muro`
- **Reformas**: `https://grupoabraao.com.br/pedreiro-em-balneario-camboriu/reformas`
- **Vagas Pedreiro**: `https://grupoabraao.com.br/pedreiro-em-balneario-camboriu/vagas-de-pedreiro`

### 5. Configurações Importantes

#### .htaccess
O arquivo `.htaccess` já está configurado para:
- Roteamento SPA (Single Page Application)
- Cache de assets estáticos
- Compressão gzip
- Headers de segurança

#### SEO e Sitemap
Cada página tem:
- Título único e otimizado
- Meta descriptions específicas
- Estrutura semântica HTML5
- URLs amigáveis

**Arquivos de SEO incluídos:**
- `sitemap.xml` - Mapa do site para Google Search Console
- `robots.txt` - Instruções para bots de busca

**Como configurar no Google Search Console:**
1. Acesse [Google Search Console](https://search.google.com/search-console)
2. Adicione a propriedade `https://grupoabraao.com.br`
3. Vá em "Sitemaps" no menu lateral
4. Adicione o sitemap: `https://grupoabraao.com.br/sitemap.xml`
5. Aguarde a indexação (pode levar alguns dias)

### 6. Verificação Pós-Deploy

1. Acesse todas as URLs para verificar se estão funcionando
2. Teste a navegação entre páginas
3. Verifique se os links do WhatsApp e telefone estão funcionando
4. Teste em dispositivos móveis
5. Verifique se o sitemap está acessível: `https://grupoabraao.com.br/sitemap.xml`
6. Verifique se o robots.txt está acessível: `https://grupoabraao.com.br/robots.txt`

### 7. Comandos Úteis

```bash
# Desenvolvimento local
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

### 8. Estrutura de Sitelinks

O site foi configurado com os seguintes sitelinks:

1. **🚰 Desentupimento** - Página especializada em desentupimentos
2. **🚨 Emergência 24h** - Atendimento de emergência hidráulica
3. **🔧 Instalação Hidráulica** - Serviços de instalação completa
4. **💰 Orçamento** - Solicitação de orçamentos gratuitos
5. **💼 Vagas de Emprego** - Oportunidades de trabalho para encanadores

### 9. Contatos Configurados

- **WhatsApp**: (47) 3170-1088
- **Telefone**: (47) 99669-2488

### 10. Troubleshooting

Se houver problemas:

1. **404 nas páginas**: Verifique se o .htaccess foi uploaded corretamente
2. **Assets não carregam**: Verifique se a pasta assets foi uploaded
3. **Links quebrados**: Verifique se o base path está correto no vite.config.ts

## 📞 Suporte

Para dúvidas sobre o deploy, entre em contato com a equipe de desenvolvimento.
