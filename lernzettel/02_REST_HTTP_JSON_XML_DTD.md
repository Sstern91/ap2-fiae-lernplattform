# Lernzettel 02 – REST-API, HTTP, JSON, XML & DTD (+ Dok.-1-Ergänzungen)
**Katalog-Bezug:** Dok. 2 `03.03`, `04.20`, `04.21` (Schnittstellen & Datenaustausch) + Dok. 1 `01.02` (CRM), `01.03` (Video), `02.03` (Datentypen)  
**Prüfungsrelevanz:** 🔥 **Sehr hoch** (Sommer 2024: 25 P. REST/HTTP/JSON; Winter 2023/24: 14 P. JSON; Winter 2022/23: 13 P. XML/DTD!)

---

## 1. REST-API & HTTP (Sommer 2024 – 14 Punkte!)

### Grundprinzipien von REST (*Representational State Transfer*)
1. **Ressourcenorientiert:** Jede Ressource (z. B. Kunde, Bestellung) ist eindeutig über eine **URI/URL** adressierbar (z. B. `https://api.firma.de/kunden/42`).
2. **Zustandslosigkeit (*Stateless*):** Jeder Request enthält alle nötigen Informationen (z. B. Auth-Token). Der Server speichert **keinen** Client-Zustand zwischen zwei Anfragen → leicht skalierbar.
3. **Client-Server-Trennung (lose Kopplung):** Client und Server tauschen nur Daten (meist JSON) aus und sind unabhängig voneinander entwickelbar.
4. **Einheitliche Schnittstelle:** Standardisierte Nutzung von **HTTP-Methoden** & **Statuscodes**.

### CRUD ↔ HTTP-Methoden *(klassische IHK-Tabelle!)*

| CRUD | Bedeutung | HTTP-Methode | Idempotent?* | Beispiel-URL |
| :--- | :--- | :--- | :---: | :--- |
| **C**reate | Ressource neu anlegen | **`POST`** (oder `PUT`) | Nein (`POST`) | `POST /kunden` |
| **R**ead | Ressource auslesen | **`GET`** | Ja | `GET /kunden/42` |
| **U**pdate | Ressource ändern | **`PUT`** (komplett ersetzen) / **`PATCH`** (teilweise ändern) | Ja (`PUT`) | `PUT /kunden/42` |
| **D**elete | Ressource löschen | **`DELETE`** | Ja | `DELETE /kunden/42` |

*\*Idempotent = Mehrfaches Ausführen derselben Anfrage erzeugt denselben Endzustand auf dem Server.*

### Aufbau eines HTTP-Requests *(Prüfung Sommer 2024!)*
1. **Request-Line:** Methode + Endpoint-URL (+ Query-Parameter wie `?city=Koeln` + HTTP-Version).
2. **HTTP-Header:** Metainformationen als Key-Value-Paare:
   - `Content-Type: application/json` → Format der gesendeten Daten im Body
   - `Accept: application/json` → gewünschtes Antwortformat
   - `Authorization: Bearer <Token>` oder `Basic <Base64>` → Authentifizierung
3. **HTTP-Body (Payload):** Eigentliche Nutzdaten (z. B. JSON bei `POST`/`PUT`/`PATCH`; bei `GET` leer).

### HTTP-Statuscodes
- **`2xx` – Erfolg:** `200 OK`, `201 Created` (nach `POST`), `204 No Content` (z. B. nach `DELETE`).
- **`3xx` – Weiterleitung:** `301 Moved Permanently`, `304 Not Modified` (Caching).
- **`4xx` – Clientfehler** *(Anfrage fehlerhaft/unzulässig)*:
  - `400 Bad Request` (ungültige Syntax/Daten)
  - `401 Unauthorized` (**nicht authentifiziert** – Login/Token fehlt!)
  - `403 Forbidden` (authentifiziert, aber **keine Berechtigung / Autorisierung**!)
  - `404 Not Found` (Ressource existiert nicht)
  - `409 Conflict` (z. B. doppelte E-Mail)
- **`5xx` – Serverfehler:** `500 Internal Server Error`, `503 Service Unavailable`.

### REST vs. SOAP (`04.21`)

| Kriterium | REST | SOAP (*Simple Object Access Protocol*) |
| :--- | :--- | :--- |
| **Art** | Architekturstil | Festes Protokoll |
| **Datenformat** | Meist **JSON** (auch XML, Text) | Ausschließlich **XML** |
| **Vertrag / Beschreibung** | Optional (OpenAPI / Swagger) | Streng definiert über **WSDL** |
| **Overhead / Performance** | Gering, leichtgewichtig, sehr schnell | Höherer Overhead durch XML-Envelope |
| **Sicherheit / Transaktionen** | Über HTTPS/TLS, OAuth/JWT | Eingebaute Standards (**WS-Security**, WS-AtomicTransaction) |
| **Typischer Einsatz** | Web-/Mobile-APIs, Microservices | Enterprise-Systeme, Banken, Legacy-Schnittstellen |

---

## 2. Datenaustauschformate: JSON, CSV & XML

### JSON (*JavaScript Object Notation*)
- **Datentypen:** String (`"Text"` – immer doppelte Anführungszeichen!), Number (`42`, `3.14`), Boolean (`true`/`false`), `null`, Objekt (`{ ... }`), Array (`[ ... ]`).
- **IHK-Typische Aufgabe (Winter 2023/24 – Dokumentendatenbank / NoSQL):**
  - **Referencing (normalisiert, 2 Collections):** Objekt speichert Fremdschlüssel-ID (z. B. `"weingut_id": 1`). Gut bei häufigen Änderungen oder n:m-Beziehungen.
  - **Embedding (eingebettet, 1 Collection):** Unterobjekte direkt als Array im Hauptdokument (`"verkaufsstellen": [ { "strasse": "...", "ort": "..." } ]`). Gut für schnelle Lesezugriffe (keine Joins nötig!), Risiko von Redundanzen.
- **Typische Syntaxfehler in JSON:** Einfache Anführungszeichen `'...'`, fehlende Anführungszeichen um Keys, abschließendes Komma nach dem letzten Element (*Trailing Comma*), Kommentare (`//` ist in Standard-JSON verboten!).

### CSV (*Comma-Separated Values*)
- Tabellarische Textdatei: 1 Zeile = 1 Datensatz; Spalten durch Trennzeichen (`,`, `;` im deutschen Excel, oder Tab).
- **Wichtige Stolperfallen:**
  - Zeichenkodierung (**UTF-8** wegen Umlauten `ä/ö/ü/ß`).
  - Enthält ein Wert das Trennzeichen oder Zeilenumbrüche → Wert in `"..."` einschließen (*Quoting*); Anführungszeichen im Wert verdoppeln (`""`).
  - Keine Datentypen & keine Hierarchien (im Gegensatz zu JSON/XML).

---

## 3. XML & DTD *(Prüfung Winter 2022/23 – 13 Punkte!)*

### Wohlgeformt (*well-formed*) vs. Gültig (*valid*) – Pflicht-Unterscheidung!
1. **Wohlgeformt (*well-formed*):** Hält die **allgemeinen XML-Syntaxregeln** ein:
   - Genau **ein Wurzelelement** (*Root-Element*).
   - Jedes öffnende Tag hat ein passendes schließendes Tag (bzw. leer `<tag/>`).
   - **Case-Sensitive** (`<Name>` ≠ `<name>`).
   - **Korrekte Verschachtelung** (`<a><b></b></a>`, niemals `<a><b></a></b>`).
   - Attributwerte stehen immer in Anführungszeichen (`id="1"`).
   - Sonderzeichen im Text maskiert (`&lt;`, `&gt;`, `&amp;`).
2. **Gültig (*valid*):** Ist **wohlgeformt UND** entspricht zusätzlich einer definierten Strukturvorschrift (**DTD** oder **XML Schema / XSD**).

### DTD-Syntax (*Document Type Definition*) lesen & Fehler finden
```xml
<!DOCTYPE bestellung [
  <!ELEMENT bestellung (kunde, position+)>
  <!ELEMENT kunde (#PCDATA)>
  <!ELEMENT position (artikel, menge?)>
  <!ELEMENT artikel (#PCDATA)>
  <!ELEMENT menge (#PCDATA)>
  <!ATTLIST bestellung
    nr ID #REQUIRED
    waehrung CDATA "EUR"
    rabatt CDATA #IMPLIED>
]>
```
- **Häufigkeitsoperatoren (Kardinalitäten):**
  - *kein Zeichen* → genau **1-mal**
  - `?` → **0 oder 1-mal** (optional)
  - `*` → **0 bis n-mal**
  - `+` → **1 bis n-mal** (mindestens einmal!)
- **Reihenfolge & Auswahl:**
  - `(a, b)` → **exakte Reihenfolge** (`a` dann `b`)!
  - `(a | b)` → **entweder** `a` **oder** `b`.
- **Element-Inhalte:** `#PCDATA` (Zeichendaten/Text), `EMPTY` (leeres Element).
- **Attribute (`<!ATTLIST>`):**
  - `#REQUIRED` → Pflichtattribut (fehlt es → nicht gültig!)
  - `#IMPLIED` → optionales Attribut
  - `#FIXED "wert"` → fester unveränderlicher Wert
  - `"EUR"` → Standardwert (Default)
  - Typ `ID` → muss im Dokument **eindeutig** sein und darf **nicht mit einer Ziffer beginnen**!

> **IHK-Checkliste für XML/DTD-Fehlersuche (wie Winter 2022/23):**
> 1. Erst **Wohlgeformtheit** prüfen: Root-Element? Groß-/Kleinschreibung? Tags geschlossen & richtig verschachtelt? Anführungszeichen bei Attributen?
> 2. Dann **Gültigkeit gegen DTD** prüfen: Element-Reihenfolge `(a,b)` eingehalten? Pflichtelemente (`+`/ohne Zeichen) vorhanden? `#REQUIRED`-Attribute da? Wertebereich/Eindeutigkeit von `ID` eingehalten?

---

## 4. Mini-Ergänzungen zu Dokument 1 (`01.02`, `01.03`, `02.03`)

- **CRM (*Customer Relationship Management*, `01.02`):** Systematische Verwaltung und Pflege aller Kundenbeziehungen und -kontakte (Stammdaten, Kaufhistorie, Support-Tickets, Marketing) → Ziel: höhere Kundenzufriedenheit, Kundenbindung, Cross-/Up-Selling und effizientere Vertriebs-/Supportprozesse *(Datenschutz/DSGVO beachten!)*.
- **Video-Dateigröße berechnen (`01.03`):**
  $$\text{Dateigröße (unkomprimiert)} = \text{Breite} \times \text{Höhe} \times \text{Farbtiefe (Bit)} \times \text{FPS} \times \text{Dauer (Sek.)}$$
  *(Danach $\div 8$ für Byte, $\div 1024^n$ für KiB/MiB/GiB bzw. $\div 1000^n$ für KB/MB/GB. Container z. B. MP4/MKV, Codecs z. B. H.264/H.265/AV1 für verlustbehaftete Kompression.)*
- **Weitere SQL-Datentypen (`02.03`):** `BOOLEAN` (`TRUE`/`FALSE`), `DATE` (`YYYY-MM-DD`), `TIME`, `DATETIME`/`TIMESTAMP`, **Geokoordinaten** (z. B. `POINT` / `GEOMETRY` oder zwei `DECIMAL(9,6)`-Spalten für `latitude`/`longitude`).
