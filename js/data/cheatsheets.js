/* ==========================================================================
   AP2 FIAE Nachschlagewerk, Formelsammlung & IHK-Fallen-Kompendium
   ========================================================================== */

window.AP2_CHEATSHEETS = [
  {
    id: "cs-traps",
    topic: "all",
    title: "⚠️ Top 10 IHK-Prüfungsfallen (sofort Punkte sichern!)",
    badge: "Must-Know",
    badgeClass: "badge-warning",
    keywords: "falle fehler achtung null extend min-max 401 403 raid 8 jahre 2fa",
    html: `
      <table class="ref-table">
        <thead><tr><th>Thema</th><th>Typische Falle</th><th>Richtige Lösung</th></tr></thead>
        <tbody>
          <tr><td><strong>UML «extend»</strong></td><td>Pfeil von Basis → Erweiterung gezeichnet</td><td>Pfeil zeigt <strong>VON Erweiterung → ZUR Basis</strong>!</td></tr>
          <tr><td><strong>ERM Min-Max</strong></td><td>Zahlen wie bei Chen/UML vertauscht</td><td><code>(min,max)</code> steht <strong>direkt an der Entität</strong>, die es beschreibt.</td></tr>
          <tr><td><strong>SQL NULL</strong></td><td><code>WHERE x = NULL</code> oder <code>AVG</code> durch alle Zeilen</td><td>Immer <code>IS NULL</code>! <code>AVG</code> &amp; <code>COUNT(spalte)</code> ignorieren <code>NULL</code>.</td></tr>
          <tr><td><strong>SQL WHERE vs. HAVING</strong></td><td><code>WHERE COUNT(*) &gt; 5</code></td><td>Aggregatfunktionen gehören immer in <code>HAVING</code> (nach <code>GROUP BY</code>).</td></tr>
          <tr><td><strong>Asymmetrische Krypto</strong></td><td>Schlüssel vertauscht</td><td>Verschlüsseln = <strong>Empfänger-Public</strong>; Signieren = <strong>Absender-Private</strong>.</td></tr>
          <tr><td><strong>HTTP 401 vs. 403</strong></td><td>Beide als „keine Rechte“ verwechselt</td><td><code>401</code> = nicht authentifiziert; <code>403</code> = authentifiziert, aber keine Rechte.</td></tr>
          <tr><td><strong>2FA / MFA</strong></td><td>Passwort + Sicherheitsfrage</td><td>Keine 2FA (beides „Wissen“)! Immer 2 <strong>verschiedene</strong> Kategorien (z. B. Wissen + Besitz).</td></tr>
          <tr><td><strong>GoBD-Fristen</strong></td><td>Alte 10 Jahre für Rechnungen</td><td>Seit 01.01.2025: <strong>8 Jahre</strong> Buchungsbelege, 6 J. Briefe, 10 J. Abschlüsse.</td></tr>
          <tr><td><strong>RAID</strong></td><td>„RAID ersetzt Backups“</td><td>Falsch! RAID schützt nur vor Plattenausfall, nicht vor Löschen/Ransomware/Feuer.</td></tr>
          <tr><td><strong>MiB vs. MB</strong></td><td>1000 und 1024 verwechselt</td><td><code>KiB/MiB/GiB</code> = <strong>1024</strong>; <code>KB/MB/GB</code> = <strong>1000</strong>!</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "cs-formulas",
    topic: "all",
    title: "🧮 IHK-Formelsammlung (AP2 FIAE)",
    badge: "Formeln",
    badgeClass: "badge-primary",
    keywords: "formel rechnen dateigröße bild video raid mtbf verfügbarkeit schlüssel pfade c2",
    html: `
      <table class="ref-table">
        <thead><tr><th>Bereich</th><th>Formel</th><th>Hinweis</th></tr></thead>
        <tbody>
          <tr><td><strong>Bildgröße (unkompr.)</strong></td><td><code>Breite × Höhe × Farbtiefe(Bit) ÷ 8</code></td><td>Ergebnis in Byte (÷ 1024² für MiB, ÷ 1000² für MB)</td></tr>
          <tr><td><strong>Videogröße (unkompr.)</strong></td><td><code>Bildgröße × FPS × Dauer(s)</code></td><td>Bei Audio zusätzlich <code>Abtastrate × Bit × Kanäle × s ÷ 8</code></td></tr>
          <tr><td><strong>Symmetrische Schlüssel</strong></td><td><code>n × (n - 1) ÷ 2</code></td><td>Bei n Kommunikationspartnern</td></tr>
          <tr><td><strong>Pfadüberdeckung (C2)</strong></td><td><code>2^k</code> (bei k unabh. if-else)</td><td>Es gilt strikt: <code>C2 ⇒ C1 ⇒ C0</code></td></tr>
          <tr><td><strong>RAID-Nutzkapazität</strong></td><td>R0: <code>n·C</code> | R1: <code>1·C</code> | R5: <code>(n-1)·C</code> | R6: <code>(n-2)·C</code> | R10: <code>(n/2)·C</code></td><td>Ausfalltoleranz: R0=0, R1=1, R5=1, R6=2, R10=1/Paar</td></tr>
          <tr><td><strong>Verfügbarkeit (MTBF)</strong></td><td><code>V = MTBF ÷ (MTBF + MTTR)</code></td><td>MTBF = Betriebszeit, MTTR = Reparaturzeit</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "cs-krypto",
    topic: "krypto_oauth",
    title: "🔐 Kryptografie, TLS, OAuth 2.0 & Archivierung",
    badge: "Lernzettel 01",
    badgeClass: "badge-danger",
    keywords: "aes rsa hybrid hash sha256 salt argon2 signatur zertifikat ca tls oauth jwt 2fa gobd bsi",
    html: `
      <ul>
        <li><strong>Symmetrisch (AES):</strong> Schnell, 1 Schlüssel → Schlüsselaustauschproblem.</li>
        <li><strong>Asymmetrisch (RSA/ECC):</strong> Public + Private Key → langsam, aber sicherer Austausch &amp; Signaturen.</li>
        <li><strong>Hybrid (TLS/HTTPS):</strong> Symmetrischen Session Key asymmetrisch vereinbaren → Nutzdaten symmetrisch senden.</li>
        <li><strong>Hashing (SHA-256):</strong> Einwegfunktion für Integrität (keine Verschlüsselung!). Passwörter: <strong>Argon2/bcrypt + Salt</strong>.</li>
        <li><strong>OAuth 2.0 Flow:</strong> Redirect → User-Login beim Auth-Server → Authorization Code → Backend tauscht gegen <strong>Access Token (JWT)</strong> → API-Call mit <code>Authorization: Bearer &lt;Token&gt;</code>.</li>
        <li><strong>GoBD-Archivierung:</strong> Unveränderbar &amp; langfristig: <strong>10 J.</strong> Jahresabschlüsse/Bücher, <strong>8 J.</strong> Buchungsbelege (ab 2025), <strong>6 J.</strong> Geschäftsbriefe.</li>
      </ul>
    `
  },
  {
    id: "cs-rest-xml",
    topic: "rest_xml_json",
    title: "🌐 REST-API, HTTP, JSON, XML & DTD",
    badge: "Lernzettel 02",
    badgeClass: "badge-danger",
    keywords: "rest soap http get post put patch delete statuscode json xml dtd well-formed valid csv",
    html: `
      <table class="ref-table">
        <thead><tr><th>CRUD / DTD</th><th>Bedeutung / Syntax</th></tr></thead>
        <tbody>
          <tr><td><strong>REST CRUD</strong></td><td><code>POST</code> (Create), <code>GET</code> (Read), <code>PUT</code> (voll ersetzen) / <code>PATCH</code> (teilweise ändern), <code>DELETE</code> (löschen)</td></tr>
          <tr><td><strong>HTTP-Codes</strong></td><td><code>200</code> OK, <code>201</code> Created, <code>204</code> No Content, <code>400</code> Bad Request, <code>401</code> Unauthorized (Auth fehlt), <code>403</code> Forbidden (keine Rechte), <code>404</code> Not Found, <code>500</code> Server Error</td></tr>
          <tr><td><strong>XML Wohlgeformt</strong></td><td>1 Root, geschlossene/verschachtelte Tags, Case-Sensitive, Attribute in <code>"..."</code>, maskierte Zeichen (<code>&amp;lt;</code>)</td></tr>
          <tr><td><strong>XML Gültig</strong></td><td>Wohlgeformt <strong>UND</strong> konform zu DTD/XSD (<code>?</code>=0..1, <code>*</code>=0..n, <code>+</code>=1..n, <code>(a,b)</code>=Reihenfolge, <code>(a|b)</code>=Auswahl, <code>#REQUIRED</code>=Pflicht)</td></tr>
          <tr><td><strong>JSON-NoSQL</strong></td><td><strong>Embedding</strong> (Array im Dokument = schnell lesen, 1:n) vs. <strong>Referencing</strong> (Fremd-ID = redundantfrei, n:m)</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "cs-tests-sql",
    topic: "tests_algo_sql",
    title: "🧪 White-Box C0–C2, Algorithmen, SQL-Profi & CPS",
    badge: "Lernzettel 03",
    badgeClass: "badge-danger",
    keywords: "c0 c1 c2 anweisung zweig pfad tdd first regression bubble selection insertion binär sql union dcl grant revoke trigger view cps polling interrupt bash powershell python",
    html: `
      <ul>
        <li><strong>White-Box:</strong> <code>C0</code> Anweisungs- ⇐ <code>C1</code> Zweig- ⇐ <code>C2</code> Pfadüberdeckung. <strong>TDD:</strong> Red → Green → Refactor. <strong>F.I.R.S.T.:</strong> Fast, Independent, Repeatable, Self-Validating, Timely.</li>
        <li><strong>Suchen &amp; Sortieren:</strong> Linear <code>O(n)</code>, Binär <code>O(log n)</code> (nur sortiert!). Bubble, Selection (Minimum suchen &amp; nach vorn tauschen), Insertion (wie Spielkarten in sortierten Teil einfügen – Best Case <code>O(n)</code>!).</li>
        <li><strong>SQL-Profi:</strong> <code>UNION ALL</code> (inkl. Duplikate, schnell), <code>INSERT INTO ... SELECT</code>, <code>CREATE INDEX</code>, DCL (<code>CREATE USER</code>, <code>GRANT ... ON ... TO</code>, <code>REVOKE ... FROM</code>), Trigger/View/Stored Procedure, Transaktionen (<code>COMMIT</code>/<code>ROLLBACK</code>, Dirty Read vs. Lost Update).</li>
        <li><strong>CPS &amp; Skripting:</strong> Sensoren → Software (Polling vs. Interrupt/Event) → Aktoren. Skripte: Bash (Linux), PowerShell (Windows-Objekte), Python (plattformunabhängig/APIs/Daten).</li>
      </ul>
    `
  },
  {
    id: "cs-betrieb",
    topic: "betrieb_speicher",
    title: "🖥️ Kompakt-Überblick IT-Betrieb & Speicher (Block 01 & 02)",
    badge: "Lernzettel 04 · Prio Mittel",
    badgeClass: "badge-neutral",
    keywords: "osi tcp udp vlan vpn ipsec radius kerberos dns dhcp proxy raid backup usv mtbf rpo rto snmp smart ticketsystem sla sop nas san iscsi smb nfs cloud iaas paas saas data lake",
    html: `
      <ul>
        <li><strong>OSI kurz:</strong> L2 Switch/MAC/VLAN/ARP · L3 Router/IP/IPsec · L4 TCP(sicher)/UDP(schnell) · L7 HTTP/DNS/DHCP/SNMP/SMB.</li>
        <li><strong>Netz &amp; Auth:</strong> DNS (Name→IP), DHCP (Auto-IP), Proxy/Reverse-Proxy, VPN (Site-to-Site / End-to-Site), RADIUS (Netz-AAA), Kerberos (SSO-Tickets).</li>
        <li><strong>Backup &amp; DR:</strong> 3-2-1-Regel; Voll (schnellster Restore) / Differenziell (seit Voll) / Inkrementell (schnellstes Backup); <strong>RPO</strong> = max. Datenverlust, <strong>RTO</strong> = max. Ausfallzeit; USV (VFD/VI/VFI).</li>
        <li><strong>Monitoring &amp; Service:</strong> SNMP (Traps), S.M.A.R.T. (Predictive Maintenance), <strong>Ticketsystem + SLA</strong> (Verfügbarkeit, Reaktions-/Lösungszeit, Support-Level 1–3), SOP.</li>
        <li><strong>Speicher:</strong> <strong>NAS</strong> (Dateiebene, SMB/NFS im LAN) vs. <strong>SAN</strong> (Blockebene, Fibre Channel/iSCSI); Cloud (IaaS/PaaS/SaaS); <strong>Data Lake</strong> (Rohdaten) vs. Data Warehouse; TOM (Zutritt/Zugang/Zugriff, Port Security, BitLocker).</li>
      </ul>
    `
  }
];
