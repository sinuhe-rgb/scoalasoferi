import { registerChapter } from "./chapters";

registerChapter({
  slug: "indicatoare",
  title: "Indicatoare rutiere",
  icon: "⚠️",
  description: "Indicatoare de avertizare, prioritate, interzicere și obligare",
  sections: [
    {
      title: "Generalități",
      content: `
Indicatoarele rutiere sunt mijloace de semnalizare care reglementează circulația pe drumurile publice. Ele se clasifică în mai multe categorii principale:

- **Indicatoare de avertizare** — avertizează participanții la trafic cu privire la un pericol potențial
- **Indicatoare de reglementare** — cuprind:
  - **Indicatoare de prioritate**
  - **Indicatoare de interzicere**
  - **Indicatoare de obligare**
- **Indicatoare de orientare și informare** — ghidează și informează participanții la trafic

> Indicatoarele rutiere se instalează, de regulă, **pe partea dreaptă** a drumului, în sensul de mers.

Indicatoarele pot fi **însoțite de panouri adiționale** care completează sau precizează semnificația indicatorului principal.

**Semnificația unui indicator rutier este valabilă pe întreaga lățime a părții carosabile** a drumului pe care este instalat, nu doar pe banda din dreptul căreia se află.
`,
      quizzes: [
        {
          question: "Unde se instalează, de regulă, indicatoarele rutiere?",
          options: [
            "Pe partea dreaptă a drumului, în sensul de mers",
            "Pe partea stângă a drumului, în sensul de mers",
            "Deasupra drumului, pe un portal",
            "Pe insulele de dirijare"
          ],
          correctIndex: 0,
          explanation: "Indicatoarele rutiere se instalează, de regulă, pe partea dreaptă a drumului, în sensul de mers."
        }
      ]
    },
    {
      title: "Indicatoare de avertizare",
      content: `
Indicatoarele de avertizare au rolul de a avertiza participanții la trafic asupra unui pericol pe drumul public.

**Forma și aspectul:**
- Formă de **triunghi echilateral** cu un vârf în sus
- **Chenar roșu**, **fond alb**, **simboluri negre**

**Distanțele de instalare față de locul periculos:**
- **În localități**: maximum **50 m**
- **În afara localităților**: între **100 și 250 m**
- **Pe autostrăzi**: între **500 și 1000 m**

### Urcare periculoasă / Coborâre periculoasă

![Urcare periculoasă](/images/page13_img-24.jpeg) ![Coborâre periculoasă](/images/page13_img-25.jpeg)

La întâlnirea acestor indicatoare, conducătorul auto trebuie să:
- **Reducă viteza** corespunzător
- **Schimbe treapta de viteză** în funcție de pantă

> **Prioritatea de rampă**: Vehiculul care **coboară** are obligația de a opri pentru a acorda prioritate vehiculului care **urcă**. Aceasta este regula priorității de rampă.

### Intersecție cu drum fără prioritate

![Intersecție cu drum fără prioritate](/images/page13_img-26.jpeg)

- Semnalează o **intersecție dirijată** (cu semnalizare)
- **Depășirea este permisă** în zona acestei intersecții

### Intersecție de drumuri

![Intersecție de drumuri](/images/page13_img-27.jpeg)

- Semnalează o **intersecție nedirijată** (fără semnalizare specifică de prioritate)
- Se aplică regula **priorității de dreapta**
- **Depășirea este INTERZISĂ** în zona acestei intersecții

### Presemnalizare trecere pietoni

![Presemnalizare trecere pietoni](/images/page14_img-28.jpeg)

Avertizează asupra apropierii de o **trecere de pietoni**.

### Trecere la nivel cu linia de tramvai

![Trecere la nivel tramvai](/images/page14_img-29.jpeg)

Avertizează asupra apropierii de o **trecere la nivel cu linia de tramvai**.

### Trecere la nivel cu calea ferată

![Trecere la nivel cu bariere](/images/page14_img-30.jpeg) ![Trecere la nivel fără bariere](/images/page14_img-31.jpeg)

- Trecerea la nivel cu calea ferată **cu bariere** sau **fără bariere**
- Necesită atenție sporită și reducerea vitezei
`,
      quizzes: [
        {
          question: "Ce formă au indicatoarele de avertizare?",
          options: [
            "Cerc cu chenar roșu",
            "Triunghi echilateral cu un vârf în sus",
            "Pătrat cu fond albastru",
            "Octogon roșu"
          ],
          correctIndex: 1,
          explanation: "Indicatoarele de avertizare au formă de triunghi echilateral cu un vârf în sus, chenar roșu, fond alb și simboluri negre."
        },
        {
          question: "La ce distanță maximă față de locul periculos se instalează indicatoarele de avertizare în localități?",
          options: [
            "Maximum 100 m",
            "Maximum 250 m",
            "Maximum 50 m",
            "Maximum 500 m"
          ],
          correctIndex: 2,
          explanation: "În localități, indicatoarele de avertizare se instalează la maximum 50 m față de locul periculos."
        },
        {
          question: "La indicatorul Intersecție de drumuri (intersecție nedirijată), ce regulă de prioritate se aplică?",
          options: [
            "Prioritatea celui care vine din stânga",
            "Prioritatea celui care circulă pe drumul mai larg",
            "Prioritatea de dreapta",
            "Prioritatea celui care a ajuns primul"
          ],
          correctIndex: 2,
          explanation: "La o intersecție nedirijată, semnalată prin indicatorul Intersecție de drumuri, se aplică regula priorității de dreapta. Depășirea este interzisă în această zonă."
        }
      ]
    },
    {
      title: "Indicatoare de prioritate",
      content: `
Indicatoarele de prioritate stabilesc ordinea de trecere a vehiculelor prin intersecții și în alte situații de trafic.

### Cedează trecerea

![Cedează trecerea](/images/page14_img-33.jpeg)

- Conducătorul auto trebuie să circule cu **viteză redusă**
- Se **asigură din mers** că poate pătrunde în intersecție fără pericol
- **Oprește** doar dacă vin vehicule care au prioritate

### Oprire (STOP)

![Oprire](/images/page15_img-34.jpeg)

- Impune **OPRIREA OBLIGATORIE** în dreptul indicatorului
- Conducătorul auto trebuie să se **asigure** înainte de a porni, **indiferent dacă circulă sau nu vehicule** pe drumul cu prioritate
- Diferența față de 'Cedează trecerea': oprirea este obligatorie chiar dacă nu vine nimeni

> **Diferența esențială**: La 'Cedează trecerea' te asiguri din mers și oprești doar dacă vin vehicule. La 'Oprire (STOP)' oprirea este **întotdeauna obligatorie**, apoi te asiguri.

### Drum cu prioritate

![Drum cu prioritate](/images/page15_img-35.jpeg)

- Conferă **prioritate de trecere** față de vehiculele care vin din drumurile laterale
- Prioritatea este valabilă până la întâlnirea indicatorului 'Sfârșitul drumului cu prioritate'

### Sfârșitul drumului cu prioritate

![Sfârșitul drumului cu prioritate](/images/page15_img-36.jpeg)

- Din acest punct se aplică regula **priorității de dreapta**
- Conducătorul auto nu mai beneficiază de prioritate

### Prioritate pentru circulația din sens invers

![Prioritate pentru circulația din sens invers](/images/page15_img-37.jpeg)

- Vehiculele din sens invers au **prioritate**
- Conducătorul auto trebuie să cedeze trecerea vehiculelor care vin din față

### Prioritate față de circulația din sens invers

![Prioritate față de circulația din sens invers](/images/page15_img-38.jpeg)

- Conducătorul auto are **prioritate** față de vehiculele din sens invers
`,
      quizzes: [
        {
          question: "Care este diferența principală între indicatorul Cedează trecerea și indicatorul Oprire (STOP)?",
          options: [
            "Nu există nicio diferență, ambele impun oprirea",
            "La Cedează trecerea te asiguri din mers, la Oprire oprirea este obligatorie indiferent de situație",
            "La Oprire te asiguri din mers, la Cedează trecerea oprirea este obligatorie",
            "Cedează trecerea se aplică doar în localități, Oprire doar în afara localităților"
          ],
          correctIndex: 1,
          explanation: "La Cedează trecerea conducătorul se asigură din mers și oprește doar dacă vin vehicule. La Oprire (STOP) oprirea este obligatorie întotdeauna, indiferent dacă circulă sau nu vehicule pe drumul cu prioritate."
        }
      ]
    },
    {
      title: "Indicatoare de interzicere",
      content: `
Indicatoarele de interzicere impun restricții sau interdicții participanților la trafic.

> **Regulă generală**: Semnificația indicatoarelor de interzicere **începe din dreptul indicatorului** și **încetează la prima intersecție**, în lipsa unei alte semnalizări care să prelungească sau să modifice interdicția.

### Accesul interzis

![Accesul interzis](/images/page16_img-39.jpeg)

- **Nicio categorie de vehicule** nu are voie să pătrundă pe drumul respectiv din direcția în care este instalat indicatorul

### Circulația interzisă în ambele sensuri

![Circulația interzisă în ambele sensuri](/images/page16_img-40.jpeg)

- Interzice circulația **tuturor vehiculelor în ambele sensuri** pe sectorul de drum respectiv

### Accesul interzis autovehiculelor (cu excepția motocicletelor fără ataș)

![Accesul interzis autovehiculelor](/images/page16_img-41.jpeg)

- Interzice accesul tuturor autovehiculelor
- **Excepție**: motocicletele fără ataș pot circula

### Depășirea interzisă

![Depășirea interzisă](/images/page17_img-44.jpeg)

- Interzice depășirea autovehiculelor
- **Excepții** — pot fi depășite:
  - **Motocicletele fără ataș**
  - **Mopedele**
  - **Bicicletele**

### Oprirea interzisă

![Oprirea interzisă](/images/page17_img-47.jpeg)

- Interzice atât **oprirea** cât și **staționarea** vehiculelor
- Este cea mai restrictivă interdicție legată de imobilizarea vehiculului

### Staționarea interzisă

![Staționarea interzisă](/images/page17_img-48.jpeg)

- Interzice **staționarea** vehiculelor
- **Permite oprirea** pentru maximum **5 minute**

> **Diferența esențială**: 'Oprirea interzisă' interzice și oprirea și staționarea. 'Staționarea interzisă' permite oprirea pentru maximum 5 minute, dar interzice staționarea.
`,
      quizzes: [
        {
          question: "Ce categorii de vehicule pot fi depășite în zona indicatorului Depășirea interzisă?",
          options: [
            "Niciun vehicul nu poate fi depășit",
            "Doar autobuzele și troleibuzele",
            "Motocicletele fără ataș, mopedele și bicicletele",
            "Doar vehiculele cu tracțiune animală"
          ],
          correctIndex: 2,
          explanation: "În zona indicatorului Depășirea interzisă, pot fi depășite motocicletele fără ataș, mopedele și bicicletele."
        },
        {
          question: "Care este diferența între indicatorul Oprirea interzisă și Staționarea interzisă?",
          options: [
            "Nu există nicio diferență",
            "Oprirea interzisă permite oprirea 5 minute, Staționarea interzisă nu permite deloc",
            "Staționarea interzisă permite oprirea pentru maximum 5 minute, Oprirea interzisă interzice orice oprire",
            "Ambele permit oprirea pentru 10 minute"
          ],
          correctIndex: 2,
          explanation: "Indicatorul Staționarea interzisă permite oprirea vehiculului pentru maximum 5 minute, dar interzice staționarea. Indicatorul Oprirea interzisă interzice atât oprirea, cât și staționarea."
        },
        {
          question: "Indicatoarele de interzicere își încetează valabilitatea, de regulă:",
          options: [
            "La 500 m de la instalare",
            "La prima intersecție, în lipsa altei semnalizări",
            "La ieșirea din localitate",
            "Doar la întâlnirea indicatorului de sfârșit de interdicție"
          ],
          correctIndex: 1,
          explanation: "Semnificația indicatoarelor de interzicere începe din dreptul indicatorului și încetează, de regulă, la prima intersecție, în lipsa unei alte semnalizări."
        }
      ]
    },
    {
      title: "Indicatoare de obligare",
      content: `
Indicatoarele de obligare impun o anumită direcție sau un anumit comportament obligatoriu.

### Înainte

![Înainte](/images/page18_img-49.jpeg)

- Obligă conducătorul auto să circule **numai înainte**
- **Interzice efectuarea virajelor** la stânga și la dreapta

### La dreapta

![La dreapta](/images/page18_img-50.jpeg) ![La dreapta](/images/page18_img-51.jpeg)

- Obligă conducătorul auto să vireze **numai la dreapta**
- Circulația înainte sau la stânga este interzisă

### Ocolire obligatorie

![Ocolire obligatorie stânga](/images/page18_img-52.jpeg) ![Ocolire obligatorie dreapta](/images/page18_img-53.jpeg)

- Obligă vehiculele să **ocolească** un obstacol sau o insulă de dirijare **pe partea indicată** (stânga sau dreapta)
`,
      quizzes: []
    },
    {
      title: "Indicatoare de orientare și informare",
      content: `
Indicatoarele de orientare și informare au rolul de a ghida și informa participanții la trafic.

**Forma și aspectul:**
- Formă **poligonală** (dreptunghiulară sau pătrată)
- **Fond albastru** cu **caractere albe**

### Traseul de urmat

![Traseul de urmat](/images/page19_img-54.jpeg)

- Indică **direcțiile și traseele** pe care le pot urma vehiculele

### Selectarea pe benzi

![Selectarea pe benzi](/images/page19_img-55.jpeg)

- Indică **direcția de mers** corespunzătoare fiecărei benzi de circulație

### Trecere de pietoni

![Trecere de pietoni](/images/page19_img-56.jpeg)

- Semnalează locul amenajat pentru **traversarea drumului de către pietoni**
`,
      quizzes: []
    },
    {
      title: "Panouri adiționale",
      content: `
Panourile adiționale se montează sub indicatorul rutier principal și **completează sau precizează semnificația** acestuia.

### Distanța

![Distanța](/images/page19_img-57.jpeg) ![Distanța](/images/page19_img-58.jpeg)

- Indică **distanța** până la locul la care se referă indicatorul principal

### Lungimea sectorului periculos

![Lungimea sectorului periculos](/images/page20_img-59.jpeg)

- Indică **lungimea sectorului de drum** pe care se menține pericolul semnalat

### Intervalele de timp

![Intervalele de timp](/images/page20_img-60.jpeg)

- Precizează **intervalele orare sau zilele** în care este valabilă semnificația indicatorului principal

### Direcția drumului cu prioritate

![Direcția drumului cu prioritate](/images/page20_img-64.jpeg)

- Indică **configurația intersecției** și **traseul drumului cu prioritate** prin intersecție
`,
      quizzes: [
        {
          question: "În cazul priorității de rampă, cine are obligația de a opri?",
          options: [
            "Vehiculul care urcă",
            "Vehiculul care coboară",
            "Ambele vehicule opresc simultan",
            "Niciun vehicul nu oprește"
          ],
          correctIndex: 1,
          explanation: "Conform regulii priorității de rampă, vehiculul care coboară are obligația de a opri pentru a acorda prioritate vehiculului care urcă."
        }
      ]
    }
  ]
});