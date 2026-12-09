# Routes — Doses PS

One HTML file, no router. Three modes switched by the buttons in the header (`trocarModo(novo)`):

| Mode | Button | What renders |
|---|---|---|
| `ped` (Pediatria) | #modoPed | Weight + age inputs, search, category chips; grid of pediatric medication cards with weight-based doses; right panel = prescription text |
| `adu` (Adulto) | #modoAdu | Weight input, search, emergency category chips; landing "Todos" shows two groups of category buttons (Emergência / Pronto-socorro geral e alta); a category shows a grid of medication cards; right panel = prescription text when items are marked |
| `ficha` (Ficha) | #modoFicha | Left: chart form (anamnesis, vitals, physical exam, conclusion, conduct list with medication search); right: generated chart text |

Target device: desktop 1366×768 (hospital PC) and a MacBook; also usable on a phone.
