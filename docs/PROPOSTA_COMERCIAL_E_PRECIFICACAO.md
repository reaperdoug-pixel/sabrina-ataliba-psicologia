# Proposta Comercial e Relatório de Precificação Técnica

**Projeto:** Website Sabrina Ataliba — Psicologia Clínica Online  
**Segmento:** Saúde Mental / Landing Page Institucional de Alta Conversão  
**Data:** 05 de Setembro de 2026  
**Documento:** Proposta de Precificação, Estimativa de Esforço e Benchmark de Mercado  

---

## 1. Sumário Executivo & Diagnóstico do Projeto

O projeto desenvolvido consiste em uma **Landing Page Institucional de Alto Padrão** para psicologia clínica, focada em conversão ética de pacientes para atendimentos online (adultos e adolescentes).

Diferente de soluções genéricas baseadas em construtores visuais lentos (Wix, Elementor, WordPress pesado), este projeto foi desenvolvido com **código sob medida (Vanilla Web Stack de Alta Performance)**, arquitetura modular, design system próprio, acessibilidade WCAG 2.1 AA, otimização extrema para os **Core Web Vitals do Google** e total conformidade com o **Conselho Federal de Psicologia (CFP)** e **LGPD**.

---

## 2. Stack Tecnológica & Entregáveis Técnicos

### 2.1. Tecnologias Empregadas

| Categoria | Tecnologia / Padrão | Benefício / Aplicação |
| :--- | :--- | :--- |
| **Estrutura** | **HTML5 Semântico** | Hierarquia semântica impecável, landmarks ARIA e acessibilidade nativa. |
| **Estilos & UI** | **CSS3 Moderno (@layer + Tokens)** | Arquitetura `@layer reset, tokens, base, components, sections, utilities`, CSS Grid/Flexbox e variáveis CSS nativas sem necessidade de frameworks pesados. |
| **Lógica & Interatividade** | **JavaScript ES6+ Modular** | Módulos desacoplados (`navigation.js`, `contact-form.js`, `scroll-effects.js`, `whatsapp-tracking.js`, `analytics.js`) com tratamento de erros isolado (*Error Boundaries*). |
| **Performance** | **Next-Gen Assets (WebP & Preload)** | Imagens otimizadas em WebP, `fetchpriority="high"` no LCP, dimensões explícitas (Zero CLS) e fontes pré-carregadas. |
| **SEO & Dados Estruturados** | **Schema.org / JSON-LD** | Marcação para `Psychologist` e `MedicalBusiness`, meta tags OpenGraph e Twitter Cards completos. |
| **Integrações** | **Formspree API + WhatsApp API** | Formulário de contato assíncrono via AJAX com Honeypot anti-spam (`_gotcha`) e links com mensagens pré-formatadas para WhatsApp. |
| **DevOps & Segurança** | **Vercel & Netlify Configs** | `vercel.json` e `netlify.toml` pré-configurados com cabeçalhos de segurança HTTP (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy), `robots.txt` e `sitemap.xml`. |

---

## 3. Estimativa de Esforço e Horas de Desenvolvimento

A precificação técnica é baseada no tempo dedicado de um **Desenvolvedor Frontend / UI Designer Sênior** (valor-hora de referência de mercado: **R$ 65,00 a R$ 85,00/hora**):

| Etapa / Módulo | Atividades Detalhadas | Horas Estimadas |
| :--- | :--- | :---: |
| **1. UX/UI Design & Identidade Visual** | Criação da paleta terapêutica (Sálvia, Linho e Terracota), tipografia humanista (`Lora` + `Plus Jakarta Sans`), hierarquia de seções e layout responsivo. | **10h** |
| **2. Arquitetura CSS & Design System** | Criação de Design Tokens (`tokens.css`), reset tipográfico, modularização em `@layer`, cards de especialidades com hover, glassmorphism no header e accordion de FAQ. | **12h** |
| **3. Desenvolvimento Semântico & Conteúdo** | Estruturação de 9 seções (Header, Hero, Especialidades, Sobre Mim, Passo a Passo, FAQ, CTA, Rodapé Ético e Botão Flutuante). | **8h** |
| **4. Engenharia JavaScript & Módulos** | Menu hambúrguer acessível, navegação por âncoras suaves, envio assíncrono do formulário com feedback `aria-live`, tracking de eventos e proteção anti-spam. | **8h** |
| **5. SEO Técnico, Acessibilidade & Performance** | Schema JSON-LD, metadados sociais, otimização de imagens para WebP, auditoria de contraste WCAG AA, navegação por teclado (`:focus-visible`) e Core Web Vitals. | **6h** |
| **6. Segurança, DevOps & Publicação** | Configuração de Headers HTTP de segurança, `sitemap.xml`, `robots.txt`, testes cross-browser e preparo para deploy (Vercel/Netlify). | **4h** |
| **Total de Esforço:** | **Projeto completo ponta a ponta** | **48 horas** |

---

## 4. Precificação Detalhada por Componente

```
┌─────────────────────────────────────────────────────────────┬──────────────┐
│ Item / Componente de Valor                                  │  Valor (R$)  │
├─────────────────────────────────────────────────────────────┼──────────────┤
│ 1. Estratégia de UX/UI, Identidade Visual & Wireframing     │    R$ 700,00 │
│ 2. Frontend Sob Medida (HTML5 + CSS3 @layer + JS ES6+)      │  R$ 1.400,00 │
│ 3. Integração de Formulário Assíncrono + WhatsApp API       │    R$ 400,00 │
│ 4. Otimização SEO Avançado (JSON-LD) & Performance WebP     │    R$ 450,00 │
│ 5. Setup de Segurança, Headers HTTP, Acessibilidade & Deploy│    R$ 350,00 │
├─────────────────────────────────────────────────────────────┼──────────────┤
│ VALOR TOTAL SUGERIDO DO PROJETO                             │  R$ 3.300,00 │
└─────────────────────────────────────────────────────────────┴──────────────┘
```

> **Faixa Sugerida de Cobrança:** **R$ 3.000,00 a R$ 3.800,00** (Ponto ótimo: **R$ 3.300,00 à vista** ou **R$ 3.600,00 parcelado em até 3x**).

---

## 5. Benchmark de Mercado (Comparativo de Preços Brasil)

Pesquisando o mercado brasileiro de criação de landing pages e sites institucionais para o segmento de saúde/psicologia em 2026, os valores praticados dividem-se em três grandes faixas:

```
          [ R$ 800 - R$ 1.500 ]          [ R$ 2.500 - R$ 4.500 ]          [ R$ 5.000 - R$ 9.000+ ]
       ┌────────────────────────┐      ┌─────────────────────────┐      ┌────────────────────────┐
       │   Entrada / Templates  │      │   Freelancer Sênior     │      │   Agências Digitais    │
       │  (Wix, Elementor Lento)│      │  (Código Próprio, SEO)  │      │  (Equipe Completa)     │
       └────────────────────────┘      └─────────────────────────┘      └────────────────────────┘
                                                    ▲
                                            [ NOSSO PROJETO ]
                                               (R$ 3.300)
```

### Análise Comparativa:

| Categoria de Fornecedor | Média de Preço | Características da Entrega | Comparação com Nosso Projeto |
| :--- | :---: | :--- | :--- |
| **Iniciante / Templates Rápidos** | R$ 800 – R$ 1.500 | Feito no Wix, WordPress com temas piratas ou construtores visuais. Lento, sem SEO técnico, sem conformidade com LGPD e com dependência de plugins caros. | **Nosso projeto está ACIMA** em preço e **muito superior em qualidade, velocidade e segurança**. |
| **Freelancer Especialista / Sênior** *(Nossa Faixa)* | **R$ 2.500 – R$ 4.500** | Design personalizado, código limpo, alta taxa de conversão, carregamento instantâneo (< 1s), SEO estruturado e garantia de entrega. | **Nosso valor (R$ 3.300,00) está PERFEITAMENTE ALINHADO com a média de mercado para freelancers sênior.** |
| **Agências de Marketing & Software** | R$ 5.000 – R$ 9.000+ | Equipe com atendimento, redator, designer e programador. Custos operacionais e margem de agência embutidos. | **Nosso projeto entrega a MESMA qualidade técnica de agência com 40% a 50% de economia.** |

---

## 6. Por que o Valor Ficou Nesse Patamar? (Justificativas de Valor)

1. **Zero Mensalidades de Plugins:**  
   Ao utilizar código puro e modular (HTML/CSS/JS), a profissional **não precisa pagar licenças anuais** de construtores visuais (Elementor Pro, plugins de segurança ou plugins de formulário), gerando uma economia recorrente de mais de R$ 500/ano.

2. **Hospedagem Gratuita ou de Custo Mínimo:**  
   Como o site é estático e super otimizado, ele pode ser hospedado gratuitamente e com performance global de CDN na **Vercel** ou **Netlify**, eliminando o custo de servidores VPS caros.

3. **Retorno sobre o Investimento (ROI Rápido):**  
   Considerando o valor médio de uma sessão de psicoterapia particular no Brasil (R$ 150 a R$ 250/sessão), a captação de apenas **2 a 3 pacientes recorrentes** que venham pelo site já paga 100% do investimento do projeto em menos de 2 meses.

4. **Conformidade Ética do CFP e Proteção Jurídica:**  
   O site foi minuciosamente adaptado com avisos éticos (CVV 188 / SAMU 192), inscrição e-Psi, CRP e política de dados LGPD, prevenindo denúncias e advertências do Conselho Regional de Psicologia.

---

## 7. Serviços Adicionais Opcionais (Upsell)

Caso a cliente deseje pacotes complementares futuros:

- **Manutenção Mensal & Suporte Técnico:** R$ 150,00 a R$ 250,00 / mês (atualização de textos, monitoramento e backups).
- **Configuração de Tráfego Pago (Google Ads & Meta Ads):** R$ 800,00 a R$ 1.500,00 / mês de gestão de anúncios.
- **Configuração de E-mail Profissional (@sabrinapsicologa.com.br):** R$ 180,00 (taxa única de setup).

---

*Proposta desenvolvida com base em levantamento de mercado e análise de esforço técnico de desenvolvimento de software em 2026.*
