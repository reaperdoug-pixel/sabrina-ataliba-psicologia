# Sabrina Ataliba — guia de uso da logo

## 1. A logo
- **Ideia:** dois arcos que se encaixam formam o S de Sabrina: duas vozes, uma conversa. O arco ardósia e o arco ocre se aproximam sem se tocar.
- **Versões:**
  - horizontal (padrão): `kit/svg/sabrina-color-horizontal.svg`
  - empilhada: `kit/svg/sabrina-color-stacked.svg`
  - só o símbolo: `kit/svg/sabrina-symbol-color.svg`
  - símbolo pequeno (abaixo de 32 px, favicon): `kit/svg/sabrina-symbol-small-color.svg`
- **Fundo escuro:** use as versões `sabrina-reversed-*`, com o arco de cima em giz e o de baixo em dourado. Elas foram desenhadas com o traço um pouco mais fino para compensar o efeito de brilho.
- **Uma cor:** `sabrina-symbol-mono-slate.svg`, ou as versões `-black` e `-white`, para carimbo, bordado e impressão em uma cor.
- **Ícones da web:** a pasta `kit/web/` tem `favicon.ico`, `favicon.svg`, os PNG, `apple-touch-icon.png`, os ícones 192 e 512, `site.webmanifest` e `head-snippet.html`.

## 2. Área de proteção
Deixe em volta da logo um espaço livre igual a **2 × a espessura de um arco** (cerca de 1/5 da altura do símbolo). O espaço cresce e diminui junto com a logo.

## 3. Tamanho mínimo
| Versão | Tela | Impressão |
|---|---|---|
| Horizontal | 140 px de largura | 35 mm |
| Símbolo | 16 px (use o arquivo `small`) | 6 mm |

## 4. Cores
| Nome | HEX | RGB | Uso |
|---|---|---|---|
| Ardósia Fjord | #243B47 | 36, 59, 71 | arco de cima, uma cor |
| Ocre Cru | #9E6234 | 158, 98, 52 | arco de baixo |
| Giz Quente | #F6F6F2 | 246, 246, 242 | fundo; arco de cima na versão invertida |
| Dourado | #D1B07E | 209, 176, 126 | arco de baixo na versão invertida |
| Tinta | #161D21 | 22, 29, 33 | nome |

Para impressão, os valores CMYK e Pantone devem ser conferidos com a gráfica a partir dos HEX.

**Combinações aprovadas:**
- cores originais sobre branco ou giz;
- versão invertida sobre a tinta (#0B1114 / #161D21);
- branco sobre o ocre ou a ardósia.

Não use a versão colorida sobre o ocre: o arco ocre desaparece.

## 5. Tipografia
- **Nome:** Newsreader Semibold.
- **Linha de apoio:** Instrument Sans Medium, em caixa alta e espaçada.
- **Licença:** as duas fontes vêm do Google Fonts, com licença livre (SIL OFL), que permite uso em logo.
- **Atenção:** nos SVG das assinaturas o nome ainda é texto vivo. Antes de enviar para gráfica ou terceiros, converta em contornos (num editor como o Inkscape: Caminho → Objeto em caminho) com a Newsreader instalada. Sem a fonte instalada, o computador troca por uma serifada parecida.

## 6. Não faça
- Não espelhe o símbolo: espelhado, ele vira um "2".
- Não gire o símbolo nem troque as cores dos arcos entre si.
- Não estique, não junte os arcos e não deixe que eles se toquem.
- Não aplique sombra, contorno ou degradê.
- Não mude a posição nem a proporção entre o símbolo e o nome.

## 7. Observações
- O símbolo e as variações estão em formas preenchidas, sem traços nem fontes. `build_mark.py` gera tudo de novo a partir dos parâmetros.
- Antes de imprimir material, vale fazer uma busca no INPI e uma busca reversa de imagem. Este trabalho não garante que a marca esteja livre para registro.
