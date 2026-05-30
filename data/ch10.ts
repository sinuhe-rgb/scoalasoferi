import { registerChapter } from "./chapters";

registerChapter({
  slug: "infractiuni",
  title: "Infracțiuni și contravenții",
  icon: "⚖️",
  description: "Infracțiuni, contravenții și sancțiuni",
  sections: [
    {
      title: "Infracțiuni rutiere",
      content: `
### Fapte considerate infracțiuni

Următoarele fapte sunt considerate **infracțiuni** și se pedepsesc conform Codului Penal:

- **Conducerea sub influența alcoolului** — cu o îmbibație alcoolică în sânge mai mare de **0,80 g/l** alcool pur în sânge
- **Refuzul testării** — refuzul de a se supune recoltării de probe biologice pentru stabilirea alcoolemiei sau a consumului de substanțe interzise
- **Conducerea fără permis** — conducerea unui vehicul pe drumurile publice fără a poseda permis de conducere sau cu permisul retras/anulat
- **Părăsirea locului accidentului** — părăsirea locului accidentului de circulație în care au rezultat victime (excepție: dacă conducătorul transportă victimele la spital și **revine imediat** la locul accidentului)
- **Vehicul neînmatriculat sau cu numere false** — punerea în circulație a unui vehicul neînmatriculat/neînregistrat sau cu plăcuțe de înmatriculare **false**
- **Întreceri neautorizate** — organizarea sau participarea la **curse/întreceri** neautorizate pe drumurile publice

> **Atenție:** Infracțiunile rutiere se sancționează penal, nu contravențional. Acestea pot atrage închisoare sau amendă penală.
`,
      quizzes: [
        {
          question: "De la ce valoare a alcoolemiei conducerea devine infracțiune?",
          options: [
            "0,40 g/l alcool pur în sânge",
            "0,50 g/l alcool pur în sânge",
            "0,80 g/l alcool pur în sânge",
            "1,00 g/l alcool pur în sânge"
          ],
          correctIndex: 2,
          explanation: "Conducerea sub influența alcoolului cu o îmbibație alcoolică mai mare de 0,80 g/l alcool pur în sânge constituie infracțiune."
        },
        {
          question: "În ce condiție nu constituie infracțiune părăsirea locului accidentului cu victime?",
          options: [
            "Dacă victimele refuză ajutor medical",
            "Dacă conducătorul transportă victimele la spital și revine imediat la locul accidentului",
            "Dacă accidentul a avut loc noaptea",
            "Dacă polițistul nu a ajuns la fața locului"
          ],
          correctIndex: 1,
          explanation: "Părăsirea locului accidentului nu constituie infracțiune dacă conducătorul transportă victimele la cea mai apropiată unitate medicală și revine imediat la locul accidentului."
        }
      ]
    },
    {
      title: "Anularea permisului de conducere",
      content: `
### Cazuri de anulare

**Anularea permisului de conducere** se dispune în următoarele situații:

- **Condamnare penală** — titularul a fost condamnat printr-o hotărâre judecătorească definitivă pentru o infracțiune rutieră
- **Accident cu victime** — titularul a provocat un accident de circulație din care au rezultat **victime** (morți sau răniți grav)
- **Interzicerea exercitării profesiei** — instanța a dispus ca pedeapsă complementară interzicerea dreptului de a conduce vehicule

> **Important:** Anularea permisului este diferită de suspendare. Anularea înseamnă pierderea dreptului de a conduce, iar obținerea unui nou permis necesită **reluarea întregului proces** de examinare (curs, examen teoretic, examen practic).
`,
      quizzes: [
        {
          question: "Ce se întâmplă după anularea permisului de conducere?",
          options: [
            "Permisul se restituie automat după 6 luni",
            "Titularul trebuie să reia întregul proces de examinare pentru un nou permis",
            "Se aplică doar o amendă, iar permisul rămâne valabil",
            "Titularul primește un permis provizoriu"
          ],
          correctIndex: 1,
          explanation: "După anularea permisului, obținerea unui nou permis necesită reluarea întregului proces de examinare: curs de legislație, examen teoretic și examen practic."
        }
      ]
    },
    {
      title: "Suspendarea permisului de conducere",
      content: `
### Suspendare pe o perioadă de 30 de zile

Permisul de conducere se suspendă pe o perioadă de **30 de zile** pentru următoarele fapte:

- **Depășirea coloanelor** de vehicule oprite la culoarea **roșie** a semaforului
- **Neacordarea priorității de trecere pietonilor** angajați în traversarea regulamentară
- **Nerespectarea culorii roșii** a semaforului
- Nerespectarea **regulilor de depășire** (depășire neregulamentară)
- Nerespectarea **semnalelor și indicațiilor polițistului** care dirijează circulația
- **Cumularea a 15 puncte de penalizare**

### Suspendare pe o perioadă de 60 de zile

Permisul se suspendă pe **60 de zile** pentru:

- Faptele prevăzute la suspendarea de 30 de zile, atunci când acestea **au cauzat un accident** de circulație
- **Circulația pe sens opus** (contrasens)
- Nerespectarea regulilor privind **coloana oficială** (depășirea sau intercalarea într-o coloană oficială)

### Suspendare pe o perioadă de 90 de zile

Permisul se suspendă pe **90 de zile** pentru:

- Conducerea sub influența **alcoolului** (când fapta nu constituie infracțiune, adică alcoolemie sub 0,80 g/l dar peste limita legală)
- Circulația cu vehicule care prezintă **defecțiuni grave** la sistemul de **frânare** sau de **direcție**, constatate de **RAR** (Registrul Auto Român)
- **Neoprirea** la barierele sau semibarierele **coborâte** la trecerea la nivel cu calea ferată
- **Depășirea vitezei legale cu mai mult de 50 km/h**

### Reducerea perioadei de suspendare

Perioada de suspendare poate fi redusă la minimum **30 de zile** dacă titularul îndeplinește **cumulativ** următoarele condiții:

- A fost declarat **admis** la un test de verificare a cunoștințelor de legislație rutieră
- Deține permis de conducere de cel puțin **1 an**
- Nu a mai **beneficiat** de reducerea perioadei de suspendare în ultimii **3 ani**
- Nu a mai avut permisul **suspendat** în ultimii **2 ani**
`,
      quizzes: [
        {
          question: "Pe ce perioadă se suspendă permisul pentru circulația pe sens opus (contrasens)?",
          options: [
            "30 de zile",
            "60 de zile",
            "90 de zile",
            "120 de zile"
          ],
          correctIndex: 1,
          explanation: "Circulația pe sens opus atrage suspendarea permisului pe o perioadă de 60 de zile."
        },
        {
          question: "Pe ce perioadă se suspendă permisul pentru depășirea vitezei legale cu mai mult de 50 km/h?",
          options: [
            "30 de zile",
            "60 de zile",
            "90 de zile",
            "Anularea permisului"
          ],
          correctIndex: 2,
          explanation: "Depășirea vitezei legale cu mai mult de 50 km/h atrage suspendarea permisului pe o perioadă de 90 de zile."
        }
      ]
    },
    {
      title: "Punctele de penalizare",
      content: `
### Sistemul de puncte de penalizare

Fiecare abatere de la regulile de circulație atrage un anumit număr de **puncte de penalizare**, în funcție de gravitatea faptei. La cumularea a **15 puncte**, permisul se suspendă pe 30 de zile.

### 2 puncte de penalizare

- Folosirea **telefonului mobil** în timpul conducerii (fără dispozitiv hands-free)
- Nepurtarea **centurii de siguranță** de către conducător sau pasageri
- **Depășirea vitezei legale cu 10–20 km/h**

### 3 puncte de penalizare

- Circulația pe **banda de urgență** (în afara cazurilor permise)
- **Depășirea vitezei legale cu 21–30 km/h**
- **Staționarea** neregulamentară

### 4 puncte de penalizare

- Conducerea fără **lumini** aprinse (în condiții în care acestea sunt obligatorii)
- **Depășirea vitezei legale cu 31–40 km/h**

### 6 puncte de penalizare

- **Depășirea vitezei legale cu 41–50 km/h**
- **Întoarcerea pe autostradă** (manevra de întoarcere/inversare a sensului de mers pe autostradă)

> **Atenție:** Punctele de penalizare se cumulează. La atingerea pragului de **15 puncte** se suspendă permisul de conducere pe 30 de zile.
`,
      quizzes: [
        {
          question: "Câte puncte de penalizare se primesc pentru folosirea telefonului mobil în timpul conducerii?",
          options: [
            "1 punct",
            "2 puncte",
            "3 puncte",
            "4 puncte"
          ],
          correctIndex: 1,
          explanation: "Folosirea telefonului mobil în timpul conducerii fără dispozitiv hands-free se sancționează cu 2 puncte de penalizare."
        },
        {
          question: "La câte puncte de penalizare cumulate se suspendă permisul de conducere?",
          options: [
            "10 puncte",
            "12 puncte",
            "15 puncte",
            "20 de puncte"
          ],
          correctIndex: 2,
          explanation: "La cumularea a 15 puncte de penalizare, permisul de conducere se suspendă pe o perioadă de 30 de zile."
        },
        {
          question: "Câte puncte de penalizare se aplică pentru întoarcerea pe autostradă?",
          options: [
            "2 puncte",
            "3 puncte",
            "4 puncte",
            "6 puncte"
          ],
          correctIndex: 3,
          explanation: "Întoarcerea pe autostradă (inversarea sensului de mers) se sancționează cu 6 puncte de penalizare, fiind una dintre cele mai grave abateri."
        }
      ]
    }
  ]
});
