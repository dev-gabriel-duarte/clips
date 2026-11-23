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

## Estrutura

- `lib/puppet.js`: o protagonista (cachecol vermelho, expressões, piscadas, braços) e utilidades de animação.
- `londres-1348/scene.js`: as 5 cenas, a linha do tempo e as legendas (2 a 3 palavras, datas em ocre).
- `render.cjs`: abre a cena no Chromium sem janela, chama `window.renderFrame(t)` por quadro e envia os PNGs ao ffmpeg.
- `../assets/fonts/`: Cinzel e Alegreya Sans (licença OFL, uso comercial permitido; licenças ao lado).

A pasta `media/` fica fora do git.

## Ainda falta

- Narração: o vídeo sai mudo. As legendas estão cronometradas para cerca de 2,8 palavras por segundo
  e serão ajustadas aos tempos reais da voz.
- Trilha e efeitos sonoros licenciados.
