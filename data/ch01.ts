import { registerChapter } from "./chapters";

registerChapter({
  slug: "notiuni-introductive",
  title: "Noțiuni introductive",
  icon: "📖",
  description: "Termeni și definiții din legislația rutieră",
  sections: [
    {
      title: "Definiții generale (1-15)",
      content: `
Legislația rutieră din România se bazează pe un set de **49 de definiții** standardizate, prevăzute în **OUG 195/2002** și **Regulamentul de aplicare**. Cunoașterea acestor termeni este esențială pentru înțelegerea corectă a regulilor de circulație.

### 1. Acordarea priorității

**Acordarea priorității** — Obligația participantului la trafic de a nu continua deplasarea sau de a nu efectua orice altă manevră dacă, prin aceasta, îi obligă pe ceilalți participanți la trafic care au **prioritate de trecere** să își modifice brusc direcția sau viteza de deplasare ori să oprească.

### 2. Acostament

**Acostament** — Fâșia laterală cuprinsă între limita **părții carosabile** și marginea platformei drumului. Pe acostament pot circula mopedele și bicicletele, când drumul nu are pistă dedicată.

### 3. Amenajări rutiere

**Amenajări rutiere** — Construcții, dispozitive sau alte mijloace tehnice instalate pe drumul public, destinate asigurării **securității rutiere**.

### 4. Ansamblu de vehicule

**Ansamblu de vehicule** — Un **vehicul motor** cuplat cu unul sau cel mult două vehicule (remorci).

### 5. Autostradă

**Autostradă** — Drum național de mare capacitate și viteză, prevăzut cu **două căi unidirecționale** separate printr-o zonă mediană, având cel puțin **2 benzi de circulație pe sens** și **bandă de urgență**, cu intersecții denivelate și accesul interzis anumitor categorii de participanți la trafic.

### 6. Autovehicul

**Autovehicul** — Vehicul echipat cu **motor de propulsie**, folosit în mod curent pentru transportul de persoane sau mărfuri pe drum ori pentru tractarea vehiculelor utilizate în acest scop.

**Sunt autovehicule:** autoturisme, autobuze, autocamioane, troleibuzele, tractoarele rutiere.

**NU sunt autovehicule:** mopedele, tramvaiele și tractoarele agricole sau forestiere.

### 7. Bandă de circulație

**Bandă de circulație** — Subdiviziunea longitudinală a părții carosabile, având o lățime suficientă pentru circulația unui singur șir de vehicule pe un sens.

### 8. Bandă de urgență

**Bandă de urgență** — Banda situată la extremitatea din **dreapta** a autostrăzii, destinată staționării vehiculelor numai în **cazuri justificate** și circulației vehiculelor cu regim prioritar.

### 9. Bandă reversibilă

**Bandă reversibilă** — Banda de circulație situată lângă axa drumului, al cărei sens de circulație poate fi **schimbat** în funcție de intensitatea traficului.

### 10. Bicicletă

**Bicicletă** — Vehicul prevăzut cu **două roți**, propulsat exclusiv prin **forța musculară** a celui care îl conduce, cu ajutorul pedalelor sau manivelelor.

### 11. Coloană oficială

**Coloană oficială** — Un grup de vehicule care se deplasează pe același sens de mers, **însoțite de vehicule ale poliției rutiere**, prevăzute cu mijloace speciale de avertizare de culoare **roșie** și **semnale sonore** în funcțiune.

### 12. Conducător

**Conducător** — Persoana care conduce pe drumul public persoane, un vehicul sau animale de tracțiune, de povară ori turme de animale.

### 13. Drum public

**Drum public** — Orice cale de comunicație terestră, cu excepția căilor ferate, deschisă circulației publice.

### 14. Intersecție

**Intersecție** — Orice încrucișare, joncțiune sau bifurcare de drumuri la nivel, inclusiv spațiile formate de acestea.

### 15. Vehicul

**Vehicul** — Sistem mecanic care se deplasează pe drum, cu sau fără mijloace proprii de propulsie, utilizat în mod curent pentru transportul de persoane sau bunuri ori pentru efectuarea de servicii sau lucrări.
`,
      quizzes: [
        {
          question: "Care dintre următoarele NU este considerat autovehicul?",
          options: [
            "Troleibuzul",
            "Tractorul rutier",
            "Mopedul",
            "Autoturismul"
          ],
          correctIndex: 2,
          explanation: "Mopedul NU este considerat autovehicul conform legislației. Nu sunt autovehicule: mopedele, tramvaiele și tractoarele agricole sau forestiere. Troleibuzele și tractoarele rutiere sunt autovehicule."
        },
        {
          question: "Ce este o coloană oficială?",
          options: [
            "Un grup de pietoni care traversează strada organizat",
            "Un cortegiu funerar cu cel puțin 5 vehicule",
            "Un grup de vehicule însoțite de poliția rutieră cu semnale roșii și sonore în funcțiune",
            "O coloană de vehicule militare fără escortă"
          ],
          correctIndex: 2,
          explanation: "Coloana oficială este un grup de vehicule care se deplasează pe același sens, însoțite de vehicule ale poliției rutiere cu mijloace de avertizare de culoare roșie și semnale sonore în funcțiune."
        },
        {
          question: "Banda de urgență este situată pe partea ______ a autostrăzii și este destinată:",
          options: [
            "stângă; depășirii vehiculelor lente",
            "dreaptă; staționării vehiculelor în cazuri justificate și circulației vehiculelor cu regim prioritar",
            "dreaptă; circulației bicicletelor",
            "stângă; opririi de urgență"
          ],
          correctIndex: 1,
          explanation: "Banda de urgență este situată la extremitatea din dreapta a autostrăzii, destinată staționării vehiculelor numai în cazuri justificate și circulației vehiculelor cu regim prioritar."
        }
      ]
    },
    {
      title: "Definiții (16-30)",
      content: `
### 16. Localitate

**Localitate** — Cătun, sat, comună, oraș sau municipiu ale cărui intrări și ieșiri sunt semnalizate ca atare prin **indicatoare rutiere**.

### 17. Masă totală maximă autorizată (MTMA)

**Masă totală maximă autorizată** — Masa maximă a vehiculului încărcat, declarată admisibilă la **omologare** de către autoritatea competentă.

### 18. Moped

**Moped** — Vehicul cu maximum **două sau trei roți**, a cărui viteză maximă, prin construcție, nu depășește **45 km/h**, echipat cu un motor cu ardere internă cu capacitatea cilindrică de cel mult **50 cm³** sau cu un motor electric cu puterea nominală continuă de maximum **4 kW**.

### 19. Motocicletă

**Motocicletă** — Vehicul cu **două roți**, cu sau fără ataș, echipat cu motor cu capacitatea cilindrică mai mare de **50 cm³** și/sau a cărui viteză maximă, prin construcție, depășește **45 km/h**.

> **Diferența cheie:** Mopedul are viteza maximă ≤ 45 km/h și motor ≤ 50 cm³ (sau electric ≤ 4 kW). Motocicleta depășește cel puțin una dintre aceste limite.

### 20. Parte carosabilă

**Parte carosabilă** — Porțiunea din drumul public destinată circulației vehiculelor. Un drum public poate cuprinde **mai multe părți carosabile**, complet separate una de alta printr-o zonă despărțitoare sau diferențe de nivel.

### 21. Participant la trafic

**Participant la trafic** — Persoana fizică ce utilizează drumul public în calitate de pieton, conducător de vehicul, pasager sau în orice altă calitate.

### 22. Prioritate de trecere

**Prioritate de trecere** — Dreptul unui participant la trafic de a trece **înaintea celorlalți** participanți la trafic, conform reglementărilor în vigoare.

### 23. Remorcă

**Remorcă** — Vehicul fără motor, destinat a fi tractat de un autovehicul sau de un tractor.

### 24. Remorcă ușoară

**Remorcă ușoară** — Remorcă a cărei **masă totală maximă autorizată** nu depășește **750 kg**.

### 25. Semiremorcă

**Semiremorcă** — Remorcă a cărei masă este preluată în parte de către autovehiculul trăgător.

### 26. Tractor

**Tractor** — Vehicul motor conceput special pentru a trage sau a împinge utilaje, remorci ori alte vehicule.

### 27. Tractor rutier

**Tractor rutier** — Tractor pe roți, prevăzut cu cel puțin **două axe**, destinat să circule pe drumul public. **Este considerat autovehicul.**

### 28. Cortegiu

**Cortegiu** — Grup de persoane ce însoțește o ceremonie (nuntă, înmormântare etc.).

### 29. Grup organizat

**Grup organizat** — Două sau mai multe persoane care se deplasează organizat pe drumul public, cu un **conducător desemnat**, având autorizație de deplasare.

### 30. Deținător

**Deținător** — Persoana fizică sau juridică care folosește un vehicul în baza unui contract de **leasing** sau de **închiriere**.
`,
      quizzes: [
        {
          question: "Care este diferența principală dintre un moped și o motocicletă?",
          options: [
            "Mopedul are 3 roți, motocicleta are 2 roți",
            "Mopedul are viteza maximă ≤ 45 km/h și motor ≤ 50 cm³, motocicleta depășește aceste valori",
            "Mopedul este autovehicul, motocicleta nu este",
            "Nu există nicio diferență legală"
          ],
          correctIndex: 1,
          explanation: "Mopedul are viteza maximă de cel mult 45 km/h și motor cu capacitatea cilindrică de cel mult 50 cm³ (sau electric ≤ 4 kW). Motocicleta are motor > 50 cm³ și/sau viteză > 45 km/h."
        },
        {
          question: "Care este masa totală maximă autorizată a unei remorci ușoare?",
          options: [
            "500 kg",
            "1000 kg",
            "750 kg",
            "1500 kg"
          ],
          correctIndex: 2,
          explanation: "Remorca ușoară este remorca a cărei masă totală maximă autorizată nu depășește 750 kg."
        }
      ]
    },
    {
      title: "Definiții (31-49)",
      content: `
### 31. Trecere la nivel

**Trecere la nivel** — Încrucișarea la același nivel a unui drum public cu o **cale ferată** sau cu o linie de tramvai care dispune de o platformă proprie.

### 32. Trotuar

**Trotuar** — Spațiul longitudinal situat de-a lungul părții carosabile, destinat circulației exclusive a **pietonilor**, delimitat de partea carosabilă prin diferență de nivel sau marcaj.

### 33. Pistă pentru biciclete

**Pistă pentru biciclete** — Parte a drumului public sau spațiu amenajat separat, destinat circulației bicicletelor și marcat corespunzător.

### 34. Zonă pietonală

**Zonă pietonală** — Una sau mai multe străzi rezervate circulației exclusive a **pietonilor**, unde accesul vehiculelor este interzis sau permis doar în anumite condiții restrictive.

### 35. Zonă rezidențială

**Zonă rezidențială** — Perimetru din interiorul unei localități unde se aplică reguli speciale de circulație, destinat protejării zonelor locuite. Viteza maximă admisă este de **20 km/h**.

### 36. Zonă drumului public

**Zonă drumului public** — Cuprinde toate elementele constructive ale drumului: partea carosabilă, acostamentele, trotuarele, șanțurile, rigolele, taluzurile, plantațiile rutiere etc.

### 37. Declivitate

**Declivitate** — Înclinarea longitudinală a drumului (urcări și coborâri).

### 38. Viabilitatea drumului

**Viabilitatea drumului** — Starea tehnică corespunzătoare a drumului, care permite circulația vehiculelor în condiții de siguranță.

### 39. Vehicul cu mase și/sau dimensiuni de gabarit depășite

**Vehicul cu gabarit depășit** — Vehicul care, prin dimensiunile sau masa sa (cu sau fără încărcătură), depășește limitele maxime admise prevăzute de lege.

### 40. Vehicul în circulație internațională

**Vehicul în circulație internațională** — Vehicul care tranzitează teritoriul a cel puțin **două state**.

### 41. Mijloc tehnic certificat

**Mijloc tehnic certificat** — Aparat care permite dovedirea consumului de **substanțe stupefiante** sau prezența **alcoolului** în aerul expirat.

### 42. Mijloc tehnic omologat și verificat metrologic

**Mijloc tehnic omologat** — Aparat destinat stabilirii cu exactitate a concentrației de **alcool** în aerul expirat sau a **vitezei** de deplasare a vehiculelor (ex: etilotest omologat, radar).

### 43. Reținerea permisului de conducere

**Reținerea permisului** — Măsură tehnico-administrativă care constă în **ridicarea fizică temporară a documentului**. Se aplică în cazuri prevăzute de lege (ex: depășirea limitei de viteză, conducere sub influența alcoolului).

### 44. Retragerea permisului de conducere

**Retragerea permisului** — Se realizează pe baza unui **certificat medico-legal** care atestă că titularul este **inapt din punct de vedere medical** pentru conducerea vehiculelor.

> **Important:** **Reținerea** = ridicare temporară a documentului (sancțiune administrativă). **Retragerea** = pe bază de certificat medical (inaptitudine). Sunt măsuri complet diferite!

### 45. Retragerea certificatului de înmatriculare

**Retragerea certificatului de înmatriculare** — Măsură ce constă în ridicarea certificatului de înmatriculare al vehiculului.

### 46. Retragerea plăcuțelor de înmatriculare

**Retragerea plăcuțelor** — Măsură ce constă în ridicarea plăcuțelor cu numărul de înmatriculare al vehiculului.

### 47. Unități de asistență medicală autorizate

**Unități de asistență medicală autorizate** — Unități medicale care au competența de a efectua examinări medicale obligatorii pentru conducătorii de vehicule.

### 48. Urgență

**Urgență** — Situație de criză care necesită deplasarea imediată a unui vehicul (ex: ambulanță, pompieri, poliție) cu utilizarea semnalelor speciale de avertizare.

### 49. Șeful serviciului poliției rutiere

**Șeful serviciului poliției rutiere** — Ofițerul de poliție care coordonează activitatea de supraveghere și control al circulației pe drumurile publice dintr-o anumită zonă de competență.
`,
      quizzes: [
        {
          question: "Care este diferența dintre reținerea și retragerea permisului de conducere?",
          options: [
            "Nu există nicio diferență, sunt sinonime",
            "Reținerea este ridicarea fizică a documentului (sancțiune), retragerea se face pe bază de certificat medico-legal (inaptitudine medicală)",
            "Reținerea este temporară (24 ore), retragerea este permanentă",
            "Reținerea se aplică doar pietonilor, retragerea doar conducătorilor auto"
          ],
          correctIndex: 1,
          explanation: "Reținerea permisului este o măsură tehnico-administrativă de ridicare a documentului (sancțiune). Retragerea permisului se face pe baza unui certificat medico-legal care atestă inaptitudinea medicală a titularului."
        },
        {
          question: "Ce este o intersecție conform legislației rutiere?",
          options: [
            "Doar încrucișarea a două drumuri naționale",
            "Doar bifurcarea drumurilor într-o localitate",
            "Orice încrucișare, joncțiune sau bifurcare de drumuri la nivel, inclusiv spațiile formate de acestea",
            "Doar locul unde se întâlnesc un drum public cu o cale ferată"
          ],
          correctIndex: 2,
          explanation: "Intersecția este orice încrucișare, joncțiune sau bifurcare de drumuri la nivel, inclusiv spațiile formate de acestea. Întâlnirea cu calea ferată se numește trecere la nivel."
        },
        {
          question: "Ce este o zonă rezidențială?",
          options: [
            "O zonă exclusiv pentru pietoni, fără vehicule",
            "Un perimetru din interiorul localității cu reguli speciale de circulație, destinat protejării zonelor locuite",
            "O parcare rezidențială amenajată",
            "Un drum privat din zona suburbană"
          ],
          correctIndex: 1,
          explanation: "Zona rezidențială este un perimetru din interiorul unei localități unde se aplică reguli speciale de circulație, destinat protejării zonelor locuite, cu viteza maximă admisă de 20 km/h."
        }
      ]
    }
  ]
});
