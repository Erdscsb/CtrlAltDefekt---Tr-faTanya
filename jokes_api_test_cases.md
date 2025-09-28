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
| **Teszt eset felülvizsgálója** | Lovas Gergő |
| **Teszt eset verziója** | 1.0 |
| **Teszt végrehajtás dátuma** | 2025-09-28 |

---

## Teszt eset részletek (20 sor)

| Teszt Eset ID | Teszt Lépések | Input Adat | Várható Eredmény | Aktuális Eredmény | Teszt Környezet | Végrehajtás Státusz | Bug Súlyossága | Bug Prioritása | Megjegyzések |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-001 | POST /jokes bejelentkezve érvényes adatokkal | {"cim": "Teszt vicc", "szoveg": "Ez egy teszt vicc szövege"} + Authorization Bearer token | 201, {"message": "Vicc sikeresen beküldve", "id": number, "status": "pending"} | 201, {"message": "Vicc sikeresen beküldve", "id": 42, "status": "pending"} | Teszt API | Sikeres | - | - | Alapvető vicc létrehozás |
| TC-002 | POST /jokes bejelentkezés nélkül | {"cim": "Teszt vicc", "szoveg": "Szöveg"} | 401, {"error": "Hiányzó hitelesítési token."} | 401, {"error": "Hiányzó hitelesítési token."} | Teszt API | Sikeres | Közepes | Közepes | Authorization header hiányzik |
| TC-003 | POST /jokes érvénytelen tokennel | {"cim": "Teszt vicc", "szoveg": "Szöveg"} + érvénytelen token | 401, {"error": "Érvénytelen vagy lejárt token."} | 401, {"error": "Érvénytelen vagy lejárt token."} | Teszt API | Sikeres | Közepes | Közepes | Token validáció tesztje |
| TC-004 | POST /jokes hiányzó cím mezővel | {"szoveg": "Teszt szöveg"} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | Teszt API | Sikeres | Alacsony | Alacsony | Kötelező mező validáció |
| TC-005 | POST /jokes hiányzó szöveg mezővel | {"cim": "Teszt cím"} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | Teszt API | Sikeres | Alacsony | Alacsony | Kötelező mező validáció |
| TC-006 | POST /jokes üres JSON-nel | {} + token | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | 400, {"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."} | Teszt API | Sikeres | Alacsony | Alacsony | Üres payload kezelése |
| TC-007 | GET /jokes (elfogadott viccek listája) | Nincs input adat | 200, JSON array elfogadott viccekkel | 200, [{"id":1,"cim":"Teszt","szoveg":"Vicc...","net_score":5}] | Teszt API | Sikeres | - | - | Nyilvános vicc listázás |
| TC-008 | GET /jokes/:id létező vicc ID-vel | joke_id = létező vicc ID | 200, vicc objektum bekuldo_neve és net_score mezőkkel | 200, {"id":1,"cim":"Teszt vicc","szoveg":"...","bekuldo_neve":"testuser","net_score":3} | Teszt API | Sikeres | - | - | Egyedi vicc lekérése |
| TC-009 | GET /jokes/:id nem létező ID-vel | joke_id = 99999 | 404, {"error": "Joke with ID 99999 not found."} | 404, {"error": "Joke with ID 99999 not found."} | Teszt API | Sikeres | Alacsony | Alacsony | Nem létező vicc kezelése |
| TC-010 | DELETE /jokes/:id saját vicc törlése | joke_id = saját vicc ID + token | 200, {"message": "Joke ID {id} has been successfully soft-deleted.", "new_status": "deleted"} | 200, {"message": "Joke ID 15 has been successfully soft-deleted.", "new_status": "deleted"} | Teszt API | Sikeres | - | - | Saját vicc soft delete |
| TC-011 | DELETE /jokes/:id nem saját vicc törlése (nem admin) | joke_id = más felhasználó vicc ID + token | 403, {"error": "Nincs jogosultsága a vicc törléséhez."} | 403, {"error": "Nincs jogosultsága a vicc törléséhez."} | Teszt API | Sikeres | Magas | Magas | Jogosultság ellenőrzés |
| TC-012 | DELETE /jokes/:id bejelentkezés nélkül | joke_id = létező vicc ID | 401, {"error": "Hiányzó hitelesítési token."} | 401, {"error": "Hiányzó hitelesítési token."} | Teszt API | Sikeres | Közepes | Közepes | Authentication szükségessége |
| TC-013 | DELETE /jokes/:id nem létező ID-vel | joke_id = 99999 + token | 404, {"error": "Joke with ID 99999 not found."} | 404, {"error": "Joke with ID 99999 not found."} | Teszt API | Sikeres | Alacsony | Alacsony | Nem létező vicc törlése |
| TC-014 | DELETE /jokes/:id már törölt vicc | joke_id = már deleted státuszú vicc + token | 200, {"message": "Joke ID {id} is already marked as deleted."} | 200, {"message": "Joke ID 8 is already marked as deleted."} | Teszt API | Sikeres | - | - | Dupla törlés kezelése |
| TC-015 | POST /jokes/:id/vote upvote érvényes viccre | joke_id + {"vote_type": "upvote"} + token | 201, {"message": "Új szavazat rögzítve: upvote."} | 201, {"message": "Új szavazat rögzítve: upvote."} | Teszt API | Sikeres | - | - | Pozitív szavazás |
| TC-016 | POST /jokes/:id/vote downvote érvényes viccre | joke_id + {"vote_type": "downvote"} + token | 201, {"message": "Új szavazat rögzítve: downvote."} | 201, {"message": "Új szavazat rögzítve: downvote."} | Teszt API | Sikeres | - | - | Negatív szavazás |
| TC-017 | POST /jokes/:id/vote ugyanaz a szavazat kétszer | joke_id + {"vote_type": "upvote"} kétszer + token | 200, {"message": "Szavazat visszavonva."} második alkalommal | 200, {"message": "Szavazat visszavonva."} | Teszt API | Sikeres | - | - | Szavazat visszavonása |
| TC-018 | POST /jokes/:id/vote szavazat módosítása | Először upvote, majd downvote ugyanarra a viccre + token | 200, {"message": "Szavazat módosítva: downvote."} | 200, {"message": "Szavazat módosítva: downvote."} | Teszt API | Sikeres | - | - | Szavazat változtatása |
| TC-019 | POST /jokes/:id/vote clear szavazat | joke_id + {"vote_type": "clear"} + token | 200, {"message": "Szavazat törölve."} | 200, {"message": "Szavazat törölve."} | Teszt API | Sikeres | - | - | Szavazat törlése |
| TC-020 | POST /jokes/:id/vote érvénytelen vote_type | joke_id + {"vote_type": "invalid"} + token | 400, {"error": "Érvénytelen vote_type. Lehetőségek: 'upvote', 'downvote', 'clear'."} | 400, {"error": "Érvénytelen vote_type. Lehetőségek: 'upvote', 'downvote', 'clear'."} | Teszt API | Sikeres | Alacsony | Alacsony | Érvénytelen szavazat típus |