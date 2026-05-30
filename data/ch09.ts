import { registerChapter } from "./chapters";

registerChapter({
  slug: "permisul",
  title: "Permisul de conducere",
  icon: "🪪",
  description: "Categorii și condiții de obținere",
  sections: [
    {
      title: "Generalități privind permisul de conducere",
      content: `
### Reguli fundamentale

Conducerea unui vehicul pe drumurile publice este permisă numai persoanelor care posedă **permis de conducere valabil** pentru categoria din care face parte vehiculul respectiv.

În perioada pregătirii practice, responsabilitatea respectării regulilor de circulație revine **instructorului auto**. Acesta răspunde pentru orice încălcare a legislației rutiere comisă de cursant în timpul orelor de conducere.

### Condiții de obținere a permisului

Pentru a obține permisul de conducere, candidatul trebuie să îndeplinească cumulativ următoarele condiții:

- **Vârsta minimă** corespunzătoare categoriei solicitate (ex: 18 ani pentru categoria B)
- **Apt din punct de vedere medical** — atestat printr-un certificat medical eliberat de o unitate autorizată
- **Pregătire teoretică și practică** — absolvirea unui curs de legislație rutieră și a orelor de conducere la o școală de șoferi autorizată
- **Promovarea examenelor** — atât cel teoretic, cât și cel practic, susținute la autoritățile competente

### Pierderea sau furtul permisului

În cazul **pierderii**, **furtului** sau **distrugerii** permisului de conducere, titularul este obligat să declare evenimentul la autoritățile competente în termen de **48 de ore**. Pe baza declarației, se poate solicita eliberarea unui duplicat.

> **Important:** Nedeclararea pierderii permisului în termenul de 48 de ore constituie contravenție și se sancționează conform legislației în vigoare.
`,
      quizzes: [
        {
          question: "Cine răspunde pentru nerespectarea regulilor de circulație în timpul pregătirii practice?",
          options: [
            "Cursantul, deoarece el conduce vehiculul",
            "Instructorul auto",
            "Școala de șoferi, ca persoană juridică",
            "Poliția rutieră"
          ],
          correctIndex: 1,
          explanation: "În perioada pregătirii practice, responsabilitatea respectării regulilor de circulație revine instructorului auto."
        },
        {
          question: "În cât timp trebuie declarat furtul sau pierderea permisului de conducere?",
          options: [
            "24 de ore",
            "48 de ore",
            "72 de ore",
            "7 zile lucrătoare"
          ],
          correctIndex: 1,
          explanation: "Pierderea, furtul sau distrugerea permisului de conducere trebuie declarate la autoritățile competente în termen de 48 de ore."
        }
      ]
    },
    {
      title: "Categoriile permisului de conducere",
      content: `
### Categoriile principale

Permisul de conducere se eliberează pe categorii, fiecare categorie autorizând conducerea anumitor tipuri de vehicule:

- **Categoria A** — **Motocicletă** (cu sau fără ataș)
- **Categoria B** — Autovehicule cu masa totală maximă autorizată de cel mult **3.500 kg** și cu cel mult **8+1 locuri** (inclusiv locul conducătorului)
- **Categoria BE** — Ansambluri formate dintr-un vehicul din categoria B și o **remorcă cu masa >750 kg**, atunci când masa totală a ansamblului depășește **3.500 kg**
- **Categoria C** — Autovehicule cu masa totală maximă autorizată mai mare de **3.500 kg** (autovehicule destinate transportului de mărfuri)
- **Categoria CE** — Ansambluri formate dintr-un vehicul din categoria C și o remorcă sau semiremorcă
- **Categoria D** — Autovehicule destinate transportului de persoane, având mai mult de **8+1 locuri** (autobuze)
- **Categoria DE** — Ansambluri formate dintr-un vehicul din categoria D și o remorcă
- **Categoria Tr** — **Tractor** agricol sau forestier
- **Categoria Tb** — **Troleibuz**
- **Categoria Tv** — **Tramvai**

### Reguli importante

Fiecare categorie de permis autorizează conducerea exclusiv a vehiculelor din categoria respectivă. Conducerea unui vehicul dintr-o categorie superioară fără permisul corespunzător constituie **infracțiune** (conducere fără permis).

> **De reținut:** Categoria B este cea mai răspândită și permite conducerea autoturismelor standard. Pentru remorci grele (>750 kg) care depășesc ansamblul de 3.500 kg, este necesară categoria BE.
`,
      quizzes: [
        {
          question: "Ce categorie de permis este necesară pentru a conduce un autovehicul cu masa totală maximă autorizată de cel mult 3.500 kg și cu 8+1 locuri?",
          options: [
            "Categoria A",
            "Categoria B",
            "Categoria C",
            "Categoria D"
          ],
          correctIndex: 1,
          explanation: "Categoria B autorizează conducerea autovehiculelor cu masa totală maximă autorizată de cel mult 3.500 kg și cu cel mult 8+1 locuri (inclusiv locul conducătorului)."
        },
        {
          question: "Ce categorie de permis este necesară pentru conducerea unui autobuz (mai mult de 8+1 locuri)?",
          options: [
            "Categoria B",
            "Categoria C",
            "Categoria D",
            "Categoria CE"
          ],
          correctIndex: 2,
          explanation: "Categoria D autorizează conducerea autovehiculelor destinate transportului de persoane, având mai mult de 8+1 locuri (autobuze)."
        },
        {
          question: "Când este necesară categoria BE în locul categoriei B?",
          options: [
            "Când vehiculul are mai mult de 5 locuri",
            "Când remorca depășește 750 kg și ansamblul depășește 3.500 kg",
            "Când vehiculul circulă pe autostradă",
            "Când se transportă mărfuri periculoase"
          ],
          correctIndex: 1,
          explanation: "Categoria BE este necesară pentru ansambluri formate dintr-un vehicul din categoria B și o remorcă cu masa mai mare de 750 kg, atunci când masa totală a ansamblului depășește 3.500 kg."
        }
      ]
    }
  ]
});
