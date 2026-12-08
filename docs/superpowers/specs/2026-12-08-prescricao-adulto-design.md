# Prescrição de adulto no pronto-socorro — desenho

Data: 08/12/2026. Projeto: calculadora de doses e ficha de atendimento (`index.html`).

## Intenção

O médico usa o aplicativo no plantão para duas coisas: prescrever na dose certa e redigir a ficha de atendimento. Hoje o modo Adulto só mostra drogas de emergência, sem poder marcá-las, e a conduta da ficha é texto livre. O pedido é cobrir os medicamentos de uso corrente no pronto-socorro adulto, em todas as vias, e permitir marcá-los para que a conduta da ficha e a receita de alta saiam prontas, sem redigir dose à mão.

## Metas

1. O modo Adulto passa a ter os medicamentos de rotina do pronto-socorro, além das drogas de emergência, com as apresentações disponíveis no Brasil.
2. Cada medicamento usável na unidade gera uma linha de prescrição pronta para a conduta, no estilo combinado.
3. Cada medicamento usável em casa gera uma linha para a receita de alta.
4. A conduta da ficha vira uma lista numerada, montada por cliques, no formato que o médico já usa.
5. Doses, posologias, apresentações e indicações conferidas em fonte, com registro do que não pôde ser confirmado.

## Fora do escopo

- Identificação do paciente, cabeçalho ou layout oficial de receituário.
- Gravar dados ou enviá-los a qualquer serviço.
- Verificador de interações medicamentosas.
- Botão "+ Conduta" nos medicamentos da aba Pediatria (fica para depois).
- Inteligência artificial dentro da página.

## O que tornaria o resultado um fracasso

- Dose não conferida apresentada como conferida.
- Itens entrando na conduta ou na receita sem o médico ter clicado.
- As drogas de emergência ficarem mais difíceis de achar por causa da lista nova.
- A página ficar lenta ou deixar de abrir no computador do hospital.

## Restrições

- Um único arquivo `index.html`, sem dependências, que funcione também aberto como arquivo local.
- Navegadores antigos: evitar recursos recentes de JavaScript e CSS.
- A página é pública: não pode conter nem guardar dado de paciente.

## Abordagens consideradas

| Abordagem | Como seria | Por que sim ou não |
|---|---|---|
| **A. Ampliar o modo Adulto** (escolhida) | Categorias novas ao lado das de emergência; botões "+ Conduta" e "+ Receita" em cada cartão; busca de medicamento dentro da aba Ficha | Um lugar só para cada medicamento; reaproveita cartões, seletor de apresentação e painel de receita |
| B. Quarta aba "Prescrição" | Lista separada só de medicamentos de rotina | Duplicaria medicamentos que já estão no modo Adulto (dipirona, ondansetrona, corticoides) |
| C. Lista dentro da aba Ficha | Todos os medicamentos embutidos no formulário | Deixaria a ficha pesada e sem os cartões de dose |

O médico aprovou a abordagem A na conversa.

## Decisões do médico

- A conduta da ficha contém **só o que é feito na unidade**. A receita de alta é um documento à parte e aparece na conduta apenas como a linha "RECEITA DOMICILIAR".
- Formato da conduta, em lista numerada:

```
CONDUTA:
1. ANAMNESE + EXAME FÍSICO
2. CETOPROFENO 100 MG (1 AMP) IM
3. DEXAMETASONA 10 MG (1 FR-AMP) IM
4. RAIO X DE TÓRAX
5. HEMOGRAMA + URINA 1
CONCLUSÃO: ANALGESIA + RX + LABORATORIAIS + REAVALIAÇÃO APÓS MEDIDAS
```

```
CONDUTA:
1. ANAMNESE + EXAME FÍSICO
2. DIPIRONA 1 G (1 AMP) + AD 20 ML EV EM BÓLUS
3. RECEITA DOMICILIAR
4. ORIENTO SOBRE SINAIS DE ALARME E RETORNO S/N
CONCLUSÃO: ALTA
```

- Linha de medicamento no **estilo B**: nome genérico, dose, ampolas entre parênteses, diluição e via. Em maiúsculas.

## Decisões minhas (o médico pode corrigir)

1. **Entrega em duas fases, as duas neste plano.** Fase 1: o mecanismo (conduta em lista, busca na ficha, botões nos cartões, receita no modo Adulto), os exames e medidas, e as linhas de prescrição só dos itens de emergência cujo cartão já conferido traz dose fixa, via e preparo. Fase 2: os medicamentos novos e as demais linhas, depois da conferência. Cada fase é publicada com o aval do médico.
2. **Onde se marca.** Na aba Ficha, um campo "adicionar medicamento" busca em todos os medicamentos de adulto e acrescenta a linha com um clique. O botão "+ Conduta" nos cartões do modo Adulto faz o mesmo.
3. **Conduta editável.** A lista é um campo de texto em que cada linha é um item; a numeração é aplicada na ficha final. Reordenar ou corrigir é editar o texto.
4. **Exames e medidas.** Botões rápidos para os mais pedidos: raio X de tórax, raio X (outro), hemograma, urina 1, eletrólitos e função renal, ECG, glicemia capilar, tomografia, ultrassom, troponina, hidratação venosa, oxigênio, observação. Mais uma linha livre.
5. **Linhas padrão e conclusão.** Botões para "RECEITA DOMICILIAR" e "ORIENTO SOBRE SINAIS DE ALARME E RETORNO S/N". Conclusão em campo livre, com atalhos: ALTA, REAVALIAÇÃO APÓS MEDIDAS, INTERNAÇÃO, TRANSFERÊNCIA, OBSERVAÇÃO.
6. **Receita de alta no modo Adulto.** O painel de receita, hoje escondido nesse modo, passa a aparecer. Medicamentos de receituário próprio (antimicrobianos e controlados) saem em blocos separados, com o aviso de qual receituário usar.
7. **Linhas que dependem do peso.** Nos poucos medicamentos de adulto com dose por kg, a linha usa o peso digitado; sem peso, o botão fica desabilitado.
8. **Diluição padrão na linha.** Quando a prática usual é diluir (por exemplo, dipirona em 20 mL de AD), a linha já traz a diluição.
9. **Várias linhas prontas por medicamento.** Cada medicamento tem uma lista de linhas, uma para cada combinação usual de dose, via e apresentação (por exemplo, tramadol 50 mg e 100 mg; dipirona EV e IM). A primeira é a padrão. Na busca da Ficha, cada linha aparece como uma opção; no cartão, um seletor escolhe a linha antes do botão. O mesmo vale para a receita quando a dose ou a duração muda com a indicação.
10. **Infusões contínuas.** A linha é montada com o preparo do cartão e a vazão calculada a partir da "dose desejada"; sem dose digitada, sai com a vazão em branco para preencher.
11. **Toda linha de conduta é conferida.** Diluente, volume, velocidade e via de cada linha passam pela mesma revisão das doses, inclusive nos itens de emergência. Linha sem fonte para algum desses dados não entra, ou entra com o trecho entre colchetes para o médico completar.
12. **Quando o hábito diverge da bula, a linha segue a bula.** Exemplo: a bula da dipirona injetável pede infusão lenta e diluída, então a linha sai como "EV LENTO" e não "EM BÓLUS". O médico edita o texto se quiser.
13. **Item com dose não verificada não ganha botão** de conduta nem de receita até ser confirmado.
14. **Desempenho.** Com cerca de 220 itens, a lista passa a desenhar só a categoria aberta ou o resultado da busca, e a busca espera a pausa da digitação.
15. **Compatibilidade.** O alvo é o que o arquivo atual já usa e que já abre nos computadores do médico; nada mais recente que isso.

## Lista proposta de medicamentos novos

Para o médico conferir a seleção. As doses entram só depois da revisão. Itens já existentes no modo Adulto ganham as linhas de conduta e de receita e não estão repetidos aqui, salvo quando ganham apresentação oral.

| Categoria | Medicamentos |
|---|---|
| Dor e febre | dipirona (comprimido, gotas), paracetamol, ibuprofeno, cetoprofeno (IM, cápsula), diclofenaco (IM, comprimido), cetorolaco (sublingual, injetável), tenoxicam injetável, naproxeno, nimesulida, paracetamol + codeína, tramadol cápsula, ciclobenzaprina, orfenadrina + dipirona + cafeína, colchicina |
| Cefaleia e enxaqueca | sumatriptano, dipirona + isometepteno + cafeína, clorpromazina injetável, dexametasona na enxaqueca |
| Náusea, vômito e vertigem | ondansetrona oral, metoclopramida oral, bromoprida oral, dimenidrinato (comprimido, IM), betaistina, meclizina |
| Gastrointestinal | omeprazol cápsula, pantoprazol (comprimido, injetável), hidróxido de alumínio e magnésio, simeticona, escopolamina oral (simples e composta), loperamida, sais de reidratação, lactulose, bisacodil, óleo mineral, enema de fosfato, supositório de glicerina |
| Antibióticos e anti-infecciosos orais | amoxicilina, amoxicilina + clavulanato, cefalexina, cefuroxima, azitromicina, claritromicina, doxiciclina, ciprofloxacino, levofloxacino, norfloxacino, nitrofurantoína, fosfomicina, sulfametoxazol + trimetoprima, metronidazol, secnidazol, clindamicina, fluconazol, aciclovir, valaciclovir, oseltamivir, ivermectina, albendazol, nistatina oral |
| Antibióticos injetáveis | ceftriaxona, penicilina benzatina, ampicilina + sulbactam, piperacilina + tazobactam, cefepima, meropenem, vancomicina, oxacilina, clindamicina, metronidazol, ciprofloxacino |
| Respiratório | prednisolona e prednisona na alta, beclometasona inalatória, budesonida inalatória, formoterol + budesonida, acetilcisteína, ambroxol, levodropropizina |
| Alergia | loratadina, desloratadina, fexofenadina, dexclorfeniramina, hidroxizina, prometazina oral, difenidramina injetável |
| Nariz e garganta | soro fisiológico nasal, budesonida nasal, oximetazolina nasal |
| Olhos | tobramicina colírio, ciprofloxacino colírio, lágrima artificial, olopatadina, pomada epitelizante |
| Ouvidos | ciprofloxacino otológico, polimixina B + neomicina + hidrocortisona, removedor de cerúmen |
| Pele e tópicos | mupirocina, ácido fusídico, neomicina + bacitracina, sulfadiazina de prata, hidrocortisona, dexametasona, betametasona, cetoconazol, miconazol, terbinafina, aciclovir creme, permetrina, diclofenaco gel, lidocaína gel |
| Urinário e ginecológico | fenazopiridina, tansulosina, miconazol vaginal, metronidazol vaginal, levonorgestrel |
| Cardiovascular oral | clonidina, anlodipino, losartana, furosemida comprimido, propranolol, rivaroxabana |
| Neurologia e psiquiatria | diazepam oral, clonazepam, haloperidol oral, midazolam IM na agitação |
| Metabólico e hidratação | soro fisiológico, Ringer lactato, soro glicosado, insulina regular subcutânea de correção, cloreto de potássio oral, complexo B |
| Procedimentos e profilaxias | lidocaína para anestesia local, profilaxia do tétano (vacina e imunoglobulina) |

São cerca de 140 itens novos.

## Como as doses serão conferidas

Eu redijo o rascunho das doses e das linhas; os revisores conferem; o médico é a conferência final. Mesmo método das etapas anteriores: revisores independentes, por grupo de categorias, comparam cada item com bulas profissionais brasileiras, RENAME 2024 e diretrizes; um revisor confere o receituário exigido para antimicrobianos e controlados. Cada cartão mostra a fonte e o que não foi confirmado, e o `REVISAO.md` registra o resultado.

## O que fica a cargo de quem constrói

- Nomes dos campos novos na tabela de medicamentos e a forma de guardar as linhas de conduta e de receita.
- Aparência do campo de busca e dos botões rápidos na aba Ficha.
- Agrupamento das categorias novas nos filtros do modo Adulto, desde que as de emergência continuem à mão.
- Texto exato das linhas de prescrição, dentro do estilo B.
