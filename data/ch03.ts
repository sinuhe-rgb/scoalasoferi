import { registerChapter } from "./chapters";

registerChapter({
  slug: "circulatia-pe-benzi",
  title: "Circulația pe benzi",
  icon: "🚦",
  description: "Reguli de ocupare a părții carosabile",
  sections: [
    {
      title: "Regula generală",
      content: `
Vehiculele și animalele circulă pe **partea din dreapta** a drumului, cât mai aproape de **marginea părții carosabile** (acostament sau bordură).

Pe drumurile cu **două sau mai multe benzi** pe același sens de circulație, conducătorii vehiculelor sunt obligați să circule pe **banda de lângă acostament sau bordură** (banda 1, cea mai din dreapta).

**Celelalte benzi** se folosesc **succesiv**, de la dreapta spre stânga, numai dacă banda utilizată este ocupată, cu **obligația de a reveni pe banda din dreapta** atunci când acest lucru devine posibil.

> **Regula de bază:** Circulația se desfășoară pe partea dreaptă. Ocuparea benzilor din stânga este permisă doar temporar, atunci când banda curentă este ocupată, și conducătorul trebuie să revină pe banda din dreapta imediat ce aceasta se eliberează.

![Regula generală de circulație pe benzi](/images/page6_img-7.jpeg)
`,
      quizzes: [
        {
          question: "Pe care parte a drumului circulă vehiculele în România?",
          options: [
            "Pe partea din stânga, cât mai aproape de axul drumului",
            "Pe partea din dreapta, cât mai aproape de marginea părții carosabile",
            "Pe oricare parte a drumului, în funcție de preferință",
            "Pe banda din mijloc, pentru siguranță"
          ],
          correctIndex: 1,
          explanation: "Vehiculele și animalele circulă pe partea din dreapta a drumului, cât mai aproape de marginea părții carosabile. Aceasta este regula generală de circulație în România."
        },
        {
          question: "Când se pot folosi benzile din stânga pe un drum cu mai multe benzi pe sens?",
          options: [
            "Oricând dorește conducătorul",
            "Numai când banda utilizată este ocupată, cu obligația de a reveni pe banda din dreapta",
            "Numai în timpul nopții",
            "Numai pe drumurile naționale"
          ],
          correctIndex: 1,
          explanation: "Celelalte benzi se folosesc succesiv, de la dreapta spre stânga, numai dacă banda utilizată este ocupată, cu obligația de a reveni pe banda din dreapta când este posibil."
        }
      ]
    },
    {
      title: "Reguli speciale",
      content: `
Pe lângă regula generală, există **reguli speciale** pentru anumite categorii de vehicule și situații.

### Pista specială pentru biciclete

Bicicletele circulă **NUMAI pe pista special amenajată** pentru acestea, acolo unde pista există. Este **interzis** celorlalte vehicule să circule pe pista de biciclete, iar bicicletele sunt **obligate** să folosească pista dedicată.

### Banda pentru vehicule lente și transport public

**Vehiculele lente** și vehiculele de **transport public** circulă numai pe **banda rezervată** acestora, conform indicatoarelor și marcajelor.

Pe **banda rezervată transportului public** pot circula:
- **Vehiculele de transport public** (autobuze, troleibuze)
- **Autovehiculele cu regim prioritar** aflate în acțiuni de urgență (ambulanță, poliție, pompieri)

### Vehicule grele

Vehiculele grele, vehiculele lente și cele cu **gabarite depășite** circulă **numai pe banda de lângă acostament** sau bordură (banda 1). Această regulă asigură fluiditatea traficului pe celelalte benzi.

### Linia tramvaiului

Pe drumurile unde **linia tramvaiului** se află lângă axa drumului, conducătorii vehiculelor pot folosi banda tramvaiului, dar au **obligația de a elibera calea tramvaiului** la apropierea acestuia.

![Reguli speciale pe benzi](/images/page7_img-8.jpeg)
`,
      quizzes: [
        {
          question: "Unde trebuie să circule bicicletele dacă există pistă special amenajată?",
          options: [
            "Pe oricare bandă a părții carosabile",
            "NUMAI pe pista special amenajată pentru biciclete",
            "Pe acostament sau pe trotuar",
            "Pe banda de lângă axa drumului"
          ],
          correctIndex: 1,
          explanation: "Bicicletele circulă NUMAI pe pista special amenajată pentru acestea, acolo unde pista există. Este interzis bicicletelor să folosească alte benzi dacă există pistă dedicată."
        },
        {
          question: "Vehiculele grele și cele cu gabarite depășite pe ce bandă trebuie să circule?",
          options: [
            "Pe banda din mijloc",
            "Pe banda de lângă axul drumului",
            "Pe banda de lângă acostament sau bordură",
            "Pe oricare bandă disponibilă"
          ],
          correctIndex: 2,
          explanation: "Vehiculele grele, vehiculele lente și cele cu gabarite depășite circulă numai pe banda de lângă acostament sau bordură, pentru a nu bloca traficul pe celelalte benzi."
        }
      ]
    },
    {
      title: "Schimbarea benzii",
      content: `
Schimbarea benzii de circulație se face respectând reguli precise, pentru a evita accidentele și a asigura fluiditatea traficului.

### Regula celor trei benzi

Pe un drum cu **minimum 3 benzi** pe același sens de circulație, dacă **două vehicule** aflate pe benzi diferite (nu adiacente) doresc să ocupe **banda liberă dintre ele**:

- Cel aflat pe banda din **dreapta** trebuie să permită trecerea celui din **stânga**
- Cel din **stânga are prioritate**

> **Regula de reținut:** Când doi conducători de pe benzi diferite vor pe banda liberă dintre ei, **cel din stânga are prioritate**, iar cel din dreapta îi permite trecerea.

### Banda care se sfârșește

Pe un drum cu o bandă care **se termină** (se sfârșește), conducătorul de pe **banda care se sfârșește** trebuie să **permită trecerea** vehiculelor care circulă pe banda de alături, înainte de a se încadra pe aceasta.

### Amenajările din zona mediană

**Amenajările din zona mediană** a drumului (insule de dirijare, refugii pentru pietoni, separatoare de sens) **se ocolesc prin DREAPTA**. Este interzis ocolirea lor prin stânga.

![Schimbarea benzii și amenajări mediane](/images/page7_img-9.jpeg)
`,
      quizzes: [
        {
          question: "Dacă două vehicule aflate pe benzi diferite doresc să ocupe banda liberă dintre ele, cine are prioritate?",
          options: [
            "Cel aflat pe banda din dreapta",
            "Cel care semnalizează primul",
            "Cel aflat pe banda din stânga",
            "Cel care circulă cu viteza mai mare"
          ],
          correctIndex: 2,
          explanation: "Când două vehicule aflate pe benzi diferite doresc să ocupe banda liberă dintre ele, cel din dreapta trebuie să permită trecerea celui din stânga. Deci cel din stânga are prioritate."
        }
      ]
    }
  ]
});
