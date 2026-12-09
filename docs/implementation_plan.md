# Plano de Implementação - Sabrina Ataliba Psicologia Clínica

Implementação da nova arquitetura e identidade visual para o website da psicóloga clínica **Sabrina Ataliba** (CRP 05/77086 - RJ), atendendo aos requisitos de performance (WebP, LCP < 2.5s), acessibilidade (WCAG 2.1 AA), estruturação modular (CSS `@layer` e JS modular com error boundaries), SEO estruturado (JSON-LD) e formulário integrado ao Formspree.

---

## 🎯 Escopo & Dados Fornecidos

- **Nome Profissional**: Sabrina Ataliba
- **Registro Profissional**: CRP 05/77086 - RJ (e-Psi ativo)
- **Domínio**: `sabrinaataliba.com.br` | Redes: `@sabrinaatalibapsi`
- **Contato WhatsApp**: +55 (21) 97744-1165
- **Endpoint Formspree**: `https://formspree.io/f/xbgjklzr`
- **Foto Hero**: Gerada a partir de `img/Sabrina 1.png` para `img/Sabrina.webp`

---

## 🏗️ Proposta de Arquitetura de Arquivos

```
logica-js-projeto_Sabrina/
├── img/
│   ├── Sabrina.webp          # [NOVO] Hero WebP otimizado (alta compressão, zero perda perceptual)
│   ├── Psy.svg               # [NOVO] Logo vetorial do símbolo Psi em #1C443C
│   ├── Sabrina 1.png         # [PRESERVADO] Foto original de alta qualidade
│   └── ...
├── css/
│   ├── main.css              # Entry point com @layer reset, tokens, base, components, sections, utilities
│   ├── tokens.css            # Design tokens (:root, variáveis HSL, espaçamentos, tipografia)
│   ├── reset.css             # Reset moderno e acessível
│   ├── components/
│   │   ├── typography.css    # Hierarquia Lora + Plus Jakarta Sans
│   │   ├── buttons.css       # Variantes de botões com focus-visible e microinterações
│   │   ├── header.css        # Navegação fixa com glassmorphism e menu responsivo
│   │   ├── cards.css         # Cards de especialidades e diferenciais
│   │   ├── accordion.css     # FAQ nativo com <details>/<summary> e animação suave
│   │   ├── whatsapp-float.css # Botão flutuante com pulso sutil e tooltip
│   │   └── contact-form.css  # Estilos do formulário Formspree, estados loading/success/error
│   ├── sections/
│   │   ├── hero.css          # Seção de apresentação, layout responsivo e card flutuante
│   │   ├── about.css         # Seção biográfica e acolhimento
│   │   ├── steps.css         # Como funciona o atendimento online
│   │   ├── cta.css           # Chamadas para ação de alto contraste
│   │   └── footer.css        # Rodapé ético com CRP, aviso de emergência e links
│   └── utilities/
│       ├── animations.css    # Keyframes, fade-ins e prefers-reduced-motion
│       └── responsive.css    # Media queries de apoio
├── js/
│   ├── main.js               # Entry point com IIFE e Error Boundaries para isolamento
│   ├── utils/
│   │   └── analytics.js      # Adapter Pattern (Console em dev, GA4 em produção)
│   └── modules/
│       ├── navigation.js     # Menu mobile com traps de acessibilidade
│       ├── contact-form.js   # Validação, envio assíncrono via Fetch para Formspree, feedback acessível
│       ├── whatsapp-tracking.js # Rastreamento contextual de conversões WhatsApp
│       └── scroll-effects.js # Intersection Observer para revelação suave e scroll
├── index.html                # HTML5 semântico com JSON-LD, tag <picture>, acessibilidade ARIA
├── style.css                 # Importador ou bundle consolidado de compatibilidade
├── app.js                    # Script de inicialização resiliente
└── documentações (.md)       # Atualização de SRS, Testes e Walkthrough
```

---

## 📋 Detalhamento das Alterações Propostas

### 1. Imagens e Vetores (`img/`)
- Gerar `img/Sabrina.webp` a partir de `img/Sabrina 1.png` via Pillow com qualidade 85, redução de peso (~60-70KB) e preservação de nitidez.
- Criar `img/Psy.svg` com o símbolo $\Psi$ em vetor SVG puro na cor verde floresta `#1C443C`.

### 2. Design System & CSS Modular (`css/`)
- Configurar `@layer` explícito no CSS para eliminar conflitos de especificidade sem usar `!important`.
- Suporte a `:focus-visible` global de 3px e `prefers-reduced-motion: reduce` para conformidade WCAG 2.1 AA.
- Animação do acordeão de FAQ nativo `<details>`/`<summary>` utilizando transição fluida de altura.

### 3. Formulário Formspree (`contact-form`)
- Integrar com `https://formspree.io/f/xbgjklzr`.
- Campos: Nome completo, E-mail, WhatsApp com DDD, Tipo de atendimento/Assunto, Mensagem, e Checkbox LGPD (termo de consentimento para contato seguro).
- Campo Honeypot oculto `_gotcha` para barrar bots sem prejudicar a experiência do usuário.
- Feedback em tempo real com `aria-live="polite"` (estados: Enviando..., Sucesso, Erro).

### 4. SEO Estruturado (JSON-LD) & Metadados
- `schema.org` estruturado com `@type: "Psychologist"` e `@type: "MedicalBusiness"`.
- Inclusão do CRP `05/77086 - RJ`, especialidades clínicas (Ansiedade, Autoestima, Terapia para Adultos e Adolescentes, Transições de Vida), modalidade `Online/Telehealth` e links canônicos.

### 5. JavaScript Modular & Resiliente (`js/`)
- Módulos desacoplados onde uma eventual falha no formulário ou tracking não interrompa o menu mobile ou o scroll suave.
- Rastreamento adaptativo de eventos: `whatsapp_click`, `form_submit`, `faq_open`.

---

## 🧪 Plano de Verificação

### Testes Automatizados & Validação de Código
1. **Conversão de Imagens**: Validar integridade e tamanho do arquivo `img/Sabrina.webp` via script de conferência.
2. **Sintaxe & Integridade**:
   - Validar links de stylesheets no `index.html`.
   - Testar carregamento dos módulos JS e CSS sem erros no console.

### Testes Manuais & Funcionais
1. **Formulário Formspree**: Testar submissão com feedback de carregamento e mensagem de sucesso/erro.
2. **Navegação & Menu Mobile**: Testar abertura, fechamento por tecla `Escape` e clique externo.
3. **Acordeão de FAQ**: Testar abertura/fechamento nativo por teclado (`Space` / `Enter`).
4. **CTAs de WhatsApp**: Conferir mensagem codificada no URL com o número `5521977441165`.
5. **Responsividade**: Validar visualização em resoluções mobile (375px), tablet (768px) e desktop (1440px).
