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

const testes = [testeBase];

(async () => {
  const browser = await chromium.launch();
  for (const t of testes) {
    try { await t(browser); } catch (e) { falhas.push(t.name + ": exceção — " + e.message.split("\n")[0]); total++; }
  }
  await browser.close();
  if (falhas.length) { console.log("FALHOU " + falhas.length + " de " + total + ":\n- " + falhas.join("\n- ")); process.exit(1); }
  console.log("OK " + total + " verificações");
})();

