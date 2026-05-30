import { registerChapter } from "./chapters";

registerChapter({
  slug: "mecanica-auto",
  title: "Mecanică auto",
  icon: "🔧",
  description: "Noțiuni de mecanică și cunoașterea automobilului",
  sections: [
    {
      title: "Compunerea automobilului",
      content: `
### Componentele principale ale automobilului

Automobilul este alcătuit din următoarele **sisteme principale**:

1. **Motorul** — sursa de energie care asigură deplasarea vehiculului
2. **Transmisia** — ansamblul de mecanisme care transmite mișcarea de la motor la roțile motoare
3. **Sistemul de rulare** — roțile, pneurile, suspensia și amortizoarele
4. **Direcția** — mecanismul care permite orientarea roților directoare
5. **Caroseria** — structura exterioară care protejează ocupanții și încărcătura
6. **Instalațiile auxiliare** — instalația electrică, de iluminare, de încălzire, climatizare etc.

![Compunerea automobilului](/images/page55_img-86.jpeg)

> **De reținut:** Cunoașterea componentelor de bază ale automobilului este esențială pentru identificarea defecțiunilor și pentru exploatarea corectă a vehiculului.
`,
      quizzes: [
        {
          question: "Care sunt componentele principale ale automobilului?",
          options: [
            "Motor, Transmisie, Sistem rulare, Direcție, Caroserie, Instalații auxiliare",
            "Motor, Volan, Pedale, Schimbător, Bord, Oglinzi",
            "Caroserie, Portiere, Parbriz, Capotă, Portbagaj, Plafon",
            "Roți, Frâne, Faruri, Claxon, Ștergătoare, Radio"
          ],
          correctIndex: 0,
          explanation: "Componentele principale ale automobilului sunt: Motorul, Transmisia, Sistemul de rulare, Direcția, Caroseria și Instalațiile auxiliare."
        }
      ]
    },
    {
      title: "Motorul",
      content: `
### Tipuri de motoare

Automobilele sunt echipate cu două tipuri principale de motoare cu ardere internă:

- **MAS** (Motor cu Aprindere prin Scânteie) — funcționează cu **benzină**; amestecul aer-combustibil este aprins de **bujie**
- **MAC** (Motor cu Aprindere prin Compresie) — funcționează cu **motorină** (diesel); amestecul se aprinde prin **autocompresie** (temperatura ridicată obținută prin comprimarea aerului)

### Ciclul celor 4 timpi

Ambele tipuri de motoare funcționează pe principiul **ciclului de 4 timpi**:

1. **Admisia** — pistonul coboară, aspirând amestecul de aer și combustibil (la MAS) sau doar aer (la MAC)
2. **Compresia** — pistonul urcă, comprimând amestecul din cilindru
3. **Aprinderea (Arderea–Destinderea)** — combustibilul se aprinde (prin bujie la MAS sau prin autocompresie la MAC), gazele se expandează și împing pistonul în jos — **unicul timp motor** (produce lucru mecanic)
4. **Evacuarea** — pistonul urcă din nou, evacuând gazele arse prin supapa de evacuare

**Arborele cotit** realizează **2 rotații complete** pentru un ciclu complet de 4 timpi.

![Ciclul celor 4 timpi](/images/page56_img-87.jpeg)

> **Important:** Doar timpul 3 (Aprinderea) produce energie mecanică. Ceilalți 3 timpi sunt auxiliari și se realizează datorită inerției volantului motor.
`,
      quizzes: [
        {
          question: "Care este diferența principală dintre motorul MAS și motorul MAC?",
          options: [
            "MAS are 2 timpi, MAC are 4 timpi",
            "MAS funcționează cu benzină și bujie, MAC cu motorină și autocompresie",
            "MAS este mai puternic, MAC este mai economic",
            "MAS este electric, MAC este termic"
          ],
          correctIndex: 1,
          explanation: "MAS (Motor cu Aprindere prin Scânteie) funcționează cu benzină, amestecul fiind aprins de bujie. MAC (Motor cu Aprindere prin Compresie) funcționează cu motorină, amestecul aprinzându-se prin autocompresie."
        },
        {
          question: "Câte rotații complete face arborele cotit pentru un ciclu complet de 4 timpi?",
          options: [
            "1 rotație",
            "2 rotații",
            "3 rotații",
            "4 rotații"
          ],
          correctIndex: 1,
          explanation: "Arborele cotit realizează 2 rotații complete pentru un ciclu complet de 4 timpi (Admisie, Compresie, Aprindere, Evacuare)."
        }
      ]
    },
    {
      title: "Instalațiile de răcire și ungere",
      content: `
### Instalația de răcire

Motorul produce căldură în timpul funcționării și necesită un sistem de răcire pentru a menține **temperatura optimă de funcționare** de **90–95°C**.

Componentele principale ale instalației de răcire:

- **Pompa de apă** — asigură circulația lichidului de răcire prin motor și radiator
- **Radiatorul** — disipează căldura din lichidul de răcire în aer
- **Termostatul** — reglează temperatura lichidului de răcire

**Defecțiuni ale termostatului:**
- Termostat **blocat în poziție deschisă** = motorul nu atinge temperatura optimă → **scăderea temperaturii** și **creșterea consumului** de combustibil
- Termostat **blocat în poziție închisă** = supraîncălzirea motorului (pericol de gripare)

### Instalația de ungere

Uleiul de motor reduce frecarea dintre piesele în mișcare și le protejează de uzură.

- Nivelul uleiului se verifică cu **joja** — nivelul trebuie să fie între marcajele **MIN** și **MAX**
- Intervalul de schimb al uleiului:
  - Motor **diesel**: la fiecare **10.000 km**
  - Motor **benzină**: la fiecare **15.000 km**

![Instalația de răcire și ungere](/images/page57_img-89.jpeg)

> **Atenție:** Nivelul uleiului se verifică cu motorul oprit și vehiculul pe teren plat. Un nivel prea scăzut poate duce la griparea motorului, iar un nivel prea ridicat la deteriorarea garniturilor.
`,
      quizzes: [
        {
          question: "Ce se întâmplă dacă termostatul rămâne blocat în poziție deschisă?",
          options: [
            "Motorul se supraîncălzește",
            "Scade temperatura motorului și crește consumul de combustibil",
            "Motorul se oprește imediat",
            "Nu are niciun efect"
          ],
          correctIndex: 1,
          explanation: "Dacă termostatul rămâne blocat în poziție deschisă, motorul nu atinge temperatura optimă, ceea ce duce la scăderea temperaturii de funcționare și creșterea consumului de combustibil."
        }
      ]
    },
    {
      title: "Transmisia",
      content: `
### Ambreiajul

**Ambreiajul** realizează cuplarea și decuplarea motorului de transmisie:

- Când **pedala de ambreiaj este liberă** (neapăsată) = ambreiajul este **cuplat** (motorul transmite forța la roți)
- Când **pedala este apăsată** = ambreiajul este **decuplat** (motorul este separat de transmisie)

**Patinarea ambreiajului** — apare când discurile de ambreiaj sunt uzate, iar forța motorului nu se transmite integral la roți. Semnul principal: turațiile motorului cresc fără ca vehiculul să accelereze corespunzător.

> **Greșeală frecventă:** Menținerea piciorului pe pedala de ambreiaj în timpul mersului (**'conducere pe ambreiaj"**) provoacă uzura prematură a discului de ambreiaj. Piciorul stâng trebuie să fie pe suportul lateral, nu pe pedală.

### Cutia de viteze

**Cutia de viteze** are următoarele funcții:

- **Modifică forța** transmisă de la motor la roți (raportul de transmisie)
- Permite **mersul înapoi**
- Permite **punctul mort** (motor decuplat de transmisie)

Treptele inferioare (1, 2) oferă **forță mare** dar **viteză mică** (pentru pornire, urcări). Treptele superioare (4, 5, 6) oferă **viteză mare** dar **forță mică** (pentru deplasare constantă).
`,
      quizzes: [
        {
          question: "Când este ambreiajul cuplat?",
          options: [
            "Când pedala de ambreiaj este apăsată",
            "Când pedala de ambreiaj este liberă (neapăsată)",
            "Când frâna este apăsată",
            "Când motorul este oprit"
          ],
          correctIndex: 1,
          explanation: "Ambreiajul este cuplat (conectat) când pedala de ambreiaj este liberă (neapăsată). Motorul transmite forța la roți. Când pedala este apăsată, ambreiajul este decuplat."
        }
      ]
    },
    {
      title: "Sistemul de frânare",
      content: `
### Tipuri de frânare

Automobilul dispune de mai multe sisteme de frânare:

- **Frâna de serviciu** (principală) — acționată cu **piciorul** (pedala de frână); folosită în mod curent pentru reducerea vitezei și oprirea vehiculului
- **Frâna de staționare** — acționată cu **mâna** (sau picior la unele modele); menține vehiculul staționat pe loc
- **Frâna de motor** — obținută prin trecerea într-o **treaptă inferioară de viteză** fără accelerație; se utilizează pe coborâri lungi pentru a economisi frânele de serviciu

### Sistemul ABS

**ABS** (Anti-lock Braking System) = sistem care **previne blocarea roților** în timpul frânării de urgență:

- Permite conducătorului să mențină controlul direcției în timpul frânării
- Pe carosabil ud sau alunecos, oferă o frânare mai sigură

### Frânarea corectă

- **Roțile blocate** (care nu se rotesc) **cresc distanța de oprire** și duc la pierderea controlului direcției
- Frânarea se efectuează cu **transmisia cuplată** (nu se apasă ambreiajul în timpul frânării), pentru a beneficia și de efectul de frânare al motorului
- Se apasă ambreiajul doar în faza finală a opririi, pentru a evita calarea motorului

> **Atenție:** Pe coborâri lungi, nu utilizați exclusiv frâna de serviciu — aceasta se poate supraîncălzi și își pierde eficiența (**fading**). Folosiți frâna de motor prin trecerea într-o treaptă inferioară.
`,
      quizzes: [
        {
          question: "Ce efect au roțile blocate asupra distanței de oprire?",
          options: [
            "Scad distanța de oprire",
            "Nu au niciun efect",
            "Cresc distanța de oprire",
            "Oprirea este instantanee"
          ],
          correctIndex: 2,
          explanation: "Roțile blocate (care nu se rotesc) cresc distanța de oprire și duc la pierderea controlului direcției. Sistemul ABS previne blocarea roților."
        },
        {
          question: "Cu ce trebuie cuplată transmisia în timpul frânării?",
          options: [
            "Se apasă ambreiajul de la început pentru a decupla transmisia",
            "Se pune pe punctul mort",
            "Se frânează cu transmisia cuplată (fără a apăsa ambreiajul)",
            "Se trage frâna de mână simultan"
          ],
          correctIndex: 2,
          explanation: "Frânarea se efectuează cu transmisia cuplată (fără a apăsa ambreiajul) pentru a beneficia și de efectul de frânare al motorului. Ambreiajul se apasă doar în faza finală a opririi."
        }
      ]
    },
    {
      title: "Pneuri și conducere ecologică",
      content: `
### Pneurile

Pneurile asigură contactul vehiculului cu suprafața drumului și influențează direct aderența, frânarea și stabilitatea.

- **Profil minim legal**: **1,6 mm** — sub această limită, pneurile trebuie înlocuite obligatoriu
- **TUBELESS** = pneuri **fără cameră** de aer (cele mai răspândite în prezent)

### Efectele presiunii incorecte

- **Presiune prea mare** → uzura **crestei** (partea centrală a benzii de rulare) — suprafață de contact redusă
- **Presiune prea mică** → uzura **marginilor** benzii de rulare — consum crescut de combustibil, supraîncălzire

### Verificarea presiunii

- Se verifică **lunar**
- Se măsoară cu **pneurile reci** (înainte de deplasare sau la cel puțin 30 de minute după oprire)
- Valorile recomandate de producător se găsesc pe etichetă (în general pe stâlpul portierei sau în bușonul rezervorului)

### Conducerea ecologică

Adoptarea unui stil de conducere ecologic reduce consumul de combustibil și emisiile poluante:

- Se utilizează **treptele superioare** de viteză cât mai devreme posibil
- Se menține o **viteză constantă**, evitând accelerările și frânările bruște
- **Climatizarea** crește consumul de combustibil cu aproximativ **20%**
- **Conducerea agresivă** (accelerări bruște, frânări repetate, viteză excesivă) crește consumul cu aproximativ **40%**

> **Sfat:** O conducere liniștită, cu anticiparea fluxului de trafic, este cea mai eficientă metodă de a reduce consumul de combustibil și uzura vehiculului.
`,
      quizzes: [
        {
          question: "Care este profilul minim legal al pneurilor?",
          options: [
            "1,0 mm",
            "1,6 mm",
            "2,0 mm",
            "3,0 mm"
          ],
          correctIndex: 1,
          explanation: "Profilul minim legal al pneurilor este de 1,6 mm. Sub această limită, pneurile trebuie înlocuite obligatoriu."
        },
        {
          question: "Ce efect are presiunea prea mare a pneurilor?",
          options: [
            "Uzura marginilor benzii de rulare",
            "Uzura crestei (partea centrală a benzii de rulare)",
            "Creșterea consumului de combustibil",
            "Îmbunătățirea aderenței"
          ],
          correctIndex: 1,
          explanation: "Presiunea prea mare a pneurilor duce la uzura crestei (partea centrală a benzii de rulare), deoarece suprafața de contact cu drumul se reduce la zona centrală."
        },
        {
          question: "Cu cât crește consumul de combustibil prin conducerea agresivă?",
          options: [
            "Cu aproximativ 10%",
            "Cu aproximativ 20%",
            "Cu aproximativ 30%",
            "Cu aproximativ 40%"
          ],
          correctIndex: 3,
          explanation: "Conducerea agresivă (accelerări bruște, frânări repetate, viteză excesivă) crește consumul de combustibil cu aproximativ 40%."
        }
      ]
    }
  ]
});
