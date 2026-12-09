# Components — Doses PS

No component library: plain DOM built by small JavaScript functions inside `index.html`. Styles are in `theme.md` (Part 2).

## Medication card — `cartao(m0, w, i, pesoOk)`

Renders one drug: title + route tag, presentation `<select>`, indication, usual dose lines, weight-based calculation, infusion block, warning tags, cautions, SUS/source footnote, conduct line preview + "+ Conduta" button, prescription option `<select>` + "+ Receita" toggle button.

```js
function cartao(m0, w, i, pesoOk) {
  const m = efetivo(m0);
  const card = el("div", "card med");
  const h = el("h3", null, m.nome);
  h.appendChild(el("span", "via", m.via));
  card.appendChild(h);
  const r = regra(m, i);
  if (m0.aps && m0.aps.length > 1) {
    card.appendChild(seletor(m0.aps.map(a => a.rot), apSel[chave(m)] || 0, "Apresentação de " + m.nome, k => { apSel[chave(m)] = k; durSel[m.nome] = 0; render(); }));
    if (r) card.appendChild(el("div", "apres", r));
  } else card.appendChild(el("div", "apres", m.apres + (r ? " — " + r : "")));

  if (m.ind) { const d = el("div", "obs ind"); d.appendChild(el("strong", null, "Indicação: ")); d.appendChild(document.createTextNode(m.ind)); card.appendChild(d); }
  if (m.fx) {
    const box = el("div", "res");
    m.fx.forEach((l, k) => { const ln = el("div", "line fx" + (k === 0 ? " big" : "")); ln.appendChild(el("span", "k", l[0])); ln.appendChild(el("span", "v", l[1])); box.appendChild(ln); });
    card.appendChild(box);
  }
  if (precisaPeso(m) && !pesoOk && modoApp === "adu") card.appendChild(el("span", "tag warn", "Digite o peso para calcular o bólus"));
  if (pesoOk && (modoApp === "ped" || precisaPeso(m))) {
    const res = calcular(m, w, i);
    const box = el("div", "res");
    const temVol = res.linhas.some(l => l[0] === "Volume" || l[0] === "Unidades");
    res.linhas.forEach((l, k) => {
      const principal = l[0] === "Volume" || l[0] === "Unidades" || (k === 0 && !temVol);
      const ln = el("div", "line" + (principal ? " big" : ""));
      ln.appendChild(el("span", "k", l[0]));
      ln.appendChild(el("span", "v", l[1]));
      box.appendChild(ln);
    });
    card.appendChild(box);
    if (res.teto) card.appendChild(el("span", "tag warn", "Dose máxima atingida"));
    if (res.piso) card.appendChild(el("span", "tag warn", "Dose mínima aplicada"));
  }
  if (m.inf) card.appendChild(blocoInfusao(m, w, pesoOk));
  if (m.tetoIdade && i == null) card.appendChild(el("span", "tag warn", "Teto pediátrico: informe a idade"));
  if (m.idadeMin) {
    const abaixo = i != null && i < m.idadeMin;
    card.appendChild(el("span", "tag " + (abaixo ? "danger" : "warn"), (abaixo ? "ABAIXO da idade mínima: " : "Idade mínima: ") + idadeTxt(m.idadeMin)));
  }
  (m.tags || []).forEach(t => card.appendChild(el("span", "tag warn", t)));
  if (m.obs || m.obsAp) card.appendChild(el("div", "obs", [m.obs, m.obsAp].filter(Boolean).join(" ")));
  if (m.sus || m.fonte || m.nv) card.appendChild(el("div", "fonte", [m.sus ? "SUS: " + m.sus : "", m.fonte ? "Fonte: " + m.fonte : "", m.nv ? "Não verificado em fonte: " + m.nv : ""].filter(Boolean).join(" ")));
  if (temPS(m0)) {
    const k = chave(m), wPs = pesoAdulto(), ls = linhasPS(m, wPs), pv = el("div", "pslinha");
    const escolhida = () => ls[Math.min(psSel[k] || 0, ls.length - 1)] || "";
    if (ls.length > 1) { const sp = seletor(ls, Math.min(psSel[k] || 0, ls.length - 1), "Linha para a conduta", n => { psSel[k] = n; pv.textContent = escolhida(); }); sp.className = "ps"; card.appendChild(sp); }
    /* A linha escolhida aparece por extenso: é exatamente o texto que o botão acrescenta à conduta. */
    if (ls.length) { pv.textContent = escolhida(); card.appendChild(pv); }
    const bc = el("button", "btn", "+ Conduta"); bc.type = "button"; bc.disabled = !ls.length;
    bc.onclick = () => { const l = pv.textContent; if (!l) return; addConduta(l); bc.textContent = "Adicionado à conduta ✓"; setTimeout(() => { bc.textContent = "+ Conduta"; }, 2000); };
    card.appendChild(bc);
    if (wPs == null && psPorPeso(m)) card.appendChild(el("span", "tag warn", ls.length ? "Há linhas por kg: digite o peso (30 a 300 kg)" : "Digite o peso (30 a 300 kg) para gerar a linha da conduta"));
    else if (!ls.length) card.appendChild(el("span", "tag warn", "Esta apresentação não tem linha de conduta"));
  }
  if (m.rx) {
    if (m.rx.alvos)
      card.appendChild(seletor(m.rx.alvos.map(d => "Receita: " + d[1]), alvoSel[m.nome] || 0, "Dose na receita", k => { alvoSel[m.nome] = k; render(); }));
    if (m.rx.durs && m.rx.durs.length > 1)
      card.appendChild(seletor(m.rx.durs.map(d => "Receita: " + d[1]), durSel[m.nome] || 0, "Duração na receita", k => { durSel[m.nome] = k; render(); }));
    const ch = chaveRx(m0);
    if (m.rx.opc && m.rx.opc.length > 1)
      card.appendChild(seletor(m.rx.opc.map(o => "Receita: " + o[0]), Math.min(opSel[ch] || 0, m.rx.opc.length - 1), "Opção da receita", k => { opSel[ch] = k; render(); }));
    if (m.rx.nome) card.appendChild(botaoRx(ch, pesoOk || typeof instrucaoRx(m, ch) === "string"));
    /* Outras apresentações deste item que já estão na receita. */
    if (modoApp !== "ped" && m0.aps) m0.aps.forEach((ap, k) => {
      if (k !== (apSel[chave(m0)] || 0) && selecionados[chave(m0) + "|" + k]) card.appendChild(el("span", "tag", "Na receita: " + ap.rot));
    });
  }
  return card;
}
```

## Select — `seletor(opcoes, atual, rotulo, aoMudar)`

```js
function seletor(opcoes, atual, rotulo, aoMudar) {
  const s = el("select");
  s.setAttribute("aria-label", rotulo);
  opcoes.forEach((t, k) => { const o = el("option", null, t); o.value = k; s.appendChild(o); });
  s.value = atual;
  s.onchange = () => aoMudar(+s.value);
  return s;
}
```

## Prescription toggle button — `botaoRx(nome, habilitado)`

```js
function botaoRx(nome, habilitado) {
  const on = !!selecionados[nome];
  const b = el("button", "btn" + (on ? " on" : ""), on ? "✓ Na receita" : "+ Receita");
  b.type = "button";
  b.disabled = !habilitado && !on;
  b.onclick = () => { if (on) delete selecionados[nome]; else selecionados[nome] = true; render(); };
  return b;
}
```

## Category chips — `montarChips()`

```js
function montarChips() {
  const box = $("chips");
  box.textContent = "";
  cats().forEach(c => {
    const b = el("button", "chip" + (c === catAtual ? " on" : ""), c);
    b.type = "button";
    b.onclick = () => escolherCat(c);
    box.appendChild(b);
  });
}
```

## Infusion block — `blocoInfusao(m, w, pesoOk)`

```js
function blocoInfusao(m, w, pesoOk) {
  const inf = m.inf, box = el("div", "res inf"), k = chave(m);
  const linha = (a, b, big) => { const ln = el("div", "line" + (big ? " big" : "")); ln.appendChild(el("span", "k", a)); ln.appendChild(el("span", "v", b)); box.appendChild(ln); return ln; };
  linha("Preparo", inf.prep).className += " fx";
  if (precisaPesoInf(inf) && !pesoOk) { linha("Infusão", fmt(inf.min) + "–" + fmt(inf.max) + " " + inf.un); box.appendChild(el("span", "tag warn", "Digite o peso para calcular a vazão")); return box; }
  const tetoV = inf.tetoH ? inf.tetoH / inf.sol : Infinity;             // teto absoluto por hora, em mL/h
  const vMin = Math.min(vazao(inf, inf.min, w), tetoV), vMax = Math.min(vazao(inf, inf.max, w), tetoV);
  linha(inf.min === inf.max ? "Vazão (" + fmt(inf.min) + " " + inf.un + ")" : "Faixa (" + fmt(inf.min) + "–" + fmt(inf.max) + " " + inf.un + ")", faixa(vMin, vMax, "mL/h"), true);
  if (vazao(inf, inf.max, w) > tetoV) box.appendChild(el("span", "tag warn", "Teto de " + fmt(inf.tetoH) + " " + inf.un.split("/")[0] + "/h atingido"));
  linha("1 mL/h equivale a", fmt3(inf.sol / fatorInf(inf, w)) + " " + inf.un);
  const ln = el("div", "line"), rot = el("label", "k", "Dose desejada (" + inf.un + ")"), campo = el("input"), saida = el("span", "v");
  campo.type = "text"; campo.setAttribute("inputmode", "decimal"); campo.className = "dose"; campo.id = "inf-" + k.replace(/[^a-zA-Z0-9]/g, ""); rot.htmlFor = campo.id;
  campo.value = infSel[k] || "";
  const atualiza = () => {
    infSel[k] = campo.value; const d = num(campo.value);
    const v = d == null ? null : vazao(inf, d, w);
    saida.textContent = d == null ? "—" : fmt(Math.min(v, tetoV)) + " mL/h" + (v > tetoV ? " (teto)" : d < inf.min || d > inf.max ? " (fora da faixa)" : "");
  };
  campo.addEventListener("input", atualiza); atualiza();
  const esq = el("span", "k"); esq.appendChild(rot); esq.appendChild(campo);
  ln.appendChild(esq); ln.appendChild(saida); box.appendChild(ln);
  return box;
}
```
