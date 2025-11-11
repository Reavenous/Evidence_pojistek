# REST API - Evidence pojistek (NestJS Projekt)

Jednoduché REST API v **NestJS** pro správu pojistek a pojistných událostí. API umožňuje základní CRUD operace (Create, Read, Update, Delete) a jednoduché vyhledávání.

##  Technologie

* **Framework**: [NestJS](https://nestjs.com/) (postavené na Node.js)
* **Databáze**: SQLite (pro jednoduchost, pomocí TypeORM)
* **ORM**: [TypeORM](https://typeorm.io/)
* **API Dokumentace**: [Swagger (OpenAPI)](https://swagger.io/)
* **Jazyk**: TypeScript

---

##  Požadavky na software

Pro spuštění aplikace lokálně je potřeba mít nainstalováno:

* [Node.js](https://nodejs.org/) (doporučená verze 18 nebo vyšší)
* [npm](https://www.npmjs.com/) (obvykle součástí Node.js)
* [Git](https://git-scm.com/)

---

##  Lokální spuštění

1.  **Klonování repozitáře**
    ```bash
    git clone [https://github.com/VASE_JMENO/NAZEV_REPOZITARE.git](https://github.com/VASE_JMENO/NAZEV_REPOZITARE.git)
    cd NAZEV_REPOZITARE
    ```

2.  **Instalace závislostí**
    ```bash
    npm install
    ```

3.  **Nastavení databáze (TypeORM)**
    Projekt je nakonfigurován pro použití **SQLite**. Databáze se automaticky vytvoří v kořenovém adresáři projektu jako soubor `database.sqlite` při prvním spuštění.

4.  **Spuštění aplikace (vývojový režim)**
    Aplikace se spustí v "watch" režimu, takže se automaticky restartuje při každé změně v kódu.
    ```bash
    npm run start:dev
    ```

5.  **Aplikace běží!**
    * Server běží na: `http://localhost:3000`
    * Swagger API dokumentace je dostupná na: `http://localhost:3000/api`

---

##  API Dokumentace (Swagger)

Veškeré API endpointy jsou automaticky dokumentovány pomocí **Swaggeru**.

Po spuštění aplikace (viz výše) otevřete v prohlížeči následující URL pro zobrazení interaktivní dokumentace, kde můžete rovnou testovat všechny endpointy:

### [http://localhost:3000/api](http://localhost:3000/api)


---

## 📦 Datové modely (TypeORM Entities)

Datové modely byly rozšířeny o další atributy pro realističtější použití.

### Pojistka (`pojistka.entity.ts`)

Obsahuje informace o sjednané pojistce a pojistníkovi.

* `id`: Unikátní identifikátor
* `cislo_pojistky`: Veřejné číslo smlouvy (unikátní)
* `typ`: Typ pojištění (auto, dům, život, ...)
* `pojistnik_jmeno`: Jméno pojistníka
* `pojistnik_prijmeni`: Příjmení pojistníka
* `pojistnik_email`: Kontaktní email
* `pojistnik_rc`: Rodné číslo nebo IČO
* `pojistnik_adresa`: Plná adresa pojistníka
* `predmet`: Co je pojištěno (např. "Škoda Octavia, RZ: 4A2 8899")
* `datum_od`: Začátek platnosti
* `datum_do`: Konec platnosti
* `castka`: Pojistná částka (limit plnění)
* `spoluucast`: Výše spoluúčasti v % nebo fixní částka
* `frekvence_platby`: 'mesicni', 'ctvrtletni', 'rocni'
* `stav`: 'aktivni', 'ukončena', 'nezaplacena'
* `created_at`: Datum vytvoření záznamu
* `updated_at`: Datum poslední úpravy

### Pojistná událost (`udalost.entity.ts`)

Záznam o nahlášené škodné události vztažené k existující pojistce.

* `id`: Unikátní identifikátor
* `cislo_udalosti`: Veřejné číslo události (unikátní)
* `pojistka`: Vazba na pojistku (Foreign Key)
* `popis`: Detailní popis, co se stalo
* `datum_vzniku`: Kdy událost nastala
* `datum_nahlaseni`: Kdy byla událost nahlášena (často se liší)
* `misto`: Místo vzniku události
* `odhad_skoda`: Odhadovaná výše škody (hlášená klientem)
* `vyplacena_castka`: Finální částka vyplacená pojišťovnou
* `likvidator_id`: ID přiřazeného likvidátora (interní)
* `stav`: 'nahlaseno', 'v reseni', 'vyrizeno', 'zamitnuto'
* `created_at`: Datum vytvoření záznamu
* `updated_at`: Datum poslední úpravy