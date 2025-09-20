# Rendszerterv

# 1. A rendszer célja

# 2. Projektterv

# 3. Üzleti folyamatok modellje

![Üzleti folyamatok modellje](./assets/uzleti_folyamatok_modellje.png)

# 4. Követelmények

# 5. Funkcionális terv

# 6. Fizikai környezet

# 7. Absztrakt domain modell

# 8. Architekturális terv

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

# 11. Tesztterv

# 12. Telepítési terv

# 13. Karbantartási terv
