# Layouts — Doses PS

Single page. The shell is static HTML in `index.html`; cards are rendered by JavaScript into `#lista`.

## Header (sticky) — `index.html` lines 182–213

Title, three-way mode switch (Pediatria / Adulto / Ficha), weight input, age input (pediatric mode only), search input, horizontal category chips.

```html
<body>
<header>
  <div class="wrap">
    <div class="topo">
      <h1>Doses — PS <small>revisadas em 08/12/2026</small></h1>
      <div class="modo" role="group" aria-label="Seção">
        <button class="btn on" id="modoPed" type="button">Pediatria</button>
        <button class="btn" id="modoAdu" type="button">Adulto</button>
        <button class="btn" id="modoFicha" type="button">Ficha</button>
      </div>
    </div>
    <div class="inputs">
      <div class="field">
        <label for="peso">Peso (kg)</label>
        <input id="peso" type="text" inputmode="decimal" placeholder="ex.: 12,5" autocomplete="off" autofocus>
      </div>
      <div class="field" id="campoIdade">
        <label for="idade">Idade</label>
        <div class="row">
          <input id="idade" type="text" inputmode="decimal" placeholder="—" autocomplete="off">
          <select id="idadeUn" aria-label="Unidade da idade"><option value="a">anos</option><option value="m">meses</option></select>
        </div>
      </div>
      <div class="field busca">
        <label for="busca">Buscar medicamento</label>
        <input id="busca" type="search" placeholder="ex.: amoxicilina" autocomplete="off">
      </div>
    </div>
    <div class="chips" id="chips"></div>
  </div>
</header>

```

## Main + right panel + mobile bar — `index.html` lines 214–241

`<main>` holds alerts and the card list. `<aside id="painel">` is the prescription (Receita) or chart (Ficha) text panel with Copy / Print / Clear buttons; on desktop it is a sticky 420px right column.

```html
<div class="layout">
  <main>
    <div id="alertas"></div>
    <div id="lista"></div>
    <footer>
      Ferramenta de apoio para médicos. Não substitui bula, protocolo institucional nem julgamento clínico.
      Na seção de adulto, confira sempre a diluição realmente preparada: a vazão calculada só vale para o preparo indicado no cartão.
      Confira sempre a concentração do frasco ou da ampola em mãos, a indicação, a função renal e hepática e alergias.
      Neonatos (&lt; 28 dias) estão fora do escopo. Vários tetos dependem da idade: informe-a sempre que possível.
      A origem de cada dose aparece no rodapé do cartão; o resumo da revisão está no arquivo REVISAO.md.
    </footer>
  </main>
  <aside id="painel" aria-label="Receita">
    <div class="folha">
      <h2 id="painelTitulo">Receita</h2>
      <p id="rxInfo"></p>
      <textarea id="rxTexto" spellcheck="false" placeholder="Marque “+ Receita” nos medicamentos de uso domiciliar. O texto aparece aqui, pronto para copiar ou imprimir."></textarea>
      <div class="acoes">
        <button class="btn solid" id="copiarRx" type="button">Copiar</button>
        <button class="btn" id="imprimirRx" type="button">Imprimir</button>
        <button class="btn" id="limparRx" type="button">Limpar</button>
        <button class="btn" id="fecharRx" type="button">Fechar</button>
      </div>
    </div>
  </aside>
</div>
<div id="barra"><button class="btn solid" id="abrirRx" type="button">Ver receita</button></div>
<pre id="impressao"></pre>
```
