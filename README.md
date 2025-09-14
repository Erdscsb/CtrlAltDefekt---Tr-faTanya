# CtrlAltDefekt---TrefaTanya

# Követelményspecifikáció -- Viccportál

## 1. Áttekintés
A fejlesztendő rendszer célja egy modern, webes viccportál létrehozása,
amelyen keresztül a felhasználók megoszthatják, értékelhetik és
böngészhetik a különböző vicceket. Az alkalmazás fő platformja a web, a
frontend oldali technológia React keretrendszerre épül, míg a backend
oldali kiszolgálást Flask alapú REST API biztosítja. Az alkalmazás
reszponzív kialakítású lesz, tehát mobileszközökről, tabletekről és
asztali számítógépekről is kényelmesen használható. A portálhoz többféle
felhasználói szerepkör kapcsolódik: vendég, regisztrált felhasználó,
valamint adminisztrátor. A vendégek alapfunkcióként vicceket
böngészhetnek, míg a regisztrált felhasználók saját vicceket tölthetnek
fel, értékelhetik mások tartalmát, valamint személyes profilt hozhatnak
létre. Az adminisztrátorok feladata a tartalom moderálása és az
adatbázis karbantartása. A rendszer biztonságos hitelesítést,
jelszótitkosítást, valamint GDPR-megfelelőséget biztosít. A projekt
célja, hogy egy közösségi élményt adó, könnyen kezelhető, mégis
fenntartható alkalmazást hozzunk létre, amely támogatja a folyamatos
tartalombővítést és felhasználói aktivitást.

## 2. Jelenlegi helyzet
Jelenleg a viccek megosztása és terjesztése a baráti körökben, 
közösségi médiában vagy különböző fórumokon történik, 
egységes és jól szervezett online felület nélkül. A felhasználók számára nincs olyan központi portál, 
ahol strukturáltan kereshetnének vicceket kategóriák, címkék vagy népszerűség alapján. 
A meglévő viccoldalak többsége elavult technológiára épül, kevésbé felhasználóbarát, nem reszponzív, 
illetve hiányoznak belőlük a modern közösségi funkciók (értékelés, kommentelés, jelentés, moderáció). 
A viccek tárolása és rendszerezése többnyire statikus módon, adatbázis-kezelés nélkül zajlik, 
így a bővítés és karbantartás nehézkes.

A cél egy olyan korszerű, React alapú reszponzív felhasználói felülettel és Flask backenddel rendelkező portál létrehozása, 
amely SQL adatbázist használ a tartalmak és felhasználói adatok biztonságos kezelésére. Az új rendszer biztosítja a viccek könnyű feltöltését, kereshetőségét és értékelhetőségét, miközben lehetőséget ad a közösségi interakciókra is. 
Ezzel a megoldással nemcsak egy áttekinthető és modern viccgyűjtő felület jön létre, hanem egy aktív, közösségi alapú platform is, 
amely hosszú távon fenntartható és fejleszthető.

## 3. Vágyálom rendszer
Az ideális rendszer egy mindenki számára könnyen elérhető, gyors és
biztonságos online viccportál, amely integrált módon biztosítja a humor
tartalmak böngészését, feltöltését és moderálását. A felhasználók egy
egyszerű regisztrációt követően beléphetnek, majd profiljuk alatt
kezelhetik saját vicceiket, megtekinthetik az általuk feltöltött
tartalmakat, és visszajelzéseket kaphatnak a közösségtől. A felhasználói élményt
tovább fokozhatja egy értékelési és hozzászólási rendszer, ahol a
közösség visszajelzései alapján a legjobb viccek kiemelést kaphatnak. Az
adminisztrátorok számára egy külön admin felület áll rendelkezésre, ahol
a viccek elbírálása, moderálása, illetve az esetleges szabálysértések
kezelése történik. A rendszer a lehető legmodernebb webes technológiákra
épül, a frontend és backend rétegek jól elválasztva biztosítják a
skálázhatóságot és a karbantarthatóságot.

## 4. Funkcionális követelmények
A rendszernek biztosítania kell az alapvető funkciókat, amelyek a
felhasználói élmény szempontjából elengedhetetlenek. Ilyen a
regisztráció és bejelentkezés biztonságos kezelése, a jelszavak
titkosított tárolása, valamint a felhasználói profilok kialakítása. A
viccekhez kapcsolódó funkciók közé tartozik az új viccek feltöltése,
meglévők böngészése, keresés és kategorizálás, valamint az értékelés és
hozzászólás lehetősége. Az adminisztrátorok számára elérhető kell legyen
a moderációs funkció, amely révén jóváhagyhatják vagy elutasíthatják a
beküldött vicceket.
Továbbá fontos a reszponzív megjelenítés, hogy a portál mobilról és
tabletről is élvezhető legyen. A funkciók közé tartozik még a
felhasználók közötti interakció támogatása (pl. kommentelés), valamint a
statisztikai adatok (pl. legtöbb értékelést kapott viccek)
megjelenítése.

## 5. Rendszerre vonatkozó törvények, szabványok, ajánlások
A rendszer fejlesztése a vonatkozó jogszabályok és szabványok betartásával történik.
A webes felület szabványos technológiákkal, HTML5, CSS3, JavaScript és React keretrendszer felhasználásával készül.
A felhasználói adatok kezelése során a rendszer betartja a vonatkozó jogszabályokat, különös tekintettel az Általános Adatvédelmi Rendeletre (GDPR).
A felhasználó által beküldött tartalom esetében a szerzői jogi törvény előírásai az irányadók.

## 6. Jelenlegi üzleti folyamatok modellje
A digitális korban a humor és a viccek online megosztása nagyrészt szétaprózódva, nem erre a célra kitalált platformokon zajlik.
A felhasználók a vicceket jellemzően közösségi oldalak hírfolyamában, fórumokon vagy elavult felhasználói felülettel rendelkező, reklámokkal túlzsúfolt gyűjtőoldalakon érik el.
Ezeken a felületeken a tartalom gyakran rendszerezetlen, a jó poénok elvesznek a vizuális zajban, és a minőségi szűrés teljesen hiányzik.
Jelenleg hiányzik egy olyan központi felület, amely a humor kedvelőinek tiszta, átlátható környezetet biztosítana a böngészéshez.
Ezzel párhuzamosan a felhasználóknak nincs egyszerű lehetőségük arra, hogy saját vicceiket egy dedikált közösségi platformra küldjék be, ahol a tartalmak egy szerkesztői jóváhagyási folyamaton esnek át.
Ez a kettős hiányosság megakadályozza egy olyan egységes, minőségileg szűrt magyar viccadatbázis létrejöttét, amelyet a közösség aktívan formálhatna.
A projektünk célja pontosan ennek a széttagolt állapotnak a megszüntetése egy modern és felhasználóbarát platform létrehozásával.
## 7. Igényelt üzleti folyamatok
**7.1. A humoristák által kitalált viccek feltöltése.**  
7.1.1. Kitalálnak egy új viccet -> Felkerül az adatbázisba és elérhetővé válik az oldalon.  
7.1.2. Az elavult vicceket, vagy amennyiben a humorista nem szeretné publikálni, vissza lehessen vonni.  
7.1.3. Admin jog -> Adminisztrátori felület -> Vicc hozzáadása VAGY meglévő viccek inaktívvá tétele.  
**7.2. Felhasználók által kitalált vicceket el lehessen küldeni felülvizsgálásra.**  
7.2.1. Felhasználói jogosultságok -> Regisztrációs és bejelentkezési felület -> Vicc hozzáadása és Profil (a hozzáadott viccek nyomon követéséhez) menüpont.  
7.2.2. Különböző jogosultságok -> Adminisztrátori felület -> „Felhasználók által beküldött viccek” -> Moderálás, ha megfelelő, kikerülhet az oldalra.  
**7.3. A meglévő vicceket lehessen értékelni/hozzászólni bejelentkezett felhasználóként.**  
**7.4. A társulat humoristáinak lehessen kérdést feltenni bejelentkezett felhasználóként.**  
7.4.1. Admin jog -> Adminisztrációs felület -> Q&A menüpont, maximum 1 válasz/kérdés.  
**7.5. A hét viccének kiválasztása és megjelenítése külön menüpontban.**  
7.5.1. A felhasználók által hozzáadott és egy admin által elfogadott viccek közül lehet választani az azon a héten közzétettek közül.  
7.5.2. Admin jog -> Adminisztrációs felület -> A hét vicce /admin jogú döntés/.  
7.5.3. Felhasználók -> A hét vicce menüpont /megtekintésre/.  
**7.6. Moderációs funkciók.**  
7.6.1. A felhasználók által jelentett viccek és hozzászólások adminisztrátori felületen kezelhetők.  
7.6.2. Lehetőség van tartalmak ideiglenes inaktiválására vagy végleges törlésére.  
**7.7. Statisztikai funkciók.**  
7.7.1. Az adminisztrátori felületen elérhetők kimutatások (pl. legtöbbet értékelt viccek, legaktívabb felhasználók).  
7.7.2. Időszakos statisztikák (pl. heti, havi) megjelenítése.

## 8. Követelménylista
### 8.1. Funkcionális követelmények
K01. A rendszer biztosítson lehetőséget a felhasználók számára regisztrációra és bejelentkezésre.  
K02. A vendég felhasználók vicceket böngészhessenek és keresési funkciót vehessenek igénybe.  
K03. A regisztrált felhasználók tölthessenek fel új vicceket, szerkeszthessék és törölhessék saját tartalmaikat.  
K04. A regisztrált felhasználók értékelhessék (pl. like).  
K05. A felhasználók jelenteni tudják a nem megfelelő tartalmakat.  
K06. Az adminisztrátorok rendelkezzenek felülettel a felhasználók által beküldött viccek és jelentett tartalmak moderálására.  
K07. A rendszer támogassa a „Hét vicce” funkciót, amely kiemeli az adott időszak legnépszerűbb tartalmát.  
K08. Legyen elérhető statisztikai modul az adminisztrátor számára (pl. legtöbbet értékelt viccek, legaktívabb felhasználók).  
K09. A felhasználók személyes profil oldalt kapjanak, ahol kezelhetik saját feltöltéseiket és adataikat.  

### 8.2. Nem-funkcionális követelmények
K01. A rendszer reszponzív felhasználói felülettel rendelkezzen, amely mobileszközről, tabletről és asztali számítógépről is kényelmesen használható.  
K02. A backend és a frontend rétegek elválasztott architektúrában működjenek (React + Flask).  
K03. Az adatokat SQL-alapú relációs adatbázis tárolja, amely támogatja a biztonságos tranzakciókezelést.  
K04. A felhasználói jelszavak titkosított formában (pl. bcrypt) kerüljenek tárolásra.  
K05. A rendszer feleljen meg a GDPR előírásainak az adatkezelés és adattörlés szempontjából.  
K06. A portál biztosítson gyors válaszidőt (az oldalak 95%-a 1 másodpercen belül töltődjön be).  
K07. A rendszer támogassa a skálázhatóságot és a jövőbeni bővítéseket.  
K08. A rendszer rendelkezzen audit- és naplózási funkciókkal a biztonsági események követésére.  
K09. A fejlesztés és üzemeltetés során szabványos webes technológiákat (HTML5, CSS3, JavaScript, React.js, Flask)


## 9. Fogalomszótár
## Fogalomtár

-   **Adminisztrátor (Admin):** Olyan kiemelt jogosultságú felhasználói szerepkör, aki felelős a beküldött tartalmak (viccek, hozzászólások) ellenőrzéséért, jóváhagyásáért (moderálásáért), a felhasználói jelentések kezeléséért, valamint a „Hét vicce” funkció menedzseléséért.

-   **Backend:** A webalkalmazás „motorja”, a szerveren futó, Flask keretrendszerrel megvalósított logika. Felelős az adatbázis-kezelésért, a felhasználói kérések feldolgozásáért, a hitelesítésért és a REST API biztosításáért.

-   **Frontend:** A webalkalmazás látható, grafikus felhasználói felülete, amivel a látogatók a böngészőjükön keresztül interakcióba lépnek. A projektben ez a React keretrendszerrel készül, ami dinamikus és gyors felhasználói élményt tesz lehetővé.

-   **Felhasználói szerepkör:** A rendszerben egy felhasználó jogosultsági szintjét meghatározó kategória. A portál három szerepkört különböztet meg: Vendég (csak böngészhet), Regisztrált felhasználó (beküldhet, értékelhet) és Adminisztrátor (moderálhat, felügyelhet).

-   **Felhasználó által generált tartalom (User-Generated Content - UGC):** Minden olyan tartalom (viccek, hozzászólások, értékelések), amelyet nem a weboldal üzemeltetője, hanem annak regisztrált felhasználói hoznak létre és küldenek be.

-   **"Függő" státusz:** A felhasználók által beküldött viccek alapértelmezett állapota a jóváhagyási folyamatban. Az ilyen státuszú tartalom még nem publikus, az adminisztrátor döntésére vár, hogy megjelenhet-e az oldalon.

-   **Moderálás:** Az a folyamat, melynek során az adminisztrátor felülvizsgálja a „függő” státuszú vagy jelentett tartalmakat, és dönt azok közzétételéről, elutasításáról vagy eltávolításáról a weboldal szabályzatának megfelelően.

-   **Reszponzív felület:** Olyan webes felület, amely automatikusan igazodik a különböző képernyőméretekhez (pl. mobil, tablet, asztali számítógép), így minden eszközön optimális és könnyen használható megjelenést biztosít.

-   **REST API (Application Programming Interface):** Egy kommunikációs protokoll és architektúra, amelyen keresztül a Frontend (React) és a Backend (Flask) adatokat cserél egymással. Ez biztosítja a két réteg független fejleszthetőségét és a tiszta adatkommunikációt.

-   **SQL (Structured Query Language):** Strukturált lekérdezőnyelv, amelyet a rendszer a relációs adatbázisban (esetünkben SQLite) tárolt adatok kezelésére, lekérdezésére és módosítására használ.

# Funkcionális specifikáció -- Viccportál

## 1. Áttekintés
A fejlesztendő viccportál egy közösségi alapú, modern, webes alkalmazás, 
amelynek célja, hogy a felhasználók számára könnyen használható platformot 
biztosítson a humor tartalmak megosztásához, rendszerezéséhez és értékeléséhez.  
A rendszer nem csupán digitális vicctárként működik, hanem aktív közösségi térként is, 
ahol a felhasználók visszajelzései és értékelései formálják a megjelenő tartalmak rangsorát.  

A frontend réteget a **React** biztosítja, amely reszponzív, modern felhasználói felületet nyújt, 
és egyaránt támogatja a mobilos, táblagépes és asztali megjelenítést.  
A backend oldali kiszolgálást **Flask REST API** látja el, amely tisztán szétválasztja a 
felhasználói élményt az üzleti logikától, és lehetővé teszi a későbbi bővíthetőséget.  
Az adattárolás egy **SQLite** alapú relációs adatbázisban történik, amely 
biztonságosan kezeli a felhasználói fiókokat, jelszavakat és a viccekhez tartozó adatokat.  

A portál három szerepkörre épül:  
- **Vendég**: vicceket böngészhet, kereshet, de nem léphet interakcióba más módon.  
- **Regisztrált felhasználó**: feltölthet új tartalmakat, értékelhet, 
  hozzászólhat, és saját profilján nyomon követheti a közösségi aktivitását.  
- **Adminisztrátor**: moderálja a vicceket és hozzászólásokat, kezeli a felhasználói jelentéseket, 
  kijelöli a „hét viccét”, valamint statisztikai adatokkal felügyeli a rendszer működését.

## 2. Jelenlegi helyzet
A humor online megosztása jelenleg széttagolt módon zajlik.  
A legtöbb felhasználó közösségi oldalak idővonalán, zárt chatcsoportokban 
vagy niche fórumokon oszt meg vicceket, amelyek gyorsan elvesznek a 
folyamatos információáradatban.  
A dedikált magyar viccoldalak többsége régi technológiára épül, nem reszponzív, 
és a legtöbbnél hiányzik az átgondolt kategorizálás vagy a korszerű keresés.  

További hiányosságok:  
- **Nincs rendszeres moderálás**: a sértő vagy irreleváns tartalmak megmaradnak.  
- **Kevés közösségi funkció**: korlátozott vagy nincs hozzászólási lehetőség.  
- **Reklámok dominanciája**: gyakran a viccek olvashatóságát is rontják.  
- **Krónikus struktúrahiány**: egyes oldalak még mindig statikus HTML 
  alapú tartalmakat mutatnak adatbázis-kezelés nélkül.  

Az új portál ezt az állapotot oldja fel. A cél egy átlátható, 
strukturált, biztonságos és mobilbarát megoldás bevezetése, 
amely egyszerre szolgál gyűjtőfelületként és aktív közösségi térként.


## 3. Követelménylista
## Funkcionális követelmények

### K01: Felhasználói fiókok kezelése
- **K01.1.** A felhasználónak lehetősége van e-mail cím, egyedi felhasználónév és jelszó megadásával fiókot létrehozni.
- **K01.2.** A rendszer ellenőrzi az adatok validitását (pl. e-mail formátum, foglalt felhasználónév).
- **K01.3.** A regisztrált felhasználók be tudnak jelentkezni a felhasználónevük/e-mail címük és jelszavuk segítségével.
- **K01.4.** A bejelentkezett felhasználóknak lehetőségük van kijelentkezni.
- **K01.5.** A felhasználó kérhet jelszó-visszaállítást az e-mail címére küldött linken keresztül.

### K02: Tartalom böngészése és keresése
- **K02.1.** A vendég és regisztrált felhasználók is láthatják a jóváhagyott viccek listáját lapozható formában.
- **K02.2.** A felhasználók szabadszavas keresést indíthatnak, amely a viccek címében és szövegében is keres.
- **K02.3.** A vicclista rendezhető népszerűség (értékelések száma) és dátum szerint (legújabb elöl).

### K03: Felhasználói profil és tartalomkezelés
- **K03.1.** Minden regisztrált felhasználó rendelkezik egy saját profiloldallal, ahol láthatja a személyes adatait és a beküldött vicceit.
- **K03.2.** A felhasználó egy űrlapon keresztül új viccet küldhet be, amely "Függő" státuszba kerül.
- **K03.3.** A felhasználó a profiloldalán láthatja a beküldött vicceinek státuszát (Függő, Jóváhagyott, Elutasított).
- **K03.4.** Lehetősége van a saját, még jóvá nem hagyott vicceinek szerkesztésére és törlésére.

### K04: Közösségi interakciók
- **K04.1.** A bejelentkezett felhasználók egy "tetszik" gombbal értékelhetnek egy viccet (egy viccet csak egyszer).
- **K04.2.** A felhasználók szöveges hozzászólást fűzhetnek a viccekhez.
- **K04.3.** A felhasználók jelezhetik az adminisztrátorok felé, ha egy viccet vagy hozzászólást nem megfelelőnek találnak.

### K05: Adminisztrátori funkciók
- **K05.1.** Az adminisztrátorok egy külön, jelszóval védett felületen érik el a moderációs és statisztikai funkciókat.
- **K05.2.** Az adminisztrátorok listázhatják a "Függő" státuszú vicceket, amelyeket jóváhagyhatnak vagy elutasíthatnak.
- **K05.3.** Az adminisztrátorok látják és kezelhetik a felhasználók által jelentett tartalmakat.
- **K05.4.** Az adminisztrátoroknak lehetőségük van egy viccet megjelölni "A hét vicce"-ként.
- **K05.5.** Az adminisztrátorok megtekinthetik a portál statisztikáit (pl. legtöbbet értékelt viccek, legaktívabb felhasználók).

---

## Nem-funkcionális követelmények

### K06: Felhasználói felület és használhatóság
- **K06.1.** A felületnek reszponzívnak kell lennie, igazodva a mobil, tablet és asztali képernyőméretekhez.
- **K06.2.** A rendszernek helyesen kell működnie a legnépszerűbb böngészők (Chrome, Firefox, Safari, Edge) legfrissebb verziójában.

### K07: Teljesítmény
- **K07.1.** Az oldalak 95%-ának betöltési ideje normál terhelés mellett nem haladhatja meg az 1 másodpercet.
- **K07.2.** A rendszernek képesnek kell lennie legalább 50 egyidejű felhasználó zökkenőmentes kiszolgálására.

### K08: Biztonság
- **K08.1.** A felhasználói jelszavakat erős kriptográfiai hash (pl. bcrypt) algoritmussal, sózva kell tárolni.
- **K08.2.** A rendszernek meg kell felelnie a GDPR adatkezelési és adattörlési előírásainak.

### K09: Architektúra és technológia
- **K09.1.** A frontend (React) és backend (Flask) logikailag elválasztva, egy REST API-n keresztül kommunikál.
- **K09.2.** A rendszernek relációs adatbázist (SQL) kell használnia az adatok tárolására.
- **K09.3.** A forráskódnak tisztának, dokumentáltnak és könnyen karbantarthatónak kell lennie.



## 4. Jelenlegi üzleti folyamatok modellje
Az üzleti logika jelenlegi állapotában decentralizált.  
Viccek megosztása történik, de nincsen egységes, jól karbantartható felület.  
A meglévő oldalak üzleti működése főként hirdetésekre épül, 
kevés közösségépítő szándékkal.  
A moderátorok vagy adminisztrátorok szerepe gyakran hiányzik, 
melynek eredményeként a tartalom sokszor szervezetlen és 
irreleváns bejegyzések is napokig láthatók.  

A felhasználói folyamat így néz ki most:  
1. Felhasználó közösségi platformra posztol egy viccet.  
2. A poszt elérhető csoporton belül, de nem kereshető vissza kategóriák alapján.  
3. Mások reakciója lájkokra és megosztásokra korlátozódik.  
4. Hosszabb távon a vicc elvész, nincsen archivált felület.  

Ez az állapot nem kedvez az értékes humor gyűjtésének, 
és nem képez fenntartható modellt egy komolyabb viccportál számára.


## 5. Igényelt üzleti folyamatok modellje
Az új üzleti folyamat a következő elvek szerint épül fel:  

- **Felhasználói részvétel**: regisztráció után bárki saját viccet küldhet be, 
  amit a közösség és az admin is értékelhet.  
- **Minőségbiztosítás**: viccek listájának átbocsátása előzetes admin szűrésen.  
- **Interaktív funkciók**: hozzászólások, értékelés és jelentés 
  támogatják a közösségi élményt.  
- **Heti ciklus**: a hét viccének kijelölésével folyamatos frissesség tartható fenn.  
- **Adatvezérelt működés**: statisztikai funkciók monitorozzák a népszerű tartalmat 
  és a felhasználói aktivitást.  

A felhasználói folyamat ez esetben így néz ki:  
1. Felhasználó feltölt egy viccet.  
2. Rendszer feldolgozza → „függő státuszba” helyezi.  
3. Admin átnézi → jóváhagyja vagy elutasítja.  
4. Jóváhagyás után a közösség értékelheti és kommentelheti.  
5. Heti ciklusban a legjobb viccek közül admin kiválaszt egyet kiemeltnek.  
6. A statisztikai modul elemzi a tevékenységet, és segíti a további döntéseket.  


## 6. Használati esetek

### 6.1. Vendég
- Viccek böngészése, keresése.
- A részletező oldal megtekintése.
- Regisztrációs felület elérése.

### 6.2. Regisztrált felhasználó
- Bejelentkezés után saját profil létrejön.
- Saját viccek feltöltése → státusz: „függő” (admin jóváhagyásra vár).
- Saját feltöltések szerkesztése vagy törlése.
- Más vicceinek értékelése, kommentelése.
- Nem megfelelő tartalom jelentése.

### 6.3. Adminisztrátor
- Moderáció: függő státuszú viccek jóváhagyása/elutasítása.
- Tartalmak jelentésének kezelése.
- Felhasználók aktivitásának követése.
- „Hét vicce” kiválasztása → publikálás a főoldalra.
- Kimutatások generálása (legtöbbet értékelt viccek, legaktívabb felhasználók).

## 7. Megfeleltetés (funkció vs. követelmény)
| Funkció                  | Követelmény |
|---------------------------|-------------|
| Regisztráció, login       | K01         |
| Böngészés, keresés        | K02         |
| Új vicc feltöltése        | K03         |
| Értékelés, komment        | K04         |
| Tartalom jelentése        | K05         |
| Moderációs felület        | K06         |
| „Hét vicce” funkció       | K07         |
| Statisztikai modul        | K08         |
| Profiloldal kezelése      | K09         |

---

## 8. Képernyőtervek

### 8.1. Főoldal
- Top navigáció: Böngészés, Hét vicce, Belépés/Regisztráció.  
- „Hét vicce” kiemelt doboz.  
- Viccek listája paginálva, értékeléssel.  
- Oldalsáv: kategóriák listája.  

### 8.2. Vicc részletező oldal
- Teljes szöveg, cím, kategória, beküldő neve.  
- Értékelés gombok.  
- Komment mező.  
- Jelentés funkció gomb.  

### 8.3. Regisztráció/Bejelentkezés
- Email és jelszó mező validációval.  
- Hibajelzés valós időben.  
- GDPR-hoz tartozó elfogadó jelölőnégyzet.  

### 8.4. Felhasználói profil
- Saját feltöltések listája.  
- Feltöltés szerkesztési/törlési lehetőség.  
- Profiladatok (pl. név, avatar) módosítása.  

### 8.5. Admin felület
- Függő viccek listája jóváhagyáshoz.  
- Jelentett tartalmak áttekintése.  
- „Hét vicce” választó modul.  
- Statisztikák vizualizációja (értékelések száma, aktív felhasználók, feltöltések).  

---


## 9. Forgatókönyv

### Forgatókönyv 1 – Új vicc feltöltése
1. Regisztrált felhasználó bejelentkezik.  
2. Rákattint a „Vicc feltöltése” menüre.  
3. Kitölti az űrlapot: cím, kategória, szöveg.  
4. Rendszer függő státuszba helyezi.  
5. Admin panelen megjelenik az új vicc.  
6. Admin jóváhagyja → publikálódik.  
7. Közösség értékelheti, kommentelheti.  

### Forgatókönyv 2 – Moderáció
1. Admin bejelentkezik az admin felületre.  
2. Megnyitja a jelentett viccek listáját.  
3. Ellenőrzi a bejegyzést.  
4. Eldönti: inaktiválás vagy végleges törlés.  
5. Naplózás történik.  
6. Felhasználó értesítést kap a változtatásról.  

### Forgatókönyv 3 – „Hét vicce”
1. Hét végén admin az admin panelben belép.  
2. Átnézi az adott héten beküldött vicceket.  
3. Kiválaszt egyet, kijelöli „Hét viccének”.  
4. A főoldalon kiemelt boxban megjelenik.  
5. Felhasználók böngészése közben mindig látják.  
6. Az előző heti viccek archívumba kerülnek.  


## 10. Funkció -- követelmény megfeleltetés
- **Regisztráció/Bejelentkezés** ↔ K01  
- **Böngészés/Keresés** ↔ K02  
- **Feltöltés/Szerkesztés/Törlés** ↔ K03  
- **Értékelés és komment** ↔ K04  
- **Tartalom jelentés** ↔ K05  
- **Admin moderáció** ↔ K06  
- **Hét vicce** ↔ K07  
- **Statisztikai modul** ↔ K08  
- **Profil kezelése** ↔ K09

## 11. Fogalomszótár
## Fogalomtár

-   **Adminisztrátor (Admin):** Olyan kiemelt jogosultságú felhasználói szerepkör, aki felelős a beküldött tartalmak (viccek, hozzászólások) ellenőrzéséért, jóváhagyásáért (moderálásáért), a felhasználói jelentések kezeléséért, valamint a „Hét vicce” funkció menedzseléséért.

-   **Backend:** A webalkalmazás „motorja”, a szerveren futó, Flask keretrendszerrel megvalósított logika. Felelős az adatbázis-kezelésért, a felhasználói kérések feldolgozásáért, a hitelesítésért és a REST API biztosításáért.

-   **Frontend:** A webalkalmazás látható, grafikus felhasználói felülete, amivel a látogatók a böngészőjükön keresztül interakcióba lépnek. A projektben ez a React keretrendszerrel készül, ami dinamikus és gyors felhasználói élményt tesz lehetővé.

-   **Felhasználói szerepkör:** A rendszerben egy felhasználó jogosultsági szintjét meghatározó kategória. A portál három szerepkört különböztet meg: Vendég (csak böngészhet), Regisztrált felhasználó (beküldhet, értékelhet) és Adminisztrátor (moderálhat, felügyelhet).

-   **Felhasználó által generált tartalom (User-Generated Content - UGC):** Minden olyan tartalom (viccek, hozzászólások, értékelések), amelyet nem a weboldal üzemeltetője, hanem annak regisztrált felhasználói hoznak létre és küldenek be.

-   **"Függő" státusz:** A felhasználók által beküldött viccek alapértelmezett állapota a jóváhagyási folyamatban. Az ilyen státuszú tartalom még nem publikus, az adminisztrátor döntésére vár, hogy megjelenhet-e az oldalon.

-   **Moderálás:** Az a folyamat, melynek során az adminisztrátor felülvizsgálja a „függő” státuszú vagy jelentett tartalmakat, és dönt azok közzétételéről, elutasításáról vagy eltávolításáról a weboldal szabályzatának megfelelően.

-   **Reszponzív felület:** Olyan webes felület, amely automatikusan igazodik a különböző képernyőméretekhez (pl. mobil, tablet, asztali számítógép), így minden eszközön optimális és könnyen használható megjelenést biztosít.

-   **REST API (Application Programming Interface):** Egy kommunikációs protokoll és architektúra, amelyen keresztül a Frontend (React) és a Backend (Flask) adatokat cserél egymással. Ez biztosítja a két réteg független fejleszthetőségét és a tiszta adatkommunikációt.

-   **SQL (Structured Query Language):** Strukturált lekérdezőnyelv, amelyet a rendszer a relációs adatbázisban (esetünkben SQLite) tárolt adatok kezelésére, lekérdezésére és módosítására használ.

