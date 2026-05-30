import { registerChapter } from "./chapters";

registerChapter({
  slug: "viteze",
  title: "Viteze maxime legale",
  icon: "⚡",
  description: "Limite de viteză și situații de reducere",
  sections: [
    {
      title: "În localități",
      content: `
Viteza maximă legală în localități este stabilită prin lege și depinde de **tipul drumului** și **zona** în care vă aflați.

### Limite generale în localități

- **50 km/h** — viteza maximă admisă pe toate drumurile din localități (pentru toate categoriile de vehicule)
- **Maximum 80 km/h** — pe anumite sectoare de drum din localități, special semnalizate, pentru vehiculele din categoriile **A** și **B**
- **20 km/h** — în **zonele rezidențiale**, destinate protejării zonelor locuite
- **5 km/h** — în **zonele pietonale**, unde vehiculele au acces restricționat

### Reguli importante

- Limita de 50 km/h se aplică din momentul intrării în localitate (indicat de indicatorul de localitate).
- Sectoarele cu 80 km/h trebuie să fie **semnalizate explicit** cu indicator de viteză.
- În zonele rezidențiale și pietonale, **pietonii au prioritate absolută**.
- Chiar dacă limita legală este de 50 km/h, conducătorul trebuie să adapteze viteza la condițiile de drum, trafic și vizibilitate.

> **Atenție:** Limita de 50 km/h este **maximul legal**, nu viteza recomandată. În condiții de ploaie, aglomerație sau vizibilitate redusă, trebuie să circulați cu o viteză mult mai mică.
`,
      quizzes: [
        {
          question: "Care este viteza maximă admisă în localități, ca regulă generală?",
          options: [
            "30 km/h",
            "50 km/h",
            "70 km/h",
            "80 km/h"
          ],
          correctIndex: 1,
          explanation: "Viteza maximă admisă în localități este de 50 km/h ca regulă generală, pentru toate categoriile de vehicule."
        },
        {
          question: "Care este viteza maximă admisă în zona rezidențială?",
          options: [
            "50 km/h",
            "30 km/h",
            "20 km/h",
            "10 km/h"
          ],
          correctIndex: 2,
          explanation: "În zona rezidențială viteza maximă admisă este de 20 km/h. În zona pietonală limita este și mai mică: 5 km/h."
        }
      ]
    },
    {
      title: "În afara localităților",
      content: `
Vitezele maxime admise în afara localităților variază în funcție de **tipul drumului** și **categoria vehiculului**.

### Tabel viteze maxime (km/h)

<table>
<thead>
<tr><th>Tip drum</th><th>Cat. A, B</th><th>Cat. C, D</th><th>Cat. A1, B1, C1</th></tr>
</thead>
<tbody>
<tr><td><strong>Autostradă</strong></td><td>130</td><td>110</td><td>90</td></tr>
<tr><td><strong>Drum expres / european (E)</strong></td><td>100</td><td>90</td><td>80</td></tr>
<tr><td><strong>Alte drumuri</strong> (naționale, județene etc.)</td><td>90</td><td>80</td><td>70</td></tr>
<tr><td><strong>Tractoare / mopede</strong></td><td colspan="3">45 km/h (pe toate drumurile)</td></tr>
</tbody>
</table>

### Reduceri speciale

- **Cu remorcă** — viteza maximă se reduce cu **10 km/h** față de limita normală a categoriei respective
- **Gabarite depășite** — vehiculele cu mase și/sau dimensiuni de gabarit depășite circulă cu maximum **40 km/h** în localități și **70 km/h** în afara localităților
- **Începători** (cu mai puțin de 1 an de experiență) — viteza maximă se reduce cu **20 km/h** față de limita normală

### Exemplu practic

Un conducător **începător** cu permis categoria B, pe autostradă:
- Limita normală: 130 km/h
- Reducere începător: −20 km/h
- **Viteză maximă: 110 km/h**

> **Rețineți:** Pe autostradă, viteza minimă obligatorie este de **50 km/h**. Vehiculele care nu pot atinge această viteză (tractoare, mopede) **nu au voie** pe autostradă.
`,
      quizzes: [
        {
          question: "Care este viteza maximă admisă pe autostradă pentru un autoturism (cat. B)?",
          options: [
            "100 km/h",
            "110 km/h",
            "130 km/h",
            "150 km/h"
          ],
          correctIndex: 2,
          explanation: "Viteza maximă admisă pe autostradă pentru vehiculele din categoriile A și B este de 130 km/h."
        },
        {
          question: "Cu cât se reduce viteza maximă pentru un conducător începător (sub 1 an)?",
          options: [
            "Cu 10 km/h",
            "Cu 20 km/h",
            "Cu 30 km/h",
            "Cu 50 km/h"
          ],
          correctIndex: 1,
          explanation: "Conducătorii începători (cu mai puțin de 1 an de experiență) au viteza maximă redusă cu 20 km/h față de limita normală a categoriei vehiculului."
        },
        {
          question: "Care este viteza maximă pe drum expres pentru un vehicul de categoria C?",
          options: [
            "100 km/h",
            "80 km/h",
            "90 km/h",
            "110 km/h"
          ],
          correctIndex: 2,
          explanation: "Pe drum expres sau european (E), vehiculele din categoria C au viteza maximă admisă de 90 km/h."
        },
        {
          question: "Cu cât se reduce viteza maximă atunci când trageți o remorcă?",
          options: [
            "Cu 5 km/h",
            "Cu 10 km/h",
            "Cu 20 km/h",
            "Cu 30 km/h"
          ],
          correctIndex: 1,
          explanation: "Atunci când tractați o remorcă, viteza maximă se reduce cu 10 km/h față de limita normală a categoriei respective."
        }
      ]
    },
    {
      title: "Reducerea la 30 sau 50 km/h",
      content: `
Există **10 situații** reglementate de legislație în care conducătorii sunt obligați să reducă viteza la **30 km/h** sau **50 km/h**, indiferent de limita de viteză a drumului respectiv.

### Situații de reducere a vitezei

1. **Intersecții nedirijate** — intersecții fără semafor sau polițist, unde se aplică regulile de prioritate
2. **Treceri de pietoni** nesemaforizate — trebuie să reduceți viteza și să acordați prioritate pietonilor
3. **Vizibilitate redusă sub 100 m** — cauzată de ceață, ploaie torențială, ninsoare abundentă etc.
4. **Polei sau gheață pe carosabil** — carosabilul este acoperit cu strat de gheață
5. **Depășirea coloanelor de vehicule oprite** — la trecerea pe lângă vehicule oprite în coloană
6. **Trecerea pe lângă grupuri de copii** sau grupuri organizate de pietoni
7. **Trecerea pe lângă animale** aflate pe carosabil sau pe marginea drumului
8. **Apropierea de stații de transport public** — când pasagerii urcă sau coboară
9. **Zone de lucrări** — unde se desfășoară lucrări pe carosabil
10. **Treceri la nivel cu calea ferată** — la apropierea de intersecția cu linia ferată

> **Important:** Aceste reduceri de viteză sunt obligatorii și se aplică **suplimentar** față de orice altă limită de viteză. De exemplu, dacă circulați pe un drum cu limita de 90 km/h și întâlniți polei, trebuie să reduceți la 30 km/h.
`,
      quizzes: [
        {
          question: "Când trebuie să reduceți viteza la trecerea de pietoni nesemaforizată?",
          options: [
            "Doar dacă sunt pietoni vizibili",
            "Întotdeauna, indiferent dacă sunt pietoni sau nu",
            "Doar noaptea",
            "Doar în localități"
          ],
          correctIndex: 1,
          explanation: "Viteza trebuie redusă întotdeauna la apropierea de trecerea de pietoni nesemaforizată, indiferent dacă sunt pietoni sau nu. Este una din cele 10 situații obligatorii de reducere a vitezei."
        },
        {
          question: "La ce valoare a vizibilității reduse trebuie să reduceți viteza?",
          options: [
            "Sub 200 m",
            "Sub 150 m",
            "Sub 100 m",
            "Sub 50 m"
          ],
          correctIndex: 2,
          explanation: "Viteza trebuie redusă când vizibilitatea este sub 100 m, indiferent de cauza reducerii vizibilității (ceață, ploaie torențială, ninsoare etc.)."
        }
      ]
    },
    {
      title: "Alte reduceri de viteză",
      content: `
Pe lângă cele 10 situații standard, există și alte condiții în care legislația impune **reducerea vitezei** sau adoptarea unui comportament prudent.

### Vehicule prioritare

La întâlnirea **vehiculelor cu regim prioritar** (ambulanțe, pompieri, poliție) aflate în misiune cu semnale luminoase și sonore în funcțiune, trebuie să:
- **Reduceți viteza**
- Eliberați banda de circulație
- Dacă este necesar, **opriți** pentru a le acorda prioritate

### Stații de transport public

La trecerea pe lângă **stațiile de transport public** unde pasagerii urcă sau coboară:
- Reduceți viteza și fiți pregătiți să opriți
- Acordați atenție sporită pietonilor care pot traversa

### Condiții de noapte

Pe timpul nopții, la **întâlnirea cu vehicule din sens opus**, trebuie să:
- Trecerea de la faza lungă la faza scurtă la o distanță de minimum **200 m**
- Reducerea vitezei dacă sunteți orbiți de luminile vehiculului din sens opus

### Condiții meteo nefavorabile

- **Ploaie** — reducere viteză, distanță de siguranță mărită
- **Ninsoare/polei** — viteză foarte redusă, fără manevre bruste
- **Ceață** — folosirea luminilor de ceață, viteză adaptată vizibilității

![Limite de viteză tabel rezumat](/images/page34_img-85.jpeg)

> **Principiu general:** Viteza trebuie adaptată **permanent** la condițiile de drum, trafic, vizibilitate și meteo. Limita legală este maximul permis în condiții ideale — în condiții dificile, trebuie să circulați cu o viteză semnificativ mai mică.
`,
      quizzes: [
        {
          question: "La ce distanță trebuie să treceți de la faza lungă la faza scurtă când întâlniți un vehicul din sens opus?",
          options: [
            "La 100 m",
            "La 150 m",
            "La 200 m",
            "La 300 m"
          ],
          correctIndex: 2,
          explanation: "La întâlnirea cu vehicule din sens opus pe timpul nopții, trebuie să treceți de la faza lungă la faza scurtă la o distanță de minimum 200 m."
        },
        {
          question: "Ce trebuie să faceți la întâlnirea unui vehicul prioritar cu semnale în funcțiune?",
          options: [
            "Accelerați pentru a elibera drumul mai repede",
            "Reduceți viteza, eliberați banda și, dacă e necesar, opriți",
            "Continuați normal, vehiculul prioritar vă va ocoli",
            "Claxonați pentru a semnala prezența"
          ],
          correctIndex: 1,
          explanation: "La întâlnirea vehiculelor prioritare cu semnale în funcțiune, trebuie să reduceți viteza, să eliberați banda de circulație și, dacă este necesar, să opriți pentru a le acorda prioritate."
        }
      ]
    }
  ]
});
