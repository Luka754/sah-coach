# Šah coach

Tvoja osebna stran za učenje šaha.

## Zagon
1. Dvoklikni **zazeni.bat**.
2. Odpre se brskalnik na `http://localhost:8123`. Črno okno pusti odprto, dokler uporabljaš stran.

## Analiza
- Vpiši uporabniško ime s Chess.com in klikni **Naloži**. Prikažejo se partije zadnjih treh mesecev.
- **Tvoj rating** se prebere iz zadnjih partij (najprej rapid), lahko pa ga vpišeš sam. Uporabljata ga izbira nasprotnikovih potez po ratingu in predlagana stopnja robota. Prazno polje spet pomeni rating s Chess.com.
- **Analiziraj več partij** zapored oceni do 10 najnovejših partij izbranega filtra. Vsaka se shrani takoj, zato lahko analizo kadarkoli prekineš. Medtem lahko uporabljaš druge zavihke.
- Partije z uro pokažejo ob vsaki potezi porabljen čas (razen Daily).
- Klikni partijo in nato **Analiziraj partijo**. Stockfish oceni vsako potezo:
  - ‼ brilliant (pravilna žrtev), ! great (edina dobra poteza), ★ best, ≡ book (znana poteza iz naših otvoritev), ?! inaccuracy, ? mistake, ?? blunder
  - zelena puščica pokaže, kaj bi bilo boljše
- Po analizi so informacije v treh pogledih:
  - **Pregled**: natančnost obeh igralcev, število potez po ocenah (klik skoči na potezo) in **Zgodba partije** s tremi odločilnimi trenutki.
  - **Poteze**: razlaga izbrane poteze in seznam potez.
  - **Več**: natančnost po fazah, primerjava z repertoarjem, ponovna analiza in izvoz PGN.
- Natančnost je umerjena na ocene s Chess.com (povprečna razlika je približno 5 točk, njihova formula ni v celoti javna). Meji za ?! in ? sta 5 in 10 odstotnih točk izgubljene možnosti zmage. ?? dobi samo huda napaka: izgubiš vsaj 15 točk in pri tem figuro (rook za bishop ali knight ne šteje), dovoliš mat ali dobljeno partijo končaš s patom.
- Analize iz prejšnje različice se preračunajo same, oznako ! great pa dobijo šele po ponovni analizi.
- Ob potezi se odpre **razlaga**: ocena, kaj je bilo narobe, kaj je bolje in zakaj (izgubljena figura, fork, pin, izgubljen tempo, odprt king, passed pawn …). Drugi razlogi, številke in motorjeve variante so pod **Podrobnosti**. Ocena je tudi kot znak na šahovnici.
- **▶ Pokaži na šahovnici** odigra, kako nasprotnik kaznuje napako.
- **⑂ Preizkusi** doda motorjevo boljšo potezo kot vejo v seznam (★). Po njej hodiš s puščicami in vidiš primerjavo s potezo iz partije. Veje ostanejo, dokler partije ne zamenjaš; × vejo izbriše.
- Figure lahko med analizo kadarkoli premikaš. Nastane tvoja varianta, motor v živo pa sproti pokaže oceno, najboljšo potezo (modra puščica) in oceni tvoje poteze. Esc ali »Nazaj na partijo« te vrne v partijo.
- Tipke: ← → za premikanje, Home/End, F za obrat šahovnice.
- Analize se shranijo v brskalnik, zato se ob ponovnem odprtju prikažejo takoj. Ohrani se največ 150 analiz; najstarejše se izbrišejo same.
- **Izvozi PGN** shrani partijo v datoteko z ocenami, komentarji, boljšimi potezami in tvojimi vejami. Odpreš jo lahko v Lichessu, ChessBase ipd.
- Pogled **Več** pove tudi, s katero potezo si zapustil otvoritev, ki jo vadiš, in ponudi vajo te variante.
- **Shranjeni podatki** (levo) pokaže, koliko prostora zasedejo analize in Lichess poteze, ter ju omogoča izbrisati. Napredek ostane. **Shrani napredek v datoteko** in **Uvozi** preneseta napredek na drug računalnik ali telefon; analiz in Lichess žetona v datoteki ni.

## Danes in Moj napredek
- Stran se odpre na zavihku **Danes**: napake in otvoritve, ki so na vrsti, pet taktičnih nalog, ena končnica ter nova partija za analizo. **Začni** te vodi skozi vse po vrsti, obroč pa kaže, koliko je že narejeno.
- Šahovnica na naslovnici je najhujša napaka iz zadnje analizirane partije. Klik jo odpre kot vajo.
- **Cilj tedna** je tvoja najšibkejša točka iz prejšnjih partij, primerjana s partijami tega tedna.
- **Ali napreduješ?** (v Moj napredek) po desetih analiziranih partijah primerja zadnje partije s prejšnjimi.
- **Moj napredek** po petih analiziranih partijah pokaže tvoje šibke točke (kaj te stane največ možnosti zmage), natančnost po partijah, fazah, barvi in otvoritvah. **Vadi** odpre samo tvoje napake te vrste.
- **Čas in napake** po petih partijah z uro primerja, kako pogosto se zmotiš pri hitrih potezah, v časovni stiski in sicer. Starejše analize se dopolnijo same, ko naložiš partije.
- Štejejo partije, pri katerih stran pozna tvojo barvo. Primer in partije proti robotu ne štejejo.

## Napake
- Hude napake iz zavihka Practice in najhujših pet iz analizirane partije z robotom se v ponavljanje dodajo same.
- Po analizi v Pregledu klikni **Popravi napake**. Pokaže se pozicija pred tvojo napako, boljšo potezo pa poiščeš sam.
- Pravilna je vsaka dovolj dobra poteza, ne samo motorjeva prva izbira. Pri napačni potezi izveš, zakaj ne deluje.
- **Namig** označi figuro, **Pokaži rešitev** pa potezo z razlago.
- Napake, ki jih ne rešiš v prvem poskusu brez namiga, se vrnejo čez 1, 3, 7 in 14 dni. Številka ob zavihku pove, koliko jih je danes na vrsti.

## Šahovnica
- **Premove**: proti robotu, v Practice in v Končnicah lahko potezo pripraviš, medtem ko nasprotnik razmišlja (povleci ali klikni figuro in polje). Polji se obarvata modro. Odigra se takoj po nasprotnikovi potezi, če je takrat veljavna. Klik na šahovnico jo prekliče. Promotion pri premovu je vedno queen.
- **Puščice in oznake** (na vseh šahovnicah, z miško): povleci z desnim gumbom za puščico, desni klik označi polje z rdečo. Ista poteza oznako odstrani, levi klik ali nova pozicija pobriše vse.

## Trener otvoritev (Openings)
- Zavihek **Openings** najprej pokaže kartice otvoritev s sliko, prvimi potezami in napredkom. Klik odpre otvoritev z variantami in šahovnico, **Vse otvoritve** te vrne na kartice. Kartice lahko filtriraš.
- 16 otvoritev s skupaj 94 variantami, preverjenimi s Stockfishem:
  - z belimi: Italian Game, Ruy Lopez, Scotch Game, Vienna Game, King's Gambit, 1.e4 proti ostalim obrambam, Queen's Gambit, London System
  - proti 1.e4: 1...e5, Sicilian, Caro-Kann, French, Scandinavian
  - proti 1.d4: King's Indian, Queen's Gambit Declined, Slav
- King's Gambit je po oceni motorja za belega slabši od 2.Nf3, zato ga igraj, če imaš rad ostre partije.
- **Uči se**: pojdi skozi varianto s puščicami, ob vsaki pomembni potezi je razlaga.
- **Vadi**: nasprotnikove poteze igra stran, ti pa moraš odigrati svoje. Napaka ali namig pomeni, da varianto ponoviš kmalu.
- **Dnevna vaja**: ponovi variante, ki so na vrsti (čez 1, 3, 7, 14, 30 dni), in se nauči do 3 novih iz otvoritev, ki si jih že začel.
- **📊 Most played moves**: pod vsako pozicijo vidiš, katere poteze se tam igrajo, kako pogosto in z kakšnim rezultatom (bela/siva/črna črta). ★ je poteza iz tvojega repertoarja. Ob nasprotnikovi potezi te opozori, če tvoja varianta pričakuje redko potezo.
  - Vir **Tvoje partije**: tvoje Chess.com partije zadnjih 6 mesecev (kaj igrajo nasprotniki na tvojem ratingu).
  - Vir **Lichess po ratingu**: milijoni partij v tvoji rating skupini (samodejno iz tvojega Chess.com ratinga + ~200). Potrebuje brezplačen Lichess žeton: ⚙ → povezava na lichess.org → žeton prilepi v polje. Shrani se samo v brskalnik, nešifrirano; na skupnem računalniku ga po uporabi izbriši (⚙ → Izbriši žeton).
- Ob vsaki varianti je oznaka (npr. **23 %**), kako pogosto jo boš srečal na svojem ratingu. »≤« pomeni, da je za natančno oceno premalo partij.
- Napredek se shrani v brskalnik. Graf **Napredek** pokaže, koliko variant si zadnjih 30 dni končal brez napake in koliko z napako.

## Practice
Vadba otvoritev proti nasprotniku, ki igra kot igralci na tvojem ratingu.
- Levo izberi otvoritev iz repertoarja (ali »Prosto«) in vrsto nasprotnika:
  - **Kot na tvojem ratingu**: nasprotnik izbere potezo tako pogosto, kot jo v tej poziciji res igrajo (tvoji nasprotniki s Chess.com ali Lichess igralci tvoje rating skupine). Če 1...c6 igra 5 % nasprotnikov, ga boš tudi tu srečal v približno 5 % partij.
  - **Po repertoarju**: nasprotnik igra poteze iz tvojih variant.
  - **Stockfish**: vedno najboljša poteza.
- Po vsaki tvoji potezi: ocena (Best move … Blunder), ista razlaga kot v analizi in ali je poteza v repertoarju (z opombo).
- Pri nasprotnikovi potezi piše, kako pogosto se igra, in opozori, ko zapusti tvoj repertoire.
- Desno je seznam najpogostejših potez; s klikom potezo odigraš. Pod šahovnico je ocena pozicije, best move pa je skrit (👁).
- **Undo** vrne tvojo zadnjo potezo, »Puščica repertoarja« pokaže potezo iz repertoarja.
- Ko podatkov o poziciji zmanjka, igra Stockfish (v seznamu potez označeno s SF).

### Taktika
- V zavihku Practice zgoraj izberi **Taktika**: nizi po 5 nalog, ki se prilagajajo temu, kako rešuješ. Izbereš lahko temo ali **Mešano**.
- Niz s strani Danes je približno do polovice iz tvoje šibke točke.
- Naloge, ki jih ne rešiš v prvem poskusu brez pomoči, se vrnejo čez 1, 3, 7 in 14 dni.
- Naloge so iz [baze Lichess](https://database.lichess.org/#puzzles) (licenca CC0) in shranjene v projektu. Nov izbor naredi `node tools/make-tactics.mjs` (potrebuje `curl` in `zstd`).

### Končnice
- V zavihku Practice zgoraj izberi **Končnice**: 10 nalog, od mata s queen do Lucene in Philidorja. Brani se Stockfish.
- Cilj je zmaga ali remi. Če poteza cilj zapravi, izveš zakaj in poskusiš znova.
- Rešena končnica se vrne čez 3, 7, 14 in 30 dni. Po napaki ali namigu se vrne jutri.

## Robot
- Zavihek **Robot**: izberi moč (stopnje 1–9, od ~400 do 3000+ Elo) in barvo (beli, črni ali naključno), nato **Začni partijo**.
- Stopnje 1–4 so namenoma šibke (majhna globina, občasno naključna poteza), stopnje 5–8 uporabljajo Stockfishovo omejitev moči (Elo), stopnja 9 je polna moč.
- Med partijo lahko narediš **Undo**, prosiš za **Hint** (zelena puščica) ali narediš **Resign**. Pri promotion izbereš figuro.
- Po koncu klikni **Analiziraj partijo**: partija se odpre v zavihku Analiza in se takoj analizira.
- **Igraj od tu** v razlagi poteze (Analiza) odpre izbrano pozicijo proti robotu izbrane stopnje. Take partije ne štejejo v rezultate.
- Nedokončana partija in rezultati po stopnjah (win/draw/loss) se shranijo v brskalnik.

## Jezik
Desno zgoraj izbereš slovenščino ali angleščino.

## Testi
`node --test` v mapi projekta (potrebuje Node 22 ali novejši; za uporabo strani Node ni potreben).

## Nova otvoritev
1. V `js/openings/` dodaj datoteko po zgledu obstoječih in jo vpiši v `js/openings/index.js`.
2. Vsaka varianta potrebuje svoj `id`. Ne spreminjaj ga, ker je pod njim shranjen napredek.
3. V `intro` zapiši prve poteze za sliko in napis na kartici. Z njimi se mora začeti vsaj ena varianta.
4. Angleške prevode razlag dodaj v `js/i18n-en-openings.js`.
5. Preveri poteze s Stockfishem: `node tools/check-openings.mjs`, nato poženi `node --test`.

## Videz
- Topli leseni toni; zelen je samo glavni gumb, barve ocen so samo za ocene.
- Na telefonu je šahovnica zgoraj, razlaga takoj pod njo, zavihki pa spodaj.
- Šahovnica je klasična rjava, koordinate so v poljih.
- Figure so lastna risba v ploskem slogu (`lib/cm-chessboard/assets/pieces/coach.svg`). Ustvari jih `node tools/make-pieces.mjs`, kjer lahko spremeniš barve in oblike.
- Šahovski izrazi (figure, ocene potez, otvoritve) so v angleščini.

## Knjižnice
- Stockfish 17.1 (stockfish.js, GPLv3)
- chess.js (BSD-2)
- cm-chessboard (MIT)
