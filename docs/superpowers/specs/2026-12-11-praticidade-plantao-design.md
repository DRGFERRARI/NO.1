# Praticidade no plantão — desenho aprovado (11/12/2026)

## Intenção

O médico usa o aplicativo no PC da Santa Casa (monitor comum, mouse sem rolagem lateral) e cola os textos no Wareline, o sistema do hospital. Ele quer menos atrito no que já existe, as lacunas de conteúdo preenchidas, escalas de uso diário, um nome e um ícone.

## O que o médico decidiu

- Entram agora as pendências registradas e os itens sugeridos pelos revisores; salbutamol e ipratrópio na alta fizeram falta no plantão.
- A impressão sai: a receita é sempre copiada e colada no Wareline.
- Saem do texto da receita todos os avisos de receituário (controle especial, notificação B), como já saiu o dos antibióticos: o Wareline gera o receituário especial.
- Antimicrobiano e opioide não vão na mesma receita; num caso com ibuprofeno, amoxicilina e tramadol, são dois receituários.
- Escalas e escores comuns na urgência (Glasgow, estratificações de risco).
- As classes do topo não podem depender de rolagem lateral.
- Opção de tema claro: o escuro fica ilegível no monitor do hospital.
- Ordem: (1) o que atrapalha hoje; (2) medicamentos que faltam e escalas; (3) nome e ícone. Cada entrega é publicada com aval próprio.

## Abordagens consideradas

- **Classes no topo:** todas visíveis em linhas (escolhida); menu suspenso de classes (dois cliques, nada à vista); setas nas pontas da fileira (continua escondendo classes).
- **Receita:** partes com um botão de copiar cada (escolhida, pela resposta do médico sobre o Wareline); texto único sem cabeçalhos (obrigaria a recortar à mão).
- **Escalas:** aba própria com envio da linha para a Ficha (escolhida); escalas dentro da Ficha (ficam escondidas para quem só quer a pontuação); cartões no meio dos medicamentos (misturam coisas diferentes).
- **Tema:** segue o computador, com botão para trocar (escolhida); só claro; só escuro.

## Entrega 1 — o que atrapalha hoje

- **Tema claro e escuro.** O padrão segue o tema do computador; um botão no topo troca e a escolha fica lembrada no navegador (só a preferência de tema; nenhum dado de paciente).
- **Classes sem rolagem lateral** no computador: quebram em linhas. No celular a fileira continua rolando com o dedo.
- **Receita em partes,** cada uma com título na tela e botão "Copiar": "Receita" (comuns e antimicrobianos juntos, RDC 471/2021, art. 8º), "Controle especial" (tramadol, codeína, haloperidol) e uma parte por benzodiazepínico. O texto copiado não traz aviso nenhum. O botão "Imprimir" sai.
- **Novo paciente:** um botão limpa peso, idade, busca, receita, ficha e escolhas de apresentação, mantendo modo, grupo e tema. Pede confirmação quando há texto digitado na ficha ou item na receita.
- **Busca por nome comercial,** com as marcas conferidas por revisor independente; a busca aceita vários termos e casa indicação pelo início da palavra.
- **Pendências menores** do REVISAO.md: aviso de peso com o limite certo; doses de intubação arredondadas sem passar do máximo do cartão; textos que se contradiziam (enema, salina a 3%, alteplase); aviso quando a busca da Ficha tem mais resultados; foco do teclado ao trocar de classe; duração pediátrica que zerava ao mexer no adulto.

## Entrega 2 — conteúdo clínico

- **Medicamentos que faltam,** conferidos em bula como os demais: salbutamol e ipratrópio na alta, colírios e gota otológica da RENAME, enoxaparina profilática, tenecteplase em meia dose, fenitoína de manutenção, colírio anestésico e fluoresceína, pantoprazol em infusão.
- **Aba "Escalas":** marcar itens, ver pontuação e interpretação, enviar a linha para a Ficha. Lista inicial: Glasgow (com pupilas), NIHSS, ABCD2, regra canadense de TC; HEART, TIMI, Killip, CHA2DS2-VASc, HAS-BLED; Wells para TEP e para TVP, PERC; CURB-65, qSOFA, Centor/McIsaac; Alvarado, Glasgow-Blatchford; depuração de creatinina; classificação de risco da dengue; regras de Ottawa, Parkland; Glasgow pediátrico, PECARN; CIWA-Ar. Cada escala é conferida na fonte original.

## Entrega 3 — nome e ícone

A definir com o médico depois das duas primeiras entregas.

## Restrições

Arquivo único, sem dependências, sintaxe ES2015; nada de paciente gravado ou enviado; nenhuma dose muda sem conferência em fonte; publicação só com aval do médico.
