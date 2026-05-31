import { registerChapter } from "./chapters";

registerChapter({
  slug: "viteze",
  title: "Viteze maxime legale",
  icon: "⚡",
  description: "Limite de viteză și situații de reducere",
  sections: [
    {
      title: "Limita de viteză în localități",
      content: `
Limita maximă de viteză în localități este stabilită prin lege pentru siguranța tuturor participanților la trafic.

### Regula generală

- **50 km/h** — viteza maximă admisă în localități, pentru toate categoriile de vehicule

### Excepții pe anumite sectoare

Pe anumite sectoare de drum din interiorul localităților, pentru vehiculele din **categoriile A și B**, viteza maximă poate fi majorată până la **80 km/h**, cu condiția obținerii **avizului poliției rutiere** și semnalizării corespunzătoare.

### Limite inferioare de viteză

Autoritățile pot impune și **limite inferioare de viteză**, sub care nu se poate circula:

- **Minimum 10 km/h** — pentru **tramvaie**
- **Minimum 30 km/h** — pentru **autovehicule**

### Zone speciale

- **Zona rezidențială**: viteza maximă admisă este de **20 km/h**
- **Zona pietonală**: viteza maximă admisă este de **5 km/h**

> **Atenție:** Limita de 50 km/h este **maximul legal**, nu viteza recomandată. Conducătorul trebuie să adapteze viteza permanent la condițiile de drum, trafic și vizibilitate. În zonele rezidențiale și pietonale, **pietonii au prioritate absolută**.
`,
      quizzes: [
        {
          question: "Care este viteza maximă admisă în localități, ca regulă generală?",
          options: [
            "30 km/h",
            "50 km/h",
            "60 km/h",
            "70 km/h"
          ],
          correctIndex: 1,
          explanation: "Viteza maximă admisă în localități este de 50 km/h, conform legislației rutiere, pentru toate categoriile de vehicule."
        },
        {
          question: "Care este viteza maximă admisă într-o zonă rezidențială?",
          options: [
            "10 km/h",
            "15 km/h",
            "20 km/h",
            "30 km/h"
          ],
          correctIndex: 2,
          explanation: "În zona rezidențială, viteza maximă admisă este de 20 km/h, pentru protecția locuitorilor."
        },
        {
          question: "Care este viteza maximă admisă într-o zonă pietonală?",
          options: [
            "5 km/h",
            "10 km/h",
            "15 km/h",
            "20 km/h"
          ],
          correctIndex: 0,
          explanation: "În zona pietonală, viteza maximă admisă este de doar 5 km/h, pentru protecția pietonilor."
        }
      ]
    },
    {
      title: "Limite de viteză în afara localităților",
      content: `
Limitele de viteză în afara localităților variază în funcție de **tipul drumului** și **categoria vehiculului**.

### Tabel cu viteze maxime admise (km/h)

| Tip drum | Cat. A, B | Cat. C, D, D1 | Cat. A1, B1, C1 | Tractoare / Mopede |
|---|---|---|---|---|
| **Autostradă** | **130** km/h | 110 km/h | 90 km/h | 45 km/h |
| **Drum expres / european (E)** | **100** km/h | 90 km/h | 80 km/h | 45 km/h |
| **Alte drumuri** | **90** km/h | 80 km/h | 70 km/h | 45 km/h |

### Vehicule cu remorcă sau semiremorcă

Atunci când un vehicul tractează o **remorcă** sau **semiremorcă**, viteza maximă admisă se reduce cu **10 km/h** față de limita categoriei vehiculului trăgător.

> *Exemplu*: Un autoturism (cat. B) cu remorcă pe autostradă va circula cu maximum **120 km/h** (130 - 10 = 120 km/h).

### Vehicule cu gabarite depășite sau produse periculoase

Vehiculele cu mase și/sau dimensiuni de gabarit depășite, precum și cele care transportă **produse periculoase**, circulă cu:

- **40 km/h** — în localități
- **70 km/h** — în afara localităților

### Conducători începători

**Conducătorii începători** (cu experiență de conducere sub **1 an** de la obținerea permisului) trebuie să circule cu o viteză mai mică cu **20 km/h** față de limita maximă a categoriei din care face parte vehiculul condus.

> *Exemplu*: Un începător care conduce un autoturism (cat. B) pe autostradă va circula cu maximum **110 km/h** (130 - 20 = 110 km/h).

![](/images/page34_img-85.jpeg)
`,
      quizzes: [
        {
          question: "Care este viteza maximă admisă pe autostradă pentru vehiculele din categoriile A și B?",
          options: [
            "100 km/h",
            "110 km/h",
            "120 km/h",
            "130 km/h"
          ],
          correctIndex: 3,
          explanation: "Pe autostradă, vehiculele din categoriile A și B pot circula cu maximum 130 km/h."
        },
        {
          question: "Un conducător începător (sub 1 an de practică) trebuie să circule cu câți km/h mai puțin față de limita categoriei?",
          options: [
            "10 km/h",
            "15 km/h",
            "20 km/h",
            "30 km/h"
          ],
          correctIndex: 2,
          explanation: "Conducătorii începători trebuie să circule cu 20 km/h mai puțin față de limita maximă admisă pentru categoria vehiculului condus."
        },
        {
          question: "Cu cât se reduce viteza maximă admisă pentru un vehicul care tractează o remorcă?",
          options: [
            "5 km/h",
            "10 km/h",
            "15 km/h",
            "20 km/h"
          ],
          correctIndex: 1,
          explanation: "La tractarea unei remorci sau semiremorci, viteza maximă admisă se reduce cu 10 km/h față de limita categoriei vehiculului trăgător."
        }
      ]
    },
    {
      title: "Reducerea vitezei la 30/50 km/h",
      content: `
Conducătorii de vehicule sunt obligați să reducă viteza la maximum **30 km/h în localități** sau **50 km/h în afara localităților** în următoarele **10 situații**:

1. **Intersecții nedirijate** — intersecții fără semafor funcțional sau agent de circulație care dirijează traficul

2. **Treceri de pietoni nesemaforizate** — cu maximum **o bandă pe sens**, când pietonii **intenționează să traverseze**

3. **Vizibilitate redusă sub 100 m** — cauzată de **ceață**, **ploi torențiale** sau **ninsori abundente**

4. **Grupuri organizate, coloane militare sau cortegii** — pe drumuri cu **o singură bandă pe sens**

5. **Drumuri cu denivelări** semnalizate corespunzător

6. **Carosabil acoperit cu polei, gheață, zăpadă bătătorită, măzgă sau piatră cubică umedă**

7. **Animale pe carosabil sau pe acostament**

8. **Curbe deosebit de periculoase** — unde vizibilitatea este sub **50 m**

9. **Zona indicatorului "Copii"** (în intervalul orar **07:00–22:00**) și zona indicatorului **"Accident"**

10. **Schimbarea direcției de mers** prin viraje

> **Important:** Aceste reduceri de viteză sunt **obligatorii** și se aplică **suplimentar** față de orice altă limită de viteză existentă pe sectorul respectiv de drum. Nerespectarea lor constituie contravenție și poate pune în pericol viețile participanților la trafic.
`,
      quizzes: [
        {
          question: "În care dintre următoarele situații conducătorul auto trebuie să reducă viteza la 30 km/h în localitate sau 50 km/h în afara localității?",
          options: [
            "La intersecții nedirijate",
            "La trecerea pe lângă o stație de benzină",
            "Pe drumul cu prioritate, în linie dreaptă",
            "La trecerea peste un pod modern, în condiții bune"
          ],
          correctIndex: 0,
          explanation: "La intersecțiile nedirijate (fără semafoare sau agent de circulație), conducătorii trebuie să reducă viteza la maximum 30 km/h în localități sau 50 km/h în afara localităților."
        },
        {
          question: "Sub ce valoare a vizibilității este obligatorie reducerea vitezei la 30/50 km/h?",
          options: [
            "Sub 50 m",
            "Sub 75 m",
            "Sub 100 m",
            "Sub 150 m"
          ],
          correctIndex: 2,
          explanation: "Când vizibilitatea este redusă sub 100 m (din cauza ceții, ploilor torențiale sau ninsorilor), conducătorii trebuie să reducă viteza la 30 km/h în localități sau 50 km/h în afara localităților."
        }
      ]
    },
    {
      title: "Alte situații de reducere a vitezei",
      content: `
Pe lângă situațiile în care viteza trebuie redusă la 30/50 km/h, există și alte împrejurări în care conducătorii sunt obligați să reducă viteza, **fără o valoare specificată**, adaptând-o condițiilor concrete de trafic:

### Situații care impun reducerea vitezei

- La apropierea **vehiculelor prioritare** (ambulanțe, pompieri, poliție) cu **lumină albastră** în funcțiune
- Când **vehicule speciale** trec la culoarea roșie a semaforului sau prin intersecții cu indicatoare de prioritate
- La apropierea de o **stație de transport în comun** prevăzută cu **alveolă**
- Când un **obstacol** sau alți **participanți la trafic** obturează carosabilul
- La **semnalul polițistului** de reducere a vitezei — **balansarea brațului în plan vertical**
- **Pe timp de noapte**, la întâlnirea din sensuri opuse — de la **200 m** se folosește **lumina de întâlnire** (fază scurtă)
- În zona semnalizată cu indicatorul **"Coborâre periculoasă"**
- La semnalul de **galben intermitent** al semaforului
- La **trecerea la nivel cu calea ferată**
- La întâlnirea indicatoarelor de **avertizare**, **"Cedează trecerea"** și **"Oprire"**

### Interdicții importante

- Se **interzice reducerea bruscă a vitezei** fără un motiv justificat — frânarea bruscă nemotivată poate provoca tamponări
- Conducătorul trebuie să mențină **distanța suficientă** față de vehiculul din față pentru a putea opri în condiții de siguranță

> *Regula de bază*: Viteza trebuie adaptată **permanent** la condițiile de drum, de trafic și de vizibilitate, astfel încât vehiculul să poată fi oprit în orice moment, în deplină siguranță. Limita legală este maximul permis în condiții ideale — în condiții dificile, trebuie să circulați cu o viteză semnificativ mai mică.
`,
      quizzes: []
    }
  ]
});
