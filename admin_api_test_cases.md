# TESZT ESET SABLON

## Általános információk

| **Projekt neve** | Vicc Alkalmazás API Tesztelés |
| **Prioritás** | Magas |
| **Leírás** | Ez a tesztterv az adminisztrációs felületen található, elfogadásra váró viccek kezelésének (megjelenítés, elfogadás, elutasítás) funkcionalitását hivatott ellenőrizni. |
| **Teszt célja** | Annak biztosítása, hogy az adminisztrátorok megfelelően tudják kezelni a beérkezett vicceket, a felhasználói felület helyesen reagál az API hívásokra (sikeres és sikertelen esetekben is), és a lapozás funkció hibátlanul működik. |

| **Teszt eset szerzője** | Erdős Csaba |
| **Teszt eset felülvizsgálója** | Erdős Csaba |
| **Teszt eset verziója** | 1.1 |
| **Teszt végrehajtás dátuma** | 2025-09-29 |

---

## Teszt eset részletek (20 sor)

| Teszt Eset ID | Teszt Lépések | Input Adat | Várható Eredmény | Aktuális Eredmény | Teszt Környezet | Végrehajtás Státusz | Bug Súlyossága | Bug Prioritása | Megjegyzések |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-001** | 1. Nyisd meg az admin felületet. <br> 2. Győződj meg róla, hogy az API több, mint 5 viccet ad vissza. | API válasz: 8 függőben lévő vicc. | Az oldalon az első 5 vicc jelenik meg. A lapozó látható és 2 oldalt jelez. | Az oldalon az első 5 vicc jelent meg. A lapozó látható volt és 2 oldalt jelzett. | Staging, Chrome | **Sikeres** | - | - | Alapvető "happy path" teszt. |
| **TC-002** | 1. Nyisd meg az admin felületet. | API válasz: 0 függőben lévő vicc. | A "Nincsenek elfogadásra váró viccek." üzenet jelenik meg. A lapozó nem látható. | A "Nincsenek elfogadásra váró viccek." üzenet jelent meg. A lapozó nem volt látható. | Staging, Chrome | **Sikeres** | - | - | Üres állapot ellenőrzése. |
| **TC-003** | 1. Nyisd meg az admin felületet. | API válasz: 500-as szerverhiba. | A "Hiba történt a viccek betöltése közben." hibaüzenet jelenik meg. | A "Hiba történt a viccek betöltése közben." hibaüzenet jelent meg. | Staging, Chrome | **Sikeres** | - | - | API hiba kezelésének tesztje. |
| **TC-004** | 1. Nyisd meg az admin felületet, miközben az API lassan válaszol. | Lassú hálózati kapcsolat szimulálása. | A betöltésjelző (`CircularProgress`) megjelenik, amíg az adatok nem érkeznek meg. | A betöltésjelző megjelent az adatok betöltődéséig. | Staging, DevTools | **Sikeres** | - | - | UI visszajelzés tesztelése. |
| **TC-005** | 1. Nyisd meg az admin felületet 8 viccel. <br> 2. Kattints a lapozón a "2"-es számra. | page=2 | A 6., 7. és 8. vicc jelenik meg a listában. | A 6., 7. és 8. vicc jelent meg a listában. | Staging, Firefox | **Sikeres** | - | - | Lapozás funkcionalitás. |
| **TC-006** | 1. Nyisd meg az admin felületet. <br> 2. Keress egy viccet a listában. <br> 3. Kattints a zöld pipa (`CheckIcon`) gombra. | Vicc ID: `joke-123`, action: `accepted` | A vicc eltűnik a listából. A `POST /jokes/joke-123/accepted` hívás sikeresen lefut. | A vicc eltűnt a listából, a hálózati forgalom alapján a POST kérés sikeres volt. | Staging, Chrome | **Sikeres** | - | - | Sikeres vicc elfogadás. |
| **TC-007** | 1. Nyisd meg az admin felületet. <br> 2. Keress egy viccet a listában. <br> 3. Kattints a piros X (`CloseIcon`) gombra. | Vicc ID: `joke-124`, action: `rejected` | A vicc eltűnik a listából. A `POST /jokes/joke-124/rejected` hívás sikeresen lefut. | A vicc eltűnt a listából, a hálózati forgalom alapján a POST kérés sikeres volt. | Staging, Chrome | **Sikeres** | - | - | Sikeres vicc elutasítás. |
| **TC-008** | 1. Nyisd meg az admin felületet. <br> 2. Kattints egy vicc elfogadás gombjára. | API válasz a POST kérésre: 500-as szerverhiba. | A vicc eltűnik a listából (optimista UI), de megjelenik "A művelet sikertelen volt..." hibaüzenet. | A vicc eltűnt a listából, és a várt hibaüzenet megjelent. | Staging, DevTools | **Sikeres** | - | - | Elfogadás API hiba esetén. |
| **TC-009** | 1. Nyisd meg az admin felületet. <br> 2. Kattints egy vicc elutasítás gombjára. | API válasz a POST kérésre: 500-as szerverhiba. | A vicc eltűnik a listából (optimista UI), de megjelenik "A művelet sikertelen volt..." hibaüzenet. | A vicc eltűnt a listából, és a várt hibaüzenet megjelent. | Staging, DevTools | **Sikeres** | - | - | Elutasítás API hiba esetén. |
| **TC-010** | 1. Nyisd meg az admin felületet. | API válasz: 5 vicc. | Az 5 vicc megjelenik, de a lapozó komponens nem látható. | Az 5 vicc megjelent, és a lapozó nem volt látható. | Staging, Chrome | **Sikeres** | - | - | Lapozó elrejtése, ha nincs több oldal. |
| **TC-011** | 1. Tölts be egy oldalt 6 viccel. <br> 2. Fogadd el az első viccet. | Vicc ID: `joke-001`, action: `accepted` | A vicc eltűnik, a lista 5 eleműre csökken. A lapozó eltűnik, mivel már csak 1 oldalnyi vicc maradt. | A vicc eltűnt, a lapozó szintén. A listában 5 elem maradt. | Staging, Chrome | **Sikeres** | - | - | Lapozó dinamikus frissülése. |
| **TC-012** | 1. Tölts be egy oldalt 1 viccel. <br> 2. Utasítsd el a viccet. | Vicc ID: `joke-001`, action: `rejected` | A vicc eltűnik, és megjelenik a "Nincsenek elfogadásra váró viccek." üzenet. | A vicc eltűnt, és a várt üzenet jelent meg az üres állapotról. | Staging, Firefox | **Sikeres** | - | - | Utolsó elem törlésének esete. |
| **TC-013** | 1. Tölts be egy oldalt 8 viccel. <br> 2. Lapozz a 2. oldalra. <br> 3. Fogadd el az oldalon lévő mindhárom viccet. | 3 db elfogadás a 2. oldalon. | Mindhárom vicc eltűnik. Az oldal automatikusan az 1. oldalra ugrik, vagy a 2. oldal üres marad (implementációfüggő). | Mindhárom vicc eltűnt, a nézet frissült és az 1. oldal jelent meg. | Staging, Chrome | **Sikeres** | - | - | Teljes oldal kiürítése. |
| **TC-014** | 1. Nyisd meg az oldalt. | API válasz: viccek adatai (cím, beküldő, szöveg). | A kártyákon minden adat (cím, beküldő neve, vicc szövege) helyesen és a megfelelő formázással jelenik meg. | A kártyákon minden adat helyesen jelent meg. | Staging, Chrome | **Sikeres** | - | - | Adatok helyes megjelenítése. |
| **TC-015** | 1. Gyorsan kattints kétszer ugyanazon vicc "elfogadás" gombjára. | Dupla kattintás. | Az első kattintásra a vicc eltűnik, a második kattintás nem vált ki hibát vagy nem kívánt működést. A `handleAction` csak egyszer hívódik meg. | A vicc eltűnt, nem történt UI hiba, és a hálózati logok szerint csak egy API hívás indult. | Staging, Chrome | **Sikeres** | - | - | "Double-click" probléma tesztelése. |
| **TC-016** | 1. Nyisd meg az oldalt. | API válasz: üres tömb `[]`. | Az oldal helyesen kezeli az üres tömböt, és a "Nincsenek elfogadásra váró viccek." üzenetet mutatja. | Az oldal a várt üzenetet mutatta. | Staging, Chrome | **Sikeres** | - | - | API válasz formátumának ellenőrzése (üres). |
| **TC-017** | 1. Nyisd meg az oldalt. | API válasz: `null` vagy `undefined`. | A "Hiba történt a viccek betöltése közben." üzenet jelenik meg, az oldal nem "törik össze". | A "Hiba történt a viccek betöltése közben." üzenet jelent meg, az alkalmazás stabil maradt. | Staging, DevTools | **Sikeres** | - | - | Null/undefined válasz kezelése. |
| **TC-018** | 1. Nyisd meg az admin felületet reszponzív nézetben (mobil). | Képernyő szélessége: 360px. | Az elemek (kártyák, gombok, szöveg) olvashatók és használhatók maradnak, nem esnek szét. | Az elrendezés mobil nézetben is megfelelő, a funkciók használhatók. | Staging, DevTools | **Sikeres** | - | - | Reszponzivitás ellenőrzése. |
| **TC-019** | 1. Nyisd meg az oldalt. | API válasz: 10 vicc. | Az oldalon az első 5 vicc látható. A lapozó 2 oldalt jelez, és az 1. oldal aktív. | Az első 5 vicc jelent meg, a lapozó helyesen 2 oldalt mutatott. | Staging, Chrome | **Sikeres** | - | - | Lapozás számításának pontossága. |
| **TC-020** | 1. Navigálj el az oldalról, majd vissza. | Böngésző "vissza" gombja. | Az oldal újratölti a függőben lévő viccek listáját, biztosítva az adatok frissességét. | Visszanavigálás után az oldal friss adatokat kért le a szerverről. | Staging, Chrome | **Sikeres** | - | - | Komponens életciklusának tesztje. |
