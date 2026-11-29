# Na Pele da História: guia para sessões do Claude

Canal de vídeos curtos (YouTube Shorts, TikTok, Reels; 9:16, cerca de 60 s) em português do Brasil.
O espectador vive a história em segunda pessoa ("E se você...").
Este arquivo resume as decisões já tomadas, para qualquer sessão (na nuvem ou no computador do dono) continuar do mesmo ponto.

## Decisões tomadas

- **Formato A** (pessoa comum dentro de um evento, com protagonista fixo): 15 dos 20 primeiros vídeos.
  **Formato B** (a vida de uma figura histórica): 5 dos 20, ainda a confirmar.
- **Época:** os 20 primeiros vídeos tratam só do passado. O futuro vira série separada, sempre sinalizado como especulação.
- **Tragédias:** no máximo 4 dos 20, nunca duas seguidas, as antigas primeiro. O narrador é um guia, nunca uma persona de IA
  falando como vítima real. Nada de cena explícita, tom documental, título sem sensacionalismo.
- **Meta:** em 45 dias a partir do 1º vídeo, com pelo menos 20 publicados: 1 vídeo com 10 mil views ou mais em qualquer plataforma;
  mediana de views em 72 h dos vídeos 11 a 20 maior que a dos vídeos 1 a 10; porcentagem média assistida medida em todos.
  Sem resultado, rever o formato.
- **Idioma:** português do Brasil. Inglês só depois, adaptado e revisado por alguém fluente.
- **Nome:** Na Pele da História (@napeledahistoria). Falta confirmar o @ nas três plataformas e a busca no INPI, classe 41.
- **Estilo em produção:** stickman em tinta sépia sobre papel envelhecido, animado por código; o vermelho aparece só no protagonista.
  Um estilo mais detalhado está em avaliação: ver `docs/referencias/born-in-lore-analise-estilo.md` e `poc/mockup-detalhado/`.
- **Voz:** a definir (a do dono ou sintética com licença comercial).

## Regras de conteúdo

- Cada afirmação precisa de 2 fontes independentes, primária quando houver. As fontes ficam no roteiro e na descrição do vídeo.
- Separar fato de dramatização: falas e cenas inventadas são permitidas se plausíveis e não apresentadas como registro histórico.
- Anacronismos já identificados: máscara de bico do médico da peste (século XVII), cruz vermelha nas portas (séculos XVI e XVII),
  lambda (Λ) nos escudos espartanos em 480 a.C.
- Nada de material de terceiros: vídeos, imagens de banco sem licença, música sem licença.
  Referências de outros canais servem só para estudo, nunca como imagem de entrada para geradores.
- Legendas: 2 a 3 palavras por bloco, em maiúsculas, com números e datas em ocre.

## Estrutura

- `roteiros/`: roteiros com cenas e tabela de checagem de fatos.
- `poc/`: renderizador e episódios animados por código (instruções em `poc/README.md`).
- `docs/referencias/`: análises de canais de referência (só texto; quadros e vídeos de terceiros não entram no git).
- `assets/fonts/`: Cinzel e Alegreya Sans, licença OFL.
- `media/` e `data/` ficam fora do git.

## Comandos

```bash
# requer Node e ffmpeg; uma vez por máquina: npm install && npx playwright install chromium
node poc/render.cjs poc/esparta/scene.html media/001-esparta.mp4
node poc/render.cjs poc/esparta/scene.html media/stills --stills 2,10,20   # revisão rápida em PNG
```

## Painel de pendências

Linha do tempo com o status de cada pendência de pré-produção: https://claude.ai/artifact/ErjMj4hbCrK9G4jxHGXRCv
(privado; leia e atualize pela ferramenta de artefatos, coleção `tasks`).
