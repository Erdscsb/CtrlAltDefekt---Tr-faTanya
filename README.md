# CtrlAltDefekt---TrefaTanya

Egy modern, közösségi viccportál React frontenddel, Flask REST API back-enddel és SQLite adatbázissal, ahol a felhasználók vicceket böngészhetnek, beküldhetnek, értékelhetnek és kommentelhetnek, az adminok pedig moderálhatnak és kiemelhetik a „Hét viccét”.

## Dokumentáció

- Követelményspecifikáció: [kovspec.md](./kovspec.md)
  - A projekt célja, érintettek, funkcionális és nem-funkcionális követelmények, jogi/szabványos háttér.
- Funkcionális specifikáció: [funkspec.md](./funkspec.md)
  - Részletes működés: használati esetek, képernyőtervek, folyamatok, „Hét vicce”, moderáció, statisztikák.
- Rendszerterv: [rendszerterv.md](./rendszerterv.md)
  - Műszaki terv: architektúra, adatbázis séma, komponensek közötti kapcsolatok.
  - Tervek: tesztelési folyamat, telepítési környezet, karbantartási és üzemeltetési stratégia.


## Technológiai stack

- Frontend: React
- Backend: Flask (REST API)
- Adatbázis: SQLite

## API dokumentáció
  - Az API által kínált lehetőségek dokumentációja, az adatbázis felépítésének ábrázolása. Elérés: [api_docs.md](./trefatanya_backend/api_docs.md)

## Teszt esetek elérése:
  - [admin_and_profile_frontend_test_cases.md](./admin_and_profile_frontend_test_cases.md)
  - [admin_api_test_cases.md](./admin_api_test_cases.md)
  - [jokes_api_test_cases.md](./jokes_api_test_cases.md)
  - [register_login_test_cases.md](register_login_test_cases.md)