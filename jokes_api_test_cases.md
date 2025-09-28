# JOKES API TESZT ESETEK DOKUMENTUM

## Általános információk

| Mező | Érték |
| :--- | :--- |
| **Projekt neve** | Vicc Alkalmazás API Tesztelés |
| **Prioritás** | Magas |
| **Leírás** | /jokes endpoint-ok tesztelése (nem admin jogosultság szükséges) |
| **Teszt célja** | A vicc kezelő API végpontok funkcionalitásának és hibakezelésének ellenőrzése |

| Mező | Érték |
| :--- | :--- |
| **Teszt eset szerzője** | Lovas Gergő |
| **Teszt eset felülvizsgálója** | Backend Fejlesztő |
| **Teszt eset verziója** | 1.0 |
| **Teszt végrehajtás dátuma** | 2025-09-28 |

---

## Teszt eset részletek (20 sor)

| Teszt Eset ID | Teszt Lépések | Input Adat | Várható Eredmény | Aktuális Eredmény | Teszt Környezet | Végrehajtás Státusz | Bug Súlyossága | Bug Prioritása | Megjegyzések |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-001 | POST /jokes bejelentkezve érvényes adatokkal | {"cim": "Teszt vicc", "szoveg": "Ez egy teszt vicc szövege"} + Authorization Bearer token | 201, {"message": "Vicc sikeresen beküldve", "id": number, "status": "pending"} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Alapvető vicc létrehozás |
| TC-002 | POST /jokes bejelentkezés nélkül | {"cim": "Teszt vicc", "szoveg": "Szöveg"} | 401, {"error": "Hiányzó hitelesítési token."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Authorization header hiányzik |
| TC-003 | POST /jokes érvénytelen tokennel | {"cim": "Teszt vicc", "szoveg": "Szöveg"} + érvénytelen token | 401, {"error": "Érvénytelen vagy lejárt token."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Token validáció tesztje |
| TC-004 | POST /jokes hiányzó cím mezővel | {"szoveg": "Teszt szöveg"} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Kötelező mező validáció |
| TC-005 | POST /jokes hiányzó szöveg mezővel | {"cim": "Teszt cím"} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Kötelező mező validáció |
| TC-006 | POST /jokes üres JSON-nel | {} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Üres payload kezelése |
| TC-007 | GET /jokes (elfogadott viccek listája) | Nincs input adat | 200, JSON array elfogadott viccekkel | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Nyilvános vicc listázás |
| TC-008 | GET /jokes/:id létező vicc ID-vel | joke_id = létező vicc ID | 200, vicc objektum bekuldo_neve és net_score mezőkkel | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Egyedi vicc lekérése |
| TC-009 | GET /jokes/:id nem létező ID-vel | joke_id = 99999 | 404, {"error": "Joke with ID 99999 not found."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Nem létező vicc kezelése |
| TC-010 | DELETE /jokes/:id saját vicc törlése | joke_id = saját vicc ID + token | 200, {"message": "Joke ID {id} has been successfully soft-deleted.", "new_status": "deleted"} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Saját vicc soft delete |
| TC-011 | DELETE /jokes/:id nem saját vicc törlése (nem admin) | joke_id = más felhasználó vicc ID + token | 403, {"error": "Nincs jogosultsága a vicc törléséhez."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Jogosultság ellenőrzés |
| TC-012 | DELETE /jokes/:id bejelentkezés nélkül | joke_id = létező vicc ID | 401, {"error": "Hiányzó hitelesítési token."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Authentication szükségessége |
| TC-013 | DELETE /jokes/:id nem létező ID-vel | joke_id = 99999 + token | 404, {"error": "Joke with ID 99999 not found."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Nem létező vicc törlése |
| TC-014 | DELETE /jokes/:id már törölt vicc | joke_id = már deleted státuszú vicc + token | 200, {"message": "Joke ID {id} is already marked as deleted."} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Dupla törlés kezelése |
| TC-015 | POST /jokes/:id/vote upvote érvényes viccre | joke_id + {"vote_type": "upvote"} + token | 201, {"message": "Új szavazat rögzítve: upvote."} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Pozitív szavazás |
| TC-016 | POST /jokes/:id/vote downvote érvényes viccre | joke_id + {"vote_type": "downvote"} + token | 201, {"message": "Új szavazat rögzítve: downvote."} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Negatív szavazás |
| TC-017 | POST /jokes/:id/vote ugyanaz a szavazat kétszer | joke_id + {"vote_type": "upvote"} kétszer + token | 200, {"message": "Szavazat visszavonva."} második alkalommal | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Szavazat visszavonása |
| TC-018 | POST /jokes/:id/vote szavazat módosítása | Először upvote, majd downvote ugyanarra a viccre + token | 200, {"message": "Szavazat módosítva: downvote."} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Szavazat változtatása |
| TC-019 | POST /jokes/:id/vote clear szavazat | joke_id + {"vote_type": "clear"} + token | 200, {"message": "Szavazat törölve."} | [Kitöltendő] | Teszt API | [Kitöltendő] | - | - | Szavazat törlése |
| TC-020 | POST /jokes/:id/vote érvénytelen vote_type | joke_id + {"vote_type": "invalid"} + token | 400, {"error": "Érvénytelen vote_type. Lehetőségek: 'upvote', 'downvote', 'clear'."} | [Kitöltendő] | Teszt API | [Kitöltendő] | [Kitöltendő] | [Kitöltendő] | Érvénytelen szavazat típus |