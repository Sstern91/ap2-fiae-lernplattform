# AP2 FIAE Lernplattform (AO 2020 · Katalog 2024)

Interaktive, offline-fähige Lernplattform zur Vorbereitung auf **Teil 2 der Abschlussprüfung (AP2)** für **Fachinformatiker Anwendungsentwicklung (FIAE)** auf Basis des aktuellen IHK-Prüfungskatalogs (2. Auflage 2024).

## Features

- **📊 Dashboard & Leitner-Spaced-Repetition:** 5-Stufen-Wiederholungssystem, fällige Karten, Fortschritt je Themenbereich, Serie/XP, Hell-/Dunkelmodus sowie JSON-Backup & Import (`localStorage`).
- **🃏 Lernkarten-Studio (72 Karten):** 3D-Flip-Karten mit Hinweisen (`H`), hervorgehobenen **⚠️ IHK-Fallen**, Merkfunktion (`⭐`) und Tastatursteuerung (`Leertaste`, `1–4`).
- **🎯 IHK-Quiz & Prüfungssimulator (32 Fragen):** Übungsmodus mit Sofort-Feedback & Erklärungen sowie Prüfungssimulation mit Timer und echtem **IHK-Notenschlüssel (1–6)**.
- **🧩 Zuordnungs-Trainer (8 Sets / 48 Paare):** Aktives Verknüpfen für REST/HTTP-Codes, Krypto-Schlüssel, RDBMS ↔ NoSQL, XML-DTD, Tests C0–C2, UML, OSI und RAID/GoBD.
- **✍️ SQL-, Code- & Rechen-Drills (14 Aufgaben):** Interaktive Lückentexte (SQL Anti-Join, `INSERT SELECT`, `UNION ALL`, DCL `GRANT/REVOKE`, `HAVING`, Selection/Insertion Sort, REST, XML-DTD) und Rechenaufgaben (4K-Bildgröße in MiB, C2-Pfade, RAID 6, MTBF, Schlüsselanzahl).
- **📚 Durchsuchbares Nachschlagewerk:** Top-10-IHK-Fallen, Formelsammlung und Kompakt-Übersichten.

## Enthaltene Markdown-Lernzettel

Im Ordner [`lernzettel/`](./lernzettel/) liegen zusätzlich die ausformulierten Lernzettel im Markdown-Format:
- `01_Krypto_TLS_OAuth_Archivierung.md`
- `02_REST_HTTP_JSON_XML_DTD.md`
- `03_Tests_Algorithmen_SQL_CPS_Skripting.md`
- `04_Ueberblick_IT_Betrieb_Speicher_Block01_02.md`

## Online nutzen (GitHub Pages – PC & Handy)

👉 **Live-App:** https://sstern91.github.io/ap2-fiae-lernplattform/

### Geräteübergreifende Speicherung (Handy ↔ PC)
Im Menüpunkt **☁️ Geräte-Sync (Handy & PC)** stehen zwei Wege bereit:
1. **Automatischer Cloud-Sync (Empfohlen):** Einmalig einen persönlichen GitHub-Token mit *ausschließlich* dem Recht `gist` auf PC und Handy eintragen. Der Lernstand wird ab dann automatisch in einem **privaten GitHub Gist** gesichert und konfliktfrei zusammengeführt (auch nach Offline-Lernphasen).
2. **Sofort-Übertragung ohne Token:** Per 1-Klick einen **Sync-Link** kopieren/teilen und auf dem anderen Gerät öffnen.

## Lokal starten

Die Plattform benötigt **keinen Build-Prozess und keinen Server**:
1. Repository klonen oder herunterladen
2. `index.html` direkt im Browser öffnen
