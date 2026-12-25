# Lernzettel 04 – Kompakt-Überblick IT-Betrieb & Speicherlösungen (Dok. 2 Block 01 & 02)
**Katalog-Bezug:** Dok. 2 `01` (Betreiben von IT-Systemen) & `02` (Speicherlösungen)  
**Prüfungsrelevanz:** 🟡 **Mittlere Priorität (Absicherung für kurze Theoriefragen!)**  
*(In den 6 AO2020-FIAE-Altklausuren 2021–2024 kamen hieraus fast nur Ticketsystem/SLA und TLS/DNS dran. Für die 2. Auflage ab 2025 reicht dieses kompakte Begriffs- & Verständnis-Niveau – keine FISI-Tiefe!)*

---

## 1. Netzwerke & Protokolle (`01.01`–`01.07`)

### OSI-Schichtenmodell & Zuordnung (Merkspruch: *Alle Priester Saufen Tequila Nach Der Predigt*)
| Schicht | Name | Protokolle / Adressen | Typische Komponente |
| :---: | :--- | :--- | :--- |
| **7** | Anwendung (*Application*) | HTTP/HTTPS, DNS, DHCP, SMTP, SNMP, SMB | Proxy, Application-Firewall |
| **6** | Darstellung (*Presentation*) | TLS-Verschlüsselung, UTF-8, JSON/XML | – |
| **5** | Sitzung (*Session*) | Sitzungssteuerung (Sessions) | – |
| **4** | Transport (*Transport*) | **TCP** (verbindungsorientiert, sicher), **UDP** (verbindungslos, schnell), **Ports** | Firewall (Portfilter) |
| **3** | Vermittlung (*Network*) | **IPv4 / IPv6**, ICMP, IPsec | **Router** |
| **2** | Sicherung (*Data Link*) | Ethernet, **MAC-Adresse**, ARP, **VLAN** (802.1Q) | **Switch**, Bridge |
| **1** | Bitübertragung (*Physical*) | Kabel (Kupfer/LWL), WLAN-Funk, Bitstrom | Hub, Repeater |

*(TCP/IP-Modell fasst Schichten 5–7 zur Anwendungsschicht und 1–2 zur Netzzugangsschicht zusammen → 4 Schichten.)*

### Wichtige Begriffe in 1 Satz
- **TCP vs. UDP:** **TCP** baut Verbindung auf (3-Way-Handshake: `SYN`, `SYN-ACK`, `ACK`), garantiert Reihenfolge & Fehlerkorrektur (HTTP, SQL, Mail). **UDP** schickt Pakete ohne Garantie/Handshake → extrem schnell (DNS, VoIP, Videostreaming).
- **IPv4 vs. IPv6:** IPv4 = 32 Bit (Adressknappheit → NAT nötig); IPv6 = 128 Bit (hexadezimal, riesiger Adressraum, integriertes IPsec/Autokonfiguration). **ARP** löst IPv4 → MAC-Adresse im lokalen Netz auf.
- **Switch vs. Router vs. Firewall:** **Switch** verbindet Geräte im selben LAN anhand MAC-Adressen; **Router** verbindet verschiedene Netze anhand IP-Adressen; **Firewall** filtert Datenverkehr nach Regeln (IP, Port, Protokoll).
- **VLAN:** Logische Trennung eines physischen Netzwerks in isolierte Teilnetze (z. B. Gäste, Verwaltung, Server) → mehr Sicherheit & weniger Broadcast-Last.
- **DNS / DHCP / Proxy:** **DNS** löst Domainnamen in IP-Adressen auf; **DHCP** vergibt IP-Konfiguration automatisch; **Proxy** vermittelt zwischen Client & Internet (Caching, Filterung, Anonymisierung; **Reverse Proxy** steht vor Servern für Loadbalancing/TLS-Terminierung).
- **VPN & IPsec:** Verschlüsselter Tunnel über ein unsicheres Netz (Internet). **Site-to-Site** (2 Standorte über Router/Gateways) vs. **End-to-Site / Remote Access** (Homeoffice-Laptop ins Firmennetz). **IPsec** verschlüsselt auf Schicht 3 (Tunnel- oder Transportmodus).
- **RADIUS & Kerberos:** Zentrale Authentifizierungsprotokolle im Netzwerk: **RADIUS** für Netzwerkzugang (WLAN/VPN, AAA: Authentication, Authorization, Accounting); **Kerberos** für ticketbasiertes **Single Sign-On** (z. B. Windows Active Directory).
- **P2P vs. Client-Server:** **Peer-to-Peer** = gleichberechtigte Knoten ohne zentralen Server (einfach, schlecht zentral verwaltbar); **Client-Server** = klare Rollenverteilung, zentrale Datenhaltung & Rechte (SMB/CIFS für Dateifreigaben, HTTP für Web, **ODBC** als standardisierte Datenbankschnittstelle).

---

## 2. Betriebssicherheit, Verfügbarkeit & Monitoring (`01.08`–`01.13`)

### RAID (Redundanz & Verfügbarkeit – **ersetzt KEIN Backup!**)
| Level | Prinzip | Min. Platten | Nutzkapazität (bei $n$ Platten à Größe $C$) | Ausfalltoleranz |
| :--- | :--- | :---: | :--- | :--- |
| **RAID 0** | Striping (Aufteilen für Speed) | 2 | $n \cdot C$ | **0 Platten** (keine Redundanz!) |
| **RAID 1** | Mirroring (Spiegeln) | 2 | $1 \cdot C$ (50 %) | 1 Platte |
| **RAID 5** | Striping + verteilte Parität | 3 | $(n - 1) \cdot C$ | 1 Platte |
| **RAID 6** | Striping + doppelte Parität | 4 | $(n - 2) \cdot C$ | 2 Platten |
| **RAID 10** | Erst spiegeln (1), dann stripen (0) | 4 | $(n / 2) \cdot C$ | 1 pro Spiegelpaar |

### Backup-Strategien (3-2-1-Regel: 3 Kopien, 2 Medientypen, 1 extern/offline)
- **Vollbackup:** Sichert alles. Lange Dauer & viel Speicher, aber **schnellster Restore** (1 Medium).
- **Differenziell:** Sichert alle Änderungen seit dem letzten **Vollbackup**. Wächst täglich; Restore braucht Vollbackup + letztes diff. Backup.
- **Inkrementell:** Sichert nur Änderungen seit dem **letzten Backup** (egal welches). **Schnellstes Backup**, kleinster Platz; Restore braucht Vollbackup + **alle** inkrementellen Bänder in Reihenfolge!

### Verfügbarkeit, Kennzahlen & USV
- **USV (Unterbrechungsfreie Stromversorgung):** Überbrückt Stromausfall für kontrolliertes Herunterfahren. Typen: **VFD/Offline** (günstig, Umschaltzeit), **VI/Line-Interactive** (Spannungsausgleich), **VFI/Online** (Dauerwandler, 0 ms Umschaltzeit – für Rechenzentren).
- **MTBF (*Mean Time Between Failures*):** Durchschnittliche Betriebszeit zwischen zwei Ausfällen. **MTTR:** Mittlere Reparaturzeit.
  $$\text{Verfügbarkeit } V = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}$$
  **AFR (*Annualized Failure Rate*):** Erwartete jährliche Ausfallrate (in %).
- **Disaster Recovery:** Notfallplan zur Wiederherstellung nach Großschaden.
  - **RPO (*Recovery Point Objective*):** Maximal tolerierbarer **Datenverlust** (bestimmt Backup-Intervall).
  - **RTO (*Recovery Time Objective*):** Maximal tolerierbare **Ausfallzeit** bis Wiederanlauf.

### Monitoring, Ticketsystem & SLA *(Ticketsystem/SLA: 12 Punkte in Sommer 2022!)*
- **Monitoring:** Kontinuierliche Überwachung von Systemen (CPU, RAM, Speicher, Antwortzeiten, Dienste) gegen **Schwellwerte** (Warnung/Alarm).
  - **SNMP (*Simple Network Management Protocol*):** Standardprotokoll zum Abfragen von Statusdaten & Empfangen von Alarmen (*Traps*) bei Netzwerkgeräten/Servern.
  - **S.M.A.R.T.:** Selbstüberwachung von Festplatten/SSDs → ermöglicht **Predictive Maintenance** (vorausplanende Wartung *vor* dem Ausfall!).
- **Ticketsystem (Incident Management):** Zentrale Erfassung, Kategorisierung, Priorisierung, Zuweisung und Nachverfolgung von Störungen.
  - *Vorteile:* Nachvollziehbarkeit/Historie, klare Zuständigkeiten, Auswertung für Verbesserungen, Einhaltung von SLAs. *Nachteile:* Pflegeaufwand, ggf. unpersönlich, Kosten/Schulung.
- **SLA (*Service Level Agreement*):** Vertragliche Vereinbarung über zugesicherte Servicequalität (z. B. 99,9 % Verfügbarkeit, maximale Reaktions- & Lösungszeiten, **Support-Level 1–3**: 1st = Helpdesk/Standardfälle, 2nd = Spezialisten, 3rd = Entwickler/Hersteller + **Eskalationsstufen**).
- **SOP (*Standard Operating Procedure*):** Standardisierte Schritt-für-Schritt-Handlungsanweisung für wiederkehrende Betriebs-/Notfallprozesse.

---

## 3. Speicherlösungen (`02.01`–`02.06`)

### NAS vs. SAN *(neu in der 2. Auflage 2024!)*
| Kriterium | NAS (*Network Attached Storage*) | SAN (*Storage Area Network*) |
| :--- | :--- | :--- |
| **Zugriffsebene** | **Dateiebene (File-Level)** | **Blockebene (Block-Level)** – erscheint wie lokale Festplatte |
| **Netzwerk** | Normales bestehendes **LAN (Ethernet)** | Eigenes Hochgeschwindigkeits-Speichernetz |
| **Typische Protokolle** | **SMB/CIFS** (Windows), **NFS** (Linux) | **Fibre Channel (FC)**, **iSCSI** (über Ethernet) |
| **Einsatz** | Dateiserver, Backups, KMU, günstig | Datenbanken, Virtualisierung, Hochverfügbarkeit, sehr performant |

### Cloud-Servicemodelle & Data Lake
- **On-Premises:** Eigene Hardware im eigenen Haus (volle Kontrolle, hohe Fixkosten).
- **IaaS** (*Infrastructure* – VMs, Netz, Speicher; Kunde pflegt OS & Apps) → **PaaS** (*Platform* – Laufzeitumgebung/DB; Kunde liefert nur eigenen Code) → **SaaS** (*Software* – fertige Anwendung im Browser, z. B. Microsoft 365).
- **Data Lake vs. Data Warehouse:** Ein **Data Lake** speichert große Mengen **Rohdaten** (strukturiert & unstrukturiert: JSON, XML, CSV, Bilder, Logs) flexibel (*Schema-on-Read*). Ein **Data Warehouse** speichert bereits bereinigte, fest strukturierte Daten für Analysen (*Schema-on-Write*).

### Absicherung von Speicherlösungen (`02.01`–`02.03`)
- **TOM-Kontrollen:** **Zutritt** (physisch ins Gebäude/Serverraum), **Zugang** (Login am System), **Zugriff** (Berechtigungen auf konkrete Daten/Ordner – *Least Privilege*).
- **Physisch:** Zutrittskontrolle (Transponder), Brandschutz/Gaslöschanlage, Klimatisierung, Überspannungsschutz, Hochwasserschutz (Serverraum nicht im Keller!).
- **Softwaretechnisch:** Rollen-/Rechtemanagement, Firewall/Webfilter, **Port Security** (Switch-Ports auf bestimmte MAC-Adressen / 802.1X beschränken), **Festplattenverschlüsselung** (z. B. BitLocker – schützt Daten bei Diebstahl/Entsorgung von Datenträgern!).
