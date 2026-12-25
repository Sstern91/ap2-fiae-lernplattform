# Lernzettel 03 – White-Box-Tests, TDD, Sortieren, SQL-Fortgeschritten, CPS & Skripting
**Katalog-Bezug:** Dok. 2 `03.06`, `03.07`, `03.08`, `04.06–04.07`, `04.18`, `04.22`, `05.02`, `05.03`  
**Prüfungsrelevanz:** 🔥 **Sehr hoch** (Tests & SQL kommen in praktisch jeder AP2-Klausur mit 40–55 Punkten dran!)

---

## 1. White-Box-Überdeckungstests (C0 / C1 / C2) *(Sommer 2024: 25 Punkte!)*

| Maß | Name | Ziel / Bedingung | Merkregel |
| :--- | :--- | :--- | :--- |
| **C0** | **Anweisungsüberdeckung** (*Statement Coverage*) | Jede **Anweisung** im Code wird mindestens **1×** ausgeführt. | Schwächstes Kriterium – ein fehlender `else`-Zweig wird leicht übersehen! |
| **C1** | **Zweigüberdeckung** (*Branch Coverage*) | Jede **Kante / Verzweigung** (jedes `true` UND `false` einer Bedingung) wird mindestens **1×** durchlaufen. | Beinhaltet automatisch **100 % C0**! |
| **C2** | **Pfadüberdeckung** (*Path Coverage*) | Jede mögliche **Kombination von Verzweigungen** vom Start bis zum Ende (jeder Pfad) wird mindestens **1×** durchlaufen. | Beinhaltet automatisch **100 % C1 & C0**! Bei Schleifen oft unendlich viele Pfade → in Praxis begrenzt. |

### Rechen- & Denkbeispiel (wie Sommer 2024)
```text
if (B1) { A1 }           // 2 Zweige: B1=true (A1), B1=false (weiter)
if (B2) { A2 } else { A3 } // 2 Zweige: B2=true (A2), B2=false (A3)
```
- **Für 100 % C0 & C1 reichen 2 Testfälle:** `(B1=true, B2=true)` und `(B1=false, B2=false)`.
- **Für 100 % C2 braucht man 4 Pfade (2 × 2):** `(T,T)`, `(T,F)`, `(F,T)`, `(F,F)`.

### Weitere wichtige Testbegriffe (`03.08` & `05.03`)
- **Regressionstest** *(Sommer 2024)*: Wiederholen bestehender Tests nach Code-Änderungen/Bugfixes, um sicherzustellen, dass bisher funktionierende Features nicht kaputtgegangen sind.
- **TDD (*Test-Driven Development*, neu im Katalog 2024!):**
  1. **Red:** Zuerst automatisierten Unit-Test für neue Anforderung schreiben → Test schlägt fehl.
  2. **Green:** Minimal nötigen Produktivcode schreiben, bis der Test besteht.
  3. **Refactor:** Code aufräumen/verbessern, Tests bleiben grün.
  - *Vorteile:* Hohe Testabdeckung, sauberer modularer Code, sofortiges Feedback. *Nachteil:* Höherer Anfangsaufwand, Umdenken nötig.
- **F.I.R.S.T.-Prinzipien für gute Unit-Tests** *(Sommer 2022)*:
  - **F**ast (schnell ausführbar)
  - **I**ndependent / **I**solated (unabhängig voneinander, beliebige Reihenfolge)
  - **R**epeatable (jederzeit mit gleichem Ergebnis wiederholbar, keine externen Abhängigkeiten)
  - **S**elf-Validating (klares Ergebnis Pass/Fail ohne manuelles Nachsehen)
  - **T**imely (zeitnah zum Produktivcode geschrieben – bei TDD sogar davor)
- **End-to-End-Test (E2E):** Testet das gesamte System aus Nutzersicht über alle Schichten (UI → Backend → DB → externe API).
- **Last- & Performancetest:** Prüft Antwortzeiten, Durchsatz und Stabilität unter realistischer bis extremer Parallel-Last (Stresstest).
- **Schreibtischtest (*Tracing*):** Manuelles Durchgehen von Pseudocode Zeile für Zeile mit einer **Wertetabelle** (Spalten: Zeile + alle Variablen).

---

## 2. Such- & Sortieralgorithmen (`04.18` komplett!)

| Algorithmus | Voraussetzung / Prinzip | Komplexität (Worst / Best) | Merksatz |
| :--- | :--- | :--- | :--- |
| **Lineare Suche** | Beliebiges Array. Element für Element vergleichen. | $O(n)$ / $O(1)$ | Funktioniert auch unsortiert. |
| **Binäre Suche** | **Muss sortiert sein!** Immer Mitte prüfen und Suchbereich halbieren. | $O(\log n)$ / $O(1)$ | Extrem schnell bei großen sortierten Listen. |
| **Bubble Sort** | Benachbarte Elemente vergleichen & tauschen → größtes „blubbert“ nach hinten. | $O(n^2)$ / $O(n)$ *(mit Abbruch-Flag)* | Viele Tauschoperationen. |
| **Selection Sort** | In jedem Durchlauf das **kleinste Element** im unsortierten Rest suchen und an die vorderste unsortierte Position tauschen. | $O(n^2)$ / $O(n^2)$ | Wenig Tauschoperationen (max. $n-1$), immer $O(n^2)$. |
| **Insertion Sort** | Nächstes Element nehmen und an die **richtige Stelle im bereits sortierten vorderen Teil** einsortieren (wie Spielkarten!). | $O(n^2)$ / $O(n)$ | Sehr schnell bei fast vorsortierten Daten! |

### Pseudocode-Vorlagen für die fehlenden zwei Sortierverfahren

```text
// SELECTION SORT (aufsteigend)
procedure selectionSort(arr: Integer[])
  for i = 0 to arr.length - 2
    minIdx = i
    for j = i + 1 to arr.length - 1
      if arr[j] < arr[minIdx] then
        minIdx = j
      end if
    end for
    if minIdx != i then
      temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp
    end if
  end for
end procedure
```

```text
// INSERTION SORT (aufsteigend)
procedure insertionSort(arr: Integer[])
  for i = 1 to arr.length - 1
    key = arr[i]
    j = i - 1
    while j >= 0 AND arr[j] > key
      arr[j + 1] = arr[j]
      j = j - 1
    end while
    arr[j + 1] = key
  end for
end procedure
```

### Kurz-Ergänzung `04.06` & `04.07`
- **Rekursion vs. Iteration** *(Winter 2022/23)*: Rekursive Funktion ruft sich selbst auf und braucht zwingend eine **Abbruchbedingung** (sonst `StackOverflowError`). Vorteil: oft kürzer/eleganter (z. B. Bäume); Nachteil: höherer Speicherverbrauch auf dem Call Stack.
- **Funktionale Programmierung:** Funktionen als First-Class-Citizens, **keine Seiteneffekte** (*Pure Functions*), unveränderliche Daten (*Immutability*), z. B. `map`, `filter`, `reduce`, Lambdas.
- **Linker:** Fügt kompilierte Objektdateien und externe Bibliotheken zu einer ausführbaren Datei zusammen.
- **Programmgenerator:** Erzeugt automatisch Quellcode aus Modellen/Vorlagen (z. B. aus UML/OpenAPI-Specs oder UI-Buildern).

---

## 3. SQL-Fortgeschritten & Datenintegrität (`04.22` & `05.02`)

### Die echten AO2020-Prüfungsmuster (aus 2021–2024!)
```sql
-- 1. UNION vs. UNION ALL (Sommer 2024: 12 P.!)
-- Beide SELECTs müssen gleiche Spaltenanzahl & kompatible Typen haben!
-- UNION entfernt Duplikate; UNION ALL behält alle Zeilen (schneller!).
SELECT YEAR(Datum) AS Jahr, COUNT(*) AS Anz FROM Aktuell GROUP BY YEAR(Datum)
UNION ALL
SELECT YEAR(Datum), COUNT(*) FROM Archiv GROUP BY YEAR(Datum)
ORDER BY Jahr DESC;

-- 2. Daten archivieren: INSERT INTO ... SELECT ... (Sommer 2024: 8 P.!)
INSERT INTO Archiv (ID, Datum, Wert)
SELECT ID, Datum, Wert FROM Aktuell WHERE YEAR(Datum) < YEAR(TODAY);

-- 3. Korrelierte Subquery im SELECT (Winter 2023/24: 8 P.!)
SELECT K.Kd_Nr,
       (SELECT AVG(RP.Preis * RP.Menge)
        FROM RechnungPosition RP
        INNER JOIN Rechnung R ON R.ID = RP.RechnungID
        WHERE R.KundeID = K.ID) AS DurchschnittsUmsatz
FROM Kunde K;

-- 4. Index anlegen (Sommer 2022)
CREATE INDEX idx_kunde_plz ON Kunde (PLZ);

-- 5. DCL – Rechteverwaltung (Sommer 2023 & verstärkt ab 2025!)
CREATE USER 'Maier' IDENTIFIED BY 'geheim123';
GRANT SELECT, INSERT ON Auftrag TO 'Maier';
REVOKE INSERT ON Auftrag FROM 'Maier';
```

### Datenbankobjekte, Constraints & Transaktionen (`05.02`)
- **View:** Gespeicherte `SELECT`-Abfrage (virtuelle Tabelle) → vereinfacht komplexe Abfragen & schützt sensible Spalten.
- **Stored Procedure:** Auf dem DB-Server gespeicherte Prozedur mit Geschäftslogik (weniger Netzwerklast, wiederverwendbar).
- **Trigger:** Automatisch ausgeführter Code bei `INSERT`, `UPDATE` oder `DELETE` (z. B. Änderungsprotokoll/Audit-Log).
- **Constraints:** `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE` (eindeutig), `CHECK (preis >= 0)` (Wertebereich), `DEFAULT`.
- **Transaktionen (`BEGIN TRANSACTION` / `COMMIT` / `ROLLBACK`):**
  - **Dirty Read:** Transaktion B liest unbestätigte Daten von A, die A später per `ROLLBACK` zurücknimmt.
  - **Lost Update:** A und B lesen gleichzeitig denselben Kontostand (100 €) und schreiben beide ihr Update → eine Änderung geht verloren (Vermeidung durch Sperren / Isolation Levels).

---

## 4. Cyber-physische Systeme – CPS (`03.06`)

- **Definition:** Verbindung von **physischer Welt** (Mechanik/Elektronik über **Sensoren & Aktoren**) mit **Software/IT** und **Vernetzung** (z. B. Smart Home, autonome Drohnen, Industrie 4.0, vernetzte Bewässerung).
- **Komponenten:**
  - **Sensoren:** Erfassen physikalische Größen (Temperatur, Druck, GPS, Helligkeit) → liefern Eingangsdaten.
  - **Steuerung / Software (Embedded / Backend):** Verarbeitet Daten (oft über Hardware-**Bibliotheken/Treiber** wie GPIO, I2C, SPI, MQTT).
  - **Aktoren:** Setzen Befehle physisch um (Motor, Ventil, Relais, Display).
- **Abfragerhythmus / Architektur-Entscheidungen:**
  - **Polling (zyklisches Abfragen):** Software fragt Sensor in festem Intervall ab (z. B. alle 5 s). Einfach, aber höherer Strom-/CPU-Verbrauch bei zu kurzen Intervallen oder Verzögerung bei zu langen Intervallen.
  - **Interrupt / Event-driven (ereignisgesteuert):** Sensor meldet sich nur bei Grenzwertüberschreitung/Änderung → energiesparend & schnelle Reaktion (z. B. Alarm).
- **Besondere Anforderungen an CPS-Software:** Echtzeitfähigkeit, Fehlertoleranz (Fallback bei Verbindungsabbruch – z. B. lokale Zwischenspeicherung wie in Winter 2023/24!), Energieeffizienz, Security (z. B. leichte symmetrische Verschlüsselung für Sensoren).

---

## 5. Automatisierung mit Skripten (`03.07`)

- **Unterschied Skript- vs. kompilierte Sprache:** Skripte werden von einem **Interpreter** direkt ausgeführt (keine vorherige Kompilierung nötig) → schnelle Erstellung & Anpassung, ideal für Automatisierung, dafür etwas geringere Laufzeit-Performance.
- **Typische Werkzeuge laut Katalog:**
  - **Bash (Linux/macOS):** Shell-Skripte für Dateioperationen, Cronjobs, Log-Auswertung, Deployment (`#!/bin/bash`, Pipes `|`, `grep`, `cron`).
  - **PowerShell (Windows/Cross-Platform):** Objektorientierte Shell für Windows-Administration, Active Directory, Datei-/CSV-Verarbeitung (`Get-ChildItem`, `Where-Object`, Pipeline mit Objekten statt reinem Text).
  - **Python:** Plattformunabhängig, sehr gut lesbar, riesige Standardbibliothek → ideal für API-Abfragen, CSV/JSON/XML-Konvertierung, Testautomatisierung, Datenauswertung.
- **Typische Prüfungsfragen:** Wann lohnt sich Automatisierung (wiederkehrende Aufgaben, Fehlervermeidung, Zeitersparnis, Reproduzierbarkeit wie CI/CD, Backups, Log-Rotation, Testdaten-Generierung)?
