import { registerChapter } from "./chapters";

registerChapter({
  slug: "conduita-preventiva",
  title: "Conduita preventivă",
  icon: "🛡️",
  description: "Comportament rutier preventiv",
  sections: [
    {
      title: "Definiția și cele 5 elemente ale conduitei preventive",
      content: `
### Ce este conduita preventivă?

**Conduita preventivă** reprezintă un mod de comportare în trafic care presupune anticiparea pericolelor și adoptarea din timp a măsurilor necesare pentru evitarea accidentelor rutiere.

### Cele 5 elemente fundamentale

Conduita preventivă se bazează pe **5 elemente** esențiale:

1. **Cunoștințe** — Stăpânirea regulilor de circulație, cunoașterea vehiculului și a tehnicilor de conducere
2. **Vigilență** — Atenție permanentă la condițiile de drum, la ceilalți participanți la trafic și la posibilele pericole
3. **Prevedere** — Capacitatea de a anticipa situațiile periculoase înainte ca acestea să apară
4. **Judecată** — Evaluarea corectă a situațiilor de trafic și luarea deciziilor optime
5. **Îndemânare** — Abilitatea practică de a manevra vehiculul cu precizie în orice situație

> **De reținut:** Un conducător preventiv nu reacționează la pericol — el **anticipează** pericolul și acționează din timp pentru a-l evita.
`,
      quizzes: [
        {
          question: "Care sunt cele 5 elemente ale conduitei preventive?",
          options: [
            "Cunoștințe, Vigilență, Prevedere, Judecată, Îndemânare",
            "Viteză, Frânare, Accelerare, Virare, Staționare",
            "Atenție, Răbdare, Calm, Experiență, Curaj",
            "Semnalizare, Depășire, Oprire, Prioritate, Parcare"
          ],
          correctIndex: 0,
          explanation: "Cele 5 elemente ale conduitei preventive sunt: Cunoștințe, Vigilență, Prevedere, Judecată și Îndemânare."
        }
      ]
    },
    {
      title: "Conducerea pe timp de noapte și în condiții de ploaie",
      content: `
### Conducerea pe timp de noapte

Noaptea, condițiile de conducere se modifică semnificativ:

- **Vizibilitatea** scade de aproximativ **30 de ori** față de zi
- **Oboseala** apare mult mai rapid datorită efortului ocular crescut și a ritmului circadian
- Viteza maximă recomandată cu lumina de drum (fază lungă) este de **75 km/h**, deoarece distanța de vizibilitate trebuie să fie mai mare decât distanța de frânare
- Se folosesc luminile de **întâlnire** (fază scurtă) când ne apropiăm de alt vehicul, pentru a nu orbire conducătorul din sens opus

### Conducerea pe timp de ploaie

Ploaia modifică dramatic condițiile de aderență:

**ACVAPLANAREA** este fenomenul de **plutire a anvelopelor pe pelicula de apă** formată pe carosabil, care duce la **pierderea completă a controlului** asupra vehiculului. Roțile nu mai au contact cu asfaltul, iar frânarea și direcția devin ineficiente.

Acvaplanarea este favorizată de:

- **Viteză ridicată** — cu cât viteza este mai mare, cu atât riscul crește
- **Ploaie torențială** — cantitate mare de apă pe carosabil
- **Uzura pneurilor** — profil insuficient al anvelopelor (sub limita legală de 1,6 mm)

> **Prevenirea acvaplanării:** Reduceți viteza pe carosabil ud, verificați starea pneurilor și evitați frânările bruște.
`,
      quizzes: [
        {
          question: "De câte ori scade vizibilitatea pe timp de noapte comparativ cu ziua?",
          options: [
            "De aproximativ 5 ori",
            "De aproximativ 10 ori",
            "De aproximativ 30 de ori",
            "De aproximativ 50 de ori"
          ],
          correctIndex: 2,
          explanation: "Pe timp de noapte, vizibilitatea scade de aproximativ 30 de ori față de zi, ceea ce impune reducerea vitezei și atenție sporită."
        },
        {
          question: "Ce este acvaplanarea?",
          options: [
            "Derapa pe polei",
            "Plutirea anvelopelor pe pelicula de apă de pe carosabil, cu pierderea controlului",
            "Blocarea roților la frânare",
            "Alunecarea laterală pe curbe"
          ],
          correctIndex: 1,
          explanation: "Acvaplanarea este fenomenul de plutire a anvelopelor pe pelicula de apă formată pe carosabil, ducând la pierderea completă a controlului asupra vehiculului."
        }
      ]
    },
    {
      title: "Conducerea iarna, efectele alcoolului și centura de siguranță",
      content: `
### Conducerea pe timp de iarnă

Iarna, condițiile de aderență se deteriorează drastic:

- Pe **zăpadă**, aderența scade de **2–3 ori** față de carosabilul uscat
- Pe **polei** (gheață), aderența scade de până la **8 ori**
- Se impune reducerea vitezei și creșterea distanței de siguranță

### Derapajul

**DERAPAJUL** apare când vehiculul alunecă lateral, pierzând aderența. Reguli de redresare:

- **NU se frânează** în timpul derapajului — frânarea agravează situația
- Se **virează volanul în direcția derapajului** (direcția în care alunecă spatele vehiculului)
- Se ridică treptat piciorul de pe accelerație

### Efectele alcoolului asupra conducerii

Alcoolul afectează grav capacitatea de conducere:

- La o alcoolemie de **0,5‰** (promile), **atenția scade cu 66%** (două treimi)
- **Timpii de reacție se dublează** sub influența alcoolului
- Scade capacitatea de concentrare, aprecierea distanțelor și vederea periferică
- Apare falsa senzație de siguranță și tendința de supraestimare a propriilor capacități

### Centura de siguranță

**Centura de siguranță** este cel mai eficient sistem de protecție pasivă:

- Previne **proiectarea** conducătorului sau pasagerilor prin **parbriz** în caz de impact frontal
- La o viteză de doar **20 km/h**, forța de impact asupra corpului uman este echivalentă cu **350 kgf** (kilograme-forță)
- Purtarea centurii este **obligatorie** atât pe locurile din față, cât și pe cele din spate

> **Știați că?** La 50 km/h, un impact fără centură echivalează cu căderea de la etajul 3 al unei clădiri. Centura reduce riscul de deces cu 45–60%.
`,
      quizzes: [
        {
          question: "De câte ori scade aderența pe polei (gheață) comparativ cu carosabilul uscat?",
          options: [
            "De 2 ori",
            "De 4 ori",
            "De 6 ori",
            "De 8 ori"
          ],
          correctIndex: 3,
          explanation: "Pe polei (gheață), aderența scade de până la 8 ori față de carosabilul uscat, ceea ce face conducerea extrem de periculoasă."
        },
        {
          question: "Ce trebuie să faceți în cazul unui derapaj?",
          options: [
            "Să frânați puternic",
            "Să accelerați brusc",
            "Să NU frânați și să virați volanul în direcția derapajului",
            "Să trageți frâna de mână"
          ],
          correctIndex: 2,
          explanation: "În cazul derapajului, NU se frânează. Se virează volanul în direcția derapajului (direcția în care alunecă spatele vehiculului) și se ridică treptat piciorul de pe accelerație."
        },
        {
          question: "Cu cât scade atenția la o alcoolemie de 0,5‰?",
          options: [
            "Cu 25%",
            "Cu 50%",
            "Cu 66%",
            "Cu 80%"
          ],
          correctIndex: 2,
          explanation: "La o alcoolemie de 0,5‰ (promile), atenția scade cu 66% (două treimi), iar timpii de reacție se dublează."
        }
      ]
    }
  ]
});
