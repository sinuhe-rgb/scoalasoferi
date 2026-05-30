import { registerChapter } from "./chapters";

registerChapter({
  slug: "semnalizarea",
  title: "Semnalizarea rutieră",
  icon: "🚥",
  description: "Semnale, semafoare și ordinea de prioritate",
  sections: [
    {
      title: "Ordinea de prioritate a semnalizării",
      content: `
Participanții la trafic trebuie să respecte mijloacele de semnalizare într-o **ordine strictă de prioritate**. Când două sau mai multe semnalizări se contrazic, se respectă cea cu prioritate mai mare.

**Ordinea de prioritate** este următoarea:

1. **Semnalele polițistului rutier** — au prioritate absolută față de orice altă semnalizare
2. **Semnalele speciale de avertizare** (luminoase și/sau sonore) — ale autovehiculelor cu regim prioritar
3. **Semnalizarea temporară** — instalată pentru lucrări sau situații speciale
4. **Semnalele luminoase** (semafoare) — reglementează circulația la intersecții
5. **Indicatoarele** — montate pe marginea drumurilor
6. **Marcajele** — aplicate pe carosabil
7. **Regulile de circulație** — prevăzute de legislație

> **Important:** Dacă semnalele polițistului contrazic semaforul, se respectă semnalele polițistului!

**Mijloacele de semnalizare** cuprind:
- Sisteme de semnalizare luminoasă și/sau sonoră
- Indicatoare
- Marcaje
- Alte dispozitive speciale destinate organizării și dirijării circulației
`,
      quizzes: [
        {
          question: "Care este prima în ordinea de prioritate a semnalizării rutiere?",
          options: [
            "Semnalele polițistului rutier",
            "Semnalele luminoase (semafoare)",
            "Indicatoarele",
            "Marcajele"
          ],
          correctIndex: 0,
          explanation: "Semnalele polițistului rutier au prioritate absolută, fiind pe primul loc în ordinea de prioritate a semnalizării."
        }
      ]
    },
    {
      title: "Semnalele polițistului rutier",
      content: `
Polițistul rutier dirijează circulația prin **semnale cu brațele** sau din **autovehicul**. Aceste semnale au prioritate absolută față de orice altă semnalizare.

### Semnalele de bază

- **Brațul ridicat vertical** = **ATENȚIE OPRIRE** pentru toți participanții la trafic
  - **Excepții:** cei care nu mai pot opri în condiții de siguranță și cei deja angajați în traversarea drumului

- **Brațul sau brațele întinse orizontal** = **OPRIRE** pentru toți participanții care vin din direcțiile care intersectează brațele polițistului
  - După coborârea brațelor = **oprire** pentru cei care vin din față și din spate

![Semnalele polițistului rutier](/images/page9_img-18.jpeg)
![Semnalele polițistului rutier - continuare](/images/page10_img-19.jpeg)

### Semnale pe timp de noapte

- **Balansarea luminii roșii** sau a **bastonului reflectorizant** = **oprire** pentru cei cărora li se adresează semnalul

### Semnale pentru reglarea vitezei

- **Rotirea vioaie a brațului** = **mărirea vitezei** de deplasare
- **Balansarea brațului de sus în jos** (cu palma orientată spre sol) = **reducerea vitezei** de deplasare

### Semnale din autovehiculul poliției

- **Semnalul pe DREAPTA** = oprire pentru vehiculele din spatele autovehiculului poliției
- **Semnalul pe STÂNGA** = oprire pentru vehiculele aflate pe partea stângă sau din sens opus

> **Rețineți:** Când polițistul stă cu fața sau spatele spre voi, aveți **ROȘU** (oprire). Când polițistul stă lateral (cu umărul spre voi), aveți **VERDE** (puteți trece).
`,
      quizzes: [
        {
          question: "Ce semnifică brațul ridicat vertical al polițistului rutier?",
          options: [
            "Trecerea este permisă",
            "Atenție oprire pentru toți participanții la trafic",
            "Mărirea vitezei de deplasare",
            "Reducerea vitezei"
          ],
          correctIndex: 1,
          explanation: "Brațul ridicat vertical al polițistului semnifică ATENȚIE OPRIRE pentru toți participanții la trafic, cu excepția celor care nu mai pot opri în siguranță sau sunt deja angajați în traversare."
        },
        {
          question: "Ce semnifică rotirea vioaie a brațului de către polițistul rutier?",
          options: [
            "Oprirea imediată",
            "Reducerea vitezei",
            "Mărirea vitezei de deplasare",
            "Atenție, pericol"
          ],
          correctIndex: 2,
          explanation: "Rotirea vioaie a brațului de către polițistul rutier semnifică mărirea vitezei de deplasare."
        }
      ]
    },
    {
      title: "Semnale speciale de avertizare",
      content: `
Autovehiculele cu regim prioritar folosesc **semnale speciale de avertizare** luminoase și sonore. Conducătorii celorlalte vehicule trebuie să reacționeze diferit, în funcție de culoarea luminii speciale.

### Lumina ROȘIE (poliție, pompieri)

- Conducătorii vehiculelor sunt obligați să **OPREASCĂ IMEDIAT** pe acostament sau pe marginea drumului
- La intersecții, trebuie să **acorde prioritate** vehiculelor cu semnale roșii

> **Atenție:** Oprirea trebuie făcută imediat, indiferent de situație!

### Lumina ALBASTRĂ (poliție, jandarmerie, ambulanță, SRI etc.)

- Conducătorii vehiculelor trebuie să **REDUCĂ VITEZA**
- Trebuie să circule cât mai aproape de **marginea drumului**
- La intersecții, trebuie să **acorde prioritate** vehiculelor cu semnale albastre

### Lumina GALBENĂ (vehicule cu gabarite depășite, substanțe periculoase, deszăpezire)

- Conducătorii vehiculelor trebuie să manifeste **ATENȚIE SPORITĂ**
- Indică prezența unor vehicule speciale sau situații care necesită prudență
`,
      quizzes: [
        {
          question: "Ce obligație au conducătorii auto când întâlnesc un vehicul cu lumină roșie specială?",
          options: [
            "Reducerea vitezei",
            "Oprirea imediată pe acostament sau marginea drumului",
            "Atenție sporită",
            "Mărirea vitezei pentru a elibera drumul"
          ],
          correctIndex: 1,
          explanation: "La întâlnirea unui vehicul cu lumină roșie specială (poliție, pompieri), conducătorii auto sunt obligați să oprească imediat pe acostament sau pe marginea drumului."
        },
        {
          question: "Ce obligație au conducătorii auto la întâlnirea unui vehicul cu lumină albastră specială?",
          options: [
            "Oprirea imediată pe acostament",
            "Mărirea vitezei",
            "Reducerea vitezei și acordarea priorității la intersecții",
            "Continuarea deplasării fără nicio modificare"
          ],
          correctIndex: 2,
          explanation: "La întâlnirea unui vehicul cu lumină albastră specială (ambulanță, poliție, jandarmerie, SRI etc.), conducătorii trebuie să reducă viteza, să circule aproape de marginea drumului și să acorde prioritate la intersecții."
        }
      ]
    },
    {
      title: "Semnale luminoase (semafoare)",
      content: `
Semafoarele reglementează circulația la intersecții și pe alte porțiuni de drum. Fiecare culoare are o semnificație precisă.

### Culoarea VERDE

- **Permite trecerea** vehiculelor și pietonilor
- **Săgețile verzi intermitente** = trecerea este permisă **doar în direcția indicată** de săgeată
- **Se interzice** intrarea în intersecție dacă există riscul de **blocare a intersecției**

### Culoarea ROȘIE

- **Interzice trecerea** vehiculelor
- Vehiculele trebuie să oprească **înaintea marcajului** de oprire sau **în dreptul semaforului**

### Culoarea GALBENĂ

- **Interzice trecerea** vehiculelor
- **Excepție:** dacă te afli prea aproape de semafor ca să oprești în condiții de siguranță, poți continua

### GALBEN + ROȘU (simultan)

- **Interzic trecerea** — semnalează trecerea iminentă la verde, dar vehiculele nu au voie să pornească încă

### GALBEN intermitent

- **Permite trecerea** vehiculelor, dar cu **viteză redusă**
- Trebuie respectate regulile de circulație aplicabile (prioritate de dreapta etc.)

![Semafor verde](/images/page11_img-20.jpeg)
![Semafor roșu](/images/page11_img-21.jpeg)
![Semafor galben](/images/page11_img-22.jpeg)

> **Rețineți:** Galbenul fix **interzice** trecerea — singura excepție este dacă vă aflați prea aproape de linia de stopare și nu puteți opri în siguranță.
`,
      quizzes: [
        {
          question: "Semnalul galben al semaforului permite trecerea?",
          options: [
            "Da, întotdeauna",
            "Nu, niciodată",
            "Nu, cu excepția situației în care ești prea aproape pentru a opri în siguranță",
            "Da, dar cu viteză redusă"
          ],
          correctIndex: 2,
          explanation: "Semnalul galben interzice trecerea, cu excepția situației în care conducătorul se află prea aproape de semafor pentru a opri în condiții de siguranță."
        },
        {
          question: "Galbenul intermitent al semaforului permite trecerea?",
          options: [
            "Nu, interzice trecerea",
            "Da, cu viteză redusă și respectând regulile de circulație",
            "Da, cu viteză maximă",
            "Doar pentru vehiculele prioritare"
          ],
          correctIndex: 1,
          explanation: "Galbenul intermitent permite trecerea vehiculelor, dar cu viteză redusă și cu respectarea regulilor de circulație aplicabile (prioritate de dreapta etc.)."
        }
      ]
    },
    {
      title: "Semnalizarea temporară",
      content: `
**Semnalizarea temporară** se instalează pe drumuri în cazul unor **lucrări**, **accidente** sau **alte situații speciale** care modifică regimul normal de circulație.

### Caracteristici principale

- Folosește **aceleași indicatoare** ca semnalizarea permanentă
- Diferența esențială: indicatoarele temporare au **fond GALBEN** în loc de fond alb
- **Semnalizarea temporară are prioritate** față de semnalizarea permanentă (indicatoare și marcaje obișnuite)
- Este amplasată pentru a avertiza și ghida participanții la trafic în zona afectată

> **Reține:** Fondul galben = semnalizare temporară, fondul alb = semnalizare permanentă.
`,
      quizzes: [
        {
          question: "Pe ce fond sunt indicatoarele de semnalizare temporară?",
          options: [
            "Fond alb",
            "Fond roșu",
            "Fond galben",
            "Fond albastru"
          ],
          correctIndex: 2,
          explanation: "Indicatoarele de semnalizare temporară se deosebesc de cele permanente prin fondul galben, în loc de fondul alb obișnuit."
        }
      ]
    }
  ]
});
