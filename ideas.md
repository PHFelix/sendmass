# Direção de design — SendFlow Eventos

## Três caminhos visuais

### 1. Afterglow Signal

**Introdução breve:** Uma experiência noturna de evento ao vivo, com laranja solar, rosa elétrico e azul-cobalto iluminando um fundo carvão. A sensação é de energia depois que a palestra acaba e começa a conversa que realmente move o próximo evento.

**Probabilidade:** 0,07

### 2. Ticket de Artista

**Introdução breve:** Um visual inspirado em credenciais, mapas de palco e bilhetes de entrada, com blocos impressos, verde-limão e azul petróleo. Tem cara de bastidor organizado, com energia gráfica e menos glamour.

**Probabilidade:** 0,03

### 3. Palco Editorial

**Introdução breve:** Uma estética de revista cultural para eventos, baseada em fotografia em preto e branco com tipografia vermelha e amarelo queimado. É mais madura, contemplativa e focada em curadoria.

**Probabilidade:** 0,09

## Direção escolhida — Afterglow Signal

### Movimento de design

**Kinetic editorial club poster.** A página mistura o recorte limpo de um editorial de alta moda com o ritmo de uma agenda de festival. O objetivo é parecer uma história viva de evento, não uma página de software com blocos empilhados.

### Princípios centrais

1. **Energia com função:** toda cor, movimento e textura precisa conduzir o olhar para a história de presença, contexto e continuidade do evento.
2. **Contraste controlado:** fundos escuros sustentam fotos e vídeo; textos sempre ficam em painéis sólidos de cores vivas para não perder legibilidade.
3. **Assimetria intencional:** grid editorial deslocado, títulos grandes cortando colunas e carrossel passando além da borda para sugerir que a jornada continua.
4. **Prova visual de situações reais:** fotos mostram o momento de cada dor ou ganho, sem imagens genéricas de “pessoas felizes olhando notebook”.

### Filosofia de cor

O **carvão grafite** segura a experiência e remete ao auditório antes da luz abrir. O **laranja solar** é a cor da presença e da ação no momento certo. O **rosa elétrico** representa o burburinho do evento e a conversa em movimento. O **azul-cobalto** dá profundidade, tecnologia e confiança; o **creme quente** serve de pausa editorial. A cor assinatura é o **laranja solar #FF5A1F**: vivo, memorável e usado para decisões, CTAs e sinais de presença.

### Paradigma de layout

A página funciona como uma sequência de cenas, não como uma grade centralizada. A hero ocupa a tela inteira em uma composição assimétrica; a segunda seção sai da margem e vira um trilho de histórias que atravessa a viewport; as informações de produto aparecem como legendas de produção e não como cartões uniformes. A página alterna entre áreas cheias, respiros gráficos e blocos de mensagem.

### Elementos de assinatura

1. **Cursor orbital:** um ponto laranja e um aro fino acompanham o mouse com atraso suave e se expandem em links importantes.
2. **Faixa de pulso:** uma linha de status com palavras que deslizam continuamente, como programação de festival.
3. **Selos de momento:** círculos, tickets e carimbos de “antes / durante / depois” usados para marcar o estágio da jornada de evento.

### Filosofia de interação

O movimento responde a curiosidade, não a enfeite. O cursor dá sensação de ferramenta de direção criativa; o scroll revela texto em blocos curtos; o carrossel avança continuamente, com pausa ao hover e controle por teclado. O CTA recebe microfeedback imediato, sem pop-ups ou falsas promessas.

### Animação

Usar entrada com `opacity` e `transform` em 500–700ms, parallax discreto na mídia da hero, texto de marquee em velocidade constante e cursor customizado apenas em dispositivos com ponteiro fino. Respeitar `prefers-reduced-motion`: substituir transições por estados estáticos, pausar marquee e ocultar cursor personalizado. Não animar altura, largura, margem ou propriedades que causam layout shift.

### Sistema tipográfico

**DM Sans** é a fonte de interface e corpo: direta, legível e contemporânea. **DM Serif Display** entra nos títulos longos e frases de impacto, criando contraste editorial. Títulos de hero usam 700–900, corpo entre 400–500 e metadados em caixa alta com tracking amplo.

### Essência de marca

**O SendFlow transforma o “depois” do evento em uma conversa organizada que mantém o participante por perto e o time no controle.**

Personalidade: **vivo, preciso, provocador.**

### Voz da marca

Headlines são curtas, faladas como quem conhece a correria do evento. CTAs convidam para ver a operação, não prometem milagre. Microcopy transforma situações de bastidor em frases reconhecíveis.

Exemplos:

> “O evento acabou. A conversa boa não precisa acabar junto.”

> “Quando 300 pessoas dizem ‘vou’, alguém precisa saber quem realmente vem.”

### Wordmark e logo

Marca principal em caixa baixa: **sendflow** em DM Sans Black, com o ponto do `i` substituído por uma pequena esfera laranja em movimento. O logotipo de apoio usa uma seta fluida em rosa elétrico atravessando um ticket azul-cobalto, simbolizando passagem de presença para relacionamento. Não usar símbolo de balão de conversa genérico.

### Cor de marca

**Laranja Solar — #FF5A1F**.

## Decisões de estilo

- Usar fotos ou vídeo de eventos em cenas reais: fila de credenciamento, plateia, equipe no rádio, networking e pós-evento; cada mídia deve comprovar a frase ao lado.
- Nunca colocar texto diretamente sobre imagem ou vídeo. Todo texto principal fica em uma superfície sólida de carvão, creme, laranja ou azul-cobalto.
- A hero deve parecer uma cena de evento em movimento, mas a copy precisa continuar legível sem depender da imagem.
- A seção 2 usa um carrossel horizontal contínuo que mostra uma dor, sua cena e a consequência operacional em cada item.
- O único nome dominante na interface é **SendFlow**; CTAs, microcopy e assinatura não alternam para “Sendi”.
- O wordmark `sendflow` usa a esfera laranja como sinal de marca recorrente, acompanhada pelo símbolo de fluxo/ticket em tamanho visível.
- O laranja solar é reservado para presença, decisão e ação; rosa elétrico e azul-cobalto sustentam a atmosfera e o ritmo editorial.
