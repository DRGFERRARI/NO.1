# Theme — Doses PS (vanilla CSS, single file)

## Part 1 — Token summary

Source: `index.html` lines 11–180 (one `<style>` block). No Tailwind, no build step, no external fonts.

| Token | Light | Dark (`prefers-color-scheme: dark`) |
|---|---|---|
| --bg (page) | #f3f5f8 | #10151b |
| --card | #ffffff | #1a222c |
| --text | #16202b | #e8edf2 |
| --muted | #5d6b7a | #9aa8b6 |
| --line (borders) | #dde3ea | #2b3643 |
| --accent | #0b5cab | #6db3ff |
| --accent-soft | #e4effb | #1d3248 |
| --warn-bg / --warn-text | #fff4d6 / #6b4a00 | #3d3210 / #ffdf8a |
| --danger-bg / --danger-text | #fde5e5 / #8f1717 | #4a1c1c / #ffb3b3 |

- Font: system stack `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`, 16px/1.45. Monospace only in the prescription textarea (`Menlo, Consolas, monospace`).
- Type scale: h1 18px; h2 13px uppercase muted; card title h3 16px; body 16px; secondary 13–14px; meta 11.5–12px; key dose value 19px bold accent.
- Radius: cards 14px; inputs/buttons 10px; chips 999px; tags 6px.
- Spacing: page padding 12–14px; card padding 12px 14px; grid gap 10px.
- Shadows: none (flat, 1px borders).
- Breakpoint: 980px (desktop two-column layout with a 420px sticky right panel).
- Motion: none today.

## Part 2 — Raw CSS

```css
<style>
  :root {
    --bg: #f3f5f8; --card: #ffffff; --text: #16202b; --muted: #5d6b7a;
    --line: #dde3ea; --accent: #0b5cab; --accent-soft: #e4effb;
    --warn-bg: #fff4d6; --warn-text: #6b4a00; --danger-bg: #fde5e5; --danger-text: #8f1717;
    --hh: 150px;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #10151b; --card: #1a222c; --text: #e8edf2; --muted: #9aa8b6;
      --line: #2b3643; --accent: #6db3ff; --accent-soft: #1d3248;
      --warn-bg: #3d3210; --warn-text: #ffdf8a; --danger-bg: #4a1c1c; --danger-text: #ffb3b3;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font: 16px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    -webkit-text-size-adjust: 100%;
  }
  header {
    position: sticky; top: 0; z-index: 5; background: var(--card);
    border-bottom: 1px solid var(--line);
    padding: 10px 14px;
    padding-top: calc(10px + env(safe-area-inset-top));
  }
  .wrap { max-width: 1500px; margin: 0 auto; }
  h1 { font-size: 18px; margin: 0; }
  .topo { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .modo { display: flex; margin: 4px 0; }
  .modo .btn { border-radius: 0; margin: 0; padding: 6px 12px; }
  .modo .btn:first-child { border-radius: 10px 0 0 10px; }
  .modo .btn:last-child { border-radius: 0 10px 10px 0; }
  .modo .btn + .btn { border-left: 0; }
  body.fichamodo #campoIdade, body.fichamodo .field.busca, body.fichamodo .chips { display: none; }
  #f-res .btn { display: block; text-align: left; white-space: normal; }
  .fcampo { margin-bottom: 12px; }
  .fcampo .grupo { margin: 10px 0 0; }
  .fcampo label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 3px; }
  .fcampo textarea { resize: vertical; min-height: 44px; }
  .card .fcampo .btn { font-size: 12px; padding: 3px 9px; margin: 4px 6px 0 0; display: inline-block; }
  .fcampo .ftopo { margin-bottom: 3px; }
  .fcampo .ftopo label { display: inline; margin-right: 8px; }
  .card .fcampo .ftopo .btn { margin-top: 0; }
  .vitais { display: flex; flex-wrap: wrap; margin: 0 -4px 8px; }
  .vitais .fcampo { flex: 1 1 90px; margin: 0 4px 8px; }
  .caixa { font-size: 14px; display: block; margin-bottom: 4px; }
  .caixa input { width: auto; margin-right: 6px; }
  details.prompt { margin-top: 4px; font-size: 14px; }
  details.prompt summary { cursor: pointer; font-weight: 600; color: var(--accent); }
  details.prompt textarea { font: 12.5px/1.45 Menlo, Consolas, monospace; height: 240px; margin-top: 8px; }
  body.adulto #campoIdade, body.adulto:not(.temrx) #painel { display: none !important; }
  .obs.ind { margin: 0 0 8px; }
  .line.fx { display: block; }
  .line.fx .k { display: block; }
  .line.fx .v { display: block; text-align: left; }
  .res.inf { margin-top: 8px; }
  .res.inf input.dose { width: 84px; padding: 5px 8px; margin-left: 8px; font-size: 15px; }
  .res.inf .line:not(.fx) { flex-wrap: wrap; align-items: center; }
  .res.inf .line:not(.fx) .k { flex: 1 1 auto; }
  .res.inf .line:not(.fx) .v { flex: 0 0 auto; white-space: nowrap; margin-left: auto; }
  h1 small { font-size: 12px; font-weight: 400; color: var(--muted); margin-left: 8px; }
  .inputs { display: flex; flex-wrap: wrap; margin: -4px; }
  .field { display: flex; flex-direction: column; flex: 1 1 110px; min-width: 0; margin: 4px; }
  .field.busca { flex-basis: 100%; }
  .field label { font-size: 12px; color: var(--muted); margin-bottom: 2px; }
  .field .row { display: flex; }
  input, select, textarea {
    font: inherit; color: var(--text); background: var(--bg);
    border: 1px solid var(--line); border-radius: 10px; padding: 9px 10px; width: 100%; min-width: 0;
  }
  input:focus, select:focus, textarea:focus { outline: 2px solid var(--accent); outline-offset: 0; }
  #peso { font-size: 20px; font-weight: 700; }
  #idadeUn { width: auto; flex: 0 0 auto; margin-left: 4px; }
  .chips { display: flex; overflow-x: auto; padding: 10px 0 2px; scrollbar-width: none; }
  .chips::-webkit-scrollbar { display: none; }
  .chip {
    flex: 0 0 auto; border: 1px solid var(--line); background: var(--bg); color: var(--text);
    border-radius: 999px; padding: 6px 12px; font: inherit; font-size: 13px; cursor: pointer; margin-right: 6px;
  }
  .chip.on { background: var(--accent); border-color: var(--accent); color: #fff; }
  .layout { max-width: 1500px; margin: 0 auto; padding: 12px 14px 30px; }
  .alert { border-radius: 10px; padding: 9px 12px; font-size: 14px; margin: 0 0 10px; }
  .alert.warn { background: var(--warn-bg); color: var(--warn-text); }
  .alert.danger { background: var(--danger-bg); color: var(--danger-text); }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); margin: 18px 2px 8px; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; margin-bottom: 10px; }
  .card h3 { margin: 0 0 4px; font-size: 16px; }
  .via {
    display: inline-block; font-size: 11px; font-weight: 700; background: var(--accent-soft);
    color: var(--accent); border-radius: 6px; padding: 1px 6px; margin-left: 6px; vertical-align: 2px;
  }
  .card select { margin: 2px 0 6px; padding: 7px 8px; font-size: 14px; }
  .apres { font-size: 13px; color: var(--muted); margin: 0 0 8px; }
  .res { border-top: 1px dashed var(--line); padding-top: 8px; }
  .line { display: flex; flex-wrap: wrap; justify-content: space-between; padding: 2px 0; }
  .line .k { color: var(--muted); font-size: 14px; flex: 0 1 auto; margin-right: 12px; }
  .line .v { font-weight: 700; text-align: right; overflow-wrap: anywhere; word-break: break-word; flex: 1 0 auto; max-width: 100%; }
  .pslinha { font-size: 13px; font-weight: 700; background: var(--accent-soft); border-radius: 8px; padding: 6px 8px; margin: 2px 0 6px; overflow-wrap: anywhere; }
  .fgrupo { font-size: 12px; font-weight: 700; color: var(--muted); margin: 10px 0 2px; }
  .line.big .v { font-size: 19px; color: var(--accent); }
  .obs { font-size: 13px; color: var(--muted); margin-top: 8px; }
  .fonte { font-size: 11.5px; color: var(--muted); margin-top: 6px; font-style: italic; }
  .tag { display: inline-block; font-size: 12px; border-radius: 6px; padding: 2px 7px; margin: 6px 6px 0 0; }
  .tag.warn { background: var(--warn-bg); color: var(--warn-text); }
  .tag.danger { background: var(--danger-bg); color: var(--danger-text); font-weight: 700; }
  .empty { color: var(--muted); text-align: center; padding: 30px 10px; }
  ul.ref { margin: 0; padding-left: 18px; font-size: 14px; }
  ul.ref li { margin-bottom: 8px; }
  .btn {
    font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; border-radius: 10px;
    border: 1px solid var(--accent); background: transparent; color: var(--accent); padding: 7px 12px;
  }
  .btn.on, .btn.solid { background: var(--accent); color: #fff; }
  @media (prefers-color-scheme: dark) { .btn.on, .btn.solid, .chip.on { color: #06121f; } }
  .btn:disabled { opacity: .45; cursor: default; }
  .card .btn { margin-top: 10px; display: block; }
  .card .btn.abrecat { display: inline-block; margin: 8px 8px 0 0; }
  ul.ref .btn { font-size: 12px; padding: 3px 8px; margin: 4px 0 0; display: block; }
  footer { font-size: 12px; color: var(--muted); margin-top: 22px; }
  #impressao { display: none; }

  /* Receita: no celular é uma folha que sobe; no computador é um painel lateral fixo. */
  #barra {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 6; display: none;
    padding: 10px 14px; padding-bottom: calc(10px + env(safe-area-inset-bottom));
    background: var(--card); border-top: 1px solid var(--line);
  }
  #barra .btn { width: 100%; padding: 12px; font-size: 16px; }
  body.temrx #barra { display: block; }
  body.temrx .layout { padding-bottom: 100px; }
  #painel { position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 10; background: rgba(0,0,0,.5); display: none; }
  #painel.aberto { display: flex; align-items: flex-end; justify-content: center; }
  #painel .folha {
    background: var(--card); width: 100%; max-height: 92vh; display: flex; flex-direction: column;
    border-radius: 16px 16px 0 0; padding: 14px; padding-bottom: calc(14px + env(safe-area-inset-bottom));
  }
  #painel h2 { margin: 0 0 4px; font-size: 16px; text-transform: none; letter-spacing: 0; color: var(--text); }
  #painel p { margin: 0 0 8px; font-size: 13px; color: var(--muted); }
  #rxTexto { font: 14px/1.45 Menlo, Consolas, monospace; flex: 1 1 auto; min-height: 42vh; resize: none; }
  #painel .acoes { display: flex; margin: 6px -4px 0; flex-wrap: wrap; }
  #painel .acoes .btn { flex: 1 1 auto; margin: 4px; }

  @media (min-width: 980px) {
    .inputs { flex-wrap: nowrap; }
    .field { flex: 0 0 150px; }
    .field.busca { flex: 1 1 auto; }
    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 420px; grid-gap: 18px; align-items: start; }
    body.adulto:not(.temrx) .layout { grid-template-columns: minmax(0, 1fr); }
    body.fichamodo .layout { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
    .grade { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); grid-gap: 10px; align-items: start; }
    .grade .card { margin-bottom: 0; }
    #barra, body.temrx #barra { display: none; }
    body.temrx .layout { padding-bottom: 30px; }
    #painel, #painel.aberto {
      display: block; position: sticky; top: calc(var(--hh) + 12px); background: none; z-index: 1;
    }
    #painel .folha {
      border: 1px solid var(--line); border-radius: 14px; padding: 14px;
      max-height: calc(100vh - var(--hh) - 30px);
    }
    #rxTexto { min-height: 0; height: calc(100vh - var(--hh) - 200px); }
    #fecharRx { display: none; }
  }
  @media print {
    body > * { display: none !important; }
    body > #impressao { display: block !important; white-space: pre-wrap; font: 12pt/1.5 Georgia, serif; color: #000; margin: 2cm; }
    body { background: #fff; }
  }
</style>
```
