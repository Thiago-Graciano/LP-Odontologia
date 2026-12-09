# Lumi — odontologia

Landing page conceitual de portfólio, desenhada no Figma e feita em React + TypeScript + Vite, com animações de scroll em GSAP.

A foto do sorriso começa como uma cápsula dentro do título e cresce até a tela inteira (clip-path inset). Tem simulador de clareamento antes e depois, assinatura que se desenha e agendamento que vira mensagem no WhatsApp.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
npm run lint
npm test
```

## Onde mexer

- **Textos, preços, contato e imagens:** `src/content.ts`. Quase toda alteração começa e termina nesse arquivo.
- **Número do WhatsApp:** `brand.whatsapp` em `src/content.ts` (só dígitos, com DDI e DDD, ex.: `5543999999999`).
- **Cores e fontes:** variáveis no topo de `src/styles/global.css`.
- **Seções:** `src/sections/`, uma por arquivo, cada uma com seu CSS Module ao lado.
- **Animações:** ficam dentro do `useGSAP` de cada seção. As curvas de easing e o registro dos plugins estão em `src/lib/motion.ts`.
- **Simulador de clareamento:** usa `sorriso-antes.webp` (dentes amarelados) e `sorriso-dentes-claros.webp` (só os dentes, fundo transparente). As duas imagens saem de `sorriso.webp` com `python3 tools/gerar_clareamento.py`. Para trocar a foto, ajuste a caixa `BOCA` no script.
- **Assinatura da dentista:** `src/signatures.ts` é gerado por `tools/gerar_assinaturas.py`. Para outro nome, mude `NOMES` e rode de novo. Precisa de `pip install Hershey-Fonts`.
- **Foto do hero:** `heroPhoto` em `src/content.ts`. `focus` e `mouth` dizem onde fica a boca, para a cápsula do título mostrar o sorriso.

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: Workers & Pages → Create → Pages → Connect to Git e escolha este repositório.
2. Build command: `npm run build` · Build output directory: `dist`.
3. A versão do Node vem do arquivo `.node-version`. O arquivo `public/_headers` deixa os arquivos com hash em cache por um ano.

## Acessibilidade

Com `prefers-reduced-motion` ativado, nenhuma animação de scroll roda e as seções animadas viram blocos normais, com o mesmo conteúdo.
