# Rendszerterv

# 1. A rendszer célja

A rendszer célja egy modern, **közösségi alapú, webes viccportál** létrehozása, amely megoldást kínál a humoros tartalmak jelenlegi széttagolt és rendszertelen online megosztására. A platform egy **központi, könnyen kezelhető felületet** biztosít, ahol a felhasználók strukturált formában böngészhetik, kereshetik, megoszthatják és értékelhetik a különböző vicceket.

A portálon három fő felhasználói szerepkör kerül kialakításra:

* **Vendégek:** Böngészhetik és kereshetik a nyilvános vicceket.
* **Regisztrált felhasználók:** Aktívan részt vehetnek a közösségi életben. Saját vicceket küldhetnek be felülvizsgálatra, értékelhetik és kommentelhetik mások tartalmait, valamint személyes profilt kezelhetnek.
* **Adminisztrátorok:** Felelnek a tartalom minőségéért, moderálják a beküldött vicceket és hozzászólásokat, valamint statisztikák segítségével felügyelik a portál működését.

---

Fontos szempont, hogy a rendszer **reszponzív kialakítást** kapjon, így asztali számítógépeken, tableteken és mobil eszközökön egyaránt kényelmes felhasználói élményt nyújt. Az alkalmazás fő platformja a web, nem cél natív mobilalkalmazások (pl. iOS, Android) fejlesztése. Összességében a projekt egy olyan **aktív, közösségi teret** kíván létrehozni, amely a felhasználói interakciókra építve egy minőségileg szűrt, hosszú távon fenntartható és folyamatosan bővülő magyar viccadatbázist hoz létre.

# 2. Projektterv

## Projektszerepkörök, felelősségek

A projektet a **CtrlAltDefekt** csapat fejleszti.

**Projektszerepkörök, felelősségek:**

* **Scrum Master:** Tusnádi Szabolcs
* **Product Owner:** Erdős Csaba

**Projektmunkások és felelősségek:**

* **Backend fejlesztő:** Lovas Gergő
    * **Feladata:** A szerveroldali logika és a REST API fejlesztése Flask keretrendszerrel. Felelős az SQL adatbázis-struktúra kialakításáért, a felhasználói adatok biztonságos kezeléséért (hitelesítés, jelszótárolás), valamint a viccek feltöltéséhez és moderálásához szükséges szerveroldali funkciók létrehozásáért.
* **Frontend fejlesztő:** Jóni Attila
    * **Feladata:** A kliensoldali, reszponzív felhasználói felület (UI) megvalósítása React keretrendszerrel. Felelős a dizájn alapján a komponensek felépítéséért, a backend API-val való zökkenőmentes kommunikáció biztosításáért, valamint a magas szintű felhasználói élmény kialakításáért mobil, tablet és asztali nézeteken egyaránt.

---

## Ütemterv

Az alábbi ütemterv a specifikációban meghatározott fő funkciókat bontja le feladatokra.

| Funkció / Story | Feladat / Task | Prioritás | Becslés | Aktuális becslés | Eltelt idő | Hátralévő idő |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Tervezési fázis** | Követelményspecifikáció | 0 | 12 | 12 | 12 | 0 |
| | Funkcionális specifikáció | 0 | 12 | 12 | 12 | 0 |
| | Rendszerterv | 0 | 16 | 16 | 16 | 0 |
| **Alaparchitektúra** | Adatmodell megtervezése | 0 | 8 | 8 | 0 | 8 |
| | SQL adatbázis létrehozása | 1 | 4 | 4 | 0 | 4 |
| | Flask Backend alapok (API váz) | 1 | 12 | 12 | 0 | 12 |
| | React Frontend alapok (projektstruktúra) | 1 | 8 | 8 | 0 | 8 |
| **Felhasználói fiókok (K01)** | Regisztrációs felület (UI) | 1 | 6 | 6 | 0 | 6 |
| | Bejelentkezési felület (UI) | 1 | 4 | 4 | 0 | 4 |
| | Backend logika (regisztráció, login) | 1 | 12 | 12 | 0 | 12 |
| | Felhasználói profil oldal (K09) | 2 | 8 | 8 | 0 | 8 |
| **Tartalomkezelés (K02, K03)** | Viccek böngészése, keresése | 1 | 10 | 10 | 0 | 10 |
| | Új vicc feltöltése űrlap | 2 | 6 | 6 | 0 | 6 |
| | Viccek státuszának kezelése (backend) | 2 | 8 | 8 | 0 | 8 |
| **Közösségi funkciók (K04, K05)** | Értékelés ('like') funkció | 2 | 8 | 8 | 0 | 8 |
| | Hozzászólás szekció | 3 | 12 | 12 | 0 | 12 |
| | Tartalom jelentése funkció | 3 | 6 | 6 | 0 | 6 |
| **Admin felület (K06, K07, K08)** | Moderációs felület | 2 | 16 | 16 | 0 | 16 |
| | "A hét vicce" funkció | 3 | 8 | 8 | 0 | 8 |
| | Statisztikai modul | 3 | 12 | 12 | 0 | 12 |

# 3. Üzleti folyamatok modellje

![Üzleti folyamatok modellje](./assets/uzleti_folyamatok_modellje.png)

# 4. Követelmények

A programnak nagyvonalakban az alábbi képességeket kell teljesítenie:
- Felhasználók regisztrációja és biztonságos bejelentkezése.
- Viccek böngészése, keresése, szűrése (kategória, címkék, népszerűség).
- Viccek beküldése (felhasználó), jóváhagyása (admin), szerkesztése/törlése (saját).
- Értékelés (like/dislike vagy upvote), hozzászólás, tartalom-jelentés.
- Moderáció (jelentések kezelése, ideiglenes inaktiválás, törlés).
- „Hét vicce” admin általi kijelölése és kiemelt megjelenítés.
- Statisztikai kimutatások (legtöbbet értékelt viccek, legaktívabb felhasználók, időszaki bontások).
- Profiloldal (saját adatok, saját viccek, aktivitások).
- Naplózás és audit események (moderációs események, be-/kijelentkezés, admin akciók).

Funkcionális követelmények:
- Felhasználói fiókkezelés (regisztráció, e-mail/jelszó, jelszó reset).
- Jogosultságkezelés (vendég, felhasználó, admin).
- Vicc CRUD (Create saját, Read mindenki, Update/Delete saját vagy admin).
- Keresés/szűrés/paginálás API-k szövegre, címkére, kategóriára, időszakra.
- Interakciók: értékelés (idempotens, felhasználónként 1 szavazat), kommentelés, jelentés.
- Moderációs munkaáram (beküldött viccek -> függő -> jóváhagyott/elutasított).
- „Hét vicce” kijelölés és publikáció dátumhoz kötve.
- Statisztikai végpontok és admin dashboard komponensek.
- Értesítések a kliens felé (pl. sikeres beküldés, moderációs döntés megjelenítése UI-ban).

Nem funkcionális követelmények:
- Biztonság: jelszavak sózott-hash-elt tárolása (bcrypt/argon2), JWT alapú auth, CSRF védelem a szükséges pontokon, input validáció és sanitization.
- Adatvédelem: a felhasználók nem férhetnek hozzá mások személyes adataihoz a nyilvános mezőkön (megjelenített név, azonosító) túl; hozzáférés-naplózás admin akciókhoz.
- Skálázhatóság: horizontális skálázás előkészítése (stateless API, külső session-mentesség), migrálhatóság SQLite-ról PostgreSQL-re.
- Megbízhatóság: API-k determinisztikus válaszai, input- és állapotvalidáció; hibatűrés alap szintje (graceful error handling).


# 5. Funkcionális terv

Rendszerszereplők:
- Vendég (auth nélküli)
- Regisztrált felhasználó
- Adminisztrátor

Rendszerhasználati esetek és lefutásaik:

Vendég:
- Böngészés: főoldal, „Hét vicce”, viccek listája, részletek megtekintése.
- Keresés és szűrés: kategória/címke/népszerűség/időszak szerint, lapozással.
- Regisztráció/bejelentkezés kezdeményezése.
- Hibák és jogosultsághiány esetén átirányítás loginra.
![Vendeg-jogok](./assets/vendeg-jogok.png)
Regisztrált felhasználó:
- Profil megtekintése és szerkesztése (megjelenített név, avatar, bio).
- Vicc beküldése: űrlap (cím, szöveg, kategória, címkék), státusz = „függő”.
- Saját viccek szerkesztése/törlése (csak függő vagy jóváhagyott, audit naplózás).
- Értékelés: upvote/downvote (vagy like), egy felhasználó egy szavazat, módosítható.
- Hozzászólás: létrehozás, szerkesztés/törlés (saját), jelentés.
- Tartalom jelentése: kategorizált okkal (sértő, spam, jogsértő stb.), rövid indoklással.
- „Hét vicce” megtekintése és archívum lapozása.
- Fiók törlésének kezdeményezése (GDPR), saját személyes adatok exportja (plaintext/JSON).
![Regisztrált-jogok](./assets/regisztralt-jogok.png)
Adminisztrátor:
- Moderációs queue: „Függő” viccek listája, előnézet, jóváhagy/elutasít (indok).
- Jelentések kezelése: viccek/kommentek ideiglenes inaktiválása, végleges törlés.
- Felhasználó-kezelés: fiók felfüggesztése (átmeneti), törlése súlyos jogsértésnél (audit).
- „Hét vicce” kiválasztása: heti időablak szűrés, kézi kijelölés, ütemezett publikáció.
- Statisztikák: időszakos metrikák (feltöltések száma, aktív felhasználók, értékelések), top viccek.
- Napló megtekintése: moderációs és admin akciók audit trailje (read-only UI).
- Rendszerbeállítások: kategóriák/címkék adminisztrációja (opcionális).
![Adminisztrátori-jogok](./assets/admin-jogok.png)
Menü-hierarchiák:

BEJELENTKEZÉS/REGISZTRÁCIÓ
- Bejelentkezés
- Regisztráció
- Elfelejtett jelszó
- Adatvédelmi tájékoztató / Felhasználási feltételek

FŐMENÜ (Vendég)
- Főoldal (Hét vicce + friss viccek)
- Böngészés (szűrők)
- Keresés
- Bejelentkezés / Regisztráció

FŐMENÜ (Felhasználó)
- Főoldal
- Böngészés / Keresés
- Vicc feltöltése
- Profilom (saját viccek, adatok)
- Kijelentkezés

ADMIN MENÜ
- Moderációs várólista
- Jelentések
- Hét vicce
- Statisztikák
- Kategóriák/Címkék (opcionális)
- Naplók (audit)

Állapotgépek (röviden):
- Vicc státusz: Függő -> Jóváhagyott | Elutasított | Inaktivált | Törölt
- Jelentés státusz: Új -> Vizsgálat alatt -> Lezárt (intézkedéssel/indoklással)
- Szavazat: Nincs -> Like/Dislike (törölhető/módosítható)

Validációk:
- Vicc: kötelező cím (max 100-150 karakter), kötelező szöveg (max 10-20k karakter), tiltott szavak szűrése (alap), duplikátum ellenőrzés (heurisztika).
- Komment: max 2-3k karakter.
- Fiók: e-mail formátum, jelszó erősség (min hossz, szám/betű kombó), név/alias megengedett karakterei.

---


# 6. Fizikai környezet

Célplatform:
- Webes alkalmazás: modern böngészők (Chrome, Firefox, Edge, Safari) aktuális verziók.
- Reszponzív működés mobilon és tableten.

Hálózati környezet:
- Backend REST API HTTP(S) felett.
- HTTPS kötelező prod környezetben.
- Tűzfal szabályok: 80/443 bejövő a reverse proxy-ra (prod), belső kommunikáció API és DB között lokális/host-szinten.

Infrastruktúra (alap):
- Fejlesztői környezet: lokális gép (Node.js, Python, SQLite).
- Teszt/Stage: egy gépes vagy konténeres környezet 

Engedélyezések:
- Portok: 3000 (React dev), 5000 (Flask dev), 80/443 (prod).
- Nincsenek megvásárolt komponensek; nyílt forrású könyvtárak (licencek ellenőrzése).

Fejlesztői eszközök:
- Szerkesztők/IDE: VS Code (Prettier, ESLint), PyCharm/VS Code Python.
- Csomagkezelés: npm/yarn pnpm (frontend), pip/pipenv/poetry (backend).
- Build/Run: React scripts/Vite, Flask CLI vagy gunicorn (prod).
- Adatbázis: SQLite CLI, DB Browser for SQLite.
- Verziókezelés: Git + GitHub/GitLab.
- Tesztelés: Jest/RTL, Cypress/Playwright (frontend); pytest (backend).
- Dokumentáció: Markdown, OpenAPI/Swagger (backend).
- Konténer (opcionális): Docker, docker-compose.

---


# 7. Absztrakt domain modell

Fő entitások és kapcsolatok (rövid leírás):

- User (Felhasználó)
  - id, email (egyedi), password_hash, display_name, role (guest/user/admin), created_at, status (active/suspended/deleted), avatar_url (opcionális)
  - Kapcsolatok: has-many Jokes, has-many Comments, has-many Votes, has-many Reports

- Joke (Vicc)
  - id, title, body, author_id (User), status (pending/approved/rejected/inactive/deleted), created_at, approved_at, category_id (opcionális), tags (sok-sok Tag kapcsolattal)
  - Derivált mezők: score (szavazatok összesítése), comments_count
  - Kapcsolatok: belongs-to User, has-many Comments, has-many Votes, has-many Reports

- Comment (Hozzászólás)
  - id, joke_id, author_id, body, status (visible/hidden/deleted), created_at
  - Kapcsolatok: belongs-to User, belongs-to Joke, has-many Reports

- Vote (Szavazat)
  - id, joke_id, user_id, value (+1/-1 vagy like boolean), created_at
  - Unikális: (joke_id, user_id)

- Report (Jelentés)
  - id, target_type (joke/comment), target_id, reporter_id, reason (enum), note (szöveg), status (new/under_review/closed), created_at, closed_at, resolution (enum)

- Category (Kategória)
  - id, name (egyedi), description, order_index
  - Kapcsolatok: has-many Jokes

- Tag (Címke)
  - id, name (egyedi), slug
  - Kapcsolatok: many-to-many Jokes (JokeTag pivot)

- WeeklyPick (Hét vicce)
  - id, joke_id, week_start (date), week_end (date), created_by (admin_id), created_at
  - Egy hétre egy rekord (egyedi constraint a hét intervallumra)

- AuditLog (Audit napló)
  - id, actor_id (User/admin), action (enum/string), target_type, target_id, metadata (JSON), created_at

Kapcsolati összefoglaló:
- User 1—N Joke
- User 1—N Comment
- User 1—N Vote
- User 1—N Report
- Joke 1—N Comment
- Joke 1—N Vote
- Joke 1—N Report
- Joke N—M Tag (JokeTag)
- Joke N—1 Category
- WeeklyPick 1—1 Joke (hétre egy kijelölt vicc)
- AuditLog N—1 User (actor)

Integritási szabályok:
- Vicc csak approved státuszban jelenhet meg nyilvánosan.
- Report célpontja létező Joke/Comment lehet; lezáráskor resolution kitöltendő.
- Vote egyedisége (joke_id, user_id) páron.
- WeeklyPick hét intervallumonként legfeljebb egy rekord.

![UML terv](./assets/uml.png)
# 8. Architekturális terv

Áttekintés:
- Háromrétegű webalkalmazás: React frontend (SPA), Flask REST API, SQLite adatbázis.
- Frontend és backend teljesen elkülönített; JSON-alapú kommunikáció.
- Auth: JWT (HttpOnly cookie vagy Authorization header, környezetfüggően), role-based access control.

Backend (Flask):
- Struktúra:
  - app/__init__.py (app factory)
  - app/config.py (ENV alapú konfiguráció)
  - app/models/*.py (SQLAlchemy ORM entitások)
  - app/schemas/*.py (pydantic/marshmallow validáció)
  - app/routes/*.py (blueprintek: auth, jokes, comments, votes, reports, admin, stats)
  - app/services/*.py (üzleti logika: moderation, weekly_pick, stats)
  - app/repositories/*.py (adat-hozzáférési réteg)
  - app/security/*.py (auth, rate limiting, password hashing)
  - app/utils/*.py (pagination, filters, error handling)
- Technológiák:
  - Flask, Flask-RESTful vagy Flask Blueprint + flask-jwt-extended
  - SQLAlchemy (SQLite driver), Alembic migrációk (későbbi RDBMS váltáshoz)
  - bcrypt/argon2 jelszóhash
  - Marshmallow/Pydantic séma validáció
  - Swagger/OpenAPI (flasgger vagy apispec) – API doksi
- Fő végpontok (minták):
  - Auth: POST /auth/register, POST /auth/login, POST /auth/logout, POST /auth/refresh
  - Users: GET /me, PATCH /me
  - Jokes: GET /jokes?query=&category=&tag=&sort=&page=, GET /jokes/{id}, POST /jokes, PATCH /jokes/{id}, DELETE /jokes/{id}
  - Votes: POST /jokes/{id}/vote, DELETE /jokes/{id}/vote
  - Comments: GET /jokes/{id}/comments, POST /jokes/{id}/comments, PATCH /comments/{id}, DELETE /comments/{id}
  - Reports: POST /reports (joke/comment), GET /admin/reports, PATCH /admin/reports/{id}
  - Moderation: GET /admin/jokes/pending, POST /admin/jokes/{id}/approve, POST /admin/jokes/{id}/reject, POST /admin/jokes/{id}/deactivate
  - Weekly pick: GET /weekly, GET /weekly/archive, POST /admin/weekly (kijelölés)
  - Stats: GET /admin/stats?from=&to=
- Biztonság:
  - Role-based access control (decoratorok: @require_user, @require_admin)
  - Input sanitization, XSS/SQLi védelem (ORM + escaping)
  - Rate limiting (pl. Flask-Limiter) a kritikus végpontokra
  - CORS kontroll (frontend domain)
  - CSRF védelem, ha cookie alapú auth
- Hibatűrés és naplózás:
  - Strukturált log (JSON) prod-ban
  - Hiba központi kezelő (HTTP 4xx/5xx egységes formátum)
  - AuditLog írás admin akciókra és moderációra

Web kliens (React):
- Struktúra:
  - src/
    - app/ (router, store, providers)
    - pages/ (Home, Browse, JokeDetails, SubmitJoke, Profile, Admin/*)
    - components/ (JokeCard, VoteButton, CommentList, ReportModal, Filters)
    - features/ (auth, jokes, comments, reports, weekly, stats)
    - services/ (api client – axios/fetch wrapper)
    - hooks/, utils/, styles/
- Technológiák:
  - React + React Router
  - Állapotkezelés: Redux Toolkit / Zustand / React Query (ajánlott React Query az API cache-hez)
  - UI: saját komponensek + utility CSS (Tailwind) vagy MUI (opcionális)
  - Formok: React Hook Form + Zod/Yup validáció
  - i18n (opcionális, magyar alap)
- Biztonság a kliensen:
  - Token tárolás: HttpOnly cookie preferált, vagy memóriában (XSS kockázat csökkentése)
  - Kimeneti escaping, veszélyes HTML tiltása (kommenteknél, viccek szövegénél plain text)
- UX alapelvek:
  - Reszponzív rácsszerkezet, mobil-first
  - Üzenetek/toastok a műveletekhez (siker/hiba)
  - Hozzáférhetőség: fókuszkezelés, aria-label-ek, kontraszt

Adatbázis (SQLite):
- Előny: egyszerű, beágyazott, dev gyors; később migrálható PostgreSQL-re.
- Sématervezés az Absztrakt domain modell szerint (User, Joke, Comment, Vote, Report, Category, Tag, JokeTag, WeeklyPick, AuditLog).
- Indexek: jokes(title), votes(joke_id,user_id unique), comments(joke_id, created_at), reports(status), weekly_pick(week_start, week_end unique).

Telepítési architektúra:
- Dev: frontend (npm start) + backend (flask run) + SQLite file.
- Prod (ajánlott): reverse proxy (nginx/caddy) → gunicorn + Flask → SQLite fájl (szükség esetén háttértár lock-beállítások); vagy Docker-compose: web, api, (később db).
- Környezeti változók: SECRET_KEY, JWT_SECRET, DATABASE_URL, CORS_ORIGIN, LOG_LEVEL, ADMIN_EMAIL stb.

API kommunikáció:
- JSON request/response.
- Hibák: egységes objektum { error: { code, message, details } }
- Paginálás: ?page=&page_size=; válasz meta: { items, page, page_size, total }

Teljesítmény és cache:
- Lista végpontoknál indexek + limit/offset.
- React Query cache kliens oldalon.
- Később bővítés: HTTP cache header-ek, ETag/If-None-Match.

Migrálhatóság:
- ORM + Alembic migrációs script-ek előkészítése.
- Absztrakciós réteg a repository-kban (SQL-agnosztikus logika).

Monitoring/Observability (később):
- Alapszintű request logok, error rate.
- Egészségügyi végpont: GET /health (DB elérhetőség ellenőrzése).


# 9. Adatbázis terv

A Viccportál adatbázisának célja a felhasználói adatok, a viccek, a közösségi
interakciók (értékelések, hozzászólások), a moderációs jelentések és a statisztikai
információk strukturált és biztonságos tárolása.  
A séma **relációs adatbázis** formájában kerül kialakításra, 3NF normalizálási
szabályokat figyelembe véve.

---

## Táblák és kapcsolatok leírása

### 1. Felhasznalo
- Minden regisztrált felhasználót tárol.  
- Fő mezők: felhasználónév, e-mail, jelszó (titkosítva), szerepkör (vendég, felhasználó, admin).  
- Egy felhasználó több viccet tölthet fel, több értékelést és hozzászólást írhat.  

### 2. Vicc
- A beküldött viccek adatait tartalmazza.  
- Fő mezők: cím, szöveg, kategória, státusz (függő, jóváhagyott, elutasított).  
- Kapcsolódik a beküldő felhasználóhoz.  
- Egy vicchez több értékelés és hozzászólás kapcsolódhat.  

### 3. Ertekeles
- A felhasználói értékeléseket (pl. like/dislike) tárolja.  
- Minden értékelés kapcsolódik egy felhasználóhoz és egy vicchez.  
- Egy felhasználó egy viccet csak egyszer értékelhet.  

### 4. Hozzaszolas
- A viccekhez fűzött hozzászólásokat tartalmazza.  
- Fő mezők: szöveg, dátum.  
- Kapcsolódik a hozzászóló felhasználóhoz és a vicchez.  

### 5. Jelentes
- A közösségi moderáció része.  
- Felhasználók jelenthetnek vicceket vagy hozzászólásokat.  
- Tárolja, hogy ki jelentette, milyen céltábla (Vicc/Hozzaszolas), és mi volt az indok.

### 6. HetVicc
- Az adott hétre kiválasztott vicceket tartalmazza.  
- Kapcsolódik egy vicchez és ahhoz az adminhoz, aki kijelölte.  
- Fő mezők: hét száma, év, kiválasztás dátuma.  

### 7. AktivitasLog
- A rendszer aktivitásait és statisztikai eseményeket naplózza.  
- Pl. bejelentkezés, viccfeltöltés, értékelés, jelentés.  
- Használható kimutatásokhoz és audit célokra. 

![Adatbázis terv](./assets/adatbazis_terv.png)

# 10. Implementációs terv

Az alábbi terv részletezi a **Viccportál** fejlesztése során alkalmazott technológiákat, azok felhasználásának módját és az indoklást a technológiai döntések mögött.

---

## Frontend (Kliensoldal)

**Technológiák:** React, JavaScript (ES6+), HTML5, CSS3  

A felhasználói felület egy modern, komponensalapú **Single-Page Application (SPA)** lesz, amelyet a **React** könyvtár segítségével valósítunk meg.  
A komponensek (pl. viccek listája, regisztrációs űrlap, profiloldal) logikáját JavaScriptben írjuk, a struktúrát HTML5-ben, a megjelenést pedig CSS3-ban, a reszponzivitást szem előtt tartva.

**Miért ezeket használjuk?**  
A React lehetővé teszi egy gyors, dinamikus és felhasználóbarát felület létrehozását, ahol az oldalak közötti navigáció és az adatok frissítése nem igényel teljes oldaltöltést.  
A komponensalapú architektúra biztosítja a kód újrafelhasználhatóságát, átláthatóságát és könnyű karbantarthatóságát, ami elengedhetetlen a jövőbeni bővítésekhez.

---

## Backend (Szerveroldal)

**Technológiák:** Python, Flask  

A szerveroldali logikát és az adatkommunikációt egy **Flask alapú REST API** fogja biztosítani.  
A Python nyelvre épülő Flask keretrendszer felel az adatbázis-műveletek végrehajtásáért, a felhasználói kérések (pl. új vicc beküldése, bejelentkezés) feldolgozásáért, a felhasználói hitelesítésért és a jogosultságkezelésért.  
A jelszavakat **„sózott” bcrypt hasheléssel** tároljuk a biztonság érdekében.

**Miért ezeket használjuk?**  
A Flask egy pehelykönnyű, mégis erőteljes keretrendszer, amely ideális választás egy tisztán API funkciót betöltő backendhez. Nem tartalmaz felesleges komponenseket, így a fejlesztés gyors és hatékony.  
A Python széles körben elterjedt, stabil nyelv, amely támogatja a tiszta kód írását.

---

## Adatbázis

**Technológiák:** SQL, implementációként SQLite  

A felhasználói adatokat, vicceket, értékeléseket és hozzászólásokat egy relációs, SQL-alapú adatbázisban tároljuk.  
A fejlesztési és kezdeti fázisban az egyszerűsége miatt **SQLite** adatbázismotort használunk, amely egyetlen fájlban tárolja az összes adatot, megkönnyítve a telepítést és a hordozhatóságot.

**Miért ezeket használjuk?**  
Az SQL adatbázis garantálja az adatok konzisztenciáját és integritását a relációs séma segítségével.  
Az SQLite tökéletes a projekt indulásához, de a szabványos SQL használata miatt a rendszer később minimális erőfeszítéssel átmigrálható egy nagyobb teljesítményű adatbázis-kezelőre (pl. PostgreSQL, MySQL), amennyiben a terhelés ezt megköveteli.

---

## Architektúra és Kommunikáció

**Technológiák:** REST API, JSON  

A rendszer két fő rétegből áll: a frontendből és a backendből.  
A két réteg teljesen el van választva egymástól, és kizárólag egy jól definiált REST API-n keresztül kommunikálnak.  
A frontend HTTP kéréseket küld a backend API végpontjaira, a backend pedig JSON formátumban küldi vissza a válaszokat.

**Miért ezeket használjuk?**  
Ez a modern, **„fej nélküli” (headless)** architektúra rendkívül rugalmas.  
Lehetővé teszi a frontend és backend komponensek független fejlesztését, tesztelését és skálázását.  
Ha a jövőben például egy mobilalkalmazást is szeretnénk a portálhoz, az is csatlakozhatna ugyanerre a REST API-ra, anélkül, hogy a backend logikán változtatni kellene.

# 11. Tesztterv

## Tesztelés célja
A tesztelés során ellenőrizzük, hogy a Viccportál minden funkciója a specifikációban meghatározott módon működik-e.  
A vizsgálat kiterjed a különálló komponensekre (backend, adatbázis, kliensoldali megjelenítés), ezek integrációjára, valamint a felhasználói élményre különböző környezetekben.  
A cél, hogy a rendszer stabil, biztonságos és könnyen használható legyen.  

---

## Tesztelési szintek

### Egységtesztelés (Unit test)
- A fejlesztés közben minden olyan metódushoz és osztályhoz készülnek tesztesetek, ahol kritikus a helyes működés.  
- Példák: jelszó-ellenőrzés, adatbázis-lekérdezések, bejelentkezési folyamat.  
- Cél: magas kódlefedettség, hibák korai kiszűrése.  

### Integrációs tesztelés
- Ellenőrzi, hogy a különböző modulok összekapcsolva is helyesen működnek-e.  
- Példák:  
  - A regisztrációs űrlap adatainak mentése bekerül-e az adatbázisba.  
  - Egy értékelés leadása helyesen frissíti-e a vicc átlagpontszámát.  

### Rendszertesztelés
- A teljes portál működésének átfogó vizsgálata.  
- Ellenőrzi, hogy a funkcionális specifikációban szereplő összes funkció elérhető és hibamentes.  

### Alfa teszt
- Belső tesztelési fázis, amelyet a fejlesztőcsapat végez.  
- Tesztkörnyezetek:  
  - Böngészők: Chrome, Firefox, Safari, Opera  
  - Mobil: Android 8.0+, iOS 13+  

### Béta teszt
- Külső felhasználókkal zajlik.  
- A visszajelzések alapján derülnek ki a használhatósági hibák és a teljesítményproblémák.  
- Tesztidő: 1 hét (szükség esetén meghosszabbítható).  

---

## Tesztelendő fő funkciók

### Felhasználói kezelés
- Regisztráció: új fiók létrehozása, hibás adatok kezelése.  
- Bejelentkezés: helyes adatokkal sikeres belépés, hibás adatoknál figyelmeztetés.  

### Tartalom kezelés
- Viccek feltöltése: bejelentkezett felhasználó új viccet tudjon hozzáadni.  
- Értékelés: minden felhasználó egy viccre egyszer szavazhat.  
- Kommentelés: hozzászólások írása, hibás input esetén hibaüzenet.  

### Böngészés és megjelenítés
- Viccek listázása és szűrése (legújabb, legnépszerűbb, legjobb értékelés).  
- Reszponzív működés különböző képernyőméreteken (1280x720, 1366x768, 1920x1080).  

### Admin funkciók
- Jelentett viccek áttekintése és kezelése.  
- Felhasználók tiltása.  
- Nem megfelelő tartalom törlése.  

---

## Tesztelési folyamat
1. **Fejlesztés közbeni tesztelés** – egység- és integrációs tesztek folyamatos futtatása.  
2. **Belső átvizsgálás (alfa teszt)** – a csapat tagjai kipróbálják a funkciókat több környezetben.  
3. **Külső próba (béta teszt)** – meghívott felhasználók visszajelzéseket adnak a használhatóságról.  
4. **Hibajavítás és újratesztelés** – a hibák kijavítása után újabb körben ellenőrizzük a rendszer stabilitását. 

![Teszt terv](./assets/tesztterv.png)

# 12. Telepítési terv

A rendszer egy modern webalkalmazás, amely egy szerveroldali (backend) és egy kliensoldali (frontend) komponensből áll. A telepítési folyamat ennek megfelelően két részre bontható: a végfelhasználók számára szükséges hozzáférésre és a szerver oldali komponensek üzembe helyezésére.

## Kliensoldali hozzáférés (Felhasználóknak)

A szoftver egy webes alkalmazás, így a felhasználóknak nem szükséges semmilyen programot telepíteniük a saját eszközeikre. A portál használatához csupán egy internetkapcsolatra és egy modern böngészőprogramra van szükség. A kliensek közvetlenül az interneten keresztül csatlakoznak a webszerverre.

### Támogatott böngészők:
* Google Chrome (legfrissebb verzió)
* Mozilla Firefox (legfrissebb verzió)
* Safari (legfrissebb verzió)
* Microsoft Edge (legfrissebb verzió)

---

## Szerveroldali telepítés (Üzemeltetőknek)

A szerveroldali komponensek telepítése magában foglalja a backend alkalmazás, a frontend fájlok és az adatbázis beállítását egy webszerveren.

### Backend (Flask API)

1.  **Környezet előkészítése:** Győződjön meg róla, hogy a szerveren telepítve van a megfelelő Python verzió.
2.  **Forráskód letöltése:** Klónozza a projekt backend repositoryját a szerverre.
3.  **Függőségek telepítése:** Hozzon létre egy virtuális környezetet, majd telepítse a szükséges Python csomagokat 
4.  **Konfiguráció:** Állítsa be a környezeti változókat, például az adatbázis elérési útját és a titkosítási kulcsokat.
5.  **Futtatás:** Indítsa el a Flask alkalmazást egy production-ready WSGI szerverrel (pl. Gunicorn vagy uWSGI), amelyet egy reverse proxy (pl. Nginx) mögé helyez.

### Frontend (React alkalmazás)

1.  **Környezet előkészítése:** Győződjön meg róla, hogy a build folyamathoz szükséges Node.js és npm (vagy yarn) telepítve van.
2.  **Függőségek telepítése:** A frontend projekt mappájában futtassa az `npm install` parancsot.
3.  **Production build készítése:** Futtassa az `npm run build` parancsot. Ez létrehoz egy `build` mappát, amely a statikus, optimalizált HTML, CSS és JavaScript fájlokat tartalmazza.
4.  **Kiszolgálás:** Másolja a `build` mappa tartalmát a webszerver (pl. Nginx) által kiszolgált gyökérkönyvtárba. A webszervert úgy kell konfigurálni, hogy a beérkező kéréseket ezekre a statikus fájlokra irányítsa.

### Adatbázis (SQL)

A projekt alapértelmezetten SQLite adatbázist használ, ami egy szerver nélküli, fájlalapú megoldás. Ebben az esetben nincs szükség külön adatbázis-szerver telepítésére. A Flask alkalmazás automatikusan létrehozza az adatbázisfájlt az első indításkor. Biztosítani kell, hogy az alkalmazásnak legyen írási joga a megadott könyvtárban.

![Telepítési terv](./assets/telepitesi_terv.png)

# 13. Karbantartási terv

## Cél
A karbantarthatósági terv célja, hogy biztosítsa a Viccportál hosszú távú működését, egyszerű frissíthetőségét, hibajavítását és a folyamatos fejlesztést, minimalizálva a rendszer leállásának kockázatát.

---

## Karbantartás típusai

### 1. Funkcionális karbantartás
- **Leírás**: Új funkciók hozzáadása, meglévő funkciók bővítése vagy módosítása.  
- **Eljárás**:
  - Új funkció fejlesztése külön branch-en (`feature/új_funkció`).
  - Unit tesztek írása az új funkciókhoz.
  - Kód review és integráció fő branch-be (pl. `main`).
  - Staging környezetben tesztelés, majd éles telepítés.

### 2. Hibajavító karbantartás
- **Leírás**: A felmerülő hibák javítása a backend vagy frontend oldalán.  
- **Eljárás**:
  - Hibajegy (issue) rögzítése GitHub-on.
  - Javítás külön branch-en (`bugfix/hibaleiras`).
  - Tesztelés unit és integrációs tesztekkel.
  - Merge a fő branch-be, staging tesztelés után élesítés.

### 3. Biztonsági karbantartás
- **Leírás**: Biztonsági rések javítása, frissítések alkalmazása.  
- **Eljárás**:
  - Backend és frontend függőségek rendszeres frissítése.
  - Adatbázis szoftver és szerver operációs rendszer frissítése.
  - Titkos kulcsok, jelszavak és környezeti változók rendszeres ellenőrzése.
  - GDPR és adatvédelmi előírások folyamatos követése.

### 4. Adatkarbantartás
- **Leírás**: Adatbázis optimalizálása, mentések készítése, archiválás.  
- **Eljárás**:
  - Napi/hetente automatikus adatbázis mentés.
  - Feltöltött tartalmak (pl. képek, profilképek) mentése.
  - Régi, inaktív tartalmak archiválása a rendszer teljesítményének javítása érdekében.

---

## Kódminőség biztosítása

- **Dokumentáció**:
  - Minden funkcióhoz részletes docstring.
  - API végpontok dokumentálása (pl. Swagger vagy Postman).
- **Kód review**:
  - Pull requestek ellenőrzése legalább egy másik fejlesztő által.
- **Tesztelés**:
  - Unit tesztek minden backend metódushoz.
  - Integrációs tesztek frontend-backend kommunikációhoz.
  - Automatikus CI/CD pipeline használata (pl. GitHub Actions).

---

## Verziókezelés

- **Git használata** a forráskód nyomon követésére.
- Minden csapattagnak külön branch. Szerepkörök előre eggyeztetése.
- Verzió címkézés minden éles release-nél (pl. v1.0.0).

---

## Monitoring és hibakövetés

- **Logolás**:
  - Flask backend logok naplózása.
  - Frontend hibák rögzítése (pl. Sentry).
- **Értesítések**:
  - Kritikus hibák és biztonsági események emailben adminnak.
- **Rendszeres ellenőrzés**:
  - Teljesítmény és terhelés monitoring (pl. CPU, memória, válaszidő).
  - Kliensoldali hibák figyelése.

---

## Karbantartási ütemterv

| Típus | Gyakoriság | Feladat |
|-------|------------|---------|
| Funkcionális | Igény szerint | Új funkciók implementálása, tesztelése |
| Hibajavítás | Hiba esetén | Hiba felderítése, javítás, tesztelés |
| Biztonsági | Havonta | Függőségfrissítések, rendszer- és adatvédelmi ellenőrzés |
| Adatkarbantartás | Hetente | Adatbázis mentés, archiválás, optimalizálás |

![Karbantartási terv](./assets/karbantartasi_terv.png)
