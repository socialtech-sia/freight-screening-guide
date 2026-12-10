# Slapukų politika — CargoScreen

**Valdytojas:** social.tech SIA · Reģ.nr. 40203514705 · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Latvia
**Paslauga:** CargoScreen (cargoscreen.eu)
**Versija:** 1.0 · **Įsigaliojimo data:** {ДАТА}
**Privaloma kalba:** latvių. Šis tekstas anglų kalba yra oficialus vertimas; latvių kalbos versija yra viršesnė.

---

## 1. Kas yra slapukai

Slapukai yra maži tekstiniai failai, saugomi jūsų įrenginyje, kai lankotės svetainėje, ir panašios technologijos (vietinė saugykla, pikseliai, SDK), kurios saugo arba pasiekia informaciją jūsų įrenginyje. Jos leidžia paslaugai veikti, prisiminti jūsų pasirinkimus ir (su jūsų sutikimu) matuoti naudojimą arba palaikyti rinkodarą.

## 2. Teisinis pagrindas ir mūsų požiūris

2.1. Nebūtinųjų slapukų nustatymui ar skaitymui reikalingas jūsų **išankstinis, informuotas, laisvai duotas, konkretus ir nedviprasmiškas sutikimas**, vadovaujantis ePrivatumo direktyva (2002/58/EB, perkelta į Latvijos teisę) ir BDAR sutikimo standartu. Griežtai būtiniems slapukams sutikimas nereikalingas.

2.2. Sutikimo prašome per slapukų juostą, prieš nustatant bet kokį nebūtiną slapuką. Galite priimti visus, atmesti visus arba pasirinkti pagal kategoriją, ir galite bet kada pakeisti savo pasirinkimą (6 punktas).

2.3. **Būsimas pakeitimas (informacijai).** ES 2026 m. vasario 11 d. atšaukė siūlomą ePrivatumo reglamentą, o „Skaitmeninis omnibusas“ siūlo perkelti slapukų taisykles į BDAR (siūlomi 88a/88b straipsniai), įskaitant atmetimą vienu paspaudimu su vienodu matomumu, pakartotinio raginimo apribojimą po atsisakymo ir mašininio skaitymo naršyklės sutikimo signalų pripažinimą. Tai yra pasiūlymas ir dar nėra įstatymas; taikoma dabartinė sistema, nurodyta 2.1 punkte. Atnaujinsime šią politiką, jei ir kai reforma įsigalios.

## 3. Mūsų naudojamų slapukų kategorijos

- **Griežtai būtini** (sutikimas nereikalingas): reikalingi paslaugai veikti – autentifikavimas/sesija, saugumas, apkrovos balansavimas ir paties jūsų slapukų sutikimo pasirinkimo saugojimas.
- **Funkciniai** (reikalingas sutikimas, nebent griežtai būtini): prisimena nuostatas, pvz., kalbą.
- **Analitiniai/veiklos** (reikalingas sutikimas): padeda mums suprasti naudojimą, siekiant pagerinti paslaugą. Mes teikiame pirmenybę pirmosios šalies, privatumą tausojančiam, apibendrintam matavimui.
- **Rinkodaros** (reikalingas sutikimas): {tik jei naudojami} palaiko kampanijas ir priskyrimą.

## 4. Mūsų nustatomi slapukai – detalės

> Užpildykite iš faktinio nuskaitymo. Žemiau pateikta pavyzdinė struktūra; pašalinkite eilutes, kurios netaikomos, ir pridėkite tikras.

| Pavadinimas | Teikėjas | Kategorija | Tikslas | Trukmė |
|---|---|---|---|---|
| `{session/auth cookie}` | pirmosios šalies (Supabase/GoTrue) | Griežtai būtini | palaikyti prisijungimą; saugumas | sesija / {N} dienos |
| `{consent cookie}` | pirmosios šalies | Griežtai būtini | saugoti jūsų slapukų pasirinkimus | {6–12} mėnesių |
| `{csrf/security}` | pirmosios šalies | Griežtai būtini | apsauga nuo užklausų klastojimo | sesija |
| Stripe slapukai | Stripe | Griežtai būtini (mokėjimai) / sukčiavimo prevencija | saugiai apdoroti mokėjimus, sukčiavimo aptikimas atsiskaitymo metu | pagal Stripe |
| `{language pref}` | pirmosios šalies | Funkciniai | prisiminti sąsajos kalbą | {N} mėnesių |
| `{analytics, if any}` | {teikėjas} | Analitiniai | apibendrintas naudojimo matavimas | {N} mėnesių |
| `{marketing, if any}` | {teikėjas} | Rinkodaros | {tikslas} | {N} mėnesių |

4.1. Griežtai būtini slapukai nustatomi įkėlus. Visos kitos kategorijos nustatomos **tik po** jūsų sutikimo.

## 5. Kaip veikia mūsų sutikimo juosta

Mūsų sutikimo mechanizmas sukurtas taip, kad atitiktų dabartinius standartus ir Skaitmeninio omnibuso kryptį:
- **Išankstinis sutikimas:** nebūtini slapukai įjungiami tik jums sutikus.
- **Vienodas matomumas:** „Atmesti visus“ yra toks pat lengvas ir matomas kaip „Priimti visus“; atmetimas nereikalauja daugiau paspaudimų nei priėmimas.
- **Jokių tamsiųjų raštų:** jokių iš anksto pažymėtų langelių, jokių klaidinančių spalvų ar formuluočių, jokio erzinimo, skirto jus išvarginti.
- **Detalus:** galite duoti sutikimą pagal kategoriją.
- **Atšaukiamas:** galite bet kada pakeisti arba atšaukti sutikimą per nuorodą „Slapukų nustatymai“ (6 punktas), taip pat lengvai, kaip jį davėte.
- **Pakartotinio raginimo apribojimas:** jums atsisakius, mes neprašysime to paties sutikimo bent {6} mėnesius, nebent mūsų slapukai iš esmės pasikeistų arba išvalytumėte savo slapukus.
- **Naršyklės signalai:** kur techniškai palaikoma, mes gerbiame mašininio skaitymo sutikimo/atsisakymo signalus (pvz., Global Privacy Control).

5.1. **Sutikimo įrašas (`consent_log`).** Mes įrašome jūsų sutikimo pasirinkimus (kategorijas, laiko žymę ir parodytą juostos versiją), kad galėtume įrodyti sutikimą, kaip reikalauja BDAR. Šis įrašas pats saugomas per griežtai būtiną mechanizmą.

## 6. Sutikimo valdymas ir atšaukimas

- Bet kuriuo metu naudokite nuorodą **„Slapukų nustatymai“** cargoscreen.eu poraštėje, kad peržiūrėtumėte ir pakeistumėte savo pasirinkimus.
- Slapukus taip pat galite valdyti per savo naršyklės nustatymus (blokuoti arba ištrinti slapukus). Griežtai būtinų slapukų blokavimas gali sutrikdyti kai kurias paslaugos dalis.
- Sutikimo atšaukimas neturi įtakos jau perskaitytiems slapukams, kol sutikimas buvo galiojantis, tačiau sustabdo tolesnį nebūtiną apdorojimą.

## 7. Trečiųjų šalių slapukai ir perdavimai

Kai kuriuos slapukus nustato trečiosios šalys (pvz., Stripe mokėjimams). Jų apdorojimui taikomos jų pačių politikos. Kai bet kuris sutiktas slapukas apima asmens duomenų perdavimą už EEE ribų, taikomos privatumo politikoje (7 punktas) aprašytos apsaugos priemonės.

## 8. Ryšys su kitomis politikomis

Ši slapukų politika yra mūsų privatumo politikos ({URL_PRIVACY_POLICY}) dalis ir turėtų būti skaitoma kartu su ja. Apibrėžimai ir jūsų duomenų subjekto teisės yra nurodytos ten.

## 9. Pakeitimai

Mes galime atnaujinti šią politiką, kad atspindėtume mūsų naudojamų slapukų ar įstatymų (ypač Skaitmeninio omnibuso reformos) pokyčius. Dabartinė versija ir data nurodytos viršuje.

## 10. Kontaktai

social.tech SIA · privacy@cargoscreen.eu · Augusta Dombrovska iela 75 k-2-8, Rīga, LV-1015, Latvia

---

## Pakeitimų žurnalas
| Versija | Data | Pakeitimas |
|---|---|---|
| 1.0 | {ДАТА} | Pradinė versija. |
