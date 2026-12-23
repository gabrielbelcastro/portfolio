# Direção

Mantive o que funcionou: nome grande, painel escuro petróleo com dourado, barra lateral fixa, tabela dos 18 projetos à vista e listas sem cartão. Corrigi a causa das imagens cortadas: toda imagem de sistema e de site agora usa `height:auto`, sem `object-fit:cover` e sem altura herdada do atributo. A proporção vem do recorte pedido, então nada perde as laterais.

Os sistemas usam recortes fechados no que interessa, legíveis em 358 px: saldos do Painel, ligação e teclado da URA na Central, preços e extensão no Capturador Azul, emissão e extensão no Capturador Smiles, gráficos do Miles Terminal e prova do no-show nos Serviços da Domus. Central, Capturador Azul e Capturador Smiles vão escurecidos na origem do recorte, com a nota pedida na legenda. Nenhuma tela foi inventada.

A abertura começa no topo, sem centro contra a imagem. O cargo ficou sozinho numa linha, igual ao currículo, e “agentes e IA de voz” virou linha de apoio. O e-mail da barra lateral quebra em duas linhas dentro da barra.

Na Clara, tocador e legenda ocupam a largura toda; embaixo, etapas ficam de um lado e transcrição, tecnologias e nota do outro. A lista de tecnologias virou grade de duas colunas, sem ponto solto.

A tabela ganhou larguras fixas de coluna, com “O que resolve” bem mais larga e nome do projeto podendo quebrar. No celular, o item “Visão geral” some do menu porque a marca já leva ao topo; os outros sete itens cabem em duas linhas. Sites viram linhas com imagem pequena e texto ao lado no celular, para cortar altura sem esconder nome nem legenda.

## O que saiu

- O rótulo “Portfólio” acima do menu.
- O rótulo “Vibe coding com Claude Code”.
- A frase “Software em produção, feito com IA” como título genérico; a ideia ficou na frase concreta sobre construir sozinho o sistema da Domus.
- A palavra “commits” repetida em dourado ao lado do número grande.
- Ícones, pílulas e caixinhas de tecnologia como forma visual; os textos deles ficaram.
- O sinal “·” entre cargo e “agentes e IA de voz”, que virou quebra de linha.
- As imagens inteiras de sistema nesta página, substituídas pelos recortes abaixo.
- Nenhum projeto, número, cargo, data, link, âncora, transcrição ou texto de prova foi cortado.

## Recortes pedidos

- `screenshots/muse-painel.webp`: origem `screenshots/card-painel.webp`, área x=210, y=30, largura=1040, altura=650, sem escurecer.
- `screenshots/muse-central.webp`: origem `screenshots/central-em-ligacao.webp`, área x=250, y=60, largura=1100, altura=688, escurecer.
- `screenshots/muse-capturador-azul.webp`: origem `screenshots/capturador-azul-busca.webp`, área x=760, y=90, largura=1040, altura=650, escurecer.
- `screenshots/muse-capturador-smiles.webp`: origem `screenshots/capturador-smiles-acao.webp`, área x=430, y=40, largura=760, altura=475, escurecer.
- `screenshots/muse-miles-terminal.webp`: origem `screenshots/miles-mt-desempenho-graficos.webp`, área x=230, y=20, largura=1040, altura=650, sem escurecer.
- `screenshots/muse-servicos.webp`: origem `screenshots/card-servicos.webp`, área x=190, y=80, largura=1000, altura=625, sem escurecer.
