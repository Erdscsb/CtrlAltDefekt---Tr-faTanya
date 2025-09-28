## Általános információk

| Mező | Érték |
| :--- | :--- |
| **Projekt neve** | Vicc Alkalmazás API Tesztelés |
| **Prioritás** | Magas |
| **Leírás** | Frontend oldalon az adminisztrációs fül és profil nézet megfelelő működésének tesztelése |
| **Teszt célja** | Biztosítani a megfelelő jogosultságokat és a különböző funkciók megfelelő működését |

| Mező | Érték |
| :--- | :--- |
| **Teszt eset szerzője** | Jóni Attila Péter |
| **Teszt eset felülvizsgálója** | Jóni Attila Péter |
| **Teszt eset verziója** | 1.0 |
| **Teszt végrehajtás dátuma** | 2025-09-28 |

---

## Teszt eset részletek (20 sor)

| Teszt Eset ID | Teszt Lépések | Input Adat | Várható Eredmény | Aktuális Eredmény | Teszt Környezet | Végrehajtás Státusz | Bug Súlyossága | Bug Prioritása | Megjegyzések |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-ADMIN-001** | 1. `localStorage` törlése vagy `user` objektum beállítása `{ "szerepkor": "user" }`-re. <br> 2. Navigálás az `/admin/all-jokes` URL-re. | `localStorage.user.szerepkor = "user"` | A felhasználó azonnal és automatikusan a főoldalra (`/`) navigál. Az admin felület egy pillanatra sem töltődik be. | | Böngésző | Not Run | | | Kritikus biztonsági teszt a jogosultságkezelés ellenőrzésére. |
| **TC-ADMIN-002** | 1. `localStorage` beállítása `{ "szerepkor": "admin", ... }`-re. <br> 2. Navigálás az `/admin/all-jokes` URL-re. | `localStorage.user.szerepkor = "admin"` | Az "Összes Vicc Kezelése" oldal sikeresen betöltődik, nem történik átirányítás. | | Böngésző | Not Run | | | Pozitív teszt a jogosultságkezelés helyes működésére. |
| **TC-ADMIN-003** | 1. Admin felhasználóként navigálj az `/admin/all-jokes` oldalra. <br> 2. Válassz a "Szűrés állapotra" legördülő menüből egy állapotot (pl. "Elfogadott"). | Szűrő állapota: `accepted` | A lista frissül, és kizárólag az "Elfogadott" (`accepted`) állapotú viccek jelennek meg. A lapozás (pagination) is az új listamérethez igazodik. | | Böngésző | Not Run | | | Az állapot alapú szűrés alapvető működését teszteli. |
| **TC-ADMIN-004** | 1. Admin felhasználóként navigálj az `/admin/all-jokes` oldalra. <br> 2. Írj be egy ismert vicc címének egy részletét a keresőmezőbe. | Keresési szöveg: (pl. "elefánt") | A lista azonnal frissül, és csak azokat a vicceket mutatja, amelyek címében szerepel a beírt szöveg. A kis- és nagybetűket nem veszi figyelembe. | | Böngésző | Not Run | | | A keresési funkció alapvető működését teszteli. |
| **TC-ADMIN-005** | 1. Navigálj az `/admin/all-jokes` oldalra. <br> 2. Szűrj az "Ellenőrzésre vár" (`pending`) állapotra. <br> 3. Írj be egy címet a keresőbe, ami csak egy `pending` viccre igaz. | Szűrő: `pending`, Keresés: (egyedi cím) | A lista csak azokat a vicceket mutatja, amelyek egyszerre `pending` állapotúak ÉS a címük is megfelel a keresésnek. | | Böngésző | Not Run | | | A kombinált szűrés helyes működését ellenőrzi. |
| **TC-ADMIN-006** | 1. Keress egy "Ellenőrzésre vár" (`pending`) állapotú viccet az `/admin/all-jokes` listában. <br> 2. A vicc kártyáján nyisd le a státusz menüt és válaszd az "Elfogadott" opciót. | Új státusz: `accepted` | A vicc kártyáján a státusz azonnal átvált "Elfogadott"-ra. A háttérben elküldésre kerül egy `POST` kérés a `/jokes/{id}/accepted` végpontra. | | Böngésző | Not Run | | | Az optimista UI frissítés és az API hívás helyességét teszteli. |
| **TC-ADMIN-007** | 1. Keress egy tetszőleges viccet az `/admin/all-jokes` listában. <br> 2. A vicc kártyáján nyisd le a státusz menüt és válaszd a "Törlés" opciót. | Új státusz: `deleted` | A vicc kártyája azonnal eltűnik a listából. A háttérben elküldésre kerül egy `DELETE` kérés a `/jokes/{id}` végpontra. | | Böngésző | Not Run | | | A törlés funkció optimista UI frissítését és API hívását teszteli. |
| **TC-ADMIN-008** | 1. Navigálj az `/admin/all-jokes` oldalra. <br> 2. Nyisd le egy vicc státusz menüjét. | - | A "Ellenőrzésre vár" (`pending`) menüpont látható, de szürke és inaktív (nem lehet rákattintani). | | Böngésző | Not Run | | | A UI szabály helyes implementálását ellenőrzi. |
| **TC-ADMIN-009** | 1. Navigálj az `/admin/approve-jokes` oldalra. <br> 2. Ellenőrizd a megjelenő viccek státuszát. | - | A lista kizárólag "Ellenőrzésre vár" (`pending`) állapotú vicceket tartalmaz. | | Böngésző | Not Run | | | A dedikált jóváhagyó oldal helyes adatlekérését teszteli. |
| **TC-PROFILE-001** | 1. Jelentkezz be egy felhasználóval. <br> 2. Biztosítsd, hogy a `localStorage`-ban a `user` kulcs alatt van egy JSON `{ "id": 123, "felhasznalonev": "Teszt Elek" }` formátumban. <br> 3. Navigálj a `/profile` oldalra. | `localStorage.user` objektum | A profil oldal betöltődik. A felhasználónév ("Teszt Elek") megjelenik felül középen. Elindul egy API hívás a `/users/123/jokes` végpontra, és a visszakapott viccek megjelennek a listában. | | Böngésző | Not Run | | | A profil oldal alapvető működését és adatlekérését teszteli. |
| **TC-PROFILE-002** | 1. A profil oldalon írj be egy saját vicced címének egy részletét a keresőmezőbe. | Keresési szöveg | A viccek listája frissül, és csak a keresésnek megfelelő viccek látszódnak. Nem történik újabb API hívás. | | Böngésző | Not Run | | | A profil oldali kliens oldali keresés működését teszteli. |
| **TC-PROFILE-003** | 1. Töröld a `user` kulcsot a `localStorage`-ből. <br> 2. Navigálj a `/profile` oldalra. | `localStorage.user = null` | A profil oldal egy hibaüzenetet jelenít meg (pl. "A felhasználói adatok nem találhatóak..."). Nem jelenik meg a viccek listája, és nem történik API hívás. | | Böngésző | Not Run | | | A hibakezelést teszteli, ha a felhasználó valahogy bejelentkezési adatok nélkül jut az oldalra. |