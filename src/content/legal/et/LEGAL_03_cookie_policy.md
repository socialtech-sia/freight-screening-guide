# Küpsiste poliitika — CargoScreen

**Vastutav töötleja:** social.tech SIA · Reģ.nr. 40203514705 · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Läti
**Teenus:** CargoScreen (cargoscreen.eu)
**Versioon:** 1.0 · **Jõustumiskuupäev:** {ДАТА}
**Siduv keel:** läti keel. See ingliskeelne tekst on ametlik tõlge; ülimuslik on lätikeelne versioon.

---

## 1. Mis on küpsised

Küpsised on väikesed tekstifailid, mis salvestatakse teie seadmesse veebisaidi külastamisel, ja sarnased tehnoloogiad (kohalik salvestusruum, pikslid, SDK-d), mis salvestavad või pääsevad ligi teabele teie seadmes. Need võimaldavad teenusel toimida, mäletada teie valikuid ja (teie nõusolekul) mõõta kasutust või toetada turundust.

## 2. Õiguslik raamistik ja meie lähenemine

2.1. Mitteoluliste küpsiste seadistamine või lugemine nõuab teie **eelnevat, teadlikku, vabalt antud, spetsiifilist ja ühemõttelist nõusolekut**, kooskõlas e-privaatsuse direktiiviga (2002/58/EÜ, nagu see on Lätis üle võetud) ja isikuandmete kaitse üldmääruse nõusoleku standardiga. Rangelt vajalikud küpsised ei vaja nõusolekut.

2.2. Me küsime nõusolekut küpsisebänneri kaudu enne mis tahes mitteolulise küpsise seadistamist. Saate aktsepteerida kõiki, keelduda kõigist või valida kategooriate kaupa ning saate oma valikut igal ajal muuta (punkt 6).

2.3. **Eelseisev muudatus (teadmiseks).** EL tühistas kavandatava e-privaatsuse määruse 11. veebruaril 2026 ja "Digitaalse omnibus" pakett teeb ettepaneku viia küpsiste reeglid isikuandmete kaitse üldmäärusesse (kavandatavad artiklid 88a/88b), sealhulgas ühe klõpsuga keeldumine võrdse nähtavusega, keeldumise järel uuesti küsimise piiramine ja masinloetavate brauseri nõusolekusignaalide tunnustamine. See on ettepanek ja veel mitte seadus; kehtib praegune raamistik punktis 2.1. Uuendame seda poliitikat, kui ja millal reform jõustub.

## 3. Meie kasutatavate küpsiste kategooriad

- **Rangelt vajalikud** (nõusolekut ei nõuta): vajalikud Teenuse toimimiseks — autentimine/sessioon, turvalisus, koormuse tasakaalustamine ja teie küpsiste nõusoleku valiku salvestamine.
- **Funktsionaalsed** (nõusolek nõutav, välja arvatud juhul, kui rangelt vajalik): mäletavad eelistusi, näiteks keelt.
- **Analüütilised/jõudlus** (nõusolek nõutav): aitavad meil mõista kasutust Teenuse parandamiseks. Eelistame esimese osapoole, privaatsust austavat, koondatud mõõtmist.
- **Turundus** (nõusolek nõutav): {ainult kui kasutatakse} toetavad kampaaniaid ja omistamist.

## 4. Meie seatud küpsised — üksikasjad

> Täita tegeliku skaneeringu alusel. Allpool on näidisstruktuur; eemaldage read, mis ei kehti, ja lisage tegelikud.

| Nimi | Pakkuja | Kategooria | Eesmärk | Kestus |
|---|---|---|---|---|
| `{session/auth cookie}` | esimese osapoole (Supabase/GoTrue) | Rangelt vajalik | hoiab teid sisse logituna; turvalisus | sessioon / {N} päeva |
| `{consent cookie}` | esimese osapoole | Rangelt vajalik | salvestab teie küpsiste valikud | {6–12} kuud |
| `{csrf/security}` | esimese osapoole | Rangelt vajalik | kaitseb päringute võltsimise eest | sessioon |
| Stripe küpsised | Stripe | Rangelt vajalik (makse) / pettuste ennetamine | töötleb makseid turvaliselt, pettuste tuvastamine makseprotsessi ajal | vastavalt Stripe'ile |
| `{language pref}` | esimese osapoole | Funktsionaalne | mäletab liidese keelt | {N} kuud |
| `{analytics, if any}` | {pakkuja} | Analüütiline | koondatud kasutuse mõõtmine | {N} kuud |
| `{marketing, if any}` | {pakkuja} | Turundus | {eesmärk} | {N} kuud |

4.1. Rangelt vajalikud küpsised seadistatakse laadimisel. Kõik muud kategooriad seadistatakse **ainult pärast** teie nõusolekut.

## 5. Kuidas meie nõusoleku bänner töötab

Meie nõusoleku mehhanism on loodud vastama praegustele standarditele ja Digitaalse Omnibuse suunale:
- **Eelnev nõusolek:** mitteolulised küpsised käivituvad alles pärast teie nõusolekut.
- **Võrdne nähtavus:** "Keeldu kõigist" on sama lihtne ja nähtav kui "Nõustu kõigiga"; keeldumine ei nõua rohkem klikke kui nõustumine.
- **Puuduvad tumedad mustrid:** puuduvad eelnevalt märgitud kastid, eksitavad värvid või sõnastus, puudub tüütamine, mis on loodud teid väsitama.
- **Granulaarne:** saate anda nõusoleku kategooriate kaupa.
- **Tagasivõetav:** saate oma nõusolekut igal ajal muuta või tagasi võtta "Küpsiste seaded" lingi kaudu (punkt 6), sama lihtsalt, kui te selle andsite.
- **Uuesti küsimise piirang:** pärast keeldumist ei küsi me sama nõusolekut uuesti vähemalt {6} kuu jooksul, välja arvatud juhul, kui meie küpsised oluliselt muutuvad või te kustutate oma küpsised.
- **Brauseri signaalid:** kui tehniliselt toetatud, austame masinloetavaid nõusoleku/keeldumise signaale (nt Global Privacy Control).

5.1. **Nõusoleku salvestamine (`consent_log`).** Salvestame teie nõusoleku valikud (kategooriad, ajatempel ja näidatud bänneri versioon), et saaksime isikuandmete kaitse üldmääruse nõuete kohaselt nõusolekut tõendada. See salvestis ise salvestatakse rangelt vajaliku mehhanismi abil.

## 6. Nõusoleku haldamine ja tagasivõtmine

- Kasutage cargoscreen.eu jaluses olevat linki **"Küpsiste seaded"** igal ajal oma valikute ülevaatamiseks ja muutmiseks.
- Saate küpsiseid kontrollida ka oma brauseri seadete kaudu (küpsiste blokeerimine või kustutamine). Rangelt vajalike küpsiste blokeerimine võib Teenuse osi rikkuda.
- Nõusoleku tagasivõtmine ei mõjuta juba loetud küpsiseid, kui nõusolek oli kehtiv, kuid peatab edasise mitteolulise töötlemise.

## 7. Kolmanda osapoole küpsised ja edastused

Mõned küpsised on seadistatud kolmandate osapoolte poolt (nt Stripe maksete jaoks). Nende töötlemist reguleerivad nende endi poliitikad. Kui mis tahes nõusolekuga küpsis hõlmab isikuandmete edastamist väljapoole EMP-d, kehtivad privaatsuspoliitikas kirjeldatud kaitsemeetmed (seal punkt 7).

## 8. Seos teiste poliitikatega

See küpsiste poliitika on osa meie privaatsuspoliitikast ({URL_PRIVACY_POLICY}) ja seda tuleks lugeda koos sellega. Mõisted ja teie andmesubjekti õigused on seal sätestatud.

## 9. Muudatused

Võime seda poliitikat uuendada, et kajastada muudatusi meie kasutatavates küpsistes või seaduses (eriti Digitaalse Omnibuse reform). Praegune versioon ja kuupäev on näidatud ülaosas.

## 10. Kontakt

social.tech SIA · privacy@cargoscreen.eu · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Läti

---

## Muudatuste logi
| Versioon | Kuupäev | Muudatus |
|---|---|---|
| 1.0 | {ДАТА} | Esialgne versioon. |
