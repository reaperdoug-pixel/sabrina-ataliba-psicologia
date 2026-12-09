# Walkthrough: Modernização e Reestruturação Completa do Site de Psicologia

**Cliente / Projeto:** Sabrina Paes — Psicóloga Clínica Online  
**Especialidade:** Atendimento Psicológico para Adultos e Adolescentes  
**Data:** 02 de Setembro de 2026  

---

## 🎯 Objetivo da Transformação

Converter a base inicial (resquício de um template gamer/cibernético de lógica de programação) em um **site profissional de alta conversão, acolhedor e ético**, seguindo as melhores referências globais de saúde mental e psicologia clínica (Alma, Headway, ZenCare e diretrizes do Conselho Federal de Psicologia - CFP).

---

## 🔍 Diagnóstico do Que Foi Corrigido (Antes vs. Depois)

| Elemento | Antes (Problema) | Depois (Solução Implementada) |
| :--- | :--- | :--- |
| **Metadados & Título** | `<title>JS Game</title>`, `<html lang="en">` | `<title>Sabrina Paes \| Psicóloga Clínica Online - Adultos & Adolescentes</title>`, `<html lang="pt-BR">` |
| **SEO & Open Graph** | Inexistente; sem descrição | Meta tags completas (`description`, `keywords`, `og:title`, `og:description`, `og:image`) |
| **Acessibilidade & Alts** | `alt="robô mergulhador"`, `alt="ícone de um troféu"` | Textos alternativos precisos e contextualizados para a foto da profissional e símbolo da psicologia |
| **Tipografia** | `Chakra Petch` (estilo robótico/gamer) | `Lora` (serifa acolhedora e elegante) + `Plus Jakarta Sans` (legibilidade moderna e humana) |
| **Paleta de Cores** | Azul neon `#1875E8`, fundo preto `#01080E`, textura de código | Linho Natural / Areia Quente (`#F7F4EE`) com **Auras Orgânicas** (Sálvia & Argila), Verde Floresta (`#1C443C`) e Terracota (`#CE7153`) |
| **Layout & Responsividade** | Caixa fixa `1200px x 600px` com quebra total no celular | Layout fluido e responsivo (Mobile-First) com CSS Grid e Flexbox |
| **Conformidade Ética** | Sem menção a registro profissional | Rodapé com CRP, regulamentação e **aviso ético de emergência (CVV 188 / SAMU 192)** |

---

## 🧱 Arquitetura das Seções Criadas

1. **Header Fixo com Glassmorphism**:
   - Logotipo com símbolo da psicologia e nome destacado.
   - Navegação por âncoras suaves (`#inicio`, `#especialidades`, `#sobre`, `#como-funciona`, `#faq`).
   - Botão de ação rápida (CTA) e menu hambúrguer interativo para dispositivos móveis.

2. **Hero Section (Apresentação Principal)**:
   - Badge com status de atendimento online ativo.
   - Chamada forte focada em saúde emocional para adultos e adolescentes.
   - Botão de agendamento via WhatsApp com mensagem personalizada pré-configurada.
   - Badges de confiança (Sigilo ético, conforto em casa, cadastro e-Psi ativo).
   - Card com foto de Sabrina Paes e selos flutuantes com animação sutil.

3. **Áreas de Atuação ("Como Posso Te Ajudar")**:
   - 6 cards com micro-interações de hover cobrindo: Ansiedade & Estresse, Autoestima & Autocobrança, Adolescência, Transições & Mudanças, Desânimo/Tristeza e Relações Interpessoais.

4. **Sobre Mim**:
   - Biografia empática e acolhedora de Sabrina Paes.
   - Pilares do atendimento: Ambiente Seguro/Confidencial e Abordagem Empática e Personalizada.

5. **Como Funciona a Terapia Online**:
   - Guia visual em 3 passos: 1. Primeiro Contato, 2. Agendamento, 3. Sessão por Vídeo.
   - Destaques de conveniência: sem deslocamento, privacidade e atendimento sem fronteiras.

6. **FAQ Interativo (Perguntas Frequentes)**:
   - Acordeão animado com suporte a teclado e acessibilidade (`aria-expanded`).
   - Respostas sobre duração da sessão (50 min), reembolso de convênio, sigilo e pagamentos.

7. **Banner Final de Ação (CTA)**:
   - Fechamento motivacional convidando para o agendamento da primeira sessão.

8. **Rodapé Regulatório & Canal de Emergência**:
   - Informações éticas do CRP e e-Psi.
   - **Aviso obrigatório de crise**: canal CVV 188 e SAMU 192.

9. **Botão Flutuante do WhatsApp**:
   - Conectado ao número profissional oficial **+55 21 97744-1165**.
   - Fixado no canto inferior direito com tooltip e efeito hover de destaque.

---

## 📂 Arquivos no Projeto

- [index.html](file:///c:/Users/reape/OneDrive/Documentos/Cursos/Projetos/logica-js-projeto_Sabrina/index.html): Código semântico HTML5.
- [style.css](file:///c:/Users/reape/OneDrive/Documentos/Cursos/Projetos/logica-js-projeto_Sabrina/style.css): Folha de estilos com design system completo.
- [app.js](file:///c:/Users/reape/OneDrive/Documentos/Cursos/Projetos/logica-js-projeto_Sabrina/app.js): Script de interatividades, acessibilidade e animações.
