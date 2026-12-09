# Redesenho da interface — desenho aprovado (09/12/2026)

## Intenção

O médico quer a tela mais bonita e mais rápida de usar no plantão. Hoje os cartões são altos, os botões ficam abaixo da dobra e os modos Pediatria e Adulto se parecem demais.

## Abordagens consideradas

1. Cartão compacto com cuidados resumidos em duas linhas.
2. Cartão compacto com cuidados escondidos atrás de um clique.
3. **Lista à esquerda e detalhe à direita (escolhida pelo médico, após ver as prévias).** Lista enxuta com nome, via e dose; um cartão completo por vez; receita à direita.

Paleta: o médico escolheu a escura entre quatro prévias. O visual foi gerado no Superdesign (projeto e rascunhos em `.superdesign/resume.json`) e aprovado pelo médico na prévia clicável.

## O que foi decidido pelo médico

- Organização em lista e detalhe.
- Tema escuro.
- Interface interativa: elementos clicáveis respondem ao cursor.

## Decisões de quem implementa

- Tema escuro único (sem alternância clara). Cor de destaque por modo: Adulto azul, Pediatria verde-água; Ficha usa o azul.
- A mesma organização vale para Pediatria e Adulto. A tela inicial do Adulto ("Todos" sem busca) continua mostrando os botões de categoria.
- Lista: nome, etiqueta de via colorida, resumo da dose (calculada, quando há peso) e marca "✓ na receita". O primeiro item da lista vem escolhido; setas para cima e para baixo trocam o item.
- Detalhe: o cartão atual, reorganizado em dose, bloco "Na unidade" (linha de conduta e botão), bloco "Para casa" (opções e botão de receita), "Cuidados" e fonte. Nenhum texto clínico muda.
- Cabeçalho em uma linha (título, peso, idade, busca, modos) e filtros na segunda.
- Resposta visual em 120–160 ms para cursor, clique e foco do teclado em itens, filtros, botões e campos.
- Em tela estreita (celular), o detalhe abre logo abaixo do item escolhido.
- Correção junto: a idade digitada na Pediatria não aparece mais na receita do Adulto.
- Restrições mantidas: arquivo único, sem dependências, sintaxe ES2015, nada gravado nem enviado.

## Fora deste trabalho

Mudança de doses ou textos clínicos; modo claro; busca por nome comercial; pendências menores listadas no REVISAO.md.
