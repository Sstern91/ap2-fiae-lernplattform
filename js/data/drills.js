/* ==========================================================================
   AP2 FIAE Active-Recall Drills: SQL, Pseudocode, XML/JSON & Rechenaufgaben
   type: 'blanks' (Lückentext im Code) | 'calc' (Rechen-/Kurzantwortaufgabe)
   ========================================================================== */

window.AP2_DRILLS = [
  // ---- SQL DRILLS ----
  {
    id: "d-sql-1",
    topic: "dok1_db_qm_sec",
    category: "SQL · Anti-Join",
    type: "blanks",
    title: "Kunden ohne Bestellung finden (Anti-Join)",
    prompt: "Vervollständige die SQL-Abfrage, um alle Kunden auszugeben, die noch keine einzige Bestellung aufgegeben haben:",
    template: "SELECT K.KundenID, K.Name\nFROM Kunde K\n{{0}} JOIN Bestellung B ON K.KundenID = B.KundenID\nWHERE B.BestellID {{1}};",
    blanks: [
      { answers: ["LEFT", "LEFT OUTER"], placeholder: "JOIN-Typ" },
      { answers: ["IS NULL"], placeholder: "NULL-Prüfung" }
    ],
    explanation: "Ein LEFT JOIN behält alle Kunden links – bei fehlender Bestellung sind die Spalten rechts NULL. Geprüft wird zwingend mit 'IS NULL' (niemals '= NULL')."
  },
  {
    id: "d-sql-2",
    topic: "tests_algo_sql",
    category: "SQL · Sommer 2024",
    type: "blanks",
    title: "Daten archivieren mit INSERT INTO ... SELECT",
    prompt: "Kopiere alle Kurse aus vergangenen Jahren aus 'AktienKurs' in die Tabelle 'AktienKursArchiv':",
    template: "{{0}} INTO AktienKursArchiv (AK_ID, AK_Datum, AK_Kurs)\n{{1}} AK_ID, AK_Datum, AK_Kurs\nFROM AktienKurs\nWHERE {{2}}(AK_Datum) < YEAR(TODAY);",
    blanks: [
      { answers: ["INSERT"], placeholder: "Befehl 1" },
      { answers: ["SELECT"], placeholder: "Befehl 2" },
      { answers: ["YEAR"], placeholder: "Datumsfunktion" }
    ],
    explanation: "Muster aus AP2 Sommer 2024 (8 Punkte): INSERT INTO ZielTabelle (...) SELECT ... FROM QuellTabelle WHERE YEAR(...) < YEAR(TODAY)."
  },
  {
    id: "d-sql-3",
    topic: "tests_algo_sql",
    category: "SQL · Sommer 2024",
    type: "blanks",
    title: "Zwei Tabellen kombinieren ohne Duplikat-Prüfung",
    prompt: "Kombiniere die Auswertungen aus 'AktienKurs' und 'AktienKursArchiv' performant (alle Zeilen behalten) und sortiere absteigend nach Jahr:",
    template: "SELECT YEAR(Datum) AS Jahr, COUNT(*) AS Anz FROM AktienKurs GROUP BY YEAR(Datum)\n{{0}}\nSELECT YEAR(Datum), COUNT(*) FROM AktienKursArchiv GROUP BY YEAR(Datum)\nORDER BY Jahr {{1}};",
    blanks: [
      { answers: ["UNION ALL"], placeholder: "Mengenoperator" },
      { answers: ["DESC"], placeholder: "Sortierrichtung" }
    ],
    explanation: "UNION ALL hängt beide Ergebnismengen direkt aneinander ohne teure Duplikat-Entfernung. DESC sortiert absteigend (neuestes Jahr zuerst)."
  },
  {
    id: "d-sql-4",
    topic: "tests_algo_sql",
    category: "SQL · DCL",
    type: "blanks",
    title: "Rechteverwaltung (DCL – Sommer 2023 & Katalog 2024)",
    prompt: "Gib dem Benutzer 'Maier' Leserechte auf die Tabelle 'Objekt' und entziehe dem Benutzer 'Gast' anschließend Schreibrechte (INSERT):",
    template: "{{0}} SELECT ON Objekt TO Maier;\n{{1}} INSERT ON Objekt {{2}} Gast;",
    blanks: [
      { answers: ["GRANT"], placeholder: "Recht vergeben" },
      { answers: ["REVOKE"], placeholder: "Recht entziehen" },
      { answers: ["FROM"], placeholder: "Schlüsselwort" }
    ],
    explanation: "DCL-Syntax merken: GRANT <Recht> ON <Tabelle> TO <User> und REVOKE <Recht> ON <Tabelle> FROM <User>."
  },
  {
    id: "d-sql-5",
    topic: "dok1_db_qm_sec",
    category: "SQL · GROUP BY & HAVING",
    type: "blanks",
    title: "Gruppen nach Anzahl filtern (WHERE vs. HAVING)",
    prompt: "Zeige alle Abteilungen mit ihrem Durchschnittsgehalt, aber nur Abteilungen mit mehr als 5 Mitarbeitern:",
    template: "SELECT Abteilung, {{0}}(Gehalt) AS Schnitt\nFROM Mitarbeiter\n{{1}} BY Abteilung\n{{2}} COUNT(*) > 5;",
    blanks: [
      { answers: ["AVG"], placeholder: "Aggregatfunktion" },
      { answers: ["GROUP"], placeholder: "Gruppierung" },
      { answers: ["HAVING"], placeholder: "Gruppenfilter" }
    ],
    explanation: "Durchschnitt = AVG(). Da COUNT(*) eine Aggregatfunktion ist, darf sie NICHT in WHERE stehen, sondern muss zwingend in HAVING!"
  },

  // ---- PSEUDOCODE & ALGORITHMEN ----
  {
    id: "d-algo-1",
    topic: "tests_algo_sql",
    category: "Pseudocode · Selection Sort",
    type: "blanks",
    title: "Selection Sort (aufsteigend) vervollständigen",
    prompt: "Ergänze die fehlenden Kernelemente des Selection-Sort-Algorithmus:",
    template: "for i = 0 to arr.length - 2\n  minIdx = {{0}}\n  for j = i + 1 to arr.length - 1\n    if arr[j] {{1}} arr[minIdx] then\n      minIdx = {{2}}\n    end if\n  end for\n  // Tausche arr[i] und arr[minIdx]\nend for",
    blanks: [
      { answers: ["i"], placeholder: "Start-Index" },
      { answers: ["<"], placeholder: "Operator" },
      { answers: ["j"], placeholder: "Neues Minimum" }
    ],
    explanation: "Selection Sort startet mit minIdx = i, vergleicht jedes arr[j] < arr[minIdx] und merkt sich den Index j des kleinsten gefundenen Elements."
  },
  {
    id: "d-algo-2",
    topic: "tests_algo_sql",
    category: "Pseudocode · Insertion Sort",
    type: "blanks",
    title: "Insertion Sort (aufsteigend) vervollständigen",
    prompt: "Vervollständige die innere Verschiebe-Schleife beim Insertion Sort:",
    template: "for i = 1 to arr.length - 1\n  key = arr[i]\n  j = i - 1\n  while j >= 0 AND arr[j] {{0}} key\n    arr[j + 1] = {{1}}\n    j = j - 1\n  end while\n  arr[{{2}}] = key\nend for",
    blanks: [
      { answers: [">"], placeholder: "Vergleich" },
      { answers: ["arr[j]"], placeholder: "Verschieben" },
      { answers: ["j + 1", "j+1"], placeholder: "Ziel-Index" }
    ],
    explanation: "Alle Elemente links von i, die größer (>) als key sind, werden um eine Stelle nach rechts (arr[j+1] = arr[j]) geschoben; am Ende wird key an Position j + 1 eingesetzt."
  },

  // ---- REST / XML / DTD ----
  {
    id: "d-rest-1",
    topic: "rest_xml_json",
    category: "REST · HTTP-Request",
    type: "blanks",
    title: "Authentifizierten REST-Request ergänzen",
    prompt: "Ein Client sendet ein neues JSON-Objekt mit einem OAuth-Bearer-Token an den Endpunkt /api/artikel:",
    template: "{{0}} /api/artikel HTTP/1.1\n{{1}}: application/json\nAuthorization: {{2}} eyJhbGciOi...",
    blanks: [
      { answers: ["POST"], placeholder: "HTTP-Methode" },
      { answers: ["Content-Type", "content-type"], placeholder: "Body-Header" },
      { answers: ["Bearer", "bearer"], placeholder: "Auth-Typ" }
    ],
    explanation: "Neuanlage = POST, Format des gesendeten Bodys = Content-Type: application/json, OAuth-Token = Authorization: Bearer <Token>."
  },
  {
    id: "d-xml-1",
    topic: "rest_xml_json",
    category: "XML · DTD-Definition",
    type: "blanks",
    title: "XML-DTD richtig formulieren",
    prompt: "Definiere in der DTD: Ein <auftrag> enthält genau einen <kunde> gefolgt von mindestens einer <position>. Das Attribut 'id' vom Typ ID ist Pflicht:",
    template: "<!ELEMENT auftrag (kunde, position{{0}})>\n<!ELEMENT kunde ({{1}})>\n<!ATTLIST auftrag id ID {{2}}>",
    blanks: [
      { answers: ["+"], placeholder: "Operator 1..n" },
      { answers: ["#PCDATA"], placeholder: "Text-Inhalt" },
      { answers: ["#REQUIRED"], placeholder: "Pflichtattribut" }
    ],
    explanation: "+ steht für mindestens 1-mal (1..n), #PCDATA für normalen Textinhalt und #REQUIRED für ein zwingend erforderliches Attribut."
  },

  // ---- RECHEN- & LOGIK-DRILLS ----
  {
    id: "d-calc-1",
    topic: "dok1_recht_uml",
    category: "Rechnen · Dateigröße (Winter 23/24)",
    type: "calc",
    title: "Unkomprimierte Bildgröße in MiB berechnen",
    prompt: "Berechne die unkomprimierte Dateigröße eines 4K-Bildes (3840 × 2160 Pixel) bei 32 Bit Farbtiefe in MiB (auf 2 Nachkommastellen gerundet, z. B. 12,34):",
    accepted: ["31,64", "31.64", "31,64 MiB", "31.64 MiB"],
    unit: "MiB",
    hint: "3840 × 2160 × 32 Bit → ÷ 8 für Byte → ÷ 1024 ÷ 1024 für MiB!",
    explanation: "3840 × 2160 × 32 Bit = 265.420.800 Bit ÷ 8 = 33.177.600 Byte. Für MiB (Binärpräfix): 33.177.600 ÷ 1024 ÷ 1024 = 31,64 MiB (dezimal wären es 33,18 MB!)."
  },
  {
    id: "d-calc-2",
    topic: "tests_algo_sql",
    category: "Logik · White-Box C2 (Sommer 2024)",
    type: "calc",
    title: "Anzahl möglicher Pfade (Pfadüberdeckung C2)",
    prompt: "Ein Programm enthält drei unabhängige, aufeinanderfolgende if-else-Verzweigungen (keine Schleifen). Wie viele Pfade gibt es insgesamt für 100 % Pfadüberdeckung (C2)?",
    accepted: ["8", "8 Pfade"],
    unit: "Pfade",
    hint: "Jede unabhängige if-else-Verzweigung verdoppelt die Kombinationsmöglichkeiten (2^n).",
    explanation: "Bei 3 unabhängigen 2-Wege-Verzweigungen gibt es 2 × 2 × 2 = 2³ = 8 verschiedene Pfade. (Für 100 % Zweigüberdeckung C1 würden dagegen bereits 2 Testfälle reichen!)"
  },
  {
    id: "d-calc-3",
    topic: "betrieb_speicher",
    category: "Rechnen · RAID-Kapazität",
    type: "calc",
    title: "Nutzkapazität eines RAID-6-Verbunds",
    prompt: "Ein Storage-Server besitzt 6 Festplatten mit je 8 TB Kapazität in einem RAID-6-Verbund. Wie groß ist die nutzbare Gesamtkapazität in TB?",
    accepted: ["32", "32 TB", "32TB"],
    unit: "TB",
    hint: "Formel für RAID 6 (doppelte Parität): (n - 2) × C",
    explanation: "RAID 6 nutzt 2 Plattenkapazitäten für doppelte Parität (Ausfalltoleranz: 2 Platten): (6 - 2) × 8 TB = 4 × 8 TB = 32 TB."
  },
  {
    id: "d-calc-4",
    topic: "betrieb_speicher",
    category: "Rechnen · Verfügbarkeit (MTBF)",
    type: "calc",
    title: "Systemverfügbarkeit aus MTBF und MTTR berechnen",
    prompt: "Ein Webserver hat eine MTBF von 990 Stunden und eine MTTR von 10 Stunden. Wie hoch ist seine Verfügbarkeit in Prozent (ganze Zahl)?",
    accepted: ["99", "99%", "99 %"],
    unit: "%",
    hint: "Verfügbarkeit V = MTBF / (MTBF + MTTR)",
    explanation: "V = 990 / (990 + 10) = 990 / 1000 = 0,99 = 99 %."
  },
  {
    id: "d-calc-5",
    topic: "krypto_oauth",
    category: "Rechnen · Symmetrische Schlüssel",
    type: "calc",
    title: "Schlüsselanzahl bei symmetrischer Verschlüsselung",
    prompt: "6 Kommunikationspartner möchten paarweise vertraulich und rein symmetrisch miteinander kommunizieren. Wie viele verschiedene geheime Schlüssel werden insgesamt benötigt?",
    accepted: ["15", "15 Schlüssel"],
    unit: "Schlüssel",
    hint: "Formel: n × (n - 1) ÷ 2",
    explanation: "6 × 5 ÷ 2 = 15 Schlüssel. Genau dieses quadratische Wachstum (n·(n-1)/2) löst die asymmetrische Verschlüsselung (dort nur 6 Schlüsselpaare = 12 Schlüssel)."
  }
];
