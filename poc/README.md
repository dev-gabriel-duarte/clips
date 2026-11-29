# Prova de conceito: vídeo 2D animado por código

Teste da pendência A5 (estilo visual): o trecho "Londres, novembro de 1348" em 2D plano,
sem gerador de vídeo por IA. O personagem é um boneco vetorial animado quadro a quadro,
então ele é sempre o mesmo desenho em todas as cenas.

## Como renderizar

Requer Node com Playwright (Chromium) e ffmpeg.

```bash
node poc/render.cjs poc/londres-1348/scene.html media/teste-londres-1348.mp4
# revisão rápida: só alguns instantes, como PNG
node poc/render.cjs poc/londres-1348/scene.html media/stills --stills 2.5,6.5,10.5
```

## Episódios

- `esparta/`: episódio 001, "Esparta: com o escudo, ou sobre ele" (62 s), no estilo escolhido:
  stickman em tinta sépia sobre papel envelhecido. Roteiro em `../roteiros/001-esparta-termopilas.md`.
  `node poc/render.cjs poc/esparta/scene.html media/001-esparta.mp4`
- `londres-1348/`: primeiro teste de estilo (boneco 2D colorido), mantido como referência.
- `rotulo-seta/`: demonstração de 7,2 s do rótulo com seta (`arrowLabel`), nos dois temas.
  `node poc/render.cjs poc/rotulo-seta/scene.html media/stills --stills 2.8,6.8`

## Estrutura

- `lib/stickman.js`: o elenco em stickman (ângulos de braços e pernas, caminhada, expressões, escudo,
  lança, elmo, capa vermelha do protagonista).
- `lib/paper.js`: papel envelhecido, tinta "tremida" de desenho à mão, etiquetas de época, contadores,
  setas, o rótulo com seta (`arrowLabel`: tema `tinta` para o papel, `contorno` para cenas coloridas)
  e o sistema de legendas (falas viram blocos de até 3 palavras; `*palavra*` sai em ocre).
- `lib/puppet.js`: utilidades de animação e o boneco do teste de Londres.
- `londres-1348/scene.js`: as 5 cenas, a linha do tempo e as legendas (2 a 3 palavras, datas em ocre).
- `render.cjs`: abre a cena no Chromium sem janela, chama `window.renderFrame(t)` por quadro e envia os PNGs ao ffmpeg.
- `../assets/fonts/`: Cinzel e Alegreya Sans (licença OFL, uso comercial permitido; licenças ao lado).

A pasta `media/` fica fora do git.

## Ainda falta

- Narração: o vídeo sai mudo. As legendas estão cronometradas para cerca de 2,8 palavras por segundo
  e serão ajustadas aos tempos reais da voz.
- Trilha e efeitos sonoros licenciados.
