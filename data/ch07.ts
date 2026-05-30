import { registerChapter } from "./chapters";

registerChapter({
  slug: "marcaje",
  title: "Marcaje rutiere",
  icon: "〰️",
  description: "Marcaje longitudinale, transversale și diverse",
  sections: [
    {
      title: "Generalități",
      content: `
**Marcajele rutiere** au rolul de a organiza circulația, a **avertiza** și a **îndruma** participanții la trafic. Ele completează semnificația semnelor de circulație și oferă indicații vizuale directe pe suprafața drumului.

### Culoarea marcajelor

- De regulă, marcajele sunt de culoare **albă**
- **Marcajele provizorii** (temporare, în zone de lucrări) sunt de culoare **galbenă** — marcajele galbene au **prioritate** față de cele albe
- **Marcajele laterale** pot fi de culoare **albă**, **neagră** sau **galbenă-neagră**

### Cerințe tehnice

- Marcajele trebuie să fie **reflectorizante** pentru a fi vizibile pe timp de noapte
- Nu trebuie să **incomodeze** circulația
- Suprafața marcajelor **nu trebuie să fie lunecoasă**, pentru a nu pune în pericol siguranța participanților la trafic
`,
      quizzes: [
        {
          question: "Ce culoare au marcajele rutiere provizorii (temporare)?",
          options: [
            "Albă",
            "Galbenă",
            "Roșie",
            "Portocalie"
          ],
          correctIndex: 1,
          explanation: "Marcajele provizorii, aplicate în zonele de lucrări sau situații temporare, sunt de culoare galbenă, spre deosebire de marcajele permanente care sunt albe."
        }
      ]
    },
    {
      title: "Tipuri de marcaje",
      content: `
Marcajele rutiere se clasifică în mai multe categorii, în funcție de scopul și amplasarea lor:

### 1. Marcaje longitudinale

- **Separarea sensurilor** de circulație pe drumuri cu dublu sens
- **Separarea benzilor** de circulație pe același sens de mers

### 2. Marcaje de delimitare

- Delimitarea **părții carosabile** (marginea drumului)

### 3. Marcaje transversale

- Linia de **oprire** (linie continuă transversală)
- Linia de **cedare a trecerii** (linie discontinuă transversală)
- Marcajul pentru **traversarea pietonilor** (zebra)
- Marcajul pentru **traversarea bicicliștilor**

### 4. Marcaje diverse

- Marcaje de **ghidare** — materializează traiectoria de urmat în intersecții
- **Spații interzise** — zone hașurate
- **Interzicerea staționării** — linie galbenă pe bordură sau linie zig-zag
- Marcaje pentru **stații de transport** public
- Marcaje pentru **locuri de parcare**
- **Săgeți și inscripții** pe carosabil

### 5. Marcaje laterale

- Aplicate pe **poduri**, **parapete**, **stâlpi** și **borduri**
- Sporesc vizibilitatea obstacolelor din apropierea părții carosabile
`,
      quizzes: [
        {
          question: "Ce sunt marcajele de ghidare?",
          options: [
            "Marcaje care delimitează locurile de parcare",
            "Marcaje care materializează traiectoria de urmat în intersecții",
            "Marcaje care indică stațiile de transport public",
            "Marcaje care interzic staționarea"
          ],
          correctIndex: 1,
          explanation: "Marcajele de ghidare sunt marcaje diverse care materializează traiectoria pe care trebuie să o urmeze vehiculele în intersecții, ajutând conducătorii auto să se orienteze corect."
        },
        {
          question: "Care sunt cele patru tipuri principale de marcaje rutiere?",
          options: [
            "Longitudinale, transversale, diverse și laterale",
            "Continue, discontinue, mixte și duble",
            "Albe, galbene, roșii și albastre",
            "Permanente, temporare, speciale și de urgență"
          ],
          correctIndex: 0,
          explanation: "Cele patru tipuri principale de marcaje rutiere sunt: longitudinale (paralele cu axul drumului), transversale (perpendiculare pe axa drumului), diverse (simboluri, săgeți, ghidare) și laterale (pe borduri, stâlpi, parapete)."
        }
      ]
    },
    {
      title: "Linia continuă vs. linia discontinuă",
      content: `
Distincția fundamentală în marcajele longitudinale este între **linia continuă** și **linia discontinuă**:

> **LINIA CONTINUĂ** (simplă sau dublă) = **INTERZICE** încălcarea sau trecerea peste ea

> **LINIA DISCONTINUĂ** (simplă sau dublă) = **PERMITE** trecerea peste ea

### Linia continuă pe bordură

- O linie continuă trasată pe bordura trotuarului **interzice staționarea** vehiculelor în zona respectivă

### Banda rezervată

- O bandă delimitată cu **linie continuă** și marcată cu **simbolul unui vehicul** (de exemplu, autobuz) reprezintă o **bandă rezervată** circulației acelui tip de vehicul
- Celelalte vehicule nu au voie să circule pe acea bandă

> **Regulă de aur:** Linia **continuă** = INTERZICE, linia **discontinuă** = PERMITE. Această regulă este valabilă indiferent de tipul marcajului (simplu, dublu, pe bordură).
`,
      quizzes: [
        {
          question: "Ce interzice linia continuă (simplă sau dublă)?",
          options: [
            "Circulația cu viteză redusă",
            "Oprirea voluntară",
            "Încălcarea sau trecerea peste ea",
            "Schimbarea direcției de mers"
          ],
          correctIndex: 2,
          explanation: "Linia continuă, fie simplă, fie dublă, interzice încălcarea sau trecerea peste ea. Conducătorii auto nu au voie să o depășească în nicio situație."
        },
        {
          question: "Ce permite linia discontinuă (simplă sau dublă)?",
          options: [
            "Oprirea pe carosabil",
            "Trecerea peste ea",
            "Circulația pe contrasens fără restricții",
            "Staționarea pe marcaj"
          ],
          correctIndex: 1,
          explanation: "Linia discontinuă permite trecerea peste ea, spre deosebire de linia continuă care interzice acest lucru. Conducătorul auto poate trece peste linia discontinuă pentru depășire sau schimbarea benzii."
        }
      ]
    },
    {
      title: "Când se folosește linia discontinuă",
      content: `
**Linia discontinuă** se folosește în următoarele situații:

- **Separarea sensurilor de circulație** pe drumuri cu **2 benzi** (câte una pe sens), permițând depășirea când este sigur
- **Separarea benzilor** de circulație pe **același sens** de mers
- Marcarea **tranziției** de la linia discontinuă la linia continuă — avertizare că urmează o zonă cu interdicție de depășire
- Pe **autostrăzi**: delimitarea **benzilor de accelerare** și **benzilor de decelerare**
- **Ghidarea** circulației în **intersecții**

### Linia dublă discontinuă

- Se folosește pentru delimitarea **benzilor reversibile** — benzi care își schimbă sensul de circulație în funcție de intensitatea traficului
`,
      quizzes: []
    },
    {
      title: "Când se folosește linia continuă",
      content: `
**Linia continuă** se folosește în următoarele situații:

### Linia continuă simplă

- **Separarea sensurilor** de circulație
- Separarea **benzilor** de circulație la **apropierea de intersecții** și în **zonele periculoase** (curbe, treceri de pietoni, vârfuri de rampă)
- Interzice depășirea și trecerea pe contrasens pe acel sector

### Linia continuă dublă

- **Separarea sensurilor** de circulație pe drumuri cu minimum **2 benzi pe fiecare sens** de mers
- Oferă o delimitare mai vizibilă și mai strictă între cele două sensuri de circulație
- **Interzice categoric** trecerea pe contrasens

> **Important:** Cu cât marcajul este mai accentuat (simplu → dublu, discontinuu → continuu), cu atât restricția este mai severă.
`,
      quizzes: []
    },
    {
      title: "Linie continuă și discontinuă alăturate",
      content: `
Când pe carosabil sunt trasate **o linie continuă și o linie discontinuă alăturate** (una lângă alta), conducătorul auto trebuie să respecte o regulă esențială:

> Conducătorul auto respectă semnificația **liniei celei mai apropiate în sensul său de mers**.

### Exemple practice

- Dacă linia **discontinuă** este cea mai apropiată de vehicul → conducătorul **POATE** trece peste marcaj (pentru depășire sau schimbarea direcției)
- Dacă linia **continuă** este cea mai apropiată de vehicul → conducătorul **NU POATE** trece peste marcaj

Această configurație permite depășirea doar dintr-un singur sens, oferind flexibilitate pe drumurile unde vizibilitatea sau geometria drumului este diferită pe cele două sensuri de mers.

> **Rețineți:** Privește **linia cea mai apropiată de tine**. Este discontinuă? Poți trece. Este continuă? Nu poți trece.
`,
      quizzes: [
        {
          question: "Când pe carosabil sunt trasate o linie continuă și o linie discontinuă alăturate, care linie o respectă conducătorul auto?",
          options: [
            "Întotdeauna linia continuă",
            "Întotdeauna linia discontinuă",
            "Linia cea mai apropiată în sensul său de mers",
            "Linia cea mai îndepărtată de vehicul"
          ],
          correctIndex: 2,
          explanation: "La marcajul mixt (continuă + discontinuă alăturate), conducătorul auto respectă linia cea mai apropiată în sensul său de mers. Dacă este discontinuă, poate trece; dacă este continuă, nu poate trece."
        }
      ]
    },
    {
      title: "Marcaje speciale",
      content: `
Pe lângă marcajele longitudinale clasice, există și **marcaje speciale** cu semnificații distincte:

### Interzicerea staționării

- **Linie galbenă continuă pe bordură** → interzice staționarea de-a lungul trotuarului
- **Linie zig-zag** → interzice staționarea (folosită frecvent în zona trecerilor de pietoni și a stațiilor de transport public)

### Săgeți pe carosabil

- **Săgeți de selectare a benzilor** → indică direcțiile permise pe fiecare bandă la apropierea de o intersecție (înainte, la stânga, la dreapta sau combinații)
- **Săgeți de schimbare a benzii** → indică necesitatea de a trece pe altă bandă (de exemplu, când o bandă se termină)

### Spații interzise (zone hașurate)

- Suprafețe marcate cu **linii oblice** bordate de o linie continuă → **interzis** accesul vehiculelor

### Inscripții pe carosabil

- Texte precum **STOP**, **BUS**, **TAXI**, limitări de viteză sau alte indicații scrise direct pe suprafața drumului
`,
      quizzes: [
        {
          question: "Ce semnifică o linie galbenă continuă trasată pe bordura trotuarului?",
          options: [
            "Zonă de parcare plătită",
            "Interzicerea staționării",
            "Bandă rezervată autobuzelor",
            "Zonă de încărcare-descărcare"
          ],
          correctIndex: 1,
          explanation: "Linia galbenă continuă trasată pe bordura trotuarului interzice staționarea vehiculelor în zona respectivă. Este un marcaj special folosit pentru a semnaliza interdicția de staționare."
        }
      ]
    }
  ]
});
