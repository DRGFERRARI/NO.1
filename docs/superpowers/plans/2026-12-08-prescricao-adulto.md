# Prescrição de adulto no pronto-socorro — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fazer do modo Adulto a fonte de medicamentos marcáveis para a conduta da ficha (lista numerada) e para a receita de alta, e acrescentar os medicamentos de rotina do pronto-socorro adulto, com doses conferidas.

**Architecture:** Tudo continua no arquivo único `index.html`. Cada item da tabela `ADULTO` ganha dois campos opcionais, `ps` (linhas prontas de prescrição na unidade) e `rx` (receita de alta). A aba Ficha passa a guardar a conduta como linhas de texto numeradas na saída. Os testes rodam a página real no Chromium, por `file://`.

**Tech Stack:** HTML, CSS e JavaScript sem dependências; testes em Node com Playwright (já instalado no ambiente).

**Spec:** `docs/superpowers/specs/2026-12-08-prescricao-adulto-design.md`

## Global Constraints

- Um único `index.html`, sem dependências, que funcione também aberto como arquivo local.
- JavaScript e CSS no nível que o arquivo já usa (ES2015, flex, grid, variáveis CSS). Proibido: `?.`, `??`, `replaceAll`, `inset`, `gap` em flex.
- A página não grava nem envia nada; dados de paciente só na memória da aba.
- Linha de medicamento no estilo B, em maiúsculas: `NOME DOSE (N AMP) + DILUENTE VOLUME VIA VELOCIDADE`.
- Nenhum item entra na conduta ou na receita sem clique do médico.
- Item com dose não verificada (campo `nv` que cite a dose) não ganha `ps` nem `rx`.
- Quando hábito e bula divergem, a linha segue a bula.
- Textos da interface em português, sem termos de programação.

## Review Focus

1. Medicamento com dose por kg marcado sem peso digitado: o botão fica desabilitado e a busca da Ficha mostra "informe o peso" no lugar da linha.
2. Conduta editada à mão (linha apagada, reordenada, linha em branco no meio) e depois um novo item acrescentado: a numeração da saída continua sequencial e sem linhas vazias.
3. "Limpar" na aba Ficha: a conduta volta a ter só `ANAMNESE + EXAME FÍSICO`, e a conclusão fica vazia.
4. Busca de medicamento com acento, sem acento e por indicação ("cólica", "nausea"): encontra os mesmos itens.
5. Trocar a apresentação no cartão depois de marcar "+ Receita": o texto da receita acompanha a apresentação atual.

---

### Task 1: Testes automáticos da página

**Files:**
- Create: `tests/app.test.js`

**Interfaces:**
- Produces: comando `node tests/app.test.js`, que abre `index.html` no Chromium, roda verificações e termina com código 0 e a linha `OK <n> verificações`, ou código 1 listando as falhas. Função interna `checa(nome, condição, detalhe)` para as próximas tarefas acrescentarem verificações.

- [ ] **Step 1:** Escrever `tests/app.test.js` com as verificações de base: nenhum erro de JavaScript ao abrir; varredura de `MEDS` e `ADULTO` (todas as apresentações; pesos 3, 10, 14, 40, 70, 100; idades nula, 2, 18, 60 e 150 meses na pediatria) sem `NaN`, `undefined`, `Infinity` ou exceção em `calcular`, `regra`, `itemReceita` e nas vazões; todo item de `ADULTO` com `ind`, `obs`, `apres`, `sus`, `fonte` e `via`.
- [ ] **Step 2:** Rodar `node tests/app.test.js`. Esperado: `OK` com o total de verificações.
- [ ] **Step 3:** Commit: `Adiciona testes automáticos da página`.

### Task 2: Linhas de prescrição na unidade

**Files:**
- Modify: `index.html` (tabela `ADULTO`; funções novas antes de `/* ---------- Receita ---------- */`)
- Test: `tests/app.test.js`

**Interfaces:**
- Produces: campo `ps` em itens de `ADULTO` e em suas apresentações: lista de linhas, cada uma texto ou função `(peso, vazão) => texto | null`. Função `linhasPS(m, peso) => string[]`, que recebe o item já fundido por `efetivo`, devolve as linhas em maiúsculas e omite as que dependem de peso ausente. Função `temPS(m0) => boolean`.

- [ ] **Step 1:** Teste que falha: para 70 kg, `linhasPS` de "Ondansetrona" contém `ONDANSETRONA 8 MG (1 AMP DE 4 ML) EV LENTO`; toda linha de todo item está em maiúsculas e não contém `undefined`; item com `nv` citando dose devolve lista vazia; linha por kg sem peso é omitida.
- [ ] **Step 2:** Rodar e confirmar a falha (`linhasPS is not defined`).
- [ ] **Step 3:** Implementar `linhasPS` e `temPS`. Para infusões contínuas, a linha usa `inf.prep` e a vazão de `infSel`; sem dose digitada, a vazão sai como `___ ML/H`.
- [ ] **Step 4:** Preencher `ps` só nos itens de emergência cujo cartão já traz dose fixa, via e preparo conferidos (adrenalina, amiodarona, adenosina, atropina, metoprolol, ondansetrona, metoclopramida, bromoprida, dimenidrinato, tramadol, hidrocortisona, furosemida, AAS, clopidogrel, captopril, dinitrato de isossorbida, naloxona, flumazenil, biperideno, omeprazol, prometazina, haloperidol, midazolam IM, diazepam, tiamina, glicose, gluconato de cálcio, insulina na hipercalemia, salbutamol, ipratrópio e as infusões). Os demais ficam para a Task 8.
- [ ] **Step 5:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 6:** Commit: `Adiciona linhas de prescrição aos itens de emergência`.

### Task 3: Conduta da ficha em lista numerada

**Files:**
- Modify: `index.html` (`FICHA_FIM`, `textoFicha`, `montarFicha`, limpeza no `limparRx`)
- Test: `tests/app.test.js`

**Interfaces:**
- Produces: `ficha.cd` (texto, um item por linha) e `ficha.conc` (conclusão). Função `addConduta(texto)`, que acrescenta uma linha e atualiza a tela. Constantes `FICHA_EXAMES`, `FICHA_PADRAO` e `FICHA_CONCLUSOES` (listas de texto). Saída de `textoFicha()`:

```
CONDUTA:
1. ANAMNESE + EXAME FÍSICO
2. <linha>
CONCLUSÃO: <texto>
```

- [ ] **Step 1:** Teste que falha: ao abrir a aba Ficha, `ficha.cd` é `ANAMNESE + EXAME FÍSICO`; após `addConduta("RAIO X DE TÓRAX")` e conclusão `ALTA`, a ficha termina com as quatro linhas do formato acima; linhas em branco no meio de `ficha.cd` não geram número; números digitados pelo médico no início da linha (`2. `, `3) `) são removidos antes de renumerar; após "Limpar", a conduta volta ao item 1 e a conclusão fica vazia (Review Focus 2 e 3).
- [ ] **Step 2:** Rodar e confirmar a falha.
- [ ] **Step 3:** Implementar. `FICHA_EXAMES`: RAIO X DE TÓRAX, RAIO X, HEMOGRAMA, URINA 1, ELETRÓLITOS + FUNÇÃO RENAL, ECG, GLICEMIA CAPILAR, TROPONINA, TOMOGRAFIA, ULTRASSOM, HIDRATAÇÃO VENOSA, OXIGÊNIO SUPLEMENTAR, OBSERVAÇÃO. `FICHA_PADRAO`: RECEITA DOMICILIAR; ORIENTO SOBRE SINAIS DE ALARME E RETORNO S/N. `FICHA_CONCLUSOES`: ALTA, REAVALIAÇÃO APÓS MEDIDAS, INTERNAÇÃO, TRANSFERÊNCIA, OBSERVAÇÃO. Os botões de conclusão acrescentam ao campo com ` + ` quando ele já tem texto. Remover o botão antigo "Inserir na conduta os medicamentos marcados na receita". A conduta segue a opção de maiúsculas, exceto unidades já escritas nas linhas de medicamento, que nascem em maiúsculas.
- [ ] **Step 4:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 5:** Commit: `Transforma a conduta da ficha em lista numerada`.

### Task 4: Marcar medicamentos para a conduta

**Files:**
- Modify: `index.html` (`cartao`, `montarFicha`, CSS)
- Test: `tests/app.test.js`

**Interfaces:**
- Consumes: `linhasPS`, `temPS`, `addConduta`.
- Produces: função `buscarPS(texto, peso) => [{ nome, linha }]`, no máximo 12 resultados, procurando em nome, apresentação e indicação, sem diferenciar acentos.

- [ ] **Step 1:** Teste que falha: `buscarPS("nausea", 70)` e `buscarPS("náusea", 70)` devolvem os mesmos itens e incluem ondansetrona; clicar num resultado na aba Ficha acrescenta a linha à conduta; no modo Adulto, o cartão de um item com `ps` tem seletor de linha (quando há mais de uma) e botão "+ Conduta", e o clique acrescenta a linha; item por kg sem peso tem o botão desabilitado e, na busca, mostra "informe o peso" (Review Focus 1 e 4).
- [ ] **Step 2:** Rodar e confirmar a falha.
- [ ] **Step 3:** Implementar a busca na aba Ficha (campo "Adicionar medicamento", resultados abaixo, um por linha pronta) e o botão nos cartões, com o aviso "Adicionado à conduta" por 2 segundos.
- [ ] **Step 4:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 5:** Commit: `Permite marcar medicamentos de adulto para a conduta`.

### Task 5: Receita de alta no modo Adulto

**Files:**
- Modify: `index.html` (`gerarReceita`, `render`, CSS de `body.adulto`)
- Test: `tests/app.test.js`

**Interfaces:**
- Produces: campo `rx` em itens de `ADULTO`, no mesmo formato da pediatria (`nome`, `txt`, `uso`), mais `ctrl`: `"atm"` (antimicrobiano), `"c1"` (controle especial) ou `"b1"` (notificação B). `gerarReceita` passa a incluir os itens marcados de `ADULTO`, com chave `A:<nome>`.

- [ ] **Step 1:** Teste que falha: no modo Adulto o painel de receita está visível; marcar um item com `rx` comum e um com `ctrl: "atm"` gera dois blocos, o segundo iniciado por `ANTIMICROBIANO — RECEITA EM 2 VIAS`; trocar a apresentação depois de marcar muda o nome na receita (Review Focus 5); as receitas da pediatria continuam idênticas às de antes.
- [ ] **Step 2:** Rodar e confirmar a falha.
- [ ] **Step 3:** Implementar. Cabeçalhos dos blocos especiais, com o texto exato a ser confirmado pelo revisor de receituário na Task 8: `ANTIMICROBIANO — RECEITA EM 2 VIAS`, `RECEITA DE CONTROLE ESPECIAL — 2 VIAS`, `NOTIFICAÇÃO DE RECEITA B`. Nesta tarefa, pôr `rx` só em itens de emergência de uso oral já conferidos (AAS, clopidogrel, captopril, prednisona).
- [ ] **Step 4:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 5:** Commit: `Leva a receita de alta ao modo Adulto`.

### Task 6: Desempenho com a lista grande

**Files:**
- Modify: `index.html` (`render`, eventos de `busca`)
- Test: `tests/app.test.js`

- [ ] **Step 1:** Teste que falha: no modo Adulto sem busca e com o filtro "Todos", a página desenha só os títulos das categorias, cada um com um botão para abrir; com uma categoria escolhida ou com busca, desenha os cartões; digitar no campo de busca dispara no máximo um redesenho após 150 ms de pausa.
- [ ] **Step 2:** Rodar e confirmar a falha.
- [ ] **Step 3:** Implementar. A pediatria mantém o comportamento atual.
- [ ] **Step 4:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 5:** Commit: `Desenha só a categoria aberta no modo Adulto`.

### Task 7: Publicar a fase 1

- [ ] **Step 1:** Rodar `node tests/app.test.js` e conferir a tela em 1440×900 e 393×852.
- [ ] **Step 2:** Atualizar o `REVISAO.md` com a seção "Prescrição de adulto — fase 1" e a descrição do pull request.
- [ ] **Step 3:** Pedir o aval do médico; com ele, incorporar e confirmar que o endereço público ficou igual ao ramo principal.

### Task 8: Medicamentos novos (fase 2)

**Files:**
- Modify: `index.html` (tabela `ADULTO`), `REVISAO.md`
- Test: `tests/app.test.js`

**Interfaces:**
- Consumes: campos `ps`, `rx`, `ctrl`, `aps`, `fx`, `ind`, `obs`, `sus`, `fonte`, `nv`.

- [ ] **Step 1:** Redigir o rascunho dos itens da lista do desenho, por categoria, com apresentações, dose usual do adulto, linhas `ps` e `rx`, indicação, cuidados e ajustes (renal, gestação, idoso).
- [ ] **Step 2:** Enviar a revisores independentes, por grupo de categorias, com a instrução de conferir cada dose, apresentação, linha de conduta (diluente, volume, velocidade, via) e receita em bula profissional, RENAME 2024 e diretrizes; um revisor confere o receituário exigido (antimicrobianos e controlados) e os cabeçalhos da Task 5.
- [ ] **Step 3:** Aplicar as correções; retirar `ps` e `rx` do que ficou sem fonte; preencher `fonte`, `sus` e `nv`.
- [ ] **Step 4:** Acrescentar aos testes: todo item novo tem os campos obrigatórios; nenhum item com `nv` de dose tem `ps` ou `rx`; todo `rx` de antimicrobiano tem `ctrl: "atm"`.
- [ ] **Step 5:** Rodar os testes. Esperado: `OK`.
- [ ] **Step 6:** Atualizar o `REVISAO.md` (correções, fontes, não verificados), commit e pedir o aval do médico para publicar.
