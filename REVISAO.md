# Revisão das doses — 08/12/2026

Registro do que foi conferido, corrigido e do que ficou sem confirmação na calculadora (`index.html`).

## Como foi feita

Cada medicamento foi comparado com fontes públicas: bulas profissionais de fabricantes (GSK, Abbott, Cristália, Fresenius, Blau), RENAME 2024, documentos do Ministério da Saúde, SBP, SBPT, SBC, GINA 2026 e diretrizes internacionais (CPS, RCH Melbourne, AES, EMA, FDA).

Limites da revisão:

- O bulário da ANVISA, o BNF for Children, o Red Book e o texto do PALS/AHA não puderam ser abertos.
- Várias bulas foram lidas em cópias de sites agregadores (em geral a bula do paciente), não no documento do fabricante. No cartão, a fonte traz "cópia" ou "agregador" nesses casos.
- A revisão foi feita por pesquisa automatizada. Ela não substitui a conferência do médico nem o protocolo do serviço.

Em cada cartão, a linha "Fonte" diz de onde veio a dose, e "Não verificado em fonte" lista o que não foi confirmado.

## Correções de segurança

| Medicamento | Problema encontrado | Correção |
|---|---|---|
| Metronidazol suspensão | Benzoilmetronidazol 40 mg/mL equivale a 25 mg/mL de metronidazol; o volume saía cerca de 40% menor | Cálculo com 25 mg/mL; amebíase em 50 mg/kg/dia, 4 tomadas |
| Oseltamivir | Menores de 1 ano recebiam 30 mg fixos (até 2,5 vezes a dose) | Dose por kg conforme a idade (3 ou 3,5 mg/kg/dose), em mL da diluição |
| Dipirona | "1 gota/kg" passava da dose única máxima da bula em vários pesos | Teto por faixa de peso da bula; receita com 15 mg/kg |
| Azitromicina | Receita com 10 mg/kg por 5 dias (67% acima do total da bula) | 10 mg/kg por 3 dias |
| Adrenalina IM | Teto único de 0,5 mg | 0,3 mg em crianças; 0,5 mg só com idade ≥ 12 anos informada |
| Prednisolona | Tetos por idade do GINA só no texto | Tetos de 20, 30 e 40 mg aplicados no cálculo |
| Prometazina IM | 0,5–1 mg/kg, teto de 25 mg, sem fonte | 0,25–0,5 mg/kg, teto de 12,5 mg em < 12 anos; marcada como fora de bula |
| Ondansetrona oral | Receita de 8/8 h por 2 dias; 8 mg em < 12 anos | Dose única; 8 mg só em ≥ 12 anos |
| Dimenidrinato | Teto único estourava o máximo diário de 2–6 anos; IV com teto de 50 mg | Teto por idade nas gotas; IV com teto de 30 mg, 6/6 h |
| Ivermectina | Faltava a contraindicação em < 5 anos | Idade mínima de 5 anos; repetição deixou de ser fixa |
| Lactulose | Dose por kg bem acima da bula | Dose de bula por idade |
| Dexametasona injetável | Só 4 mg/mL; a ampola de 2 mg/mL daria metade da dose | Seletor de apresentação |
| Gentamicina | Sem teto; risco de trocar ampolas de 10, 20 e 40 mg/mL | Seletor de ampola; dose de adulto a partir de 40 kg |
| Fenobarbital | Não avisava que a ampola de 200 mg/mL é IM | Aviso no cartão; cálculo só com 100 mg/mL |
| Hidrocortisona IV | 4–5 mg/kg e "ataque de 10 mg/kg" sem fonte | 2–4 mg/kg/dose, teto de 100 mg |
| Salbutamol spray | Mínimo de 2 jatos na crise; alta com 24 jatos/dia | Mínimo de 4 jatos; alta com 2–4 jatos se necessário, máx. 12 em 24 h |
| Ipratrópio | 40 gotas a partir de 6 anos | 40 gotas só em > 12 anos |
| Glicose | 2–5 mL/kg de SG 10% | 5–10 mL/kg (0,5–1 g/kg) |
| Holliday-Segar | Teto de 2.400 mL/dia | Teto de 2.000 mL/dia |
| Ceftriaxona, oxacilina | Concentração arredondada para 100 mg/mL | 95 e 93 mg/mL, conforme a bula |
| Ampicilina | Diluição assumida diferente da bula | Seletor com três diluições |

Ajuste de 08/12/2026, após comparação com o WeMEDS: a receita de sulfametoxazol + trimetoprima passou a usar 6 mg/kg/dia (bula brasileira) por padrão, com 8 mg/kg/dia como opção para infecção urinária e duração padrão de 10 dias; o volume da receita deixou de ser arredondado acima do máximo da faixa, em todos os medicamentos.

Inclusão de 08/12/2026: acetilcisteína, acebrofilina, budesonida spray nasal e dexclorfeniramina + betametasona, com doses fixas de bula por idade (bula Fluimucil da Zambon lida no site do fabricante; Brondilat, Celestamine, Busonid, Budecort Aqua e Noex lidas em cópias). Não verificado: duração do tratamento de acebrofilina e de dexclorfeniramina + betametasona (a receita usa 5 dias), dose de acebrofilina entre 12 e 18 anos e volume do soro fisiológico para inalação.

Outros ajustes: tetos de bula para menores de 12 anos no ibuprofeno e no paracetamol; dexclorfeniramina com dose fixa por idade; faixa do sulfametoxazol + trimetoprima reduzida para 6–8 mg/kg/dia; limite de 40 mg/kg/dia de amoxicilina + clavulanato 8/8 h em menores de 2 anos; morfina marcada como fora de bula; inclusão do Plano C; correções nos textos dos tópicos.

## Confirmados sem alteração de dose

Amoxicilina (padrão e alta), amoxicilina + clavulanato 12/12 h, cefalexina, claritromicina, albendazol, nistatina oral, zinco, loratadina, hidroxizina, bromoprida, metoclopramida, clindamicina, penicilina benzatina, adrenalina na PCR, SRO planos A e B, salbutamol para nebulização.

## Não verificado em fonte lida

Estes valores foram mantidos por serem de uso corrente, mas nenhuma fonte aberta os confirmou:

- Tetos: amoxicilina 4 g/dia, cefalexina 4 g/dia, clindamicina 900 mg/dose, oxacilina e ampicilina 12 g/dia, penicilina cristalina 24 milhões de UI/dia, fenitoína e fenobarbital 1.000 mg, diazepam 10 mg, dexametasona no crupe 10 mg.
- Doses: metronidazol 15 mg/kg/dia na giardíase; prometazina em mg/kg; midazolam IV 0,1–0,2 mg/kg; gentamicina em dose única diária; adrenalina nebulizada 0,5 mL/kg; glicose 2 mL/kg.
- Apresentações e preparo: gotas por mL de genéricos de paracetamol e do salbutamol; suspensões de paracetamol de 100 e 32 mg/mL; concentração da ondansetrona injetável; se o orodispersível de ondansetrona e o comprimido de ivermectina podem ser partidos; diluição IM da ceftriaxona; diluente da hidrocortisona; preparo e validade do SRO.
- Tópicos: posologia de miconazol e dexametasona creme; idade mínima da permetrina 1%; volume do soro nasal.
- Plano C: o cartaz do Ministério da Saúde traz 30 mL/kg em 30 min para ≥ 1 ano; o guia da SBP traz 10 mL/kg. Conferir o cartaz do serviço.

## Apresentações

A calculadora tem 64 medicamentos e 124 apresentações. Nas formas sólidas, o cálculo só propõe comprimidos ou cápsulas quando a dose fecha com unidades inteiras; caso contrário, indica a forma líquida.
