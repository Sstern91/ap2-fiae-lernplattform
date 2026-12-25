# Lernzettel 01 – Kryptografie, TLS, Zertifikate, OAuth & Archivierung
**Katalog-Bezug:** Dok. 2 `05.01` (Datenschutz & Datensicherheit), `01.05` (HTTPS/TLS) sowie Ergänzung Dok. 1 `04.03` & `04.06`  
**Prüfungsrelevanz:** 🔥 **Sehr hoch** (kam in 4 von 6 AO2020-Altklausuren mit 8–20 Punkten dran!)

---

## 1. Verschlüsselungsverfahren (Schutzziel: Vertraulichkeit)

| Verfahren | Funktionsweise | Vorteile | Nachteile | Beispiele |
| :--- | :--- | :--- | :--- | :--- |
| **Symmetrisch** | Sender & Empfänger nutzen **denselben geheimen Schlüssel** (Pre-Shared Key) zum Ver- und Entschlüsseln. | **Sehr schnell**, geringer Rechenaufwand → ideal für große Datenmengen & schwache Hardware (z. B. IoT-Sensoren). | **Schlüsselaustauschproblem** (wie kommt der Schlüssel sicher zum Empfänger?); viele Schlüssel bei vielen Partnern: $n \cdot (n - 1) / 2$. | **AES** (128/256 Bit), ChaCha20 |
| **Asymmetrisch** | Jeder hat ein **Schlüsselpaar**: **Public Key** (öffentlich) + **Private Key** (geheim). Ver- und Entschlüsseln mit unterschiedlichen Schlüsseln. | Kein geheimer Schlüsselaustausch nötig; ermöglicht **digitale Signaturen**. | **Sehr langsam** (hoher Rechenaufwand), ungeeignet für große Datenmengen. | **RSA**, ECC (Elliptic Curve) |
| **Hybrid** *(Standard in der Praxis, z. B. TLS/HTTPS)* | 1. Zufälligen **Session Key** (symmetrisch) erzeugen.<br>2. Session Key mit dem **Public Key des Empfängers** asymmetrisch verschlüsseln & senden.<br>3. Nutzdaten schnell **symmetrisch** mit dem Session Key verschlüsseln. | Vereint die Vorteile beider Verfahren: **sicherer Schlüsselaustausch + hohe Geschwindigkeit**. | Komplexere Implementierung (PKI/Zertifikate nötig). | **TLS/HTTPS**, PGP/GPG, SSH |

> **IHK-Merkregel (Schlüssel-Falle bei asymmetrischer Krypto!):**
> - **Verschlüsseln (Vertraulichkeit):** Mit dem **Public Key des Empfängers** verschlüsseln → nur der Empfänger kann mit seinem **Private Key** entschlüsseln.
> - **Signieren (Authentizität & Integrität):** Mit dem **Private Key des Absenders** signieren → jeder kann mit dem **Public Key des Absenders** prüfen.

---

## 2. Hashing (Schutzziel: Integrität – KEINE Verschlüsselung!)

- **Prinzip:** Einwegfunktion (*One-Way*) – erzeugt aus beliebig langen Eingabedaten einen **Fingerabdruck (Hashwert)** fester Länge (z. B. **SHA-256** → 256 Bit).
- **Eigenschaften:**
  - **Nicht umkehrbar** (aus dem Hash lässt sich der Klartext nicht zurückrechnen).
  - **Kollisionsresistent** (zwei verschiedene Eingaben erzeugen praktisch nie denselben Hash).
  - **Lawineneffekt:** 1 Bit Änderung im Input verändert den gesamten Hash komplett.
- **Typische Einsatzfälle in der Prüfung:**
  1. **Integritätsprüfung (z. B. Sensor-/Messdaten, Downloads):** Wenn *Integrität* wichtiger ist als *Vertraulichkeit*, spart ein Hash/HMAC deutlich Rechenleistung gegenüber Verschlüsselung *(Prüfung Sommer 2023!)*.
  2. **Passwortspeicherung:** Passwörter **niemals im Klartext** und **nicht nur einfach gehasht** speichern → **Hash + Salt** (zufälliger String pro Benutzer, verhindert Rainbow-Table-Angriffe & identische Hashes bei gleichen Passwörtern) + langsamer Algorithmus (**Argon2, bcrypt, PBKDF2**).
- **Veraltete Hash-Algorithmen (nicht mehr sicher!):** MD5, SHA-1.

---

## 3. Digitale Signatur, Zertifikate & PKI (CA)

### Ablauf der digitalen Signatur
1. **Absender:** Berechnet Hashwert der Nachricht/Datei → verschlüsselt den **Hashwert** mit seinem eigenen **Private Key** (= **Signatur**) → sendet Nachricht + Signatur.
2. **Empfänger:**
   - Berechnet selbst den Hashwert der empfangenen Nachricht (`Hash A`).
   - Entschlüsselt die Signatur mit dem **Public Key des Absenders** (`Hash B`).
   - Vergleicht `Hash A == Hash B` → bei Übereinstimmung garantiert das:
     - **Integrität:** Nachricht wurde unterwegs nicht verändert.
     - **Authentizität:** Nachricht stammt wirklich vom Inhaber des Private Keys.
     - **Verbindlichkeit (Nichtabstreitbarkeit):** Absender kann nicht behaupten, sie nicht erstellt zu haben.

### Zertifikate & Certification Authority (CA / PKI)
- **Problem ohne Zertifikat:** Ein Angreifer könnte einen fremden Public Key unterschieben (*Man-in-the-Middle*).
- **Lösung – X.509-Zertifikat:** Eine vertrauenswürdige **Zertifizierungsstelle (CA)** prüft die Identität des Inhabers und **signiert** dessen Public Key + Metadaten (Inhaber/Domain, Gültigkeitszeitraum, ausstellende CA, Seriennummer) mit dem Private Key der CA.
- **Prüfung durch Client/Browser (Vertrauenskette):**
  1. Ist die Signatur der CA gültig (Prüfung über vorinstalliertes Root-CA-Zertifikat)?
  2. Ist das Zertifikat noch gültig (Datum)?
  3. Passt die Domain / der Inhaber?
  4. Wurde das Zertifikat widerrufen (**CRL** / **OCSP**)?
- **Code-Signierung** *(Prüfung Winter 2021/22)*: Software wird vor der Auslieferung signiert → Nutzer/OS erkennt Manipulationen (Malware) und kennt den echten Hersteller.
- **Lokale / interne CA** *(Prüfung Winter 2022/23)*: Unternehmen betreiben eigene CAs für interne Server/Clients → günstiger & volle Kontrolle, aber eigenes Root-Zertifikat muss auf allen Geräten verteilt und streng geschützt werden.

### TLS-Handshake (HTTPS) – kompakt in 4 Schritten
1. **ClientHello:** Client sendet unterstützte TLS-Versionen (aktuell **TLS 1.3**) & Cipher Suites.
2. **ServerHello + Zertifikat:** Server wählt Cipher Suite und schickt sein **Zertifikat** (mit Public Key).
3. **Prüfung & Schlüsselaustausch:** Client prüft Zertifikat bei der CA; beide vereinbaren (asymmetrisch / Diffie-Hellman) einen gemeinsamen **symmetrischen Session Key**.
4. **Verschlüsselte Kommunikation:** Ab jetzt laufen alle HTTP-Daten schnell und symmetrisch verschlüsselt über diesen Session Key.

---

## 4. Authentifizierung, Autorisierung, 2FA & OAuth 2.0

- **Authentifizierung (*Wer bist du?*):** Identitätsnachweis (z. B. Login mit Passwort, Zertifikat, Fingerabdruck).
- **Autorisierung (*Was darfst du?*):** Rechteprüfung nach erfolgreicher Authentifizierung (z. B. RBAC – Rollenbasierte Zugriffskontrolle, Least-Privilege-Prinzip).
- **2FA / MFA (Mehr-Faktor-Authentifizierung):** Kombination aus mind. **2 unterschiedlichen Kategorien**:
  1. **Wissen** (Passwort, PIN)
  2. **Besitz** (Smartphone-App/TOTP, Hardware-Token, Smartcard, SMS-Code)
  3. **Inhärenz / Biometrie** (Fingerabdruck, Gesichtserkennung)
  - *IHK-Fallbeispiel (Sommer 2024):* Ein Passwort-Reset-Link allein per E-Mail ist unsicher, falls das E-Mail-Konto kompromittiert ist → **2. unabhängigen Kanal** (z. B. SMS-TAN oder Authenticator-App) verlangen!

### Zentraler Identity Provider (IdP) / Single Sign-On (SSO) *(Winter 2022/23)*
- **Vorteile:** Nur ein Login für alle Anwendungen, zentrale Rechtevergabe/-entzug (z. B. bei Mitarbeiter-Austritt), einheitliche Passwort-/MFA-Richtlinien, weniger Passwort-Zettelwirtschaft.
- **Nachteile / Risiken:** **Single Point of Failure** (fällt IdP aus, geht nichts mehr → Redundanz nötig), sehr attraktives Angriffsziel (kompromittierter Account öffnet alle Systeme).

### OAuth 2.0 – Authorization Code Flow *(Prüfung Sommer 2022!)*
Ziel: Eine **Client-App** darf auf geschützte Ressourcen eines Nutzers (**Resource Server**) zugreifen, **ohne** das Passwort des Nutzers zu kennen!
1. **User → Client:** Nutzer will Funktion nutzen, die Zugriff auf Daten beim Resource Server braucht.
2. **Client → Authorization Server (Redirect):** Browser wird zum Login-Server weitergeleitet.
3. **User ↔ Authorization Server:** Nutzer loggt sich dort ein und stimmt den Berechtigungen (*Scopes*) zu.
4. **Authorization Server → Client:** Sendet kurzlebigen **Authorization Code** zurück.
5. **Client → Authorization Server (Backend):** Tauscht `Authorization Code` + `Client Secret` gegen ein **Access Token** (oft als **JWT** – JSON Web Token, ggf. + Refresh Token).
6. **Client → Resource Server:** Sendet API-Request mit `Authorization: Bearer <Access Token>` → erhält Daten.

---

## 5. Revisionssichere Archivierung (HGB / AO / GoBD)

- **Unterschied Backup vs. Archiv:**
  - **Backup:** Kurz-/mittelfristige Kopie zur **Wiederherstellung** nach Ausfall/Datenverlust (wird regelmäßig überschrieben).
  - **Archiv:** Langfristige, **unveränderbare** Aufbewahrung von Geschäftsdokumenten aufgrund **gesetzlicher Pflichten**.
- **Anforderungen an revisionssichere Archivierung (GoBD):**
  - Vollständigkeit, Richtigkeit, **Unveränderbarkeit** (z. B. WORM-Medien, Hash-Verkettung, Zeitstempel, Protokollierung), Ordnung/Wiederauffindbarkeit, Einhaltung der Aufbewahrungsfristen, Maschinelle Auswertbarkeit & Zugriffsschutz.
- **Gesetzliche Aufbewahrungsfristen (§ 257 HGB, § 147 AO):**
  - **10 Jahre:** Handelsbücher, Inventare, Eröffnungsbilanzen, Jahresabschlüsse, Lageberichte, Verfahrensdokumentation.
  - **8 Jahre** *(seit 01.01.2025 durch Bürokratieentlastungsgesetz IV; vorher 10 Jahre)*: **Buchungsbelege / Rechnungen**.
  - **6 Jahre:** Empfangene und abgesandte **Handels- und Geschäftsbriefe** (auch E-Mails mit Geschäftsbezug!).
  - *Fristbeginn:* Immer mit Ablauf des Kalenderjahres, in dem das Dokument entstanden ist!

---

## 6. Kurz-Ergänzung zu Dok. 1 (`04.03` & `04.06`)

- **BSI IT-Grundschutzmodellierung (`04.03`):** Standardisiertes Vorgehen des BSI zum Aufbau eines ISMS (Informationssicherheits-Managementsystem):
  1. Strukturanalyse (Assets erfassen) → 2. Schutzbedarfsfeststellung (Normal / Hoch / Sehr hoch bzgl. CIA) → 3. Modellierung (passende Grundschutz-Bausteine auswählen) → 4. IT-Grundschutz-Check (Soll-Ist-Abgleich) → 5. Risikoanalyse (bei hohem/sehr hohem Bedarf).
- **Security by Design / Default:** Sicherheit von Anfang an in der Architektur mitdenken (z. B. Input-Validierung, Prepared Statements gegen SQLi, sichere Standardeinstellungen wie minimal nötige Rechte).
- **Wirksamkeit & Effizienz von TOM prüfen (`04.06`):**
  - **Log Management / SIEM:** Zentrale, manipulationsgeschützte Sammlung & Auswertung von Protokolldaten (Login-Versuche, Zugriffe, Fehler) zur Angriffserkennung und Beweissicherung *(Achtung: DSGVO – Logs enthalten personenbezogene Daten → Zweckbindung & Löschfristen!)*.
  - **Compliance Reports & Audits:** Regelmäßige Überprüfung und Nachweis, ob gesetzliche (DSGVO, GoBD) und betriebliche Sicherheitsvorgaben eingehalten und wirtschaftlich (Kosten vs. Risiko) umgesetzt werden.
