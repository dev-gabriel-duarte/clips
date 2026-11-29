# Análise de estilo — quadros de referência (Born in Lore)

Uso: referência de estilo para o "Na Pele da História". Nada aqui deve ser copiado; o vídeo trata
da história de Doom (marca de terceiros), então personagens, logotipos e cenários são de outros donos.

## 0. Antes de tudo: o que é este material

| Item | Valor |
|---|---|
| Arquivos | 657 JPG, `frame_001.jpg` … `frame_657.jpg` (3 dígitos, sem falhas) |
| Resolução | 640 × 360 — **horizontal 16:9**, não vertical |
| Formato do vídeo | vídeo longo com capítulos ("Chapter III — Hell on Earth", "Chapter VIII — The Sarcophagus", "Chapter IX — Your Creator") |
| Intervalo entre quadros | não informado; há um corte a cada ~7 quadros e a câmera anda muito de um quadro para o outro, o que indica **cerca de 1 quadro por segundo** (estimativa, não confirmada) |
| Amostra analisada | 22 quadros (1 a cada 30) em `mosaicos/mosaico_01.jpg` e `mosaico_02.jpg`, mais dois trechos seguidos (181–196 e 421–436) e um recorte ampliado do quadro 001 |

Consequência para o canal: os enquadramentos foram pensados para tela larga. Para 9:16 será preciso
recompor (personagem centralizado, mais céu/chão, rótulos empilhados na vertical).

## 1. Construção dos personagens

- **Técnica de base:** os personagens parecem **modelos 3D com shader de desenho (toon/cel shading)**
  e textura pintada à mão. O mesmo rosto e a mesma armadura aparecem idênticos em 001 e 631 e em
  ângulos diferentes (184–191), o que é típico de modelo 3D e não de ilustração refeita a cada plano.
- **Proporções:**
  - herói blindado: ~7 cabeças, ombros e antebraços exagerados (largura do ombro ≈ 3 cabeças), cintura estreita, pernas curtas em relação ao tronco;
  - personagens humanos sem armadura (a comandante em 421–425): ~7,5 cabeças, mais realistas;
  - uma exceção estilizada: a criança de costas em 031, quase chibi (~3 cabeças, cabeça grande e redonda);
  - multidões: o mesmo modelo repetido em fileiras (423–425, 434–436).
- **Cabeça/rosto:** rosto masculino anguloso, maxilar quadrado, sobrancelha baixa. Os detalhes são
  feitos com **linhas desenhadas na textura** (olheiras, barba por fazer, linha do nariz), em estilo
  de HQ ocidental, não de anime. O capacete esconde o rosto na maioria das cenas.
- **Corpo:** volumes simples e grandes (placas de armadura, cinturões, bolsas). Poucos detalhes
  pequenos; a leitura vem da silhueta.
- **Mãos:** quase sempre de luva, grossas e "em bloco", segurando arma ou em pose neutra. Dedos
  separados só em close (451). Gestos são raros.
- **Ângulos:** predominam **3/4** (001, 421, 631) e **de costas** (031, 184–189, 211, 241). Frente
  pura aparece em planos de impacto (194–195, 391). Perfil puro quase não aparece (422 é 3/4 perto de perfil).
- **Poses:** pose fixa por plano. O personagem quase não se move; quem se move é a câmera (ver item 5).

## 2. Contorno e sombreamento

- **Contorno:** marrom-escuro/quase preto (≈ `#1E1712`), nunca preto puro em áreas claras.
  - Na resolução de 640 px: **~2–3 px na silhueta externa** e **~1 px nas linhas internas** (dobras, placas, rosto).
  - Cenários têm contorno mais fino ou nenhum: muitas vezes a forma é separada só pela cor.
- **Sombreamento:** cel shading de **2 a 3 tons por material** (base, sombra dura, às vezes um
  realce), com bordas duras. Há leve gradiente só nas transições grandes e na luz ambiente.
- **De onde vem a luz:**
  - interiores: **uma fonte lateral forte** (janela ou fogo) com contraluz e brilho (bloom) — 001, 631, 541;
  - cenas no inferno: luz alaranjada de baixo e de trás (lava);
  - dia na Terra: luz difusa de cima, sombras quase ausentes;
  - noite: luz fria azul de cima e luz quente pontual da fogueira (428–431).
- **Efeitos de câmera:** profundidade de campo (fundo borrado em 571), brilho, vinheta escura nas bordas. São efeitos de render ou de pós-produção, não de desenho.

## 3. Paleta por tipo de cena

| Tipo de cena | Quadros | Cores dominantes (aprox.) | Observação |
|---|---|---|---|
| Ação / inferno | 181, 211, 331, 361, 432, 601 | laranja `#D9621E`, vermelho-ferrugem `#8E2A12`, amarelo-lava `#F5B53A`, sombras marrom `#3A1A0E` | quase monocromático quente, alta saturação |
| Dia (Terra, campo) | 151, 184–193 | céu `#9EC6E6`, verde-grama `#8FAF62`, arbustos `#4E7A3E`, nuvens brancas chapadas | tons pastel, baixo contraste |
| Noite | 031, 301, 421–436 | azul-petróleo `#1F2E3A`, cinza-azulado `#4A5A66`, acentos quentes de fogo/estandartes `#C9472E` | contraste frio × quente |
| Lembrança / pausa / pôr do sol | 194–195, 631 | gradiente pêssego-rosado `#E8B48A` → lilás, verde dessaturado | luz baixa e quente, tom nostálgico |
| Divino / "criador" | 391, 541, 571 | creme `#F3E9D6`, branco, dourado `#E2A93B` | alto brilho, halo circular |
| Documentos / arquivo | 061, 121 | fundo laranja `#E07A2B`, papel creme `#F4EEDC`, tinta escura | objetos sobre mesa em perspectiva |
| Cartões de capítulo | 196, 426–427, 511 | preto `#0A0706`, título creme `#F1E4CC` | fundo chapado, sem ilustração |

## 4. Enquadramentos e número de personagens

- **Plano aberto / geral (o mais comum):** cerca de metade da amostra (151, 181, 211, 301, 601, 184–193, 428–436). Personagem pequeno na paisagem.
- **Plano médio / americano:** 001, 421, 631, 194 — usado para apresentar personagem.
- **Close / detalhe (insert):** documentos (061, 121), lápide com marcas de contagem (432), contra-plongée do tronco (541), detalhe de objeto na mão (571).
- **Silhueta:** criatura preta (391), revoada (601), figura dentro do fogo (182).
- **Câmera de costas, seguindo o personagem:** 031, 211, 241, 184–189. Combina bem com o "você" do canal.
- **Personagens por cena:** quase sempre **1**; **2** quando há confronto ou apresentação (421); multidões são cenário repetido, não personagens que agem.

## 5. Recursos gráficos na tela

- **Rótulo com seta:** nome em **caixa-alta, branco, letra de mão grossa** com sombra escura,
  ligado ao alvo por uma **seta curva branca fina** (DAISY 151, SERRAT 331, THE DREADNOUGHT 301,
  KHAN MAYKR 391, COMMANDER THIRA 421, THE DEAG PRIESTS 436). Aparece no plano em que a coisa
  é apresentada e some no plano seguinte (421 → 422).
- **Etiqueta de fonte:** pílula escura pequena no canto inferior esquerdo ("THE ULTIMATE DOOM (1995)", "DOOM ETERNAL (2020) codex") — diz de qual jogo/fonte vem a informação.
- **Marca d'água:** logo vermelho + @handle, discreto, no canto inferior direito ou no alto ao centro.
- **Cartões de capítulo:** fundo preto, "CHAPTER IX" em versalete pequeno e espaçado, título em letra gótica/serifada creme, handle embaixo.
- **Objetos-documento (o equivalente às polaroides):** ficha com foto presa por clipe e plaqueta de identificação (061), relatório de incidente com assinatura e carimbo (121). O texto é legível e coerente.
- **Contador:** não há contador em interface. A contagem aparece dentro da cena, como marcas de contagem numa lápide (432).
- **Painel de chamada (CTA):** cartão escuro com caixas de seleção ("Become a channel member / Like / Subscribe") sobre a cena desfocada (271).
- **Legendas:** **nenhuma legenda queimada** na amostra.
- **Texto no cenário:** estandartes "RIP AND TEAR" com o logo do canal (423–425).

## 6. Movimento entre quadros seguidos

Medição feita com o filtro de mudança de cena do ffmpeg nos 657 quadros (0 = idêntico, 1 = imagem totalmente diferente):

| Faixa | Quadros | % |
|---|---|---|
| Quase parado (< 0,005) | 56 | 9% |
| Mudança leve (0,005–0,05) | 214 | 33% |
| Mudança média (0,05–0,3) | 292 | 44% |
| Corte (≥ 0,3) | 95 | 14% |

Mediana 0,075. Como os quadros parecem estar ~1 s afastados, isso **não** mede a fluidez da animação. O que dá para ver:

- **Câmera sempre em movimento lento** (afastamento e giro em 184–191, avanço em 434–436). É a principal fonte de "vida".
- **Personagens em pose segurada**: quase não mudam entre 428–431 ou 194–195 (animação limitada).
- **Efeitos animados por cima**: o fogo muda a cada quadro (182–183, 428–431).
- **Ritmo de montagem**: um corte a cada ~7 quadros, ou seja, plano médio de ~5–8 s (se a extração for 1 quadro/s).

## 7. Ilustrador × IA (com grau de certeza)

| Elemento | Avaliação | Certeza |
|---|---|---|
| Cenários e personagens | **Pipeline 3D com toon shader** (estilo Blender/Unity): geometria consistente entre ângulos, perspectiva correta, multidões instanciadas, profundidade de campo | alta (~85%) |
| Texturas dos rostos e armaduras | **pintadas por artista** (linhas de HQ coerentes, iguais em 001 e 631) | média (~65%); não dá para descartar ajuda de IA na criação da textura |
| Rótulos, setas, etiquetas, cartões de capítulo, CTA | **feitos em editor de vídeo/motion** por pessoa (tipografia consistente, posicionamento intencional) | alta (~90%) |
| Documentos (ficha, relatório) | **design manual**: texto legível e coerente, o que IA de imagem costuma errar | alta (~80%) |
| Fogo | sprite 2D animado quadro a quadro (biblioteca de efeitos) | média (~70%) |
| Prédio cinza (091) | parece **foto ou render fotorrealista com filtro**, fora do estilo do resto; pode ser banco de imagem ou IA | baixa (~50%) |
| Uso geral de IA generativa | **nenhum sinal claro** (mãos derretidas, texto embaralhado, rosto que muda entre planos) nesta resolução | média (~70%) |

## 8. O que dá para reproduzir

### Em código (SVG + animação CSS/JS, ou SVG renderizado em vídeo)

- Rótulos em caixa-alta com seta curva branca (path com curva Bézier + ponta) e entrada animada.
- Etiqueta de fonte em pílula, marca d'água, cartões de capítulo (fundo chapado + tipografia).
- Painéis de CTA, caixas de seleção, barras e contadores.
- Documentos/fichas/"polaroides": moldura, papel, carimbo, clipe e texto. A foto dentro deles é outra questão (ver a lista seguinte).
- Fundos de camadas chapadas: céu em gradiente, nuvens planas, linha de arbustos, silhuetas de cidade, morros e pontas, lava em faixas.
- Silhuetas pretas (criaturas, revoadas, multidão ao longe como formas repetidas).
- Paletas por tipo de cena, vinheta, brilho radial, halo circular, "luz de janela" com gradiente.
- Câmera 2.5D: paralaxe entre camadas, zoom lento, giro leve. Substitui bem o movimento de câmera 3D em 9:16.
- Fogo estilizado (formas que se deformam e piscam), poeira e partículas simples.
- Personagens **muito simplificados** (estilo da criança em 031: cabeça redonda, corpo em bloco, de costas), com contorno de 2–3 px e sombra de 2 tons.
- Contagem diegética (marcas de contagem, calendário riscado).

### Exige ilustrador, gerador de imagem ou modelagem 3D

- Personagens detalhados com **mesmo rosto e mesmo figurino em vários ângulos** (frente, 3/4, costas) e roupas de época — o coração do "Na Pele da História".
- Rostos com expressão e linhas de textura no estilo HQ.
- Mãos segurando objetos, interação entre personagens.
- Movimento de câmera **em perspectiva real** por dentro de ambientes (corredor em 241, multidão em 423, arco em 434).
- Arquitetura detalhada (arcos com relevo, castelos, interiores com mobília).
- Criaturas e animais com volume (dragão em 361, coelho em 151).
- Luz volumétrica, profundidade de campo real e brilho de contraluz convincente.
- A foto/retrato dentro das fichas e polaroides.
