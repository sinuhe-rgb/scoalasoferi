import { registerChapter } from "./chapters";

registerChapter({
  slug: "preselectia",
  title: "Preselecția la intersecții",
  icon: "↗️",
  description: "Încadrarea pe benzi la intersecții",
  sections: [
    {
      title: "Preselecția",
      content: `
**Preselecția** reprezintă acțiunea conducătorului de vehicul de a ocupa din timp **poziția corespunzătoare** pe partea carosabilă, în funcție de direcția în care urmează să se deplaseze la intersecție.

Această manevră trebuie efectuată cu **cel puțin 50 de metri** înaintea colțului intersecției, pentru a permite celorlalți participanți la trafic să anticipeze direcția de deplasare.

Preselecția corectă este **obligatorie** și contribuie la:
- **Fluidizarea traficului** în zona intersecțiilor
- **Prevenirea accidentelor** prin semnalizarea din timp a intenției de deplasare
- **Evitarea blocajelor** cauzate de manevrele de ultim moment

> **Important:** Nerespectarea regulilor de preselecție constituie **contravenție** și poate fi sancționată de polițistul rutier.

![Preselecția la intersecții](/images/page8_img-10.jpeg)
![Exemplu preselecție](/images/page8_img-11.jpeg)
`,
      quizzes: [
        {
          question: "La ce distanță minimă înaintea colțului intersecției trebuie efectuată preselecția?",
          options: [
            "Cu cel puțin 25 m",
            "Cu cel puțin 50 m",
            "Cu cel puțin 100 m",
            "Cu cel puțin 75 m"
          ],
          correctIndex: 1,
          explanation: "Preselecția trebuie efectuată cu cel puțin 50 de metri înaintea colțului intersecției, conform regulilor de circulație."
        }
      ]
    },
    {
      title: "Fără marcaje",
      content: `
Când intersecția **nu are marcaje** pe carosabil și nici indicatoare care să stabilească modul de încadrare pe benzi, conducătorul auto trebuie să respecte următoarele reguli de preselecție:

### Viraj spre dreapta

Pentru **viraj la dreapta**, se ocupă **rândul de lângă bordură** sau de lângă acostament — adică rândul cel mai din dreapta al sensului de mers.

![Preselecție viraj dreapta](/images/page8_img-14.jpeg)

### Viraj spre stânga

Pentru **viraj la stânga**, se ocupă **rândul de lângă axa drumului** sau de lângă marcajul de separare a sensurilor de circulație — adică rândul cel mai din stânga al sensului de mers.

![Preselecție viraj stânga](/images/page8_img-15.jpeg)

### Mers înainte (direct)

Pentru **mersul înainte** (direct), conducătorul poate folosi **oricare dintre rânduri** disponibile pe sensul de mers. Nu există o obligație de a alege un anumit rând pentru a merge drept înainte.

> **Regulă esențială:** Aceste reguli se aplică pe drumurile cu **dublu sens** de circulație care nu au marcaje sau indicatoare de preselecție. Preselecția se face cu cel puțin **50 m** înainte de colțul intersecției.
`,
      quizzes: [
        {
          question: "La o intersecție fără marcaje, pentru viraj la dreapta, ce rând trebuie să ocupați?",
          options: [
            "Rândul de lângă axa drumului",
            "Rândul de lângă bordură sau acostament",
            "Oricare dintre rânduri",
            "Rândul din mijloc"
          ],
          correctIndex: 1,
          explanation: "Pentru viraj la dreapta, la intersecțiile fără marcaje, se ocupă rândul de lângă bordură sau acostament (cel mai din dreapta)."
        },
        {
          question: "La o intersecție fără marcaje, pentru a merge înainte (direct), ce rând puteți ocupa?",
          options: [
            "Doar rândul din dreapta",
            "Doar rândul din stânga",
            "Oricare dintre rânduri",
            "Doar rândul din mijloc"
          ],
          correctIndex: 2,
          explanation: "Pentru mersul înainte la o intersecție fără marcaje, conducătorul poate folosi oricare dintre rândurile disponibile pe sensul său de mers."
        }
      ]
    },
    {
      title: "Cu indicatoare/marcaje",
      content: `
Când intersecția este prevăzută cu **indicatoare de orientare** sau **marcaje pe carosabil** (săgeți direcționale) care stabilesc modul de încadrare pe benzi, conducătorul auto trebuie să respecte **semnificația** acestora.

Încadrarea conform indicatoarelor și marcajelor trebuie realizată tot cu **cel puțin 50 m** înainte de colțul intersecției.

> **Atenție:** Indicatoarele și marcajele au **prioritate** față de regulile generale de preselecție. Dacă un marcaj indică o altă configurație decât cea standard, se respectă marcajul.

![Intersecție cu marcaje de preselecție](/images/page8_img-16.jpeg)

### Preselecția când circulă și tramvaie

Dacă pe drum circulă și **tramvaie**, iar spațiul disponibil nu permite formarea a două sau mai multe rânduri de vehicule pe sensul de mers, atunci:
- Se circulă pe **un singur rând** de vehicule
- Se lasă **liber traseul tramvaiului**, pentru a nu bloca circulația acestuia

### Pe drumuri cu sens unic — viraj stânga

Pe drumurile cu **sens unic**, pentru **viraj la stânga** se ocupă **rândul din stânga** — adică rândul de lângă bordura sau acostamentul din stânga (nu de lângă axa drumului, deoarece nu există sens opus pe un drum cu sens unic).

> **De reținut:** Pe sens unic, referința pentru virajul stânga este **bordura din stânga**, nu axa drumului.

![Preselecție cu tramvai](/images/page8_img-17.jpeg)
`,
      quizzes: [
        {
          question: "La o intersecție cu marcaje pe carosabil, cum se face preselecția?",
          options: [
            "Se aplică regulile generale, ignorând marcajele",
            "Se respectă semnificația indicatoarelor și marcajelor",
            "Se ocupă întotdeauna rândul din dreapta",
            "Se ocupă rândul de lângă axa drumului"
          ],
          correctIndex: 1,
          explanation: "La intersecțiile cu indicatoare sau marcaje, preselecția se face respectând semnificația acestora, cu cel puțin 50 m înainte de colțul intersecției. Marcajele au prioritate față de regulile generale."
        },
        {
          question: "Dacă pe drum circulă tramvaie și spațiul nu permite formarea a două rânduri, cum se procedează?",
          options: [
            "Se circulă pe două rânduri, blocând tramvaiul dacă este necesar",
            "Se circulă pe un singur rând, lăsând liber traseul tramvaiului",
            "Se oprește și se așteaptă trecerea tramvaiului",
            "Se schimbă traseul pentru a evita zona cu tramvai"
          ],
          correctIndex: 1,
          explanation: "Când circulă tramvaie și spațiul este insuficient pentru două rânduri, se circulă pe un singur rând, lăsând liber traseul tramvaiului."
        },
        {
          question: "Pe un drum cu sens unic, pentru viraj la stânga, ce rând se ocupă?",
          options: [
            "Rândul de lângă bordura din dreapta",
            "Rândul de lângă axa drumului",
            "Rândul de lângă bordura sau acostamentul din stânga",
            "Oricare rând disponibil"
          ],
          correctIndex: 2,
          explanation: "Pe drumurile cu sens unic, pentru viraj stânga se ocupă rândul de lângă bordura sau acostamentul din stânga, deoarece nu există sens opus care să definească o axă a drumului."
        }
      ]
    }
  ]
});
