import { registerChapter } from "./chapters";

registerChapter({
  slug: "drumul-public",
  title: "Drumul public",
  icon: "🛣️",
  description: "Componente, geometrie și clasificare",
  sections: [
    {
      title: "Părțile componente ale drumului",
      content: `
Drumul public este orice cale de comunicație terestră deschisă circulației publice. Cunoașterea **părților componente** ale drumului este esențială pentru înțelegerea regulilor de circulație.

![Părți drum](/images/page4_img-0.jpeg)

### Partea carosabilă

**Partea carosabilă** este porțiunea din drumul public destinată circulației vehiculelor. Un drum public poate cuprinde **mai multe părți carosabile**, complet separate una de alta printr-o **zonă despărțitoare** (zonă mediană) sau printr-o diferență de nivel.

### Acostamentul

**Acostamentul** este fâșia laterală cuprinsă între limita părții carosabile și marginea platformei drumului. Pe acostament pot circula:
- **Mopedele** — când drumul nu are pistă sau bandă dedicată
- **Bicicletele** — când drumul nu are pistă dedicată pentru biciclete
- **Vehiculele fără motor** — căruțe și alte vehicule trase de animale

Acostamentul **nu** este destinat circulației autoturismelor sau a altor autovehicule.

### Trotuarul

**Trotuarul** este spațiul longitudinal situat de-a lungul părții carosabile, destinat circulației exclusive a **pietonilor**, delimitat de partea carosabilă prin diferență de nivel sau marcaj.

### Șanțuri și rigole

**Șanțurile** și **rigolele** sunt amenajări laterale situate la marginea platformei drumului, destinate colectării și evacuării **apelor pluviale**. Ele fac parte din zona drumului public și nu sunt destinate circulației vehiculelor sau pietonilor.

> **Important:** Toate aceste elemente împreună formează **platforma drumului**. Zona drumului public cuprinde, pe lângă platformă, și taluzurile, plantațiile rutiere și alte elemente constructive.
`,
      quizzes: [
        {
          question: "Care sunt părțile componente ale drumului public?",
          options: [
            "Partea carosabilă, acostamentul, trotuarul, șanțurile/rigolele",
            "Doar partea carosabilă și trotuarul",
            "Partea carosabilă, pista de biciclete și zona pietonală",
            "Acostamentul, banda de urgență și zona mediană"
          ],
          correctIndex: 0,
          explanation: "Părțile componente ale drumului public sunt: partea carosabilă (destinată circulației vehiculelor), acostamentul (fâșia laterală), trotuarul (destinat pietonilor) și șanțurile sau rigolele (amenajări pentru evacuarea apelor)."
        },
        {
          question: "Ce vehicule pot circula pe acostament?",
          options: [
            "Doar autoturismele în caz de urgență",
            "Mopedele, bicicletele și vehiculele fără motor, dacă nu au benzi speciale",
            "Toate vehiculele, indiferent de categorie",
            "Doar pietonii și bicicletele"
          ],
          correctIndex: 1,
          explanation: "Pe acostament pot circula mopedele, bicicletele și vehiculele fără motor, dar numai dacă drumul nu dispune de benzi speciale destinate acestora."
        }
      ]
    },
    {
      title: "Elementele geometrice",
      content: `
Drumurile publice au diferite **forme geometrice** care influențează modul de conducere și regulile aplicabile.

### Drum în aliniament

Un **drum în aliniament** este un drum în **linie dreaptă**. Pe acest tip de drum, vizibilitatea este de regulă bună, dar conducătorul trebuie să rămână vigilent.

![Drum în aliniament](/images/page5_img-1.jpeg)

### Drum în palier / cu declivități

**Declivitatea** reprezintă înclinarea longitudinală a drumului. Există două situații:

- **Drum în RAMPĂ** — când drumul **urcă** în sensul de mers (conducătorul merge în urcare)
- **Drum în PANTĂ** — când drumul **coboară** în sensul de mers (conducătorul merge în coborâre)

Când drumul este orizontal (fără înclinare), se numește **palier**.

> **Rețineți:** **R**ampă = u**R**căm, **P**antă = cobo**R**âm pe **P**antă. Acest lucru este important pentru regulile de prioritate pe drumurile înguste de munte!

![Drum în palier / cu declivități](/images/page5_img-2.jpeg)

### Drum în curbă

Un **drum în curbă** este segmentul de drum care schimbă direcția, situat între două porțiuni drepte (aliniamente). Curbele pot fi:
- **La dreapta** sau **la stânga**
- **Deschise** (rază mare) sau **închise** (rază mică)

Curbele necesită reducerea vitezei și atenție sporită.

![Drum în curbă](/images/page5_img-3.jpeg)
`,
      quizzes: [
        {
          question: "Ce este un drum în RAMPĂ?",
          options: [
            "Un drum pe care coborâm",
            "Un drum în linie dreaptă",
            "Un drum pe care urcăm în sensul de mers",
            "Un drum cu curbă la dreapta"
          ],
          correctIndex: 2,
          explanation: "Un drum în rampă este un drum pe care urcăm în sensul de mers. Regula mnemonică: Rampă = uRcăm. Panta este coborârea."
        }
      ]
    },
    {
      title: "Clasificarea drumurilor",
      content: `
Drumurile publice din România sunt clasificate din punct de vedere al **administrării** în mai multe categorii, fiecare cu reguli și caracteristici specifice.

### Drumuri de interes național

Acestea sunt cele mai importante drumuri ale țării și includ:

- **Autostrăzi** — drumuri de mare capacitate cu cel puțin **2 benzi pe sens**, **bandă de urgență** și **intersecții denivelate**
- **Drumuri expres** — drumuri cu caracteristici similare autostrăzilor, dar cu cerințe tehnice diferite
- **Drumuri europene (E)** — drumuri care fac parte din rețeaua europeană de transport (ex: E81, E60)
- **Drumuri naționale (DN)** — drumuri care leagă principalele orașe ale țării

### Drumuri de interes local

- **Drumuri județene (DJ)** — drumuri administrate de consiliile județene, care leagă localitățile dintr-un județ
- **Drumuri comunale (DC)** — drumuri administrate de consiliile locale, care leagă satele și comunele între ele

### Drumuri de exploatare

**Drumurile de exploatare** sunt drumuri agricole, forestiere sau industriale, destinate activităților economice specifice, care nu sunt întotdeauna deschise circulației publice.
`,
      quizzes: []
    },
    {
      title: "Subdiviziuni",
      content: `
Partea carosabilă a drumului se subdivide în mai multe **elemente esențiale** pentru organizarea circulației.

### Sensul de circulație

**Sensul de circulație** este direcția în care se deplasează vehiculele pe o anumită porțiune a drumului. În România, circulația se desfășoară pe **partea dreaptă** a drumului.

### Axa drumului

**Axa drumului** este linia reală sau imaginară care **separă cele două sensuri de circulație**. Aceasta poate fi:

- **Materializată** — marcată vizibil pe carosabil prin marcaje longitudinale (linie continuă, discontinuă sau mixtă)
- **Nematerializată (imaginară)** — nu este marcată pe carosabil, conducătorii trebuind să o estimeze la mijlocul părții carosabile

> **Atenție:** Axa drumului (separarea sensurilor de circulație) **NU** trebuie confundată cu **axa geometrică** a drumului! Axa drumului separă sensurile de circulație, pe când axa geometrică este centrul fizic al întregii platforme (incluzând acostamente, trotuare etc.).

![Axa drumului](/images/page6_img-4.jpeg)

### Banda de circulație

**Banda de circulație** este subdiviziunea longitudinală a părții carosabile, având lățimea suficientă pentru circulația unui singur șir de vehicule pe un sens. Benzile pot fi:

**Benzi materializate** — delimitate prin marcaje rutiere vizibile pe carosabil. Drumul are **atâtea benzi câte s-au marcat**. Pot fi oricâte benzi marcate pe un sens.

**Benzi nematerializate (imaginare)** — nu sunt trasate pe carosabil, nu există marcaje. Pe un sens de circulație se consideră **maximum 2 benzi imaginare**:
- **Rândul din dreapta** — banda situată lângă bordură sau acostament
- **Rândul din stânga** — banda situată lângă axa drumului

![Benzi de circulație](/images/page6_img-5.jpeg)

### Numerotarea benzilor

Benzile de circulație se numerotează de la **dreapta la stânga**, pornind de la marginea din dreapta a părții carosabile (de la acostament sau bordură):
- **Banda 1** = banda din dreapta (lângă acostament/bordură)
- **Banda 2** = următoarea bandă spre stânga
- **Banda 3** = a treia bandă (lângă axa drumului)

![Numerotare benzi](/images/page6_img-6.jpeg)
`,
      quizzes: [
        {
          question: "Câte benzi de circulație imaginare (nematerializate) se consideră pe un sens?",
          options: [
            "O singură bandă",
            "Maximum 2 benzi",
            "Maximum 3 benzi",
            "Nelimitat, depinde de lățimea drumului"
          ],
          correctIndex: 1,
          explanation: "Când benzile nu sunt materializate (nu există marcaje), se consideră că există maximum 2 benzi pe sens: rândul din dreapta (lângă bordură) și rândul din stânga (lângă axa drumului)."
        },
        {
          question: "Cum se numerotează benzile de circulație?",
          options: [
            "De la stânga spre dreapta, pornind de la axa drumului",
            "De la dreapta la stânga, pornind de la marginea din dreapta (acostament/bordură)",
            "Aleatoriu, în funcție de tipul drumului",
            "Nu se numerotează, au doar culori diferite"
          ],
          correctIndex: 1,
          explanation: "Benzile de circulație se numerotează de la dreapta la stânga: banda 1 este cea din dreapta (lângă acostament/bordură), iar numerotarea crește spre axa drumului."
        },
        {
          question: "Ce este axa drumului?",
          options: [
            "Centrul fizic al întregii platforme a drumului, inclusiv acostamente și trotuare",
            "Linia reală sau imaginară care separă cele două sensuri de circulație",
            "Marcajul care delimitează banda de urgență",
            "Bordura care separă trotuarul de partea carosabilă"
          ],
          correctIndex: 1,
          explanation: "Axa drumului este linia reală sau imaginară care separă cele două sensuri de circulație. Nu trebuie confundată cu axa geometrică a drumului."
        }
      ]
    }
  ]
});
