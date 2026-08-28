# sendmass — landing page para eventos

Landing page premium para produtores e organizadores de eventos brasileiros. A experiência foi desenhada para comunicar uma dor concreta do pós-evento: saber quem compareceu, quem demonstrou interesse e com quem a equipe deve falar primeiro.

A página apresenta uma hero fotográfica em tela cheia, sequência automática de cenas, CTA direto para WhatsApp, trilho de funcionalidades, carrossel horizontal de situações da operação e uma narrativa editorial que sincroniza capítulos e imagens durante a rolagem.

## Stack

- React 19
- TypeScript
- Vite
- Wouter
- CSS responsivo com foco mobile-first
- Vite + esbuild para build de produção

## Executar localmente

```bash
pnpm install
pnpm run dev
```

O projeto também possui os comandos de verificação abaixo:

```bash
pnpm run check
pnpm run build
```

## Estrutura principal

- `client/src/pages/Home.tsx`: conteúdo, estrutura e interações da landing.
- `client/src/index.css`: identidade visual, responsividade e animações.
- `client/index.html`: shell HTML e metadados da página.
- `docs/`: decisões de copy, persona, narrativa e mapa de mídia.

As imagens da experiência são referenciadas pelo storage da aplicação, evitando manter arquivos pesados dentro do repositório.

## Preview

A versão publicada pode ser visualizada em [sendflowev-hjv6orgk.manus.space](https://sendflowev-hjv6orgk.manus.space).

## Observações

O projeto foi construído como uma landing page frontend. O CTA utiliza uma conversa pré-preenchida no WhatsApp para reduzir fricção e levar o produtor diretamente ao contato comercial.
