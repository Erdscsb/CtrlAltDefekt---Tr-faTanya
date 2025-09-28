# TESZT ESET– Regisztráció és Login

## Általános információk

| Mező | Érték |
| :--- | :--- |
| **Projekt neve** | TréfaTanya |
| **Prioritás** | Magas |
| **Leírás** | Felhasználói regisztráció és bejelentkezés végpontjainak tesztelése. |
| **Teszt célja** | Ellenőrizni, hogy a felhasználók sikeresen regisztrálhatnak és bejelentkezhetnek, valamint hibakezelés helyesen működik. |

| Mező | Érték |
| :--- | :--- |
| **Teszt eset szerzője** | Tusnádi Szabolcs |
| **Teszt eset felülvizsgálója** | [Felülvizsgáló neve] |
| **Teszt eset verziója** | 1.0 |
| **Teszt végrehajtás dátuma** | 2025.09.28 |

---

## Teszt eset részletek (Login / Register)

| Teszt Eset ID | Teszt Lépések | Input Adat | Várható Eredmény | Aktuális Eredmény | Teszt Környezet | Végrehajtás Státusz | Bug Súlyossága | Bug Prioritása | Megjegyzések |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-001 | Felhasználó regisztráció sikeres | felhasznalonev="user1", email="user1@example.com", jelszo="Password123" | 201 státusz, sikeres regisztráció | 201 státusz | localhost | Sikeres | - | - | Ellenőrizni kell, hogy az adatbázisba bekerül a felhasználó |
| TC-002 | Felhasználó regisztráció – hiányzó mező | felhasznalonev="user2", jelszo="Password123" (email hiányzik) | 400 státusz, hibaüzenet: "Hiányzó mezők" | 400 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a rendszer megfelelően jelzi a hiányzó adatot |
| TC-003 | Felhasználó regisztráció – már létező felhasználónév/email | felhasznalonev="user1", email="user1@example.com", jelszo="Password123" | 409 státusz, hibaüzenet: "A felhasználónév vagy e-mail cím már foglalt" | 409 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a rendszer nem engedi duplikált regisztrációt |
| TC-004 | Felhasználó bejelentkezés sikeres | email="user1@example.com", jelszo="Password123" | 200 státusz, token visszaadva | 200 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a token formátuma megfelelő és nem üres |
| TC-005 | Felhasználó bejelentkezés – hibás jelszó | email="user1@example.com", jelszo="WrongPassword" | 401 státusz, hibaüzenet: "Hibás e-mail cím vagy jelszó" | 401 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a hibás jelszó nem enged belépést |
| TC-006 | Felhasználó bejelentkezés – hibás email | email="wrong@example.com", jelszo="Password123" | 401 státusz, hibaüzenet: "Hibás e-mail cím vagy jelszó" | 401 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a nem létező email nem enged belépést |
| TC-007 | Felhasználó bejelentkezés – hiányzó mező | jelszo="Password123" (email hiányzik) | 400 státusz, hibaüzenet: "Hiányzó mezők" | 400 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a rendszer jelzi a hiányzó mezőt |
| TC-008 | Felhasználó regisztráció – érvénytelen email formátum | felhasznalonev="user3", email="invalid-email", jelszo="Password123" | 400 státusz, hibaüzenet az érvénytelen emailről | 400 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy az email validáció működik |
| TC-009 | Felhasználó regisztráció – rövid jelszó | felhasznalonev="user4", email="user4@example.com", jelszo="123" | 400 státusz, hibaüzenet: "Jelszó túl rövid" | 400 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a jelszó minimum hossz validáció működik |
| TC-010 | Felhasználó regisztráció – speciális karakterek a felhasználónévben | felhasznalonev="user!@#", email="user5@example.com", jelszo="Password123" | 400 státusz, hibaüzenet a felhasználónév formátumáról | 400 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a felhasználónév formátum validáció működik |
| TC-011 | Bejelentkezés – token visszaadása ellenőrzés | email="user1@example.com", jelszo="Password123" | 200 státusz, token mező nem üres | 200 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy minden sikeres login új token-t kap |
| TC-012 | Bejelentkezés – session lejárat teszt | email="user1@example.com", jelszo="Password123", majd 24 óra eltelt | 401 státusz, hibaüzenet: "Érvénytelen vagy lejárt token" | 401 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy a token lejárat kezelése működik |
| TC-013 | Többszörös regisztráció ugyanazzal az emaillel | felhasznalonev="user6", email="user1@example.com", jelszo="Password123" | 409 státusz, hibaüzenet: "A felhasználónév vagy e-mail cím már foglalt" | 409 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy az email duplikáció kezelése működik |
| TC-014 | Többszörös bejelentkezés ugyanazzal az emaillel | email="user1@example.com", jelszo="Password123" | 200 státusz, minden login esetén új token generálva | 200 státusz | localhost | Sikeres | - | - | Ellenőrizni, hogy minden új login új token-t generál |