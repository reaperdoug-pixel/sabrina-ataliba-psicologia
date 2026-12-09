# Artes da marca — o que mandar para cada fornecedor

Todas as artes estão em `out/`. Em todos os arquivos o texto já está em contornos, então não dependem de fonte instalada. Cada peça tem quatro arquivos:

| Arquivo | Para quê |
|---|---|
| `*-cmyk.pdf` | **Gráfica** (cartão, crachá, adesivo, papel timbrado) |
| `*-rgb.pdf` | Impressora comum ou digital |
| `*.svg` | Vetor editável (Illustrator, Inkscape, Canva Pro, CorelDRAW) |
| `*.png` | Pré-visualização, WhatsApp, Canva |

As cores foram convertidas para CMYK de forma automática. **Peça uma prova de cor à gráfica**: o ardósia e o ocre podem variar de papel para papel.

## Cartão de visita: `out/cartao-de-visita/`
- **Formato:** 90 × 50 mm, frente e verso. Os arquivos medem 96 × 56 mm porque incluem 3 mm de sangria em cada lado.
- **Frente:** símbolo sobre fundo ardósia.
- **Verso:** nome, CRP, WhatsApp, Instagram e site.
- **Sugestão:** couché fosco 300 g com laminação fosca. O verniz localizado só no símbolo da frente fica bonito.

## Blusa: `out/blusa/`
**Bordado.** Mande o SVG ou o PDF para a bordadeira; ela monta a matriz a partir do vetor.
- `bordado-peito-*`: símbolo e nome, com cerca de 9 cm de largura e 2 cm de altura, no peito esquerdo. A linha "Psicóloga clínica & neuropsicóloga" não entra, porque fica pequena demais para linha de bordado.
- `bordado-simbolo-manga-*`: só o símbolo, com 3 cm de altura, para manga, boné ou gola.
- Use `tecido-claro` em blusa branca, bege ou cinza-claro. Use `tecido-escuro` em blusa marinho, preta ou ardósia.
- **Linhas sugeridas:** azul-petróleo escuro e caramelo/cobre. No tecido escuro, off-white e dourado-areia.

**Estampa (silk ou DTF).**
- `estampa-peito-*`: com cerca de 10 cm de largura.
- `estampa-costas-*`: com cerca de 26 cm de largura, centralizada nas costas, uns 8 cm abaixo da gola.
- As estampas têm 2 ou 3 cores chapadas, sem degradê, o que funciona bem em silk.

## Papel timbrado: `out/papel-timbrado/`
- **Formato:** A4, com cabeçalho e rodapé. A margem útil para o texto vai de 45 mm (topo) a 25 mm (base), com 20 mm nas laterais.
- **No Word ou Google Docs:** insira `papel-timbrado-a4.png` como imagem atrás do texto, ocupando a página inteira, ou use o PDF como modelo.
- **Na gráfica:** use o PDF CMYK.

## Instagram: `out/instagram/`
- `perfil-1080.png`: foto de perfil (fundo giz). Há também a versão `-escuro`, com fundo ardósia.
- `modelo-post-1080x1350.svg`: modelo de post no formato retrato. Troque o título no Canva ou no Illustrator.
- `destaque-*.png`: capas para os destaques Terapia, Avaliação, Palestras, Dúvidas e Sobre. O nome de cada destaque é digitado no próprio Instagram.

## Adesivo e crachá
- `out/adesivo/`: adesivo redondo de 50 mm, com 2 mm de sangria. Há uma versão com fundo ardósia e outra com fundo giz. Corte especial redondo.
- `out/cracha/`: crachá de 54 × 86 mm (cartão PVC padrão), com 2 mm de sangria.

## Assinatura de e-mail: `out/assinatura-email/`
1. Abra `assinatura-email.html` no navegador.
2. Selecione tudo (Ctrl+A) e copie.
3. No Gmail, vá em Configurações → Ver todas as configurações → Assinatura e cole.

O símbolo é carregado de `https://www.sabrinaatalibapsicologa.com.br/img/assinatura-email.png`. Por isso, ele só aparece depois que o site for publicado com esse arquivo.

## Para mudar algum texto
Edite `build.py` (os contatos ficam no topo do arquivo) e rode:

```
python3 brand/print/build.py
```

As fontes ficam em `fonts/`: Newsreader e Instrument Sans, ambas com licença SIL Open Font License, que permite uso comercial e em logo.
