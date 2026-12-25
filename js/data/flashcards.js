/* ==========================================================================
   AP2 FIAE Lernkarten (84 geprüfte Karten aus allen 6 Themenbereichen)
   ========================================================================== */

window.AP2_FLASHCARDS = [
  // ======================== 1. DOK. 1 – RECHT, MEDIEN, DEBUGGING & UML ========================
  {
    id: "fc-01",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Was unterscheidet Werkvertrag, Dienstvertrag und Kaufvertrag im IT-Kontext (BGB)?",
    hint: "Denke an den Unterschied zwischen 'Tätigkeit' und 'Erfolg'!",
    answer: "<ul><li><strong>Kaufvertrag (§ 433 BGB):</strong> Übereignung einer Sache/Standardsoftware gegen Geld (z. B. Lizenzkauf).</li><li><strong>Dienstvertrag (§ 611 BGB):</strong> Geschuldet wird nur das <em>reine Bemühen/die Tätigkeit</em>, kein konkreter Erfolg (z. B. IT-Beratung, Schulung, Support nach Stunden).</li><li><strong>Werkvertrag (§ 631 BGB):</strong> Geschuldet wird ein <em>konkreter, mangelfreier Erfolg</em> inkl. <strong>Abnahme</strong> (z. B. Erstellung einer individuellen Kunden-Software).</li></ul>",
    trap: "Bei Individualsoftware liegt fast immer ein Werkvertrag vor – erst mit der Abnahme wird die Vergütung fällig und die Gewährleistungsfrist startet!"
  },
  {
    id: "fc-02",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Was besagt die kaufmännische Rügepflicht nach § 377 HGB?",
    hint: "Gilt nur beim beiderseitigen Handelskauf (B2B).",
    answer: "Bei einem <strong>beiderseitigen Handelskauf (B2B)</strong> muss der Käufer die gelieferte Ware <strong>unverzüglich untersuchen</strong> und offene Mängel sofort rügen. Unterlässt er die Rüge, gilt die Ware als genehmigt und er verliert seine Mängelansprüche (Ausnahme: arglistig verschwiegene Mängel).",
    trap: "Gilt NICHT für Privatkunden (Verbraucher nach § 13 BGB)!"
  },
  {
    id: "fc-03",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Welche drei zentralen Prüfregeln gelten für AGB im BGB (§§ 305 ff.)?",
    hint: "Überraschung, Benachteiligung, Unklarheit.",
    answer: "<ul><li><strong>Überraschungsklauseln (§ 305c Abs. 1):</strong> Ungewöhnliche Klauseln, mit denen der Kunde nicht rechnen muss, werden nicht Vertragsbestandteil.</li><li><strong>Unklarheitenregel (§ 305c Abs. 2):</strong> Zweifel bei der Auslegung gehen immer zu Lasten des Verwenders (Unternehmens).</li><li><strong>Unangemessene Benachteiligung (§ 307):</strong> Klauseln, die den Vertragspartner treuwidrig benachteiligen, sind unwirksam.</li></ul>"
  },
  {
    id: "fc-04",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Was regeln UWG (§ 7) und CRM in Kundenbeziehungen?",
    hint: "UWG = unlauterer Wettbewerb / Spam; CRM = Kundenpflege.",
    answer: "<ul><li><strong>UWG (§ 7 – Unzumutbare Belästigung):</strong> E-Mail- oder Telefonwerbung ohne vorherige ausdrückliche Einwilligung (<em>Opt-In / Double-Opt-In</em>) ist unzulässig.</li><li><strong>CRM (Customer Relationship Management):</strong> Systematische Erfassung und Pflege aller Kundenkontakte (Stammdaten, Historie, Tickets, Angebote) zur Steigerung von Kundenzufriedenheit, Bindung und Effizienz.</li></ul>"
  },
  {
    id: "fc-05",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Vergleiche Pixelgrafik (Raster) und Vektorgrafik sowie RGB und CMYK.",
    hint: "Skalierbarkeit und Einsatzgebiet (Bildschirm vs. Druck).",
    answer: "<ul><li><strong>Pixelgrafik (PNG, JPG, WebP):</strong> Besteht aus Bildpunkten → realistisch (Fotos), aber wird beim Vergrößern pixelig.</li><li><strong>Vektorgrafik (SVG):</strong> Mathematische Beschreibung (Linien/Kurven) → <strong>verlustfrei skalierbar</strong>, kleine Datei, ideal für Logos/Icons.</li><li><strong>RGB:</strong> Additives Farbmodell (Rot/Grün/Blau) für <strong>Bildschirme</strong>.</li><li><strong>CMYK:</strong> Subtraktives Farbmodell (Cyan/Magenta/Yellow/Key) für <strong>Druck</strong>.</li></ul>"
  },
  {
    id: "fc-06",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Wie berechnet man die unkomprimierte Dateigröße eines Bildes bzw. Videos (inkl. MiB vs. MB)?",
    hint: "Pixel × Farbtiefe (Bit) ÷ 8 = Byte; Binärpräfix = 1024, Dezimalpräfix = 1000.",
    answer: "<ul><li><strong>Bild:</strong> <code>Breite × Höhe × Farbtiefe (Bit) ÷ 8 = Byte</code></li><li><strong>Video:</strong> <code>Bildgröße × FPS × Dauer (Sek.)</code></li><li><strong>Umrechnung:</strong> Dezimal (KB/MB/GB) teilt durch <strong>1.000</strong>; Binär (<strong>KiB/MiB/GiB</strong>) teilt durch <strong>1.024</strong>!</li></ul>",
    trap: "In Winter 2023/24 gab es 7 Punkte genau dafür (20 MP × 24 Bit → GiB mit 1.024³). Immer genau auf GiB vs. GB in der Aufgabenstellung achten!"
  },
  {
    id: "fc-07",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Unterschied zwischen Corporate Identity (CI) und Corporate Design (CD)?",
    hint: "Ganzheitliche Persönlichkeit vs. visuelles Erscheinungsbild.",
    answer: "<strong>Corporate Identity (CI)</strong> ist die gesamte Unternehmensidentität bestehend aus <em>Corporate Design</em> (visuelles Erscheinungsbild: Logo, Farben, Schrift), <em>Corporate Communication</em> (Sprache, Werbung) und <em>Corporate Behavior</em> (Verhalten nach innen & außen). CD ist also ein Teilbereich der CI."
  },
  {
    id: "fc-08",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Erkläre Step Over, Step Into, Step Out und den Call Stack beim Debugging.",
    hint: "Wie bewegt man sich bei einem Breakpoint durch Funktionsaufrufe?",
    answer: "<ul><li><strong>Step Over:</strong> Führt die aktuelle Zeile komplett aus und springt zur nächsten Zeile (geht <em>nicht</em> in aufgerufene Methoden hinein).</li><li><strong>Step Into:</strong> Springt <em>in</em> eine aufgerufene Methode hinein, um sie Zeile für Zeile zu prüfen.</li><li><strong>Step Out:</strong> Führt die aktuelle Methode zu Ende aus und springt zum Aufrufer zurück.</li><li><strong>Call Stack (LIFO):</strong> Stapelspeicher der aktuell verschachtelten Funktionsaufrufe (zuletzt aufgerufene Methode liegt oben).</li></ul>"
  },
  {
    id: "fc-09",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Was ist der Unterschied zwischen statischen und dynamischen Softwaretests?",
    hint: "Wird der Code ausgeführt oder nur gelesen/analysiert?",
    answer: "<ul><li><strong>Statische Tests (ohne Ausführung):</strong> Code-Review, Walkthrough, Inspektion, statische Codeanalyse (Linter, SonarQube). Finden früh Stil-, Logik- und Sicherheitsfehler.</li><li><strong>Dynamische Tests (mit Ausführung):</strong> Black-Box-Tests (Äquivalenzklassen, Grenzwertanalyse), White-Box-Tests (Überdeckungstests), Unit-/Integrations-/System-/Lasttests.</li></ul>"
  },
  {
    id: "fc-10",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Wie funktionieren Äquivalenzklassenbildung und Grenzwertanalyse (Black-Box)?",
    hint: "Eingabebereiche gruppieren und exakt an den Rändern testen.",
    answer: "<ul><li><strong>Äquivalenzklassen:</strong> Eingabewerte in gültige und ungültige Klassen aufteilen, die sich vermutlich gleich verhalten → 1 Repräsentant pro Klasse testen.</li><li><strong>Grenzwertanalyse:</strong> Fehler treten besonders oft an Bereichsgrenzen auf (z. B. <code>&lt;</code> statt <code>&lt;=</code>). Bei gültigem Bereich <code>1..100</code> testet man gezielt <code>0, 1, 100, 101</code>!</li></ul>"
  },
  {
    id: "fc-11",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Was ist der Unterschied zwischen Git Merge und Git Rebase?",
    hint: "Verlauf (Historie) erhalten vs. lineare Historie umschreiben.",
    answer: "<ul><li><strong>Git Merge:</strong> Führt zwei Branches über einen neuen <strong>Merge-Commit</strong> zusammen. Die historische Verzweigung bleibt vollständig sichtbar und unverändert (sicher für geteilte Branches).</li><li><strong>Git Rebase:</strong> Hängt eigene Commits neu an die Spitze des Ziel-Branches an → saubere, <strong>lineare Historie</strong>, aber Commits bekommen neue Hashes!</li></ul>",
    trap: "Niemals bereits gepushte, gemeinsam genutzte Branches (z. B. main) rebasen!"
  },
  {
    id: "fc-12",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "UML Use-Case-Diagramm: In welche Richtung zeigen «include» und «extend»?",
    hint: "Basis → Pflicht (include), Erweiterung → Basis (extend)!",
    answer: "<ul><li><strong><code>«include»</code> (Pflicht):</strong> Gestrichelter Pfeil zeigt <strong>vom Basis-Use-Case ZUM eingebundenen</strong> Use-Case (<em>„Bestellen“ --«include»--> „Einloggen“</em>).</li><li><strong><code>«extend»</code> (Optional):</strong> Gestrichelter Pfeil zeigt <strong>vom erweiternden Use-Case ZURÜCK ZUM Basis-Use-Case</strong> (<em>„Gutschein einlösen“ --«extend»--> „Bestellen“</em>) – oft mit Bedingung in einer Notiz.</li></ul>",
    trap: "Die Pfeilrichtung von «extend» wird in IHK-Prüfungen extrem häufig verwechselt! Merksatz: «extend» zeigt immer AUF das, was erweitert wird."
  },
  {
    id: "fc-13",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "UML Klassendiagramm: Unterscheide Assoziation, Aggregation, Komposition und Vererbung.",
    hint: "Raute leer vs. ausgefüllt vs. leeres Dreieck.",
    answer: "<ul><li><strong>Assoziation (Linie):</strong> Allgemeine „kennt“-Beziehung zwischen Klassen.</li><li><strong>Aggregation (leere Raute ◇ am Ganzen):</strong> „Hat-ein“-Beziehung – Teile können <strong>ohne das Ganze existieren</strong> (z. B. Verein ◇— Mitglied).</li><li><strong>Komposition (volle Raute ◆ am Ganzen):</strong> Starke „besteht-aus“-Beziehung – Teile werden <strong>mit dem Ganzen zerstört</strong> (z. B. Rechnung ◆— Rechnungsposition).</li><li><strong>Vererbung / Generalisierung (leeres Dreieck △ an Oberklasse):</strong> „Ist-ein“-Beziehung (Unterklasse erbt Attribute/Methoden).</li></ul>"
  },
  {
    id: "fc-14",
    topic: "dok1_recht_uml",
    priority: "high",
    question: "Nenne die 7 Grundsätze der Dialoggestaltung nach DIN EN ISO 9241-110 (Softwareergonomie) & das POUR-Prinzip.",
    hint: "A-S-E-L-S-F-I und Wahrnehmbar/Bedienbar/Verständlich/Robust.",
    answer: "<strong>DIN EN ISO 9241-110:</strong> 1. Aufgabenangemessenheit, 2. Selbstbeschreibungsfähigkeit, 3. Erwartungskonformität, 4. Lernförderlichkeit, 5. Steuerbarkeit, 6. Fehlertoleranz, 7. Individualisierbarkeit.<br><strong>Barrierefreiheit (WCAG – POUR):</strong> <strong>P</strong>erceivable (Wahrnehmbar), <strong>O</strong>perable (Bedienbar), <strong>U</strong>nderstandable (Verständlich), <strong>R</strong>obust (Robust)."
  },

  // ======================== 2. DOK. 1 – DB, SQL, QM & IT-SECURITY ========================
  {
    id: "fc-15",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Vergleiche ACID (RDBMS) und BASE (NoSQL).",
    hint: "Strenge Konsistenz vs. hohe Verfügbarkeit & Skalierbarkeit.",
    answer: "<ul><li><strong>ACID (Relational):</strong> <strong>A</strong>tomicity (ganz oder gar nicht), <strong>C</strong>onsistency (Regeln vor & nach Transaktion erfüllt), <strong>I</strong>solation (parallele Transaktionen stören sich nicht), <strong>D</strong>urability (dauerhaft gespeichert).</li><li><strong>BASE (NoSQL):</strong> <strong>B</strong>asically Available (grundsätzlich verfügbar), <strong>S</strong>oft State (Zustand kann sich ohne Input ändern), <strong>E</strong>ventually Consistent (Daten gleichen sich zeitverzögert an).</li></ul>"
  },
  {
    id: "fc-16",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Warum speichert man große Bilder/PDFs meist NICHT direkt als BLOB in der Datenbank?",
    hint: "Performance, Backups und Dateisystem.",
    answer: "Große BLOBs blähen die Datenbank extrem auf, verlangsamen <strong>Backups, Replikation und Queries</strong>. Best Practice: Datei im <strong>Dateisystem / Object Storage (z. B. S3)</strong> ablegen und in der DB nur den <strong>Dateipfad / die URL</strong> als <code>VARCHAR</code> speichern."
  },
  {
    id: "fc-17",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Min-Max-Notation vs. Chen-/UML-Kardinalität im ER-Modell: Wo steht welche Zahl?",
    hint: "Achtung: Genau spiegelverkehrt!",
    answer: "<ul><li><strong>Chen / UML:</strong> Die Kardinalität steht an der <em>gegenüberliegenden</em> Entität (<em>Verlag 1 — n Buch</em> = ein Verlag hat n Bücher).</li><li><strong>Min-Max-Notation:</strong> <code>(min,max)</code> steht <strong>direkt an der Entität, die es beschreibt</strong> (wie oft nimmt sie an der Beziehung teil?): <em>Verlag (1,n) — (1,1) Buch</em> = ein Verlag veröffentlicht 1..n Bücher, ein Buch gehört zu genau 1 Verlag!</li></ul>",
    trap: "Einer der häufigsten Punktverluste in ERM-Aufgaben! Immer prüfen, welche Notation in der Aufgabe verlangt wird."
  },
  {
    id: "fc-18",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Welche drei Datenbank-Anomalien entstehen durch Redundanzen – und wie beheben 1NF, 2NF und 3NF sie?",
    hint: "Einfüge-, Änderungs-, Löschanomalie + atomar / voll abhängig / nicht transitiv.",
    answer: "<strong>Anomalien:</strong> Einfüge-, Änderungs- (Update-) und Löschanomalie.<br><strong>Normalformen:</strong><ul><li><strong>1NF:</strong> Alle Attribute sind <strong>atomar</strong> (einwertig, keine Aufzählungen/Wiederholungsgruppen).</li><li><strong>2NF:</strong> 1NF + jedes Nicht-Schlüsselattribut ist <strong>voll funktional</strong> vom gesamten (zusammengesetzten) Primärschlüssel abhängig.</li><li><strong>3NF:</strong> 2NF + <strong>keine transitiven Abhängigkeiten</strong> (Nicht-Schlüsselattribut hängt nicht von einem anderen Nicht-Schlüsselattribut ab, z. B. PLZ → Ort).</li></ul>"
  },
  {
    id: "fc-19",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Welche Optionen gibt es bei der Referentiellen Integrität (ON DELETE / ON UPDATE)?",
    hint: "Was passiert mit Kind-Datensätzen, wenn der Eltern-Datensatz gelöscht wird?",
    answer: "<ul><li><strong>RESTRICT / NO ACTION:</strong> Löschen wird verweigert, solange noch verknüpfte Kind-Datensätze existieren.</li><li><strong>CASCADE:</strong> Zugehörige Kind-Datensätze werden automatisch mitgelöscht/mitaktualisiert.</li><li><strong>SET NULL:</strong> Der Fremdschlüssel in den Kind-Datensätzen wird auf <code>NULL</code> gesetzt.</li></ul>"
  },
  {
    id: "fc-20",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Nenne die exakte Reihenfolge der SQL-Klauseln und das 'eiserne Gesetz von GROUP BY'.",
    hint: "SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT.",
    answer: "<strong>Syntax-Reihenfolge:</strong> <code>SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code>.<br><strong>Eisernes Gesetz:</strong> Jede Spalte im <code>SELECT</code>, die <em>nicht</em> in einer Aggregatfunktion (<code>COUNT, SUM, AVG, MIN, MAX</code>) steht, <strong>MUSS</strong> im <code>GROUP BY</code> stehen!",
    trap: "WHERE filtert Einzelzeilen VOR dem Gruppieren (keine Aggregatfunktionen erlaubt!); HAVING filtert Gruppen NACH dem Gruppieren!"
  },
  {
    id: "fc-21",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Wie verhalten sich COUNT(*), COUNT(Spalte) und AVG(Spalte) bei NULL-Werten?",
    hint: "Wer zählt NULL mit und wer ignoriert NULL?",
    answer: "<ul><li><code>COUNT(*)</code> zählt <strong>alle Zeilen inkl. NULL</strong>.</li><li><code>COUNT(Spalte)</code> und <code>AVG(Spalte)</code> <strong>ignorieren NULL-Werte</strong>! (<code>AVG</code> teilt also nur durch die Anzahl der Nicht-NULL-Zeilen, nicht durch alle Zeilen!).</li><li>Prüfung auf NULL immer mit <code>IS NULL</code> / <code>IS NOT NULL</code> (niemals <code>= NULL</code>!).</li></ul>"
  },
  {
    id: "fc-22",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Wie findet man in SQL alle Kunden, die NOCH NIE eine Bestellung aufgegeben haben (Anti-Join)?",
    hint: "LEFT JOIN + Filter auf den Fremdschlüssel.",
    answer: "<pre class=\"code-block\"><code>SELECT K.*\nFROM Kunde K\nLEFT JOIN Bestellung B ON K.ID = B.KundeID\nWHERE B.ID IS NULL;</code></pre>Durch den <code>LEFT JOIN</code> bleiben Kunden ohne Bestellung mit <code>NULL</code>-Werten rechts erhalten; <code>WHERE B.ID IS NULL</code> filtert genau diese heraus."
  },
  {
    id: "fc-23",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Was bedeuten PDCA-Zyklus und KVP im Qualitätsmanagement?",
    hint: "Deming-Kreis: 4 Phasen zur stetigen Verbesserung.",
    answer: "<ul><li><strong>Plan:</strong> Problem analysieren, Ziele & Maßnahmen planen.</li><li><strong>Do:</strong> Maßnahmen im Kleinen umsetzen/testen.</li><li><strong>Check:</strong> Ergebnisse per Soll-Ist-Vergleich & Kennzahlen prüfen.</li><li><strong>Act:</strong> Bei Erfolg als Standard festlegen, sonst nachbessern → Zyklus beginnt neu (= <strong>KVP</strong>, Kontinuierlicher Verbesserungsprozess).</li></ul>"
  },
  {
    id: "fc-24",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Nenne die 3 Grund-Schutzziele der IT-Sicherheit (CIA) und erkläre sie kurz.",
    hint: "Vertraulichkeit, Integrität, Verfügbarkeit.",
    answer: "<ul><li><strong>Vertraulichkeit (Confidentiality):</strong> Daten dürfen nur von berechtigten Personen gelesen werden (z. B. Verschlüsselung, Rechte).</li><li><strong>Integrität (Integrity):</strong> Daten sind vollständig, korrekt und unmanipuliert (z. B. Hashes, digitale Signatur, Constraints).</li><li><strong>Verfügbarkeit (Availability):</strong> Systeme & Daten sind bei Bedarf erreichbar und nutzbar (z. B. RAID, Backup, USV, DDoS-Schutz).</li></ul>"
  },
  {
    id: "fc-25",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Wie schützt man sich wirksam gegen SQL-Injection, Man-in-the-Middle (MitM) und DDoS?",
    hint: "Jeweils 1–2 konkrete technische Gegenmaßnahmen.",
    answer: "<ul><li><strong>SQL-Injection:</strong> <strong>Prepared Statements (parametrisierte Abfragen)</strong>, strikte Input-Validierung, minimale DB-Rechte (Least Privilege).</li><li><strong>Man-in-the-Middle (MitM):</strong> Ende-zu-Ende-Verschlüsselung mit <strong>TLS/HTTPS</strong> & gültigen Zertifikaten, HSTS, VPN.</li><li><strong>DDoS:</strong> Rate-Limiting, Web Application Firewall (WAF), CDN/DDoS-Mitigation, Load Balancing & Skalierung.</li></ul>"
  },
  {
    id: "fc-26",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Unterschied zwischen Pentest, Schwachstellenanalyse und IAM (04.05)?",
    hint: "Aktiv angreifen vs. automatisch scannen vs. Identitäten verwalten.",
    answer: "<ul><li><strong>Schwachstellenanalyse:</strong> Meist automatisierter Scan nach bekannten Lücken (CVEs, veraltete Software, offene Ports).</li><li><strong>Penetrationstest (Pentest):</strong> Autorisierter, gezielter <em>simulierter Angriff</em> durch Experten, um Lücken tatsächlich auszunutzen und die Auswirkung zu bewerten.</li><li><strong>IAM (Identity & Access Management):</strong> Zentrale Verwaltung von Benutzeridentitäten, Rollen und Zugriffsrechten (Authentifizierung & Autorisierung).</li></ul>"
  },
  {
    id: "fc-27",
    topic: "dok1_db_qm_sec",
    priority: "high",
    question: "Nenne die wichtigsten Datenschutz-Grundsätze nach Art. 5 DSGVO & wann ein DSB Pflicht ist.",
    hint: "Rechtmäßigkeit, Zweckbindung, Datenminimierung... + 20-Personen-Grenze.",
    answer: "<strong>Grundsätze:</strong> Rechtmäßigkeit/Transparenz, Zweckbindung, <strong>Datenminimierung</strong>, Richtigkeit, Speicherbegrenzung (Löschung!), Integrität & Vertraulichkeit, Rechenschaftspflicht.<br><strong>Datenschutzbeauftragter (DSB, § 38 BDSG):</strong> Pflicht, sobald mind. <strong>20 Personen</strong> ständig mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind (oder bei besonders risikoreicher Verarbeitung)."
  },

  // ======================== 3. KRYPTO, TLS, OAUTH & ARCHIVIERUNG ========================
  {
    id: "fc-28",
    topic: "krypto_oauth",
    priority: "high",
    question: "Vergleiche symmetrische, asymmetrische und hybride Verschlüsselung (Vorteile, Nachteile, Beispiele).",
    hint: "Geschwindigkeit vs. Schlüsselaustausch.",
    answer: "<ul><li><strong>Symmetrisch (AES):</strong> 1 geheimer Schlüssel → <em>sehr schnell</em>, gut für Sensoren/große Daten, aber Schlüsselaustauschproblem.</li><li><strong>Asymmetrisch (RSA, ECC):</strong> Public + Private Key → kein geheimer Schlüsselaustausch, ermöglicht Signaturen, aber <em>sehr langsam</em>.</li><li><strong>Hybrid (TLS/HTTPS, PGP):</strong> Symmetrischen <strong>Session Key</strong> asymmetrisch verschlüsselt austauschen, Nutzdaten danach schnell symmetrisch verschlüsseln.</li></ul>"
  },
  {
    id: "fc-29",
    topic: "krypto_oauth",
    priority: "high",
    question: "Welcher Schlüssel wird beim asymmetrischen Verschlüsseln und welcher beim Signieren verwendet?",
    hint: "Empfänger-Public vs. Absender-Private!",
    answer: "<ul><li><strong>Verschlüsseln (Vertraulichkeit):</strong> Mit dem <strong>Public Key des Empfängers</strong> → nur der Empfänger entschlüsselt mit seinem <strong>Private Key</strong>.</li><li><strong>Signieren (Authentizität & Integrität):</strong> Mit dem <strong>Private Key des Absenders</strong> → jeder prüft mit dem <strong>Public Key des Absenders</strong>.</li></ul>",
    trap: "Absoluter IHK-Klassiker! Niemals Empfänger- und Absenderschlüssel vertauschen."
  },
  {
    id: "fc-30",
    topic: "krypto_oauth",
    priority: "high",
    question: "Wann reicht ein Hash (z. B. SHA-256) statt Verschlüsselung – und wie speichert man Passwörter richtig?",
    hint: "Integrität vs. Vertraulichkeit (Sommer 2023) + Salt!",
    answer: "<ul><li><strong>Hash statt Verschlüsselung:</strong> Wenn Daten <em>nicht geheim</em> sein müssen, aber <strong>unverändert (Integrität)</strong> ankommen sollen → spart deutlich Rechenleistung.</li><li><strong>Passwörter:</strong> Niemals Klartext, niemals MD5/SHA-1! Stattdessen <strong>Hash + individueller Salt</strong> mit langsamem KDF-Verfahren (<strong>Argon2, bcrypt, PBKDF2</strong>) gegen Rainbow-Tables & Brute-Force.</li></ul>"
  },
  {
    id: "fc-31",
    topic: "krypto_oauth",
    priority: "high",
    question: "Beschreibe Schritt für Schritt die Erstellung und Prüfung einer digitalen Signatur.",
    hint: "Hash bilden → signieren → vergleichen.",
    answer: "<strong>Absender:</strong> 1. Hashwert der Nachricht berechnen → 2. Hash mit eigenem <strong>Private Key</strong> verschlüsseln (= Signatur) → 3. Nachricht + Signatur senden.<br><strong>Empfänger:</strong> 1. Selbst Hash der empfangenen Nachricht berechnen (Hash A) → 2. Signatur mit <strong>Public Key des Absenders</strong> entschlüsseln (Hash B) → 3. Bei <code>Hash A == Hash B</code> sind <strong>Integrität, Authentizität & Verbindlichkeit</strong> bewiesen."
  },
  {
    id: "fc-32",
    topic: "krypto_oauth",
    priority: "high",
    question: "Wozu braucht man X.509-Zertifikate und eine Certification Authority (CA)?",
    hint: "Wie verhindert man Man-in-the-Middle mit gefälschtem Public Key?",
    answer: "Ein Zertifikat bindet einen <strong>Public Key</strong> beglaubigt an eine Identität (Domain/Unternehmen). Eine vertrauenswürdige <strong>CA</strong> signiert das Zertifikat mit ihrem Private Key. Der Browser prüft: 1. CA-Signatur (Root-CA), 2. Gültigkeitszeitraum, 3. passende Domain, 4. Widerrufsstatus (CRL/OCSP)."
  },
  {
    id: "fc-33",
    topic: "krypto_oauth",
    priority: "high",
    question: "Wie läuft der TLS-Handshake (HTTPS) in 4 kompakten Schritten ab?",
    hint: "ClientHello → ServerHello+Cert → Key Exchange → Symmetrische Daten.",
    answer: "<ol><li><strong>ClientHello:</strong> Client nennt TLS-Version (TLS 1.3) & unterstützte Cipher Suites.</li><li><strong>ServerHello + Zertifikat:</strong> Server wählt Verfahren und sendet sein X.509-Zertifikat.</li><li><strong>Prüfung & Schlüsselaustausch:</strong> Client prüft das Zertifikat; beide vereinbaren asymmetrisch (z. B. Diffie-Hellman) einen gemeinsamen <strong>Session Key</strong>.</li><li><strong>Verschlüsselte Kommunikation:</strong> Nutzdaten laufen ab jetzt schnell symmetrisch verschlüsselt.</li></ol>"
  },
  {
    id: "fc-34",
    topic: "krypto_oauth",
    priority: "high",
    question: "Was unterscheidet Authentifizierung und Autorisierung – und welche 3 Faktoren gibt es bei MFA/2FA?",
    hint: "Wer bist du? vs. Was darfst du? + Wissen, Besitz, Inhärenz.",
    answer: "<ul><li><strong>Authentifizierung:</strong> Identitätsnachweis (<em>Wer bist du?</em>).</li><li><strong>Autorisierung:</strong> Rechteprüfung (<em>Was darfst du?</em>, z. B. RBAC).</li><li><strong>3 MFA-Faktoren:</strong> 1. <strong>Wissen</strong> (Passwort/PIN), 2. <strong>Besitz</strong> (Smartphone-TOTP, Token, Smartcard), 3. <strong>Inhärenz/Biometrie</strong> (Fingerabdruck, Gesicht). 2FA kombiniert mind. 2 <em>verschiedene</em> Kategorien!</li></ul>",
    trap: "Passwort + Sicherheitsfrage sind KEINE 2FA, weil beides aus der Kategorie 'Wissen' stammt!"
  },
  {
    id: "fc-35",
    topic: "krypto_oauth",
    priority: "high",
    question: "Erkläre den OAuth 2.0 Authorization Code Flow (Sommer 2022) in seinen Kernschritten.",
    hint: "Client bekommt nie das User-Passwort – erst Authorization Code, dann Access Token!",
    answer: "<ol><li>Client leitet Browser zum <strong>Authorization Server</strong> um.</li><li>User loggt sich dort ein und erlaubt die angeforderten <em>Scopes</em>.</li><li>Authorization Server schickt kurzlebigen <strong>Authorization Code</strong> an den Client.</li><li>Client tauscht Code + Client Secret im Backend gegen ein <strong>Access Token (z. B. JWT)</strong>.</li><li>Client greift mit <code>Authorization: Bearer &lt;Token&gt;</code> auf den <strong>Resource Server</strong> zu.</li></ol>"
  },
  {
    id: "fc-36",
    topic: "krypto_oauth",
    priority: "high",
    question: "Vor- und Nachteile eines zentralen Identity Providers (IdP / SSO)?",
    hint: "Komfort & zentrale Kontrolle vs. Single Point of Failure.",
    answer: "<strong>Vorteile:</strong> Ein Login für alle Dienste, zentrales Sperren bei Mitarbeiter-Austritt, einheitliche MFA-/Passwortregeln.<br><strong>Nachteile:</strong> <strong>Single Point of Failure</strong> (Ausfall legt alle Systeme lahm → Redundanz nötig) und extrem attraktives Angriffsziel (1 gehackter Account = Zugang zu allen Apps)."
  },
  {
    id: "fc-37",
    topic: "krypto_oauth",
    priority: "high",
    question: "Welche gesetzlichen Aufbewahrungsfristen gelten bei der revisionssicheren Archivierung (GoBD / HGB / AO)?",
    hint: "6, 8 (neu ab 2025!) und 10 Jahre.",
    answer: "<ul><li><strong>10 Jahre:</strong> Handelsbücher, Jahresabschlüsse, Inventare, Verfahrensdokumentation.</li><li><strong>8 Jahre (neu seit 01.01.2025, BEG IV):</strong> <strong>Buchungsbelege / Rechnungen</strong> (vorher 10 Jahre!).</li><li><strong>6 Jahre:</strong> Handels- und Geschäftsbriefe (inkl. geschäftlicher E-Mails).</li></ul><em>Unterschied zum Backup:</em> Archiv = langfristig & <strong>unveränderbar</strong> (gesetzliche Pflicht); Backup = Wiederherstellung nach Ausfall.",
    trap: "Die 8-Jahres-Frist für Buchungsbelege gilt seit 2025 – alte Lernzettel nennen oft noch 10 Jahre!"
  },
  {
    id: "fc-38",
    topic: "krypto_oauth",
    priority: "high",
    question: "Wie läuft die BSI IT-Grundschutzmodellierung ab und was ist bei Log Management (DSGVO) zu beachten?",
    hint: "5 Phasen beim BSI + Logs enthalten personenbezogene Daten!",
    answer: "<strong>BSI IT-Grundschutz:</strong> 1. Strukturanalyse → 2. Schutzbedarfsfeststellung (Normal/Hoch/Sehr hoch) → 3. Modellierung (Bausteine) → 4. IT-Grundschutz-Check → 5. Risikoanalyse.<br><strong>Log Management:</strong> Zentrale, manipulationsgeschützte Protokollierung (SIEM) zur Angriffserkennung – aber <strong>DSGVO beachten</strong> (IP/User-IDs sind personenbezogen → Zweckbindung, keine Leistungsüberwachung, Löschfristen!)."
  },

  // ======================== 4. REST-API, HTTP, JSON, XML & DTD ========================
  {
    id: "fc-39",
    topic: "rest_xml_json",
    priority: "high",
    question: "Was sind die 4 Kernprinzipien einer REST-API?",
    hint: "Ressourcen/URI, zustandslos, lose Kopplung, einheitliche Schnittstelle.",
    answer: "<ul><li><strong>Ressourcenorientiert:</strong> Jede Ressource hat eine eindeutige URI (z. B. <code>/kunden/42</code>).</li><li><strong>Zustandslos (Stateless):</strong> Jeder Request enthält alle nötigen Infos (Auth/Daten); Server merkt sich keinen Client-Zustand.</li><li><strong>Client-Server-Trennung:</strong> Lose Kopplung, tauschen nur Daten aus.</li><li><strong>Einheitliche Schnittstelle:</strong> Standardisierte HTTP-Methoden & Statuscodes.</li></ul>"
  },
  {
    id: "fc-40",
    topic: "rest_xml_json",
    priority: "high",
    question: "Ordne CRUD den HTTP-Methoden zu – und erkläre PUT vs. PATCH!",
    hint: "Create, Read, Update, Delete + komplett ersetzen vs. teilweise ändern.",
    answer: "<ul><li><strong>Create:</strong> <code>POST</code> (oder <code>PUT</code>)</li><li><strong>Read:</strong> <code>GET</code></li><li><strong>Update:</strong> <code>PUT</code> (Ressource <em>vollständig ersetzen</em>, idempotent) vs. <code>PATCH</code> (Ressource <em>teilweise ändern</em>)</li><li><strong>Delete:</strong> <code>DELETE</code></li></ul>"
  },
  {
    id: "fc-41",
    topic: "rest_xml_json",
    priority: "high",
    question: "Was ist der Unterschied zwischen HTTP 401 Unauthorized und HTTP 403 Forbidden?",
    hint: "Authentifizierung vs. Autorisierung!",
    answer: "<ul><li><strong>401 Unauthorized:</strong> Client ist <strong>nicht authentifiziert</strong> (Login/Token fehlt oder ungültig).</li><li><strong>403 Forbidden:</strong> Client ist bekannt/authentifiziert, hat aber <strong>keine Berechtigung (Autorisierung)</strong> für diese Ressource.</li></ul>",
    trap: "Der englische Name 'Unauthorized' bei 401 ist irreführend – technisch meint 401 fehlende Authentifizierung!"
  },
  {
    id: "fc-42",
    topic: "rest_xml_json",
    priority: "high",
    question: "Wofür stehen die HTTP-Header Content-Type, Accept und Authorization?",
    hint: "Was sende ich? Was will ich zurück? Wer bin ich?",
    answer: "<ul><li><code>Content-Type: application/json</code> → Format der Daten im <strong>gesendeten Body</strong>.</li><li><code>Accept: application/json</code> → Format, das der Client in der <strong>Antwort</strong> erwartet.</li><li><code>Authorization: Bearer &lt;Token&gt;</code> → Authentifizierungsdaten (Token, API-Key, Basic Auth).</li></ul>"
  },
  {
    id: "fc-43",
    topic: "rest_xml_json",
    priority: "high",
    question: "Nenne 4 wesentliche Unterschiede zwischen REST und SOAP.",
    hint: "Stil vs. Protokoll, JSON vs. XML, WSDL, Overhead.",
    answer: "<ul><li><strong>Art:</strong> REST = Architekturstil; SOAP = strenges Protokoll.</li><li><strong>Format:</strong> REST nutzt meist <strong>JSON</strong> (auch XML); SOAP nutzt ausschließlich <strong>XML</strong>.</li><li><strong>Vertrag:</strong> SOAP nutzt zwingend <strong>WSDL</strong>; REST optional OpenAPI/Swagger.</li><li><strong>Overhead & Standards:</strong> REST ist leichtgewichtiger & schneller; SOAP bringt eingebaute Enterprise-Standards wie <strong>WS-Security</strong> & Transaktionen mit.</li></ul>"
  },
  {
    id: "fc-44",
    topic: "rest_xml_json",
    priority: "high",
    question: "JSON in Dokumentendatenbanken: Wann wählt man Embedding, wann Referencing (Winter 2023/24)?",
    hint: "Eingebettetes Array vs. Fremdschlüssel-ID in zweiter Collection.",
    answer: "<ul><li><strong>Embedding (verschachteltes Array):</strong> Sehr <strong>schnelle Lesezugriffe</strong> (keine Joins nötig), ideal für 1:n-Daten, die fast immer zusammen gelesen werden. Risiko: Redundanz & große Dokumente.</li><li><strong>Referencing (ID-Verweis auf 2. Collection):</strong> Vermeidet Redundanzen, ideal bei <strong>n:m-Beziehungen</strong> oder Daten, die häufig unabhängig geändert werden.</li></ul>"
  },
  {
    id: "fc-45",
    topic: "rest_xml_json",
    priority: "high",
    question: "Nenne 4 typische JSON-Syntaxfehler, die in Prüfungen versteckt werden.",
    hint: "Anführungszeichen, Kommas, Kommentare.",
    answer: "<ol><li>Einfache Anführungszeichen <code>'text'</code> statt doppelter <code>\"text\"</code>.</li><li>Fehlende Anführungszeichen um Schlüsselnamen (<code>{ name: \"Max\" }</code> ist ungültig!).</li><li>Abschließendes Komma nach dem letzten Element (<strong>Trailing Comma</strong>).</li><li>Kommentare (<code>//</code> oder <code>/* */</code>) sind in Standard-JSON verboten!</li></ol>"
  },
  {
    id: "fc-46",
    topic: "rest_xml_json",
    priority: "high",
    question: "XML: Was ist der Unterschied zwischen 'wohlgeformt' (well-formed) und 'gültig' (valid)?",
    hint: "Allgemeine Syntaxregeln vs. Schema/DTD!",
    answer: "<ul><li><strong>Wohlgeformt (well-formed):</strong> Erfüllt die allgemeinen XML-Syntaxregeln (genau 1 Root-Element, alle Tags geschlossen & korrekt verschachtelt, Case-Sensitive, Attributwerte in Anführungszeichen, Sonderzeichen maskiert).</li><li><strong>Gültig (valid):</strong> Ist wohlgeformt <strong>UND</strong> entspricht zusätzlich einer definierten Strukturvorschrift (<strong>DTD</strong> oder <strong>XSD</strong>).</li></ul>",
    trap: "Ein XML-Dokument kann wohlgeformt, aber NICHT gültig sein – niemals aber gültig, ohne wohlgeformt zu sein!"
  },
  {
    id: "fc-47",
    topic: "rest_xml_json",
    priority: "high",
    question: "Was bedeuten in einer XML-DTD die Operatoren ?, *, +, (a,b), (a|b) sowie #REQUIRED und #IMPLIED?",
    hint: "Häufigkeit, Reihenfolge/Auswahl und Pflichtattribute.",
    answer: "<ul><li><em>Kein Zeichen:</em> genau 1× | <code>?</code> = 0 oder 1× | <code>*</code> = 0 bis n× | <code>+</code> = <strong>mind. 1×</strong></li><li><code>(a, b)</code> = exakte <strong>Reihenfolge</strong> | <code>(a | b)</code> = <strong>entweder</strong> a <strong>oder</strong> b</li><li><code>#REQUIRED</code> = Pflichtattribut | <code>#IMPLIED</code> = optionales Attribut | <code>#PCDATA</code> = Textinhalt | Typ <code>ID</code> = eindeutig & startet nicht mit Ziffer!</li></ul>"
  },
  {
    id: "fc-48",
    topic: "rest_xml_json",
    priority: "high",
    question: "Welche Stolperfallen gibt es beim Datenaustausch über CSV?",
    hint: "Trennzeichen, Anführungszeichen, Kodierung, Struktur.",
    answer: "<ul><li><strong>Zeichenkodierung:</strong> Einheitlich <strong>UTF-8</strong> nutzen (sonst kaputte Umlaute).</li><li><strong>Trennzeichen & Quoting:</strong> Komma vs. Semikolon (DE-Excel); enthält ein Wert das Trennzeichen, muss er in <code>\"...\"</code> stehen (interne <code>\"</code> verdoppeln).</li><li><strong>Keine Typen/Hierarchien:</strong> Alles ist Text, verschachtelte Objekte schwer abbildbar.</li></ul>"
  },

  // ======================== 5. TESTS (C0–C2/TDD), SORTIEREN, SQL-PROFI & CPS ========================
  {
    id: "fc-49",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Erkläre Anweisungs- (C0), Zweig- (C1) und Pfadüberdeckung (C2) inkl. Inklusionsregel!",
    hint: "Welche Überdeckung schließt welche automatisch mit ein?",
    answer: "<ul><li><strong>C0 (Anweisungsüberdeckung):</strong> Jede Anweisung mind. 1× ausgeführt.</li><li><strong>C1 (Zweigüberdeckung):</strong> Jede Verzweigung (<code>true</code> UND <code>false</code> jeder Bedingung) mind. 1× durchlaufen → schließt <strong>C0 automatisch ein</strong>!</li><li><strong>C2 (Pfadüberdeckung):</strong> Jede mögliche Kombination von Zweigen (Start → Ende) mind. 1× durchlaufen → schließt <strong>C1 & C0 automatisch ein</strong>!</li></ul>",
    trap: "In Sommer 2024 gab es 17 Punkte auf Definition + Pfadauflistung (C0/C1/C2)!"
  },
  {
    id: "fc-50",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Was ist ein Regressionstest – und wie funktioniert TDD (Test-Driven Development)?",
    hint: "Nach Änderungen erneut testen vs. Red → Green → Refactor.",
    answer: "<ul><li><strong>Regressionstest:</strong> Wiederholen bestehender Tests nach Code-Änderungen/Bugfixes, um sicherzustellen, dass bisherige Funktionen weiter fehlerfrei laufen.</li><li><strong>TDD (Red → Green → Refactor):</strong> 1. Zuerst fehlschlagenden Unit-Test schreiben (<em>Red</em>) → 2. Minimalen Code schreiben, bis Test besteht (<em>Green</em>) → 3. Code sauber refaktorisieren (<em>Refactor</em>).</li></ul>"
  },
  {
    id: "fc-51",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Wofür stehen die F.I.R.S.T.-Prinzipien bei Unit-Tests (Sommer 2022)?",
    hint: "5 englische Adjektive für schnelle, unabhängige, automatisierte Tests.",
    answer: "<ul><li><strong>F</strong>ast – schnell ausführbar</li><li><strong>I</strong>ndependent / Isolated – unabhängig voneinander (beliebige Reihenfolge)</li><li><strong>R</strong>epeatable – jederzeit reproduzierbar (ohne externe Abhängigkeiten)</li><li><strong>S</strong>elf-Validating – automatisches Pass/Fail ohne manuelles Prüfen</li><li><strong>T</strong>imely – zeitnah zum Code geschrieben (bei TDD sogar davor)</li></ul>"
  },
  {
    id: "fc-52",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Was ist der Unterschied zwischen Lineare Suche und Binäre Suche (Voraussetzung & Laufzeit)?",
    hint: "O(n) vs. O(log n) – welche Bedingung braucht die Binäre Suche?",
    answer: "<ul><li><strong>Lineare Suche:</strong> Prüft Element für Element. Funktioniert immer (auch unsortiert), Laufzeit <code>O(n)</code>.</li><li><strong>Binäre Suche:</strong> Prüft das mittlere Element und halbiert den Suchbereich in jedem Schritt → extrem schnell <code>O(log n)</code>, <strong>setzt aber ein sortiertes Array voraus</strong>!</li></ul>"
  },
  {
    id: "fc-53",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Erkläre das Prinzip von Selection Sort und Insertion Sort (und den Unterschied zu Bubble Sort).",
    hint: "Minimum suchen & nach vorn tauschen vs. wie Spielkarten einsortieren.",
    answer: "<ul><li><strong>Bubble Sort:</strong> Nachbarn vergleichen & tauschen, größtes Element wandert nach hinten (viele Tauschvorgänge).</li><li><strong>Selection Sort:</strong> Sucht in jedem Durchlauf das <strong>kleinste Element</strong> im unsortierten Rest und tauscht es nach vorn (wenige Tauschvorgänge, immer <code>O(n²)</code>).</li><li><strong>Insertion Sort:</strong> Nimmt das nächste Element und fügt es an der richtigen Stelle im <strong>bereits sortierten vorderen Teil</strong> ein (wie Spielkarten; bei fast sortierten Daten <code>O(n)</code>!).</li></ul>"
  },
  {
    id: "fc-54",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Vor- und Nachteile von Rekursion gegenüber Iteration (Winter 2022/23)?",
    hint: "Lesbarkeit/Bäume vs. Call-Stack-Speicher & StackOverflow.",
    answer: "<strong>Vorteile:</strong> Oft kürzer, eleganter und natürlicher für hierarchische Daten (Bäume, Verzeichnisse, Quicksort).<br><strong>Nachteile:</strong> Höherer Speicher- & Zeitaufwand durch Call-Stack-Frames; fehlt die <strong>Abbruchbedingung</strong> (oder ist die Tiefe zu groß), droht ein <code>StackOverflowError</code>."
  },
  {
    id: "fc-55",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Was sind Funktionale Programmierung, Linker und Programmgenerator (Dok. 2: 04.06–04.07)?",
    hint: "Pure Functions, Objektdateien verbinden, Code aus Modellen erzeugen.",
    answer: "<ul><li><strong>Funktionale Programmierung:</strong> Funktionen als Werte (First-Class), <strong>keine Seiteneffekte</strong> (Pure Functions), unveränderliche Daten (Immutability), <code>map/filter/reduce</code>.</li><li><strong>Linker:</strong> Verbindet kompilierte Objektdateien & Bibliotheken zu einer ausführbaren Datei.</li><li><strong>Programmgenerator:</strong> Erzeugt automatisch Quellcode aus Modellen/Spezifikationen (z. B. UML, OpenAPI).</li></ul>"
  },
  {
    id: "fc-56",
    topic: "tests_algo_sql",
    priority: "high",
    question: "SQL: Unterschied zwischen UNION und UNION ALL (Sommer 2024 – 12 Punkte!)?",
    hint: "Duplikate & Performance + Voraussetzung an die Spalten.",
    answer: "Beide kombinieren die Ergebnismengen zweier <code>SELECT</code>-Abfragen (gleiche Spaltenanzahl & kompatible Datentypen erforderlich!).<ul><li><strong>UNION:</strong> Entfernt automatisch Duplikate (langsamer, da sortiert/geprüft wird).</li><li><strong>UNION ALL:</strong> Behält <strong>alle Zeilen inkl. Duplikate</strong> → schneller!</li></ul>"
  },
  {
    id: "fc-57",
    topic: "tests_algo_sql",
    priority: "high",
    question: "SQL-DCL: Wie legt man einen Benutzer an, vergibt Leserechte und entzieht Rechte wieder?",
    hint: "CREATE USER, GRANT, REVOKE (Sommer 2023 & verstärkt ab 2025!).",
    answer: "<pre class=\"code-block\"><code>CREATE USER 'Maier' IDENTIFIED BY 'geheim';\nGRANT SELECT, INSERT ON Auftrag TO 'Maier';\nREVOKE INSERT ON Auftrag FROM 'Maier';</code></pre>"
  },
  {
    id: "fc-58",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Unterschied zwischen View, Stored Procedure, Trigger und Index in einer Datenbank (Sommer 2022)?",
    hint: "Virtuelle Tabelle, gespeicherte Logik, automatisches Event, Suchbeschleuniger.",
    answer: "<ul><li><strong>View:</strong> Gespeicherte <code>SELECT</code>-Abfrage (virtuelle Tabelle) für Vereinfachung & Datenschutz.</li><li><strong>Stored Procedure:</strong> Auf dem DB-Server gespeicherte Prozedur mit SQL-Logik (reduziert Netzwerklast).</li><li><strong>Trigger:</strong> Wird automatisch bei <code>INSERT/UPDATE/DELETE</code> ausgelöst (z. B. Audit-Log).</li><li><strong>Index:</strong> Datenstruktur (meist B-Baum) für <strong>schnelleres Suchen/Filtern</strong> – verlangsamt aber <code>INSERT/UPDATE/DELETE</code> leicht und braucht extra Speicher.</li></ul>"
  },
  {
    id: "fc-59",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Erkläre die Transaktionsfehler Dirty Read und Lost Update!",
    hint: "Unbestätigte Daten lesen vs. paralleles Überschreiben.",
    answer: "<ul><li><strong>Dirty Read:</strong> Transaktion B liest Daten, die Transaktion A geändert, aber noch nicht per <code>COMMIT</code> bestätigt hat – macht A ein <code>ROLLBACK</code>, arbeitet B mit ungültigen Daten!</li><li><strong>Lost Update:</strong> A und B lesen gleichzeitig Kontostand 100 € und speichern beide ihr Update → eine Änderung wird überschrieben und geht verloren. Schutz: Sperrverfahren / Isolation Levels.</li></ul>"
  },
  {
    id: "fc-60",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Was sind Cyber-physische Systeme (CPS) – und was unterscheidet Polling von Interrupt/Event-driven?",
    hint: "Sensoren + Software + Aktoren; zyklisch fragen vs. bei Ereignis melden.",
    answer: "<strong>CPS</strong> verbinden physische Komponenten (<strong>Sensoren</strong> messen, <strong>Aktoren</strong> handeln) mit vernetzter Software.<br><ul><li><strong>Polling:</strong> Software fragt Sensor zyklisch im festen Takt ab (einfach, aber mehr Strom/CPU-Last oder Verzögerung).</li><li><strong>Interrupt / Event-driven:</strong> Sensor meldet sich nur bei Grenzwert/Änderung → energiesparend & schnelle Reaktion.</li></ul>"
  },
  {
    id: "fc-61",
    topic: "tests_algo_sql",
    priority: "high",
    question: "Wofür nutzt man Bash, PowerShell und Python bei der Skript-Automatisierung (03.07)?",
    hint: "Linux-Shell vs. Windows-Objekt-Shell vs. plattformunabhängige Allzwecksprache.",
    answer: "<ul><li><strong>Bash:</strong> Linux/macOS-Shell für Cronjobs, Dateiverarbeitung, Log-Auswertung, Build/Deploy-Skripte (Text-Pipes).</li><li><strong>PowerShell:</strong> Objektorientierte Shell (primär Windows/AD), reicht echte <strong>Objekte</strong> statt nur Text durch die Pipeline.</li><li><strong>Python:</strong> Plattformunabhängig, sehr gut lesbar, riesige Bibliotheken → ideal für API-Skripte, CSV/JSON/XML-Konvertierung & Testautomatisierung.</li></ul>"
  },

  // ======================== 6. IT-BETRIEB, NETZWERKE & SPEICHER (KOMPAKT) ========================
  {
    id: "fc-62",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Ordne Switch, Router, TCP/UDP, IP/IPsec, MAC/VLAN und HTTP/DNS den OSI-Schichten zu!",
    hint: "Schicht 2 = MAC/Switch/VLAN, 3 = IP/Router, 4 = TCP/UDP, 7 = HTTP/DNS.",
    answer: "<ul><li><strong>Schicht 2 (Sicherung):</strong> MAC-Adresse, <strong>Switch</strong>, Bridge, VLAN, ARP</li><li><strong>Schicht 3 (Vermittlung):</strong> IPv4/IPv6, <strong>Router</strong>, IPsec, ICMP</li><li><strong>Schicht 4 (Transport):</strong> <strong>TCP / UDP</strong>, Ports</li><li><strong>Schicht 7 (Anwendung):</strong> HTTP/HTTPS, DNS, DHCP, SMTP, SNMP, SMB</li></ul>"
  },
  {
    id: "fc-63",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Was ist der Unterschied zwischen TCP und UDP?",
    hint: "3-Way-Handshake & Sicherheit vs. Geschwindigkeit ohne Garantie.",
    answer: "<ul><li><strong>TCP:</strong> Verbindungsorientiert (3-Way-Handshake: <code>SYN → SYN-ACK → ACK</code>), prüft Reihenfolge & Vollständigkeit, sendet verlorene Pakete neu (HTTP, SQL, Mail).</li><li><strong>UDP:</strong> Verbindungslos, kein Handshake, keine Empfangsbestätigung → minimaler Overhead, sehr schnell (DNS, VoIP, Video-Streaming).</li></ul>"
  },
  {
    id: "fc-64",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Wofür stehen DNS, DHCP, Proxy und Reverse Proxy?",
    hint: "Namen→IP, automatische IP, Stellvertreter für Clients vs. Server.",
    answer: "<ul><li><strong>DNS:</strong> Übersetzt Domainnamen in IP-Adressen.</li><li><strong>DHCP:</strong> Vergibt IP-Adresse, Subnetzmaske, Gateway & DNS automatisch an Clients.</li><li><strong>Forward Proxy:</strong> Vermittelt Clients ins Internet (Filterung, Caching, Anonymisierung).</li><li><strong>Reverse Proxy:</strong> Steht vor Webservern (Loadbalancing, TLS-Terminierung, Schutz der Backend-Server).</li></ul>"
  },
  {
    id: "fc-65",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Erkläre VLAN, VPN (Site-to-Site vs. End-to-Site) sowie RADIUS vs. Kerberos.",
    hint: "Logische Netztrennung, verschlüsselter Tunnel, AAA vs. SSO-Tickets.",
    answer: "<ul><li><strong>VLAN:</strong> Logische Trennung eines physischen Netzwerks in getrennte Teilnetze (Sicherheit, weniger Broadcast).</li><li><strong>VPN:</strong> Verschlüsselter Tunnel (z. B. IPsec) übers Internet – <em>Site-to-Site</em> verbindet 2 Standorte, <em>End-to-Site</em> verbindet Einzelgeräte (Homeoffice).</li><li><strong>RADIUS:</strong> Zentrale Zugangskontrolle für Netzwerk/WLAN/VPN (AAA).</li><li><strong>Kerberos:</strong> Ticketbasiertes <strong>Single Sign-On</strong> (z. B. Windows Active Directory).</li></ul>"
  },
  {
    id: "fc-66",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Vergleiche RAID 0, 1, 5, 6 und 10 (Mindestplatten, Nutzkapazität, Ausfalltoleranz).",
    hint: "RAID ersetzt KEIN Backup!",
    answer: "<ul><li><strong>RAID 0 (min. 2):</strong> Striping, Nutzkapazität <code>n × C</code>, <strong>0 Platten Ausfalltoleranz!</strong></li><li><strong>RAID 1 (min. 2):</strong> Spiegelung, <code>1 × C</code> (50 %), 1 Platte.</li><li><strong>RAID 5 (min. 3):</strong> Parität, <code>(n - 1) × C</code>, 1 Platte.</li><li><strong>RAID 6 (min. 4):</strong> Doppelte Parität, <code>(n - 2) × C</code>, 2 Platten.</li><li><strong>RAID 10 (min. 4):</strong> Spiegeln + Striping, <code>(n / 2) × C</code>, 1 Platte pro Spiegelpaar.</li></ul>",
    trap: "RAID schützt nur gegen Hardware-Ausfall (Verfügbarkeit), NICHT gegen Löschen, Ransomware oder Feuer → ersetzt niemals ein Backup!"
  },
  {
    id: "fc-67",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Vergleiche Vollbackup, Differenzielles Backup und Inkrementelles Backup (inkl. 3-2-1-Regel).",
    hint: "Was wird gesichert und wie schnell geht der Restore?",
    answer: "<ul><li><strong>Vollbackup:</strong> Alles sichern → langsamstes Backup, <strong>schnellster Restore</strong> (1 Satz).</li><li><strong>Differenziell:</strong> Alle Änderungen seit letztem <strong>Vollbackup</strong> → Restore = Voll + letztes Diff.</li><li><strong>Inkrementell:</strong> Nur Änderungen seit <strong>letztem Backup</strong> → <strong>schnellstes Backup</strong>, kleinster Platz; Restore braucht Voll + <em>alle</em> inkrementellen Backups in Reihe!</li><li><strong>3-2-1-Regel:</strong> 3 Kopien, 2 verschiedene Medientypen, 1 Kopie extern/offline.</li></ul>"
  },
  {
    id: "fc-68",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Erkläre MTBF, MTTR, AFR, RPO und RTO im IT-Betrieb.",
    hint: "Verfügbarkeitsformel + Datenverlust vs. Ausfallzeit beim Disaster Recovery.",
    answer: "<ul><li><strong>MTBF:</strong> Mittlere Betriebszeit zwischen Ausfällen; <strong>MTTR:</strong> Mittlere Reparaturzeit → <code>Verfügbarkeit = MTBF / (MTBF + MTTR)</code>.</li><li><strong>AFR:</strong> Erwartete jährliche Ausfallrate (%).</li><li><strong>RPO (Recovery Point Objective):</strong> Maximal tolerierbarer <strong>Datenverlust</strong> (Zeitpunkt des letzten Backups).</li><li><strong>RTO (Recovery Time Objective):</strong> Maximal tolerierbare <strong>Ausfallzeit</strong> bis Wiederanlauf.</li></ul>"
  },
  {
    id: "fc-69",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Wofür stehen SNMP, S.M.A.R.T., Predictive Maintenance, Ticketsystem, SLA und SOP?",
    hint: "Monitoring + Service Management (Sommer 2022: 12 Punkte für Ticketsystem/SLA!).",
    answer: "<ul><li><strong>SNMP:</strong> Protokoll zum Abfragen von Netzwerk-/Server-Status & Alarmen (<em>Traps</em>).</li><li><strong>S.M.A.R.T.:</strong> Festplatten-Selbstdiagnose → ermöglicht <strong>Predictive Maintenance</strong> (Wartung <em>vor</em> Ausfall).</li><li><strong>Ticketsystem:</strong> Zentrale Erfassung, Priorisierung, Zuweisung & Historie von Störungen.</li><li><strong>SLA:</strong> Vertragliche Servicequalität (Verfügbarkeit, Reaktions-/Lösungszeiten, Support-Level 1–3).</li><li><strong>SOP:</strong> Standardisierte Schritt-für-Schritt-Betriebsanweisung.</li></ul>"
  },
  {
    id: "fc-70",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Was ist der Unterschied zwischen NAS und SAN (Protokolle, Zugriffsebene, Einsatz)?",
    hint: "Dateiebene im LAN vs. Blockebene im eigenen Speichernetz.",
    answer: "<ul><li><strong>NAS (Network Attached Storage):</strong> Zugriff auf <strong>Dateiebene (File-Level)</strong> über normales Ethernet-LAN mit <strong>SMB/CIFS</strong> oder <strong>NFS</strong>. Günstig, ideal für Dateifreigaben/KMU.</li><li><strong>SAN (Storage Area Network):</strong> Zugriff auf <strong>Blockebene (Block-Level)</strong> (wirkt wie lokale Platte) über dediziertes Netz mit <strong>Fibre Channel</strong> oder <strong>iSCSI</strong>. Extrem performant, ideal für Datenbanken/VMs.</li></ul>"
  },
  {
    id: "fc-71",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Unterschied zwischen On-Premises, IaaS, PaaS, SaaS sowie Data Lake vs. Data Warehouse?",
    hint: "Wie viel verwaltet der Cloud-Anbieter? + Rohdaten vs. vorstrukturierte Daten.",
    answer: "<ul><li><strong>IaaS:</strong> VMs/Netz/Speicher (Kunde verwaltet OS & Apps) | <strong>PaaS:</strong> Laufzeit/DB (Kunde liefert nur Code) | <strong>SaaS:</strong> Fertige Software im Browser.</li><li><strong>Data Lake:</strong> Speichert <strong>Rohdaten</strong> (strukturiert & unstrukturiert: JSON, XML, Logs, Bilder – <em>Schema-on-Read</em>).</li><li><strong>Data Warehouse:</strong> Speichert bereinigte, fest strukturierte Analysedaten (<em>Schema-on-Write</em>).</li></ul>"
  },
  {
    id: "fc-72",
    topic: "betrieb_speicher",
    priority: "medium",
    question: "Unterscheide Zutritts-, Zugangs- und Zugriffskontrolle sowie Port Security & BitLocker.",
    hint: "Gebäude → System-Login → konkrete Daten/Dateien.",
    answer: "<ul><li><strong>Zutritt:</strong> Physisch ins Gebäude/Serverraum (Transponder, Schloss).</li><li><strong>Zugang:</strong> Anmeldung am IT-System (Login, MFA, Smartcard).</li><li><strong>Zugriff:</strong> Berechtigungen auf konkrete Daten/Ordner (RBAC, Least Privilege).</li><li><strong>Port Security:</strong> Sperrt Switch-Ports für fremde MAC-Adressen (802.1X).</li><li><strong>BitLocker:</strong> Vollständige Laufwerksverschlüsselung (schützt bei Gerätediebstahl).</li></ul>"
  }
];
