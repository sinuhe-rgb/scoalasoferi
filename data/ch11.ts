import { registerChapter } from "./chapters";

registerChapter({
  slug: "primul-ajutor",
  title: "Primul ajutor",
  icon: "🏥",
  description: "Noțiuni de prim ajutor în caz de accident",
  sections: [
    {
      title: "Hemoragii",
      content: `
### Oprirea hemoragiilor

**Hemoragia** reprezintă pierderea de sânge ca urmare a lezării unui vas de sânge. Primul ajutor corect poate salva viața victimei.

### Garoul

La nivelul **membrelor** (brațe, picioare), hemoragiile mari se opresc prin aplicarea unui **garou**:

- Se aplică **deasupra plăgii**, între rană și inimă
- Se folosește o bandă lată (cravată, fâșie de pânză), **nu sârmă sau sfoară** subțire
- Garoul se menține **maximum 2 ore**
- Se atașează un **bilețel cu ora exactă** a aplicării garoului
- La fiecare 30 de minute se slăbește ușor garoul pentru câteva secunde, pentru a permite circulația sângelui

### Pansamentul compresiv

La nivelul **trunchiului** (piept, abdomen), unde garoul nu poate fi aplicat, se utilizează **pansamentul compresiv**:

- Se aplică **comprese sterile** peste plagă
- Se apasă ferm și se fixează cu bandaj strâns

### Poziția victimei cu hemoragie

Până la transportul victimei la o unitate medicală, aceasta trebuie așezată cu **picioarele ridicate** (pentru a favoriza circulația sângelui către organele vitale).

> **Important:** Nu se scoate niciodată un corp străin înfipt într-o plagă. Se imobilizează corpul străin și se transportă victima la spital.
`,
      quizzes: [
        {
          question: "Care este durata maximă de aplicare a garoului?",
          options: [
            "30 de minute",
            "1 oră",
            "2 ore",
            "4 ore"
          ],
          correctIndex: 2,
          explanation: "Garoul se menține maximum 2 ore. Se atașează un bilețel cu ora exactă a aplicării pentru ca medicii să știe de cât timp este aplicat."
        },
        {
          question: "Ce metodă se folosește pentru oprirea hemoragiei la nivelul trunchiului?",
          options: [
            "Garou",
            "Pansament compresiv",
            "Garou și pansament compresiv simultan",
            "Imobilizare cu atele"
          ],
          correctIndex: 1,
          explanation: "La nivelul trunchiului (piept, abdomen) se folosește pansamentul compresiv, deoarece garoul nu poate fi aplicat în aceste zone."
        }
      ]
    },
    {
      title: "Fracturi și leziuni ale coloanei vertebrale",
      content: `
### Fracturile — principii de prim ajutor

**Fractura** reprezintă ruperea unui os și poate fi deschisă (cu rană vizibilă) sau închisă.

### Imobilizarea fracturilor

- Se folosesc **atele rigide** (scânduri, bastoane, materiale improvizate)
- Atelele trebuie să fie suficient de lungi pentru a **cuprinde articulațiile** de deasupra și de dedesubtul fracturii
- Nu se încearcă **reducerea** (repunerea osului la loc) de către persoane necalificate
- Se imobilizează membrul **în poziția în care a fost găsit**

### Fracturi ale coloanei vertebrale

Fracturile coloanei vertebrale sunt extrem de periculoase, deoarece pot provoca **leziuni ale măduvei spinării** și paralizie.

- **NU se mișcă victima** sub nicio formă — mișcarea poate agrava leziunile medulare
- Dacă este absolut necesar să fie ridicată, se menține **aliniamentul cap–gât–trunchi** (în bloc, cu ajutorul a minimum 3 persoane)
- Se așteaptă echipajul de urgență (**112**) care dispune de echipamente speciale de imobilizare

> **Regulă de aur:** Dacă suspectați o fractură de coloană, **NU mișcați victima**! Orice mișcare necontrolată poate provoca paralizie permanentă.
`,
      quizzes: [
        {
          question: "Cum se procedează în cazul suspiciunii de fractură de coloană vertebrală?",
          options: [
            "Se ridică victima imediat și se transportă la spital",
            "Se întoarce victima pe o parte",
            "NU se mișcă victima; se așteaptă echipajul de urgență",
            "Se imobilizează cu atele zona fracturii"
          ],
          correctIndex: 2,
          explanation: "În cazul suspiciunii de fractură de coloană vertebrală, victima NU se mișcă. Mișcarea poate provoca leziuni ale măduvei spinării și paralizie permanentă. Se așteaptă echipajul de urgență."
        }
      ]
    },
    {
      title: "Stop respirator, stop cardiac și alte urgențe",
      content: `
### Stopul respirator

Când victima **nu respiră**, se aplică **respirația artificială** (gură la gură sau gură la nas):

- Victima se așază pe **spate**, pe o suprafață tare
- Se dă capul victimei **pe spate** (hiperextensia capului) pentru a elibera căile respiratorii
- Se pensează nasul și se suflă aer în gura victimei (gură la gură) sau se acoperă gura și se suflă pe nas (gură la nas)
- Ritmul: aproximativ **12–15 insuflări pe minut** la adult

### Stopul cardiac

Când inima victimei **nu mai bate**, se aplică **masajul cardiac extern**:

- Victima se așază **cu fața în sus** pe o **suprafață tare** (nu pe pat sau saltea)
- Se aplică **apăsări ritmice** în **zona inimii** (jumătatea inferioară a sternului)
- Ritmul: aproximativ **100–120 de compresii pe minut**
- Se alternează cu respirația artificială: **30 compresii + 2 insuflări**

### Victimele inconștiente

Victimele **inconștiente** care respiră normal se așază pe **spate** cu **capul întors într-o parte**, pentru a preveni sufocarea cu propria limbă sau cu eventualele vărsături.

### Arsurile

Victimele cu **arsuri** grave necesită **transport urgent** la o unitate medicală specializată (centru de arși).

### Substanțe dezinfectante

Pentru dezinfectarea plăgilor se pot utiliza:

- **Tinctură de iod**
- **Alcool medicinal**
- **Apă oxigenată**
- **Cloramină**

> **Atenție:** Dezinfectantele se aplică doar pe plăgile superficiale. Plăgile adânci se acoperă cu comprese sterile și se prezintă medicului.
`,
      quizzes: [
        {
          question: "Pe ce suprafață trebuie așezată victima pentru masajul cardiac extern?",
          options: [
            "Pe o saltea moale, pentru confortul victimei",
            "Pe o suprafață tare, cu fața în sus",
            "Pe o parte (poziție laterală)",
            "Pe burtă, cu capul într-o parte"
          ],
          correctIndex: 1,
          explanation: "Masajul cardiac extern se efectuează cu victima așezată cu fața în sus, pe o suprafață tare (nu pe pat sau saltea), pentru ca apăsările să fie eficiente."
        },
        {
          question: "Cum se poziționează o victimă inconștientă care respiră normal?",
          options: [
            "Pe burtă, cu brațele pe lângă corp",
            "Așezată pe un scaun, cu capul pe spate",
            "Pe spate, cu capul întors într-o parte",
            "În picioare, sprijinită de un perete"
          ],
          correctIndex: 2,
          explanation: "Victimele inconștiente care respiră normal se așază pe spate cu capul întors într-o parte, pentru a preveni sufocarea cu propria limbă sau cu eventualele vărsături."
        }
      ]
    }
  ]
});
