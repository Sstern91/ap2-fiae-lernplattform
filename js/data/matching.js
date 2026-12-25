/* ==========================================================================
   AP2 FIAE Zuordnungs-Trainer (8 prüfungsnahe Matching-Sets)
   ========================================================================== */

window.AP2_MATCHING = [
  {
    id: "m-rest",
    topic: "rest_xml_json",
    title: "REST-API: HTTP-Methoden & Statuscodes",
    description: "Ordne jede HTTP-Methode bzw. jeden Statuscode der exakten Bedeutung zu (wie Sommer 2024).",
    pairs: [
      { left: "POST /kunden", right: "CREATE – Neue Ressource anlegen (nicht idempotent)" },
      { left: "PUT /kunden/42", right: "UPDATE – Ressource vollständig ersetzen (idempotent)" },
      { left: "PATCH /kunden/42", right: "UPDATE – Nur einzelne Teilfelder einer Ressource ändern" },
      { left: "401 Unauthorized", right: "Nicht authentifiziert (Login/Token fehlt oder ungültig)" },
      { left: "403 Forbidden", right: "Authentifiziert, aber fehlende Berechtigung (Autorisierung)" },
      { left: "204 No Content", right: "Erfolgreich ausgeführt (z. B. nach DELETE), leerer Body" }
    ]
  },
  {
    id: "m-krypto",
    topic: "krypto_oauth",
    title: "Kryptografie, Signatur & OAuth 2.0",
    description: "Nie wieder Schlüssel verwechseln: Ordne Verfahren & Schlüssel richtig zu!",
    pairs: [
      { left: "Public Key des Empfängers", right: "Asymmetrisches Verschlüsseln (Vertraulichkeit)" },
      { left: "Private Key des Absenders", right: "Digitale Signatur erstellen (Authentizität & Integrität)" },
      { left: "Symmetrischer Session Key", right: "Schnelle Nutzdaten-Verschlüsselung nach TLS-Handshake" },
      { left: "Argon2 / bcrypt + Salt", right: "Sichere Passwortspeicherung gegen Rainbow-Tables" },
      { left: "X.509-Zertifikat (CA)", right: "Beglaubigte Bindung von Public Key an Domain/Identität" },
      { left: "OAuth 2.0 Access Token", right: "API-Zugriff für Client-App ohne Nutzerpasswort" }
    ]
  },
  {
    id: "m-nosql",
    topic: "dok1_db_qm_sec",
    title: "Relationales RDBMS ↔ Dokumentendatenbank (NoSQL)",
    description: "Original-Prüfungsmuster aus Winter 2023/24: Verbinde die entsprechenden Konzepte!",
    pairs: [
      { left: "Table (Tabelle)", right: "Collection" },
      { left: "Record / Row (Datensatz)", right: "Document (z. B. JSON/BSON)" },
      { left: "Column (Spalte)", right: "Field (Schlüssel-Wert-Paar)" },
      { left: "ACID", right: "Strenge Transaktionskonsistenz (RDBMS)" },
      { left: "BASE", right: "Hohe Verfügbarkeit & Eventual Consistency (NoSQL)" },
      { left: "Embedding (Array im Dokument)", right: "Schneller Lesezugriff ohne Joins bei 1:n" }
    ]
  },
  {
    id: "m-dtd",
    topic: "rest_xml_json",
    title: "XML-DTD Operatoren & Attribute",
    description: "Typische Prüfpunkte bei der XML/DTD-Fehlersuche (wie Winter 2022/23).",
    pairs: [
      { left: "position+", right: "Element muss mindestens 1-mal vorkommen (1..n)" },
      { left: "rabatt?", right: "Element ist optional: 0 oder 1-mal" },
      { left: "kommentar*", right: "Element darf 0 bis beliebig oft vorkommen" },
      { left: "(a, b)", right: "Exakte Reihenfolge: erst a, dann b" },
      { left: "(a | b)", right: "Auswahl: entweder a oder b" },
      { left: "#REQUIRED", right: "Pflichtattribut – Fehlen macht XML ungültig (invalid)" }
    ]
  },
  {
    id: "m-tests",
    topic: "tests_algo_sql",
    title: "Softwaretests & Qualitätssicherung",
    description: "White-Box, Black-Box, TDD und Testarten sicher unterscheiden.",
    pairs: [
      { left: "C0 (Anweisungsüberdeckung)", right: "Jede Code-Zeile/Anweisung mind. 1× ausführen" },
      { left: "C1 (Zweigüberdeckung)", right: "Jedes true UND false jeder Bedingung testen (inkl. C0)" },
      { left: "C2 (Pfadüberdeckung)", right: "Alle möglichen Kombinationen von Zweigen testen (inkl. C1)" },
      { left: "Regressionstest", right: "Alte Tests nach Code-Änderung erneut ausführen" },
      { left: "TDD (Red-Green-Refactor)", right: "Erst fehlschlagenden Test, dann minimalen Code schreiben" },
      { left: "Grenzwertanalyse", right: "Black-Box: Ränder testen (bei 1..100 → 0, 1, 100, 101)" }
    ]
  },
  {
    id: "m-uml",
    topic: "dok1_recht_uml",
    title: "UML-Beziehungen & Diagrammtypen",
    description: "Pfeile, Rauten und Einsatzgebiete der 5 AP2-UML-Diagramme.",
    pairs: [
      { left: "«include» (Use-Case)", right: "Pflicht-Einbindung: Pfeil von Basis → eingebundenem Fall" },
      { left: "«extend» (Use-Case)", right: "Optionale Erweiterung: Pfeil von Erweiterung → Basis" },
      { left: "Aggregation (◇)", right: "Schwache Teil-Ganzes-Beziehung (Teile leben weiter)" },
      { left: "Komposition (◆)", right: "Starke Existenzabhängigkeit (Teile sterben mit Ganzem)" },
      { left: "Sequenzdiagramm", right: "Zeitliche Abfolge von Nachrichten zwischen Objekten" },
      { left: "Zustandsdiagramm", right: "Lebenszyklus & Übergänge (Events/Guards) eines Objekts" }
    ]
  },
  {
    id: "m-osi",
    topic: "betrieb_speicher",
    title: "OSI-Schichten, Protokolle & Komponenten",
    description: "Kompakt-Training für Netzwerkgrundlagen (Dok. 2 Block 01).",
    pairs: [
      { left: "Schicht 2 (Sicherung)", right: "MAC-Adresse, Switch, VLAN, ARP" },
      { left: "Schicht 3 (Vermittlung)", right: "IPv4/IPv6, Router, IPsec" },
      { left: "Schicht 4 (Transport)", right: "TCP (zuverlässig) & UDP (schnell), Ports" },
      { left: "Schicht 7 (Anwendung)", right: "HTTP/HTTPS, DNS, DHCP, SNMP, SMB" },
      { left: "NAS (File-Level)", right: "Dateifreigaben im LAN über SMB/NFS" },
      { left: "SAN (Block-Level)", right: "Dediziertes Speichernetz über Fibre Channel / iSCSI" }
    ]
  },
  {
    id: "m-raid-gobd",
    topic: "betrieb_speicher",
    title: "RAID, Backup, TOM & GoBD-Fristen",
    description: "Wichtige Zahlen & Begriffe aus Betriebssicherheit und Archivierung.",
    pairs: [
      { left: "RAID 0 (min. 2 Platten)", right: "Striping: volle Kapazität, 0 Platten Ausfalltoleranz" },
      { left: "RAID 5 (min. 3 Platten)", right: "Verteilte Parität: (n-1)×C Kapazität, 1 Platte Ausfall" },
      { left: "Inkrementelles Backup", right: "Schnellstes Backup, Restore braucht Voll + alle Inkr." },
      { left: "RPO vs. RTO", right: "Max. Datenverlust (RPO) vs. max. Ausfallzeit (RTO)" },
      { left: "Buchungsbelege (GoBD ab 2025)", right: "8 Jahre revisionssicher archivieren (vorher 10 J.)" },
      { left: "Zutritt → Zugang → Zugriff", right: "Gebäude → System-Login → konkrete Dateiberechtigung" }
    ]
  }
];
