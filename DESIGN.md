# Sistema visual da inicial de Gabriel Belcastro

## Identidade e hierarquia

A assinatura é a foto pequena com o nome. O nome por extenso é o único `h1`. O cargo vem imediatamente depois, com a redação do currículo em cada idioma. A disponibilidade precede o nome e a ação primária abre um e-mail.

A peça dominante é a ligação da Clara. Tela, áudio e legenda formam uma unidade. O violeta reaparece no contato e liga a demonstração ao próximo passo do visitante. O dourado, o azul das companhias e as cores dos painéis pertencem às capturas dos produtos.

## Paleta

| Uso | Valor |
|---|---|
| Fundo da página | `#FAFAFA` |
| Títulos, corpo e botão principal | `#191722` |
| Legendas, contexto e metadados | `#595762` |
| Divisórias leves | `#D5D2DA` |
| Links e controles de expansão | `#5134A0` |
| Fundo do áudio e do contato | `#33235C` |
| Texto secundário e botão de reprodução sobre violeta | `#E4DBFF` |
| Disponibilidade | `#236646` |

A disponibilidade tem descrição escrita. Os passos da ligação identificam em texto o que foi medido, produzido e simulado. Em áreas claras, o foco usa um contorno ocre. Sobre violeta, usa amarelo claro.

## Tipografia

Manrope desenha o nome, títulos e números. DM Sans serve à leitura contínua. Ambas têm fallback para a fonte de sistema. O corpo parte de `1rem` com entrelinha de `1.55`. Legendas e datas usam `0.9375rem`. A entrelinha apertada de `.96` é exclusiva do nome em duas linhas. Títulos de seção usam `1.08`. Contagens e durações conservam o formato de cada idioma ou do relógio.

## Grade e ritmo

O conteúdo fica centralizado em até `91rem`, incluindo margens internas fluidas. A abertura tem duas colunas e alinha o nome ao conjunto da demonstração. A seleção visual usa duas larguras diferentes. Um pequeno deslocamento no segundo projeto marca a passagem de um exemplo ao outro. Na experiência e no método, o título ocupa a coluna mais curta, deixando uma medida confortável para a leitura.

As seções principais guardam de `3.5rem` a `7rem` entre si. Dentro de uma seção, legenda e imagem ficam próximas. Divisórias de um pixel delimitam capítulos e entradas do índice. Abaixo de `45rem`, a composição segue a ordem do HTML em uma coluna. No topo móvel ficam assinatura, acesso aos projetos e idiomas. O contato direto permanece na apresentação.

## Componentes

- **Abertura.** Uma ação primária de e-mail e um link para LinkedIn. A foto de 160 px permanece pequena.
- **Ligação.** Imagem real com recorte no celular, legenda visível, onda derivada da gravação, botão com nome acessível e posição ajustável por teclado. O áudio nativo atende à versão sem JavaScript. O link abaixo leva à transcrição e às condições do teste.
- **Projetos selecionados.** Duas capturas com fundo discreto, nome clicável e uma frase que explica o trabalho poupado ou a decisão apoiada pela tela.
- **Índice.** Uma expansão nativa contém os 18 projetos em HTML. Cada entrada preserva finalidade, repositório, linguagem e destino quando disponível. Os números de produção, commits e pull requests trazem sua unidade e seu contexto.
- **Sites.** Miniatura integral, nome e finalidade. Destinos fora do ar recebem descrição de estado.
- **Contato.** E-mail visível e selecionável, link `mailto:`, ação de cópia com confirmação e perfis públicos.
- **Idioma.** Inglês no HTML. `data-pt` só em elementos de texto. A troca também atualiza título, idioma do documento, alternativas das imagens e nomes dos controles. O armazenamento usa a chave existente `lang`.

## Continuidade

Ao acrescentar projetos, escolha a tela pelo que ela permite entender. Preserve as âncoras públicas mesmo se o título visível mudar. A qualificação de uma demonstração deve viajar com ela em qualquer nova composição. Este sistema descreve a inicial entregue nesta rodada. A aplicação às páginas internas depende da aprovação visual.
