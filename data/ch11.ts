import { registerChapter } from "./chapters";

registerChapter({
  slug: "primul-ajutor",
  title: "Primul ajutor",
  icon: "🏥",
  description: "Noțiuni de prim ajutor în caz de accident",
  sections: [
    {
      title: "Hemoragii",
      content: `
Gravitatea unei **hemoragii** depinde de **viteza** și **cantitatea** sângerării. Primul ajutor constă în realizarea **hemostazei** — oprirea sângerării cât mai rapid posibil.

### Hemoragii la membre

- Se aplică un **garou deasupra rănii** (între rană și inimă)
- Garoul se menține **maximum 2 ore**
- Se notează pe un **bilețel ora și minutul** aplicării garoului, bilețelul fiind fixat vizibil pe victimă
- Garoul trebuie slăbit periodic pentru a permite circulația sângelui

### Hemoragii la trunchi

- La nivelul trunchiului, unde garoul nu poate fi aplicat, se folosește un **pansament compresiv** din **tifon steril**
- Pansamentul se aplică direct pe rană și se apasă ferm

### Transportul victimei cu hemoragie

- Până la transport, victima se așază cu **picioarele mai sus decât capul** — procedeu numit **autotransfuzie**, care ajută la menținerea circulației sângelui către organele vitale
- Transportul la unitatea medicală se face **imediat** după oprirea hemoragiei

> **Important:** Hemostaza trebuie realizată cât mai rapid. Pierderea unei cantități mari de sânge pune viața în pericol.
`,
      quizzes: [
        {
          question: "Cât timp se poate menține garoul aplicat pe un membru?",
          options: [
            "Maximum 2 ore",
            "Maximum 4 ore",
            "Maximum 30 de minute",
            "Până la sosirea ambulanței, indiferent de durată"
          ],
          correctIndex: 0,
          explanation: "Garoul se menține maximum 2 ore. Depășirea acestui interval poate provoca leziuni grave ale țesuturilor prin lipsa circulației sanguine."
        },
        {
          question: "Ce se notează pe bilețelul atașat garoului?",
          options: [
            "Numele victimei și grupa sanguină",
            "Ora și minutul aplicării garoului",
            "Tipul hemoragiei și cauza accidentului",
            "Numărul de telefon al salvării"
          ],
          correctIndex: 1,
          explanation: "Pe bilețelul atașat garoului se notează ora și minutul aplicării, pentru ca personalul medical să știe cât timp a fost aplicat."
        }
      ]
    },
    {
      title: "Fracturi",
      content: `
**Fracturile** se recunosc după **deformarea zonei** afectate sau, în cazul unei **fracturi deschise**, după fragmentele osoase vizibile prin rană.

### Imobilizarea fracturilor

Se realizează cu **atele** care trebuie să îndeplinească următoarele condiții:
- Să fie **rigide** (din lemn, carton tare, metal sau materiale improvizate)
- Să **nu fie prea grele**
- Să fie suficient de lungi pentru a cuprinde **zona fracturată** și **articulațiile alăturate** (de deasupra și de dedesubtul fracturii)
- Se fixează ferm, dar fără a comprima excesiv zona afectată

### Fracturi de coloană vertebrală

> **ATENȚIE MAXIMĂ:** La fracturile de coloană vertebrală, victima **NU se mișcă**!

- Dacă scoaterea victimei din vehicul este absolut necesară (pericol de incendiu, explozie):
  - Se ridică cu **maximă atenție**
  - Se menține în **același plan capul, gâtul și trunchiul**
  - Nu se îndoaie și nu se răsucește coloana vertebrală
- **Transportul** se face cu un **autovehicul cu platformă**, victima fiind **imobilizată pe spate**, evitându-se orice **zdruncinare**

> **Important:** Mișcarea incorectă a unei victime cu fractură de coloană poate provoca **paralizie permanentă** sau deces prin lezarea măduvei spinării.
`,
      quizzes: [
        {
          question: "Ce trebuie făcut în cazul unei fracturi de coloană vertebrală?",
          options: [
            "Victima nu se mișcă și se așteaptă echipajul medical",
            "Se ridică victima imediat și se transportă la spital",
            "Se aplică un garou pe zona fracturată",
            "Se întoarce victima pe burtă"
          ],
          correctIndex: 0,
          explanation: "La fracturile de coloană vertebrală, victima NU se mișcă. Mișcarea incorectă poate provoca leziuni ale măduvei spinării, cu risc de paralizie permanentă."
        }
      ]
    },
    {
      title: "Stop respirator și stop cardiac",
      content: `
### Stopul respirator

- Se verifică dacă victima respiră folosind o **oglindă** ținută la buze — dacă se aburește, victima respiră
- Dacă victima nu respiră, se începe imediat **respirația artificială**

**Procedeul de respirație artificială:**
- Se așază victima **pe spate** cu **capul dat pe spate** (hiperextensia capului), pentru deschiderea căilor respiratorii
- Se practică respirația **gură la gură**: se astupă nasul victimei și se suflă aer în gura acesteia
- Dacă gura victimei este **încleștată**, se folosește procedeul **gură la nas**: se acoperă gura victimei și se suflă aer prin nas

### Stopul cardiac

- Se recunoaște prin **lipsa** sau **slăbirea pulsului**
- Pulsul se verifică la artera carotidă (pe gât) sau la încheietura mâinii

**Masajul cardiac extern:**
- Victima se așază pe o **suprafață tare** (asfalt, podea), cu **fața în sus**
- Se aplică **apăsare ritmică** cu **podul palmelor** suprapuse, în **zona inimii** (jumătatea inferioară a sternului)
- Se alternează masajul cardiac cu respirația artificială

> **Important:** Masajul cardiac se efectuează **exclusiv pe suprafață tare**. Nu se efectuează pe pat sau alte suprafețe moi, deoarece acestea absorb forța compresiilor și fac manevrele ineficiente.
`,
      quizzes: [
        {
          question: "Ce procedeu se aplică în cazul stopului respirator?",
          options: [
            "Respirație artificială gură la gură sau gură la nas",
            "Masaj cardiac extern",
            "Aplicarea unui garou pe gât",
            "Administrarea de medicamente"
          ],
          correctIndex: 0,
          explanation: "În cazul stopului respirator se practică respirația artificială prin procedeul gură la gură sau, dacă gura victimei este încleștată, gură la nas."
        },
        {
          question: "Pe ce suprafață se efectuează masajul cardiac extern?",
          options: [
            "Pe pat, pentru confortul victimei",
            "Pe suprafață tare, cu victima cu fața în sus",
            "Pe suprafață moale, cu victima pe o parte",
            "Pe orice suprafață, poziția nu contează"
          ],
          correctIndex: 1,
          explanation: "Masajul cardiac extern se efectuează pe o suprafață tare (asfalt, podea), cu victima cu fața în sus, pentru ca apăsările să fie eficiente."
        }
      ]
    },
    {
      title: "Alte situații de prim ajutor",
      content: `
### Victimele inconștiente

- Se așază **pe spate** cu **capul într-o parte**
- Această poziție asigură **respirația** și previne sufocarea cu lichide (vomă, sânge) sau cu propria limbă
- Se verifică permanent dacă victima respiră

### Arsuri

- Victimele cu **arsuri** necesită **transport urgent** la unitatea medicală
- Nu se aplică creme, unguente sau alte substanțe pe arsuri fără indicația medicului

### Verificări înainte de transport

Înainte de transportul oricărei victime la spital, se verifică obligatoriu:
- **Funcția respiratorie** — victima respiră?
- **Funcția circulatorie** — are puls?
- Se asigură stabilizarea funcțiilor vitale înainte de orice deplasare

### Dezinfectarea rănilor

Rănile se pot dezinfecta cu următoarele substanțe din trusa de prim ajutor:
- **Tinctură de iod**
- **Alcool** medicinal
- **Apă oxigenată**
- **Cloramină**

> **Important:** Dezinfectarea rănii previne infecțiile și trebuie efectuată cât mai curând posibil.
`,
      quizzes: [
        {
          question: "Cum se așază victimele inconștiente?",
          options: [
            "Pe spate cu capul într-o parte",
            "Pe burtă cu capul ridicat",
            "În picioare, sprijinite de un zid",
            "Într-un scaun, cu centura de siguranță"
          ],
          correctIndex: 0,
          explanation: "Victimele inconștiente se așază pe spate cu capul într-o parte, pentru a asigura respirația și a preveni sufocarea cu lichide (vomă, sânge)."
        }
      ]
    }
  ]
});
