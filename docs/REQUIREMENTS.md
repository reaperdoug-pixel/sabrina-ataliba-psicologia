# Documento de Requisitos de Software (SRS)

**Projeto:** Website Sabrina Ataliba — Psicologia Clínica Online  
**Versão:** 2.0.0  
**Registro Profissional:** CRP 05/77086 - RJ (e-Psi Ativo)  
**Status:** Implementado e Atualizado  

---

## 1. Visão Geral do Produto

O objetivo do website é estabelecer a presença digital profissional e acolhedora da psicóloga clínica **Sabrina Ataliba**, especializada no atendimento online de adultos e adolescentes. A plataforma atua como canal direto de acolhimento, informação terapêutica e conversão de novos pacientes através de agendamento via WhatsApp e formulário de contato integrado.

---

## 2. Requisitos Funcionais (RF)

| ID | Descrição do Requisito | Prioridade | Status |
| :--- | :--- | :--- | :--- |
| **RF01** | **Navegação Fixa e Suave**: Cabeçalho fixo com rolagem suave (*smooth scrolling*) para Início, Especialidades, Sobre Mim, Terapia Online, FAQ e Contato. | Alta | Concluído |
| **RF02** | **Menu Mobile Responsivo**: Menu hambúrguer interativo com animação de abertura, fechamento ao clique, tecla Escape e controle de acessibilidade (`aria-expanded`). | Alta | Concluído |
| **RF03** | **Hero de Alta Conversão com WebP**: Apresentação com proposta de valor, público-alvo (adultos e adolescentes), badges de confiança, imagem hero em WebP com `fetchpriority="high"` e CTA primário para WhatsApp (+55 21 97744-1165). | Alta | Concluído |
| **RF04** | **Áreas de Atuação Estruturadas**: Apresentação visual de 6 especialidades clínicas (Ansiedade, Autoestima, Adolescência, Transições, Tristeza/Desânimo, Relações). | Alta | Concluído |
| **RF05** | **Seção Sobre a Profissional**: Espaço biográfico detalhando valores humanos, respeito à individualidade e registro CRP 05/77086 - RJ. | Alta | Concluído |
| **RF06** | **Guia da Terapia Online**: Passo a passo em 3 etapas explicando o fluxo de agendamento e a realização da videochamada. | Média | Concluído |
| **RF07** | **FAQ Nativo Acessível (`<details>/<summary>`)**: Sistema de perguntas e respostas nativo com transição fluida, funcionando com ou sem JS e com suporte total a teclado (Space/Enter). | Média | Concluído |
| **RF08** | **Formulário de Contato Formspree**: Formulário assíncrono com honeypot anti-spam (`_gotcha`), campos Nome, E-mail, WhatsApp, Tipo de Atendimento, Mensagem, termo LGPD e feedback com `aria-live`. | Alta | Concluído |
| **RF09** | **Botão Flutuante de WhatsApp**: Botão fixo no canto inferior direito conectado ao número oficial (+55 21 97744-1165), com tooltip explicativo e mensagem pré-formatada. | Alta | Concluído |
| **RF10** | **Rodapé Ético & Aviso de Emergência**: Inclusão de dados de registro no CRP 05/77086, atendimento e-Psi e aviso compulsório de emergência médica e apoio emocional (CVV 188 / SAMU 192). | Crítica | Concluído |
| **RF11** | **Ano Dinâmico no Copyright**: Script para atualizar automaticamente o ano corrente no rodapé. | Baixa | Concluído |

---

## 3. Requisitos Não-Funcionais (RNF)

| ID | Categoria | Descrição | Status |
| :--- | :--- | :--- | :--- |
| **RNF01** | **Design & Estética** | Aplicação de paleta terapêutica e humana (verde sálvia/floresta `#1C443C`, terracota `#D47B5F`, fundo off-white `#FAF9F6`), transmitindo serenidade, segurança e acolhimento. | Concluído |
| **RNF02** | **Tipografia** | Utilização da família `Lora` (títulos humanistas) combinada com `Plus Jakarta Sans` (interface e textos de fácil leitura). | Concluído |
| **RNF03** | **Arquitetura CSS (@layer)** | Organização em camadas (`@layer reset, tokens, base, components, sections, utilities`) para controle absoluto de especificidade sem `!important`. | Concluído |
| **RNF04** | **Arquitetura JS Resiliente** | Módulos desacoplados com Error Boundaries independentes (falhas isoladas não quebram navegação). | Concluído |
| **RNF05** | **Performance & Core Web Vitals** | Otimização de imagem hero para WebP (`Sabrina.webp`), preload LCP, dimensões explícitas para zero CLS e zero dependências pesadas. | Concluído |
| **RNF06** | **Acessibilidade (a11y)** | Atendimento às diretrizes WCAG 2.1 (nível AA): contraste de cores verificado, foco navegável por teclado (`:focus-visible`), suporte a `prefers-reduced-motion` e tags semânticas. | Concluído |
| **RNF07** | **SEO Estruturado (JSON-LD)** | Schema.org completo para `Psychologist` e `MedicalBusiness` com CRP, especialidades e área de atendimento online. | Concluído |
| **RNF08** | **Conformidade Ética** | Respeito às resoluções do Conselho Federal de Psicologia (CFP) e do Código de Ética Profissional do Psicólogo. | Concluído |
