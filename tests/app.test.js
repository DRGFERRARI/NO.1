/* Testes da página: abre o index.html no Chromium e confere cálculos e telas.
   Uso: node tests/app.test.js   (termina com código 0 e "OK <n> verificações", ou 1 com a lista de falhas) */
const path = require("path");
const { chromium } = require("playwright");

const falhas = [];
let total = 0;
function checa(nome, condicao, detalhe) {
  total++;
  if (!condicao) falhas.push(nome + (detalhe ? " — " + detalhe : ""));
}

async function abrir(browser, largura) {
  const page = await browser.newPage({ viewport: { width: largura || 1440, height: 900 } });
  const erros = [];
  page.on("pageerror", e => erros.push(e.message));
  page.on("console", m => { if (m.type() === "error") erros.push(m.text()); });
  await page.goto("file://" + path.resolve(__dirname, "..", "index.html"));
  return { page, erros };
}

/* ---------- Base: cálculos sem erro e campos obrigatórios ---------- */
async function testeBase(browser) {
  const { page, erros } = await abrir(browser);
  const r = await page.evaluate(() => {
    const ruins = [];
    let n = 0;
    [MEDS, ADULTO].forEach(lista => {
      const ped = lista === MEDS;
      lista.forEach(m0 => {
        for (let k = 0; k < (m0.aps ? m0.aps.length : 1); k++) {
          apSel[chave(m0)] = k;
          const m = efetivo(m0);
          [3, 10, 14, 40, 70, 100].forEach(w => {
            (ped ? [null, 2, 18, 60, 150] : [null]).forEach(i => {
              n++;
              let s = "";
              try {
                s = JSON.stringify(calcular(m, w, i)) + regra(m, i) + (m.rx && ped ? JSON.stringify(itemReceita(m, w, i)) : "");
                if (m.inf) s += [vazao(m.inf, m.inf.min, w), vazao(m.inf, m.inf.max, w), m.inf.sol / fatorInf(m.inf, w)].join(",");
              } catch (e) { s = "ERRO " + e.message; }
              if (/NaN|undefined|Infinity|null|ERRO/.test(s)) ruins.push(m0.nome + " ap" + k + " " + w + "kg " + i + "m: " + s.slice(-120));
            });
          });
          if (!ped) ["ind", "obs", "apres", "sus", "fonte", "via"].forEach(c => { if (!m[c]) ruins.push(m0.nome + " ap" + k + ": falta " + c); });
          apSel[chave(m0)] = 0;
        }
      });
    });
    return { n: n, ruins: ruins };
  });
  checa("página abre sem erro de JavaScript", erros.length === 0, erros.join(" | "));
  checa("varredura de cálculos (" + r.n + " combinações)", r.ruins.length === 0, r.ruins.slice(0, 5).join(" || "));
  await page.close();
}

/* ---------- Linhas de prescrição na unidade ---------- */
async function testePS(browser) {
  const { page } = await abrir(browser);
  const r = await page.evaluate(() => {
    const ef = (nome, ap) => { const m0 = ADULTO.filter(x => x.nome === nome)[0]; apSel[chave(m0)] = ap || 0; const m = efetivo(m0); apSel[chave(m0)] = 0; return m; };
    const ruins = [];
    ADULTO.forEach(m0 => { for (let k = 0; k < (m0.aps ? m0.aps.length : 1); k++) { apSel[chave(m0)] = k; const m = efetivo(m0);
      [null, 70].forEach(w => linhasPS(m, w).forEach(t => { if (t !== t.toLocaleUpperCase("pt-BR") || /UNDEFINED|NAN|NULL/.test(t)) ruins.push(m0.nome + ": " + t); }));
      apSel[chave(m0)] = 0; } });
    infSel["A:Noradrenalina"] = "0,2";
    const nora = linhasPS(ef("Noradrenalina"), 70);
    infSel["A:Noradrenalina"] = "5";
    const noraFora = linhasPS(ef("Noradrenalina"), 70);
    infSel["A:Noradrenalina"] = "";
    return {
      dzp40: linhasPS(ef("Diazepam — crise convulsiva"), 40), dzp80: linhasPS(ef("Diazepam — crise convulsiva"), 80), dzpSem: linhasPS(ef("Diazepam — crise convulsiva"), null),
      nalo: linhasPS(ef("Naloxona"), 70), ome: linhasPS(ef("Omeprazol injetável"), 70), noraFora: noraFora,
      onda: linhasPS(ef("Ondansetrona"), 70), ruins: ruins,
      dexa: linhasPS(ef("Dexametasona injetável"), 70), dexaTem: temPS(ADULTO.filter(x => x.nome === "Dexametasona injetável")[0]),
      noraSemPeso: linhasPS(ef("Noradrenalina"), null), nora: nora, noraSemDose: linhasPS(ef("Noradrenalina"), 70),
      vaso: linhasPS(ef("Vasopressina"), null), comPS: ADULTO.filter(temPS).length,
    };
  });
  checa("ondansetrona: menor dose primeiro e tempo do cartão", r.onda[0] === "ONDANSETRONA 4 MG (1 AMP DE 2 ML) EV EM 2–5 MIN" && r.onda[1] === "ONDANSETRONA 8 MG (1 AMP DE 4 ML) EV EM 2–5 MIN", JSON.stringify(r.onda));
  checa("diazepam segue o peso (40 kg = 8 mg) com teto de 10 mg", /^DIAZEPAM 8 MG \(1,6 ML\)/.test(r.dzp40[0] || "") && /^DIAZEPAM 10 MG \(2 ML\)/.test(r.dzp80[0] || "") && r.dzpSem.length === 0, JSON.stringify([r.dzp40, r.dzp80, r.dzpSem]));
  checa("naloxona sem diluição fora do cartão", r.nalo.length === 1 && r.nalo[0] === "NALOXONA 0,4 MG (1 AMP) EV", JSON.stringify(r.nalo));
  checa("omeprazol cita o diluente próprio", r.ome.every(t => /DILUENTE/.test(t)), JSON.stringify(r.ome));
  checa("infusão fora da faixa do cartão sai sem vazão", /A ___ ML\/H$/.test(r.noraFora[0] || ""), JSON.stringify(r.noraFora));
  checa("toda linha em maiúsculas e sem lixo", r.ruins.length === 0, r.ruins.slice(0, 3).join(" | "));
  checa("item com dose não verificada não tem linha", r.dexa.length === 0 && r.dexaTem === false, JSON.stringify(r.dexa));
  checa("infusão por kg sem peso é omitida", r.noraSemPeso.length === 0, JSON.stringify(r.noraSemPeso));
  checa("infusão com dose usa a vazão calculada", r.nora.length === 1 && r.nora[0] === "NORADRENALINA 16 MG DE BASE (4 AMP = 16 ML) + SG 5% 234 ML EV EM BIC A 13,1 ML/H (0,2 MCG/KG/MIN)", JSON.stringify(r.nora));
  checa("infusão sem dose sai com a vazão em branco", r.noraSemDose.length === 1 && /A ___ ML\/H$/.test(r.noraSemDose[0]), JSON.stringify(r.noraSemDose));
  checa("infusão que não depende do peso aparece sem peso", r.vaso.length === 1, JSON.stringify(r.vaso));
  checa("pelo menos 40 itens de emergência com linha", r.comPS >= 40, String(r.comPS));
  await page.close();
}

/* ---------- Conduta da ficha em lista numerada ---------- */
async function testeConduta(browser) {
  const { page, erros } = await abrir(browser);
  await page.click("#modoFicha");
  const ini = await page.evaluate(() => ({ cd: ficha.cd, texto: textoFicha() }));
  checa("conduta começa com o item fixo", ini.cd === "ANAMNESE + EXAME FÍSICO", JSON.stringify(ini.cd));
  checa("ficha intocada não gera texto", ini.texto === "", JSON.stringify(ini.texto));
  await page.evaluate(() => addConduta("RAIO X DE TÓRAX"));
  await page.fill("#f-conc", "alta");
  const t1 = await page.inputValue("#rxTexto");
  checa("formato da conduta numerada", t1 === "CONDUTA:\n1. ANAMNESE + EXAME FÍSICO\n2. RAIO X DE TÓRAX\nCONCLUSÃO: ALTA", JSON.stringify(t1));
  checa("campo da conduta mostra o item acrescentado", (await page.inputValue("#f-cd")) === "ANAMNESE + EXAME FÍSICO\nRAIO X DE TÓRAX");
  await page.fill("#f-cd", "1. ANAMNESE + EXAME FÍSICO\n\n3) raio x de tórax\n   \n- hemograma");
  await page.evaluate(() => addConduta("URINA 1"));
  const t2 = await page.inputValue("#rxTexto");
  checa("renumera após edição manual, sem linhas vazias", t2.indexOf("1. ANAMNESE + EXAME FÍSICO\n2. RAIO X DE TÓRAX\n3. HEMOGRAMA\n4. URINA 1\n") >= 0, JSON.stringify(t2));
  await page.click("text=RECEITA DOMICILIAR");
  await page.locator(".fcampo .btn", { hasText: /^ECG$/ }).click();
  await page.locator(".fcampo .btn", { hasText: /^REAVALIAÇÃO APÓS MEDIDAS$/ }).click();
  const t3 = await page.inputValue("#rxTexto");
  checa("botões rápidos acrescentam itens", /5\. RECEITA DOMICILIAR\n6\. ECG\n/.test(t3), JSON.stringify(t3));
  checa("atalho de conclusão soma com ' + '", /CONCLUSÃO: ALTA \+ REAVALIAÇÃO APÓS MEDIDAS$/.test(t3), JSON.stringify(t3));
  await page.click("#limparRx");
  const fim = await page.evaluate(() => ({ cd: ficha.cd, conc: ficha.conc || "", texto: textoFicha(), campo: document.getElementById("f-cd").value }));
  checa("Limpar devolve a conduta ao item fixo", fim.cd === "ANAMNESE + EXAME FÍSICO" && fim.conc === "" && fim.texto === "" && fim.campo === "ANAMNESE + EXAME FÍSICO", JSON.stringify(fim));
  checa("aba Ficha sem erro de JavaScript", erros.length === 0, erros.join(" | "));
  await page.close();
}

/* ---------- Marcar medicamentos para a conduta ---------- */
async function testeMarcar(browser) {
  const { page, erros } = await abrir(browser);
  const b = await page.evaluate(() => ({
    sem: buscarPS("nausea", 70).map(x => x.nome), com: buscarPS("náusea", 70).map(x => x.nome),
    nora: buscarPS("noradrenalina", null).filter(x => x.nome.indexOf("Noradrenalina") === 0), vazio: buscarPS("a", 70).length, muitos: buscarPS("am", 70).length,
  }));
  checa("busca ignora acentos", JSON.stringify(b.sem) === JSON.stringify(b.com) && b.sem.length > 0, JSON.stringify(b));
  checa("busca por indicação acha ondansetrona", b.sem.some(n => n.indexOf("Ondansetrona") === 0), JSON.stringify(b.sem));
  checa("item por kg sem peso vem sem linha", b.nora.length > 0 && b.nora.every(x => x.linha === null), JSON.stringify(b.nora));
  checa("busca exige 2 letras e devolve no máximo 12", b.vazio === 0 && b.muitos <= 12, b.vazio + " / " + b.muitos);

  const ordem = await page.evaluate(() => ["sal", "dor", "nor", "cal"].map(q => {
    const nq = semAcento(q), r = buscarPS(q, 70).map(x => semAcento(x.item).indexOf(nq) >= 0);
    return { q: q, ok: r.every((porNome, k) => porNome || r.slice(k).every(v => !v)), n: r.length };
  }));
  checa("resultados por nome vêm antes dos achados só pela indicação", ordem.every(o => o.ok), JSON.stringify(ordem));

  await page.click("#modoFicha");
  await page.fill("#f-busca-med", "ondans");
  await page.locator("#f-res .btn").first().click();
  const cd1 = await page.evaluate(() => ficha.cd);
  checa("clique no resultado acrescenta a linha", cd1 === "ANAMNESE + EXAME FÍSICO\nONDANSETRONA 4 MG (1 AMP DE 2 ML) EV EM 2–5 MIN", JSON.stringify(cd1));
  await page.fill("#f-busca-med", "noradrenalina");
  checa("na ficha, item por kg sem peso pede o peso", /informe o peso/i.test(await page.locator("#f-res").innerText()));
  await page.fill("#peso", "70");
  checa("com o peso, a linha por kg aparece na ficha", /NORADRENALINA 16 MG DE BASE/.test(await page.locator("#f-res").innerText()));

  await page.click("#modoAdu");
  await page.fill("#busca", "tramadol"); await page.waitForTimeout(300);
  const card = page.locator(".card", { has: page.locator("h3", { hasText: "Tramadol" }) });
  checa("cartão tem seletor de linha e botão", (await card.locator("select.ps option").count()) === 2 && (await card.locator(".btn", { hasText: "+ Conduta" }).count()) === 1);
  await card.locator("select.ps").selectOption("1");
  await card.locator(".btn", { hasText: "+ Conduta" }).click();
  const cd2 = await page.evaluate(() => ({ cd: ficha.cd, classe: document.body.className, aba: document.getElementById("modoFicha").textContent }));
  checa("botão do cartão acrescenta a linha escolhida", /\nTRAMADOL 100 MG \(1 AMP DE 2 ML\) \+ SF 0,9% 100 ML EV EM 20–30 MIN$/.test(cd2.cd), JSON.stringify(cd2.cd));
  checa("marcar no modo Adulto não troca de aba", cd2.classe.indexOf("fichamodo") < 0, cd2.classe);
  checa("aba Ficha mostra quantos itens foram marcados", cd2.aba === "Ficha (3)", cd2.aba);
  await page.fill("#peso", ""); await page.fill("#busca", "noradrenalina"); await page.waitForTimeout(300);
  const nora = page.locator(".card", { has: page.locator("h3", { hasText: "Noradrenalina" }) });
  checa("item por kg sem peso tem o botão desabilitado", await nora.locator(".btn", { hasText: "+ Conduta" }).isDisabled());
  checa("marcação sem erro de JavaScript", erros.length === 0, erros.join(" | "));
  await page.close();
}

/* ---------- Receita de alta no modo Adulto ---------- */
async function testeReceitaAdulto(browser) {
  const { page, erros } = await abrir(browser);
  await page.fill("#peso", "14"); await page.fill("#idade", "3");
  await page.locator(".card", { has: page.locator("h3", { hasText: "Amoxicilina — dose padrão" }) }).locator(".btn", { hasText: "+ Receita" }).click();
  const ped = await page.inputValue("#rxTexto");
  checa("receita pediátrica inalterada", ped === "USO ORAL\n\n1) Amoxicilina 250 mg/5 mL, suspensão oral — 95 mL no total\n   Dar 4,5 mL por via oral de 8 em 8 horas por 7 dias.", JSON.stringify(ped));
  await page.click("#limparRx");

  await page.click("#modoAdu"); await page.fill("#peso", "");
  checa("sem itens marcados, o painel fica oculto no modo Adulto", !(await page.locator("#painel").isVisible()));
  await page.fill("#busca", "prednisona"); await page.waitForTimeout(300);
  const card = page.locator(".card", { has: page.locator("h3", { hasText: /^Prednisona/ }) });
  await card.locator(".btn", { hasText: "+ Receita" }).click();
  checa("painel de receita visível no modo Adulto", await page.locator("#painel").isVisible());
  const r1 = await page.inputValue("#rxTexto");
  checa("receita de adulto com texto fixo", r1 === "USO ORAL\n\n1) Prednisona 20 mg, comprimido\n   Tomar 2 comprimidos (40 mg) por via oral 1 vez ao dia por 5 dias.", JSON.stringify(r1));
  await card.locator("select").first().selectOption("1");
  const r2 = await page.inputValue("#rxTexto");
  checa("receita acompanha a apresentação escolhida", r2.indexOf("1) Prednisona 5 mg, comprimido\n   Tomar 8 comprimidos (40 mg)") >= 0, JSON.stringify(r2));
  const r3 = await page.evaluate(() => {
    const m = ADULTO.filter(x => x.nome === "Captopril")[0];
    m.rx = { nome: "Antibiótico de teste 500 mg", txt: "Tomar 1 comprimido de 8 em 8 horas por 7 dias.", ctrl: "atm" };
    selecionados["A:Captopril"] = true;
    return gerarReceita(null, null);
  });
  checa("antimicrobiano sai em bloco próprio, com numeração própria", /USO ORAL\n\n1\) Prednisona[\s\S]*\n\n\nANTIMICROBIANO — RECEITA EM 2 VIAS\n\n1\) Antibiótico de teste 500 mg\n   Tomar 1 comprimido/.test(r3), JSON.stringify(r3));
  checa("receita de adulto sem erro de JavaScript", erros.length === 0, erros.join(" | "));
  await page.close();
}

/* ---------- Desempenho com a lista grande ---------- */
async function testeDesempenho(browser) {
  const { page, erros } = await abrir(browser);
  await page.click("#modoAdu");
  const nCats = await page.evaluate(() => catsMed().length);
  checa("modo Adulto em 'Todos' não desenha cartões", (await page.locator("#lista .card.med").count()) === 0);
  checa("mostra um botão por categoria", (await page.locator("#lista .abrecat").count()) === nCats, String(nCats));
  await page.locator("#lista .abrecat").first().click();
  checa("abrir a categoria desenha os cartões dela", (await page.locator("#lista .card.med").count()) > 0);
  checa("o filtro ativo acompanha a categoria aberta", (await page.locator(".chip.on").innerText()) === (await page.evaluate(() => catsMed()[0])));
  await page.locator(".chip", { hasText: /^Todos$/ }).click();
  await page.evaluate(() => { window.nDesenhos = 0; const original = window.render; window.render = function () { window.nDesenhos++; return original.apply(this, arguments); }; });
  await page.type("#busca", "noradre", { delay: 15 });
  await page.waitForTimeout(400);
  checa("digitar na busca redesenha uma vez só", (await page.evaluate(() => window.nDesenhos)) === 1, String(await page.evaluate(() => window.nDesenhos)));
  checa("a busca desenha os cartões encontrados", (await page.locator("#lista .card.med").count()) > 0);
  await page.click("#modoPed");
  checa("a pediatria continua desenhando tudo em 'Todos'", (await page.locator("#lista .card.med").count()) > 50);
  checa("desempenho sem erro de JavaScript", erros.length === 0, erros.join(" | "));
  await page.close();
}

const testes = [testeBase, testePS, testeConduta, testeMarcar, testeReceitaAdulto, testeDesempenho];

(async () => {
  const browser = await chromium.launch();
  for (const t of testes) {
    try { await t(browser); } catch (e) { falhas.push(t.name + ": exceção — " + e.message.split("\n")[0]); total++; }
  }
  await browser.close();
  if (falhas.length) { console.log("FALHOU " + falhas.length + " de " + total + ":\n- " + falhas.join("\n- ")); process.exit(1); }
  console.log("OK " + total + " verificações");
})();

