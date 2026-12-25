/* ==========================================================================
   AP2 FIAE IHK-Quiz & Prüfungssimulator (32 realistische Prüfungsfragen)
   type: 'single' (1 richtige Antwort) | 'multi' (mehrere richtige Antworten)
   ========================================================================== */

window.AP2_QUIZZES = [
  // ---- Dok 1: Recht, Medien, Debugging, UML ----
  {
    id: "q-01",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Ein Softwarehaus erstellt für ein Unternehmen eine individuell programmierte Lagerverwaltungs-Software gegen Festpreis. Welche Vertragsart nach BGB liegt vor?",
    options: [
      "Dienstvertrag (§ 611 BGB), da nur Programmierstunden geschuldet sind",
      "Werkvertrag (§ 631 BGB), da ein konkreter, mangelfreier Erfolg inkl. Abnahme geschuldet ist",
      "Kaufvertrag (§ 433 BGB), da Software immer wie eine Standardware gilt",
      "Mietvertrag (§ 535 BGB)"
    ],
    correct: [1],
    explanation: "Individualsoftware ist ein klassischer Werkvertrag (§ 631 BGB): Geschuldet ist der funktionsfähige Erfolg; erst mit der Abnahme wird die Vergütung fällig und die Gewährleistungsfrist beginnt."
  },
  {
    id: "q-02",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Ein IT-Systemhaus liefert 10 Server an eine GmbH (B2B). Ein offensichtlicher Transportschaden wird erst nach 3 Wochen gemeldet. Welche Regelung greift?",
    options: [
      "Beweislastumkehr nach § 477 BGB (12 Monate)",
      "Unklarheitenregel nach § 305c BGB",
      "Kaufmännische Untersuchungs- und Rügepflicht nach § 377 HGB – Ware gilt als genehmigt",
      "Widerrufsrecht nach § 355 BGB (14 Tage)"
    ],
    correct: [2],
    explanation: "Beim beiderseitigen Handelskauf (B2B) müssen offene Mängel unverzüglich nach § 377 HGB gerügt werden – sonst verliert der Käufer seine Gewährleistungsrechte."
  },
  {
    id: "q-03",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Im UML-Anwendungsfalldiagramm kann ein Kunde beim Anwendungsfall 'Warenkorb bestellen' optional einen 'Gutschein einlösen'. Wie wird der Pfeil korrekt gezeichnet?",
    options: [
      "Durchgezogener Pfeil von 'Warenkorb bestellen' zu 'Gutschein einlösen'",
      "Gestrichelter Pfeil «include» von 'Warenkorb bestellen' zu 'Gutschein einlösen'",
      "Gestrichelter Pfeil «extend» von 'Gutschein einlösen' zu 'Warenkorb bestellen'",
      "Gestrichelter Pfeil «extend» von 'Warenkorb bestellen' zu 'Gutschein einlösen'"
    ],
    correct: [2],
    explanation: "«extend» ist optional und der gestrichelte Pfeil zeigt IMMER vom erweiternden Use-Case ('Gutschein einlösen') ZUM Basis-Use-Case ('Warenkorb bestellen')."
  },
  {
    id: "q-04",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Ein Eingabefeld akzeptiert ganze Zahlen von 1 bis 100 (einschließlich). Welche Werte decken die Grenzwertanalyse exakt ab?",
    options: [
      "1, 50, 100",
      "0, 1, 100, 101",
      "-100, 0, 50, 200",
      "1, 2, 99, 100"
    ],
    correct: [1],
    explanation: "Die Grenzwertanalyse prüft die exakten Bereichsgrenzen (1 und 100) sowie jeweils den ersten ungültigen Wert direkt daneben (0 und 101)."
  },
  {
    id: "q-05",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Welche Aussage zu Aggregation und Komposition im UML-Klassendiagramm ist richtig?",
    options: [
      "Komposition (gefüllte Raute ◆) bedeutet: Teile können ohne das Ganze weiterexistieren.",
      "Aggregation (leere Raute ◇) bedeutet: Wird das Ganze gelöscht, werden alle Teile zwingend mitgelöscht.",
      "Komposition (gefüllte Raute ◆) bedeutet: Starke Existenzabhängigkeit – wird das Ganze gelöscht, sterben auch die Teile.",
      "Beide werden mit einem leeren Dreieck △ dargestellt."
    ],
    correct: [2],
    explanation: "Komposition (◆) = starke Besitz-/Existenzabhängigkeit (z. B. Rechnung ◆— Position). Aggregation (◇) = schwache Zugehörigkeit (z. B. Verein ◇— Mitglied)."
  },
  {
    id: "q-06",
    topic: "dok1_recht_uml",
    type: "single",
    question: "Wie groß ist ein unkomprimiertes Bild mit 2.000 × 1.000 Pixeln bei 24 Bit Farbtiefe (in Dezimal-MB)?",
    options: [
      "48 MB",
      "6 MB",
      "24 MB",
      "3 MB"
    ],
    correct: [1],
    explanation: "2.000 × 1.000 = 2.000.000 Pixel × 24 Bit = 48.000.000 Bit ÷ 8 = 6.000.000 Byte = 6 MB (dezimal ÷ 1.000.000)."
  },

  // ---- Dok 1: DB, SQL, QM, Security ----
  {
    id: "q-07",
    topic: "dok1_db_qm_sec",
    type: "single",
    question: "In einer Tabelle 'Kunde' stehen die Spalten (KundenID [PK], Name, PLZ, Ort). Welche Normalform ist hier verletzt?",
    options: [
      "1. Normalform (nicht atomar)",
      "2. Normalform (teilfunktionale Abhängigkeit von zusammengesetztem PK)",
      "3. Normalform (transitive Abhängigkeit: KundenID → PLZ → Ort)",
      "Keine – die Tabelle ist in 3NF"
    ],
    correct: [2],
    explanation: "Ort hängt vom Nicht-Schlüsselattribut PLZ ab (KundenID → PLZ → Ort). Das ist eine transitive Abhängigkeit → verletzt die 3. Normalform!"
  },
  {
    id: "q-08",
    topic: "dok1_db_qm_sec",
    type: "single",
    question: "In einer Tabelle mit 5 Zeilen enthält die Spalte 'Rabatt' die Werte: 10, 20, NULL, NULL, 30. Welches Ergebnis liefert SELECT AVG(Rabatt) FROM ...?",
    options: [
      "12 (60 / 5)",
      "20 (60 / 3)",
      "NULL",
      "Syntaxfehler wegen NULL"
    ],
    correct: [1],
    explanation: "Aggregatfunktionen wie AVG() und COUNT(Spalte) ignorieren NULL-Werte! Deshalb rechnet SQL (10 + 20 + 30) / 3 = 20."
  },
  {
    id: "q-09",
    topic: "dok1_db_qm_sec",
    type: "single",
    question: "Im ER-Modell in Min-Max-Notation steht: Verlag (1,n) — veröffentlicht — (1,1) Buch. Was bedeutet das?",
    options: [
      "Ein Buch hat 1 bis n Verlage; ein Verlag hat genau 1 Buch.",
      "Ein Verlag veröffentlicht mindestens 1 bis beliebig viele Bücher; jedes Buch hat genau 1 Verlag.",
      "Ein Verlag darf auch 0 Bücher veröffentlichen.",
      "Es handelt sich um eine m:n-Beziehung."
    ],
    correct: [1],
    explanation: "Bei der Min-Max-Notation steht (min,max) direkt an der Entität, für die es gilt: Verlag nimmt (1,n)-mal teil, Buch nimmt (1,1)-mal teil."
  },
  {
    id: "q-10",
    topic: "dok1_db_qm_sec",
    type: "multi",
    question: "Welche der folgenden Aussagen zu SQL-Klauseln sind RICHTIG? (Mehrfachauswahl)",
    options: [
      "WHERE filtert Einzelzeilen vor der Gruppierung und erlaubt keine Aggregatfunktionen.",
      "HAVING filtert Gruppen nach GROUP BY und erlaubt Aggregatfunktionen wie COUNT(*) > 5.",
      "Auf NULL-Werte prüft man korrekt mit WHERE spalte = NULL.",
      "Jede nicht-aggregierte Spalte im SELECT muss im GROUP BY stehen."
    ],
    correct: [0, 1, 3],
    explanation: "WHERE filtert vor GROUP BY, HAVING filtert danach, und das GROUP-BY-Gesetz gilt strikt. Falsch ist nur '= NULL' – korrekt ist 'IS NULL'!"
  },
  {
    id: "q-11",
    topic: "dok1_db_qm_sec",
    type: "single",
    question: "Welche Maßnahme schützt im Backend-Code am wirksamsten gegen SQL-Injection?",
    options: [
      "Verwendung von HTTPS/TLS",
      "Prepared Statements (parametrisierte Abfragen)",
      "MD5-Hashing der Benutzernamen",
      "Erhöhung des Timeouts der Datenbank"
    ],
    correct: [1],
    explanation: "Prepared Statements trennen SQL-Befehlsstruktur und Benutzereingaben strikt – Eingaben werden niemals als ausführbarer SQL-Code interpretiert."
  },
  {
    id: "q-12",
    topic: "dok1_db_qm_sec",
    type: "single",
    question: "Wofür steht das 'A' in ACID bei relationalen Datenbanktransaktionen?",
    options: [
      "Availability – Das System ist permanent erreichbar.",
      "Atomicity – Eine Transaktion wird entweder vollständig oder gar nicht ausgeführt.",
      "Authentication – Jeder Nutzer muss sich anmelden.",
      "Archiving – Daten werden 10 Jahre unveränderbar gespeichert."
    ],
    correct: [1],
    explanation: "Atomicity (Unteilbarkeit/Abgeschlossenheit): Tritt in einer Transaktion ein Fehler auf, werden alle bisherigen Änderungen per ROLLBACK rückgängig gemacht."
  },

  // ---- Krypto, TLS, OAuth, Archivierung ----
  {
    id: "q-13",
    topic: "krypto_oauth",
    type: "single",
    question: "Alice möchte Bob eine vertrauliche Nachricht asymmetrisch verschlüsselt senden. Welchen Schlüssel verwendet Alice?",
    options: [
      "Alices eigenen Private Key",
      "Alices eigenen Public Key",
      "Bobs Public Key",
      "Bobs Private Key"
    ],
    correct: [2],
    explanation: "Zum Verschlüsseln (Vertraulichkeit) nutzt man den Public Key des Empfängers (Bob) – nur Bob kann dann mit seinem geheimen Private Key entschlüsseln."
  },
  {
    id: "q-14",
    topic: "krypto_oauth",
    type: "single",
    question: "Ein IoT-Sensor mit geringer Rechenleistung sendet nicht-geheime Temperaturwerte an einen Server. Es soll lediglich sichergestellt werden, dass niemand die Werte unterwegs manipuliert. Was ist am sinnvollsten (Sommer 2023)?",
    options: [
      "Asymmetrische RSA-Verschlüsselung jeder Messung",
      "Bildung eines kryptografischen Hashwerts / HMAC (Integrität mit geringem Rechenaufwand)",
      "Base64-Kodierung als Schutz gegen Manipulation",
      "Speicherung als BLOB"
    ],
    correct: [1],
    explanation: "Da Integrität (nicht Vertraulichkeit) im Vordergrund steht und wenig Rechenleistung vorhanden ist, ist ein Hash/HMAC deutlich effizienter als Verschlüsselung. Base64 bietet keinerlei Sicherheit!"
  },
  {
    id: "q-15",
    topic: "krypto_oauth",
    type: "single",
    question: "Wie funktioniert eine hybride Verschlüsselung (z. B. bei TLS/HTTPS)?",
    options: [
      "Die Nutzdaten werden asymmetrisch und der Schlüssel symmetrisch verschlüsselt.",
      "Ein zufälliger symmetrischer Session Key wird asymmetrisch ausgetauscht; die Nutzdaten werden anschließend schnell symmetrisch verschlüsselt.",
      "Alle Daten werden zweimal mit AES verschlüsselt.",
      "Es wird nur gehasht, nicht verschlüsselt."
    ],
    correct: [1],
    explanation: "Hybrid kombiniert die Vorteile beider Welten: sicherer asymmetrischer Schlüsselaustausch + hohe symmetrische Geschwindigkeit für die Nutzdaten."
  },
  {
    id: "q-16",
    topic: "krypto_oauth",
    type: "single",
    question: "Welche Kombination ist eine echte Zwei-Faktor-Authentifizierung (2FA)?",
    options: [
      "Passwort + persönliche Sicherheitsfrage (Mädchenname der Mutter)",
      "Passwort + 4-stellige PIN",
      "Passwort (Wissen) + Einmalcode aus Authenticator-App auf dem Smartphone (Besitz)",
      "Benutzername + E-Mail-Adresse"
    ],
    correct: [2],
    explanation: "Echte 2FA verlangt Faktoren aus zwei UNTERSCHIEDLICHEN Kategorien (Wissen, Besitz, Biometrie). Passwort + PIN oder Sicherheitsfrage sind beides 'Wissen'!"
  },
  {
    id: "q-17",
    topic: "krypto_oauth",
    type: "single",
    question: "Was ist der Kernvorteil von OAuth 2.0 (Authorization Code Flow)?",
    options: [
      "Die Client-App erhält Zugriff auf geschützte Ressourcen über ein Access Token, ohne jemals das Passwort des Nutzers zu erfahren.",
      "Es ersetzt TLS/HTTPS komplett.",
      "Es speichert Passwörter im Klartext im Browser-Cookie.",
      "Es verschlüsselt Festplatten auf Blockebene."
    ],
    correct: [0],
    explanation: "Beim OAuth 2.0 Authorization Code Flow loggt sich der Nutzer direkt beim Authorization Server ein; die Client-App erhält nur ein zeitlich & inhaltlich begrenztes Access Token."
  },
  {
    id: "q-18",
    topic: "krypto_oauth",
    type: "single",
    question: "Wie lange müssen Buchungsbelege / Rechnungen seit 01.01.2025 (BEG IV) nach HGB/AO revisionssicher archiviert werden?",
    options: [
      "3 Jahre",
      "6 Jahre",
      "8 Jahre",
      "15 Jahre"
    ],
    correct: [2],
    explanation: "Seit dem 01.01.2025 (Bürokratieentlastungsgesetz IV) beträgt die Frist für Buchungsbelege/Rechnungen 8 Jahre (vorher 10 Jahre). Handelsbriefe bleiben bei 6 Jahren, Jahresabschlüsse bei 10 Jahren."
  },

  // ---- REST, HTTP, JSON, XML & DTD ----
  {
    id: "q-19",
    topic: "rest_xml_json",
    type: "single",
    question: "Ein Client sendet einen gültigen Login-Token an eine REST-API, darf aber als normaler Nutzer keine Admin-Daten löschen. Welcher HTTP-Statuscode ist exakt richtig?",
    options: [
      "400 Bad Request",
      "401 Unauthorized",
      "403 Forbidden",
      "404 Not Found"
    ],
    correct: [2],
    explanation: "401 bedeutet 'nicht authentifiziert' (Login fehlt/ungültig). 403 Forbidden bedeutet: Nutzer ist authentifiziert, hat aber keine Berechtigung (Autorisierung)!"
  },
  {
    id: "q-20",
    topic: "rest_xml_json",
    type: "single",
    question: "Welcher Unterschied besteht bei einer REST-API zwischen PUT und PATCH?",
    options: [
      "PUT legt immer eine neue Ressource an, PATCH löscht sie.",
      "PUT ersetzt die gesamte Ressource vollständig, PATCH ändert nur einzelne Teilfelder.",
      "PATCH ist nur für XML erlaubt, PUT nur für JSON.",
      "Es gibt keinen Unterschied."
    ],
    correct: [1],
    explanation: "PUT ersetzt eine Ressource komplett (idempotent), während PATCH gezielt einzelne Attribute aktualisiert."
  },
  {
    id: "q-21",
    topic: "rest_xml_json",
    type: "single",
    question: "In einer DTD steht: <!ELEMENT bestellung (kunde, position+)> und <!ATTLIST bestellung nr ID #REQUIRED>. Welche Aussage ist FALSCH?",
    options: [
      "Eine Bestellung muss mindestens eine <position> enthalten.",
      "Das Element <kunde> muss vor <position> stehen.",
      "Das Attribut nr darf fehlen, wenn ein Standardwert genutzt wird.",
      "Das Attribut nr muss eindeutig sein und darf nicht mit einer Ziffer beginnen."
    ],
    correct: [2],
    explanation: "#REQUIRED macht das Attribut zwingend erforderlich – fehlt es, ist das XML-Dokument nicht gültig (invalid)!"
  },
  {
    id: "q-22",
    topic: "rest_xml_json",
    type: "single",
    question: "Ein XML-Dokument hat genau ein Wurzelelement und alle Tags sind korrekt verschachtelt und geschlossen, aber es fehlt ein in der DTD mit #REQUIRED markiertes Attribut. Wie ist der Status?",
    options: [
      "Weder wohlgeformt noch gültig",
      "Wohlgeformt (well-formed), aber NICHT gültig (invalid)",
      "Gültig (valid), aber nicht wohlgeformt",
      "Sowohl wohlgeformt als auch gültig"
    ],
    correct: [1],
    explanation: "Die allgemeinen XML-Syntaxregeln sind eingehalten → wohlgeformt. Da es gegen die DTD verstößt, ist es aber nicht gültig!"
  },
  {
    id: "q-23",
    topic: "rest_xml_json",
    type: "multi",
    question: "Welche Aussagen zum Vergleich von REST und SOAP treffen zu? (Mehrfachauswahl)",
    options: [
      "SOAP nutzt ausschließlich XML und beschreibt Schnittstellen über WSDL.",
      "REST ist zustandslos (stateless) und nutzt meist JSON.",
      "REST erzwingt zwingend WS-Security im Envelope.",
      "REST hat in der Regel weniger Overhead als SOAP."
    ],
    correct: [0, 1, 3],
    explanation: "WS-Security ist ein SOAP-Standard; REST sichert Kommunikation typischerweise über HTTPS/TLS und OAuth/JWT ab."
  },

  // ---- Tests (C0-C2/TDD), Algorithmen, SQL-Profi, CPS ----
  {
    id: "q-24",
    topic: "tests_algo_sql",
    type: "single",
    question: "Welche Aussage zur Beziehung zwischen Anweisungs- (C0), Zweig- (C1) und Pfadüberdeckung (C2) ist korrekt?",
    options: [
      "100 % C0 garantiert automatisch 100 % C1.",
      "100 % C1 (Zweigüberdeckung) garantiert automatisch 100 % C0 (Anweisungsüberdeckung).",
      "100 % C1 garantiert automatisch 100 % C2 (Pfadüberdeckung).",
      "Die drei Verfahren haben keinen Zusammenhang."
    ],
    correct: [1],
    explanation: "Es gilt strikt: C2 ⇒ C1 ⇒ C0. Vollständige Zweigüberdeckung beinhaltet automatisch vollständige Anweisungsüberdeckung (aber nicht umgekehrt!)."
  },
  {
    id: "q-25",
    topic: "tests_algo_sql",
    type: "single",
    question: "In welcher Reihenfolge läuft ein Entwicklungszyklus beim Test-Driven Development (TDD) ab?",
    options: [
      "Code schreiben → Refactoring → Unit-Test schreiben",
      "Fehlschlagenden Unit-Test schreiben (Red) → Minimalen Code für grünen Test schreiben (Green) → Code verbessern (Refactor)",
      "Systemtest → Integrationstest → Unit-Test",
      "Dokumentieren → Deployen → Bugfixen"
    ],
    correct: [1],
    explanation: "TDD folgt strikt dem Red-Green-Refactor-Zyklus: Erst den Test für die Anforderung schreiben, dann gerade genug Code zum Bestehen, dann sauber refaktorisieren."
  },
  {
    id: "q-26",
    topic: "tests_algo_sql",
    type: "single",
    question: "Welcher Sortieralgorithmus sucht in jedem Durchlauf das kleinste Element im unsortierten Rest und tauscht es an die vorderste unsortierte Stelle?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Binäre Suche"
    ],
    correct: [1],
    explanation: "Selection Sort 'selektiert' das Minimum im unsortierten Teil und tauscht es pro Durchlauf genau einmal an die Zielposition."
  },
  {
    id: "q-27",
    topic: "tests_algo_sql",
    type: "single",
    question: "Welche zwei Datenbank-Transaktionen lesen gleichzeitig Kontostand = 500 €. A bucht +100 € (schreibt 600 €), B bucht -50 € (schreibt 450 €). A's Einzahlung geht verloren. Wie heißt dieses Phänomen?",
    options: [
      "Dirty Read",
      "Lost Update",
      "SQL-Injection",
      "Referentielle Integrität"
    ],
    correct: [1],
    explanation: "Lost Update: Zwei Transaktionen lesen denselben Ausgangswert und überschreiben sich gegenseitig – die erste Änderung geht verloren."
  },
  {
    id: "q-28",
    topic: "tests_algo_sql",
    type: "single",
    question: "In einem batteriebetriebenen CPS-Sensor (z. B. Rauchmelder) soll der Stromverbrauch minimiert werden, aber bei Grenzwertüberschreitung sofort Alarm ausgelöst werden. Welcher Mechanismus passt besser?",
    options: [
      "Polling alle 10 Millisekunden",
      "Interrupt / Event-driven (ereignisgesteuerte Meldung bei Schwellwert)",
      "SYN-Flooding",
      "Batch-Verarbeitung einmal pro Woche"
    ],
    correct: [1],
    explanation: "Event-driven / Interrupt spart maximal Energie im Ruhezustand und reagiert dennoch sofort auf kritische Ereignisse."
  },

  // ---- IT-Betrieb, Netzwerke & Speicher (Kompakt) ----
  {
    id: "q-29",
    topic: "betrieb_speicher",
    type: "single",
    question: "Ein Server hat 4 Festplatten à 4 TB in einem RAID-5-Verbund. Wie groß ist die nutzbare Gesamtkapazität und wie viele Platten dürfen gleichzeitig ausfallen?",
    options: [
      "16 TB, 0 Platten",
      "8 TB, 2 Platten",
      "12 TB, 1 Platte",
      "12 TB, 2 Platten"
    ],
    correct: [2],
    explanation: "RAID 5: Nutzkapazität = (n - 1) × C = (4 - 1) × 4 TB = 12 TB. Ausfalltoleranz = 1 Platte (1 Platte entspricht der verteilten Parität)."
  },
  {
    id: "q-30",
    topic: "betrieb_speicher",
    type: "single",
    question: "Welche Aussage zu NAS und SAN ist richtig?",
    options: [
      "NAS arbeitet auf Blockebene über Fibre Channel, SAN auf Dateiebene über SMB.",
      "NAS stellt Speicher auf Dateiebene (SMB/NFS) im LAN bereit; SAN arbeitet auf Blockebene (iSCSI/Fibre Channel) im dedizierten Speichernetz.",
      "NAS und SAN sind identische Begriffe für Cloud-Speicher.",
      "SAN kann nur mit Windows genutzt werden."
    ],
    correct: [1],
    explanation: "NAS = File-Level (SMB/NFS im LAN); SAN = Block-Level (iSCSI/Fibre Channel, erscheint dem Server wie eine lokale Festplatte)."
  },
  {
    id: "q-31",
    topic: "betrieb_speicher",
    type: "single",
    question: "Ein Unternehmen will für eine kritische Datenbank maximal 15 Minuten Datenverlust im Katastrophenfall tolerieren und das System muss binnen 2 Stunden wieder laufen. Welche Kennzahlen sind gemeint?",
    options: [
      "MTBF = 15 Min, AFR = 2 Std",
      "RPO = 15 Min, RTO = 2 Std",
      "RTO = 15 Min, RPO = 2 Std",
      "SLA = 15 Min, SOP = 2 Std"
    ],
    correct: [1],
    explanation: "RPO (Recovery Point Objective) = maximaler Datenverlust (15 Min → Backup-Intervall); RTO (Recovery Time Objective) = maximale Wiederanlaufzeit (2 Std)."
  },
  {
    id: "q-32",
    topic: "betrieb_speicher",
    type: "single",
    question: "Auf welcher OSI-Schicht arbeitet ein klassischer Switch, und auf welcher ein Router?",
    options: [
      "Switch: Schicht 1, Router: Schicht 2",
      "Switch: Schicht 2 (MAC), Router: Schicht 3 (IP)",
      "Switch: Schicht 3 (IP), Router: Schicht 4 (TCP)",
      "Beide auf Schicht 7 (Anwendung)"
    ],
    correct: [1],
    explanation: "Ein Switch vermittelt Frames im LAN anhand von MAC-Adressen auf Schicht 2; ein Router leitet Pakete zwischen Netzen anhand von IP-Adressen auf Schicht 3 weiter."
  }
];
