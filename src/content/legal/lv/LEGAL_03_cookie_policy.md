# Sīkdatņu politika — CargoScreen

**Pārzinis:** social.tech SIA · Reģ.nr. 40203514705 · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Latvija
**Pakalpojums:** CargoScreen (cargoscreen.eu)
**Versija:** 1.0 · **Spēkā stāšanās datums:** {ДАТА}
**Saistošā valoda:** latviešu. Šis angļu teksts ir oficiāls tulkojums; noteicošā ir latviešu versija.

---

## 1. Kas ir sīkdatnes

Sīkdatnes ir mazi teksta faili, kas tiek saglabāti jūsu ierīcē, kad apmeklējat tīmekļa vietni, un līdzīgas tehnoloģijas (vietējā krātuve, pikseļi, SDK), kas saglabā vai piekļūst informācijai jūsu ierīcē. Tās ļauj pakalpojumam darboties, atcerēties jūsu izvēles un (ar jūsu piekrišanu) mērīt lietojumu vai atbalstīt mārketingu.

## 2. Tiesiskais regulējums un mūsu pieeja

2.1. Nebūtisku sīkdatņu iestatīšanai vai lasīšanai ir nepieciešama jūsu **iepriekšēja, informēta, brīvprātīga, specifiska un nepārprotama piekrišana** saskaņā ar e-privātuma direktīvu (2002/58/EK, kā tā transponēta Latvijā) un VDAR piekrišanas standartu. Stingri nepieciešamām sīkdatnēm piekrišana nav nepieciešama.

2.2. Mēs lūdzam piekrišanu, izmantojot sīkdatņu joslu, pirms tiek iestatīta jebkura nebūtiska sīkdatne. Jūs varat pieņemt visas, noraidīt visas vai izvēlēties pēc kategorijas, un jūs varat mainīt savu izvēli jebkurā laikā (6. punkts).

2.3. **Gaidāmās izmaiņas (informācijai).** ES atsauca ierosināto e-privātuma regulu 2026. gada 11. februārī, un "Digitālā omnibus" pakete ierosina pārcelt sīkdatņu noteikumus uz VDAR (ierosina 88.a/88.b pantus), tostarp noraidīšanu ar vienu klikšķi ar vienādu pamanāmību, atkārtotas uzvednes ierobežojumu pēc atteikuma un mašīnlasāmu pārlūkprogrammas piekrišanas signālu atpazīšanu. Tas ir priekšlikums un vēl nav likums; pašreizējais regulējums 2.1. punktā ir piemērojams. Mēs atjaunināsim šo politiku, ja un kad reforma stāsies spēkā.

## 3. Mūsu izmantoto sīkdatņu kategorijas

- **Stingri nepieciešamās** (nav nepieciešama piekrišana): nepieciešamas Pakalpojuma darbībai — autentifikācija/sesija, drošība, slodzes balansēšana un jūsu sīkdatņu piekrišanas izvēles saglabāšana.
- **Funkcionālās** (nepieciešama piekrišana, ja vien nav stingri nepieciešamas): atceras preferences, piemēram, valodu.
- **Analītiskās/veiktspējas** (nepieciešama piekrišana): palīdz mums saprast lietojumu, lai uzlabotu Pakalpojumu. Mēs dodam priekšroku pirmās puses, privātumam draudzīgiem, apkopotiem mērījumiem.
- **Mārketinga** (nepieciešama piekrišana): {tikai, ja tiek izmantotas} atbalsta kampaņas un atribūciju.

## 4. Mūsu iestatītās sīkdatnes — sīkāka informācija

> Aizpildiet no faktiskās skenēšanas. Piemēra struktūra zemāk; noņemiet rindas, kas nav piemērojamas, un pievienojiet īstās.

| Nosaukums | Nodrošinātājs | Kategorija | Mērķis | Ilgums |
|---|---|---|---|---|
| `{sesijas/autentifikācijas sīkdatne}` | pirmā puse (Supabase/GoTrue) | Stingri nepieciešamās | uzturēt jūs pieteiktu; drošība | sesija / {N} dienas |
| `{piekrišanas sīkdatne}` | pirmā puse | Stingri nepieciešamās | saglabāt jūsu sīkdatņu izvēles | {6–12} mēneši |
| `{csrf/drošība}` | pirmā puse | Stingri nepieciešamās | aizsargāt pret pieprasījumu viltošanu | sesija |
| Stripe sīkdatnes | Stripe | Stingri nepieciešamās (maksājumi) / krāpšanas novēršana | droši apstrādāt maksājumus, krāpšanas atklāšana norēķinu laikā | saskaņā ar Stripe |
| `{valodas preference}` | pirmā puse | Funkcionālās | atcerēties saskarnes valodu | {N} mēneši |
| `{analītika, ja tāda ir}` | {nodrošinātājs} | Analītiskās | apkopoti lietojuma mērījumi | {N} mēneši |
| `{mārketings, ja tāds ir}` | {nodrošinātājs} | Mārketings | {mērķis} | {N} mēneši |

4.1. Stingri nepieciešamās sīkdatnes tiek iestatītas ielādes laikā. Visas pārējās kategorijas tiek iestatītas **tikai pēc** jūsu piekrišanas.

## 5. Kā darbojas mūsu piekrišanas josla

Mūsu piekrišanas mehānisms ir izstrādāts, lai atbilstu pašreizējiem standartiem un Digitālās omnibus virzienam:
- **Iepriekšēja piekrišana:** nebūtiskās sīkdatnes tiek aktivizētas tikai pēc jūsu piekrišanas.
- **Vienāda pamanāmība:** "Noraidīt visas" ir tikpat viegli un redzami kā "Pieņemt visas"; noraidīšana neprasa vairāk klikšķu nekā pieņemšana.
- **Nav tumšo modeļu:** nav iepriekš atzīmētu lodziņu, nav maldinošu krāsu vai formulējumu, nav uzmācīgas uzvednes, kas paredzēta, lai jūs nogurdinātu.
- **Detalizēta:** jūs varat piekrist katrai kategorijai.
- **Atsaucama:** jūs varat mainīt vai atsaukt piekrišanu jebkurā laikā, izmantojot saiti "Sīkdatņu iestatījumi" (6. punkts), tikpat viegli, kā jūs to devāt.
- **Atkārtotas uzvednes ierobežojums:** pēc jūsu atteikuma mēs neatkārtosim to pašu piekrišanu vismaz {6} mēnešus, ja vien mūsu sīkdatnes būtiski nemainās vai jūs neizdzēšat savas sīkdatnes.
- **Pārlūkprogrammas signāli:** ja tehniski atbalstīts, mēs ievērojam mašīnlasāmus piekrišanas/atteikuma signālus (piemēram, Global Privacy Control).

5.1. **Piekrišanas reģistrs (`consent_log`).** Mēs reģistrējam jūsu piekrišanas izvēles (kategorijas, laika zīmogu un parādīto joslas versiju), lai varētu pierādīt piekrišanu, kā to prasa VDAR. Šis reģistrs pats tiek glabāts, izmantojot stingri nepieciešamu mehānismu.

## 6. Piekrišanas pārvaldība un atsaukšana

- Izmantojiet saiti **"Sīkdatņu iestatījumi"** cargoscreen.eu kājenē jebkurā laikā, lai pārskatītu un mainītu savas izvēles.
- Jūs varat arī kontrolēt sīkdatnes, izmantojot pārlūkprogrammas iestatījumus (bloķēt vai dzēst sīkdatnes). Stingri nepieciešamo sīkdatņu bloķēšana var traucēt Pakalpojuma daļu darbību.
- Piekrišanas atsaukšana neietekmē sīkdatnes, kas jau tika nolasītas, kamēr piekrišana bija spēkā, bet aptur turpmāku nebūtisku apstrādi.

## 7. Trešo pušu sīkdatnes un pārsūtīšana

Dažas sīkdatnes iestata trešās puses (piemēram, Stripe maksājumiem). To apstrādi regulē to pašu politikas. Ja jebkura piekrišanas sīkdatne ietver personas datu pārsūtīšanu ārpus EEZ, tiek piemēroti Privātuma politikā (7. punkts) aprakstītie drošības pasākumi.

## 8. Saistība ar citām politikām

Šī Sīkdatņu politika ir daļa no mūsu Privātuma politikas ({URL_PRIVACY_POLICY}) un ir jālasa kopā ar to. Definīcijas un jūsu datu subjekta tiesības ir izklāstītas tajā.

## 9. Izmaiņas

Mēs varam atjaunināt šo politiku, lai atspoguļotu izmaiņas mūsu izmantotajās sīkdatnēs vai likumdošanā (īpaši Digitālās omnibus reformā). Pašreizējā versija un datums ir norādīti augšpusē.

## 10. Kontakti

social.tech SIA · privacy@cargoscreen.eu · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Latvija

---

## Izmaiņu žurnāls
| Versija | Datums | Izmaiņas |
|---|---|---|
| 1.0 | {ДАТА} | Sākotnējā versija. |
