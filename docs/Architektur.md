---
description: "Architektur von yonesty: yonesty als Navigationssystem in der Anwendungslandschaft mit ERP, CRM, HR, MIS, M365 oder Google, DMS, Tickets und Produktdaten. Zugriff direkt oder über KI-Agenten per API und MCP, souverän und sicher."
---

# Architektur

**yonesty ersetzt keine Anwendung, sondern kommt als Navigationssystem dazu.** ERP, CRM, HR und alle anderen Anwendungen bleiben, wie sie sind. yonesty gibt ihnen Orientierung: wohin die Organisation will, wer wofür verantwortlich ist und was der nächste Schritt ist. Du arbeitest direkt in jeder Anwendung oder zentral mit KI-Agenten.

<figure>
    <img src="/screenshots/yonesty-Navigationssystem-Anwendungen.svg">
    <figcaption>Die Anwendungslandschaft: yonesty als Navigationssystem neben ERP, CRM, HR, MIS, M365 oder Google, DMS und Wissen, Tickets und Produktdaten</figcaption>
</figure>

## Jede Anwendung hat ihre Aufgabe

In jeder Organisation arbeiten mehrere Anwendungen zusammen. Jede liefert ihren eigenen Nutzen mit ihren eigenen Daten, und jede bleibt wichtig:

| Anwendung | Nutzen | Typische Inhalte |
|---|---|---|
| **yonesty** | Orientierung geben | Strategie, Ziele-Management, Prozesse, Rollen, Verantwortlichkeiten, Fähigkeiten, Feedbackgespräche, Aktivitäten |
| **ERP** | Wertschöpfung steuern | Angebote und Aufträge, Einkauf und Material, Lager und Logistik, Produktion, Finanzbuchhaltung, Controlling, Stammdaten |
| **CRM** | Kunden gewinnen | Kunden und Kontakte, Verkaufschancen, Pipeline und Prognose, Termine und Aufgaben, Marketing und Kampagnen, Service-Anfragen |
| **HR** | Personal verwalten | Personalstammdaten, Zeiterfassung und Urlaub, Lohn und Gehalt, Bewerbungen, Verträge und Personalakte, Ein- und Austritte |
| **MIS** | Fakten liefern | Kennzahlen und KPIs, Berichte, Dashboards, Planung und Forecast, Datenanalysen |
| **M365 / Google** | Zusammenarbeiten | Anmeldung und Identität, E-Mail und Kalender, Dokumente und Dateien, Chat und Meetings, Aufgaben |
| **DMS und Wissen** | Wissen sichern | Dokumente und Akten, Versionen und Freigaben, Archivierung, Wissensdatenbanken zum Beispiel in SharePoint oder Confluence, Suche |
| **Tickets** | Anfragen lösen | Tickets und Anfragen, Störungen, Service-Level, Lösungen und FAQ, Eskalationen |
| **Produktdaten** | Produkte präsentieren | Produktinformationen (PIM), Bilder und Medien (DAM), Webinhalte (CMS), Varianten und Kataloge, Lieferkettendaten, Nachhaltigkeitsdaten |
| **weitere** | je nach Organisation | zum Beispiel PLM, MES oder Branchenlösungen |

yonesty ergänzt diese Anwendungen um das, was ihnen fehlt: **Orientierung.** yonesty zeigt, wohin die Organisation will, wer wofür verantwortlich ist und was der nächste Schritt ist.

## Zwei Wege zu arbeiten

**Direkt in der jeweiligen Anwendung.** Du arbeitest wie gewohnt über die Oberfläche der Anwendung, zum Beispiel im ERP oder in yonesty selbst.

**Zentral mit KI-Agenten.** Du arbeitest mit KI-Agenten wie Claude, ChatGPT, Copilot oder Mistral. Der Agent spricht über **API und MCP** mit allen Anwendungen, holt sich, was er braucht, und yonesty zeigt ihm dabei, wohin die Organisation will.

Beide Wege lassen sich frei kombinieren. Niemand muss umlernen, und wer mag, arbeitet zentral über ein KI-Frontend.

## API und MCP

- **API:** Schnittstelle für Oberflächen und Programme, zum Beispiel das yonesty Frontend oder externe Tools wie SAP oder Dynamics 365. Über die API wird gelesen und geschrieben.
- **MCP:** Schnittstelle für KI-Agenten. Über MCP liest und versteht ein Agent die Daten und ihre Zusammenhänge.

<figure>
    <img src="/screenshots/yonesty-Backend-API-MCP.svg">
    <figcaption>yonesty als Backend: Zugriff über API und MCP</figcaption>
</figure>

Mehr dazu unter [Yona, MCP und API](MCP.md) und [Yona in Claude einrichten](Claude-Einrichtung.md).

## Daten zwischen den Anwendungen

Die Anwendungen tauschen auch untereinander Daten aus, zum Beispiel Personen aus dem HR-System über Microsoft Entra nach yonesty oder Aufträge aus dem CRM ins ERP. Wichtig ist dabei: **Jedes Datenobjekt hat ein führendes System.** Kunden pflegst du zum Beispiel an einer Stelle, alle anderen Anwendungen und auch der KI-Agent greifen darauf zu. So gibt es nur eine Wahrheit.

## Externe Partner

Viele Geschäftsprozesse enden nicht an der eigenen Organisation. Kunden, Lieferanten, Händler und Marktplätze sowie Dienstleister arbeiten über API, EDI und Portale mit den Anwendungen zusammen, zum Beispiel bei Bestellungen, Produktkatalogen oder Service-Anfragen. Auch dafür gelten Rollen und Rechte.

## Sicherheit mit Rollen und Berechtigungen

Das Schutzschild in der Grafik steht für alle Anwendungen: **Rollen und Rechtekonzepte gelten weiter.** Nicht jeder darf auf alle Daten zugreifen, und daran ändert auch ein KI-Agent nichts. Er sieht nur, was die jeweilige Person sehen darf. In yonesty regeln das die [Berechtigungen](Berechtigungen.md), die Anmeldung läuft über Microsoft Entra mit MFA.

## Souveräne und sichere KI

Der KI-Agent arbeitet mit den Rechten der jeweiligen Person und nach dem **[EU AI Act](https://de.wikipedia.org/wiki/Verordnung_%C3%BCber_k%C3%BCnstliche_Intelligenz)** (Verordnung (EU) 2024/1689). Souverän bleibt deine Organisation, wenn sie selbst entscheidet, wo ihre KI läuft: bei einem Anbieter, der die Daten in Europa verarbeitet, oder mit lokalen KI-Modellen im eigenen Netz. Mehr dazu unter [Datenschutz und Betriebsrat](Datenschutz-und-Betriebsrat.md).

## Rechtlicher Rahmen für alle Anwendungen

Nicht nur für die KI, sondern für alle Anwendungen gelten die **[DSGVO](https://de.wikipedia.org/wiki/Datenschutz-Grundverordnung)**, der **[Data Act](https://de.wikipedia.org/wiki/Datenverordnung)** (Verordnung (EU) 2023/2854), der unter anderem den Zugang zu eigenen Daten und den Wechsel zwischen Cloud-Diensten stärkt, und je nach Branche und Unternehmensgröße **[NIS2](https://de.wikipedia.org/wiki/NIS-2-Richtlinie)** (Richtlinie (EU) 2022/2555) für die Cybersicherheit. Die Links führen zu Wikipedia als verständlicher Einstieg, verbindlich ist der jeweilige Gesetzestext.

## Professioneller Betrieb

Jede Anwendung braucht einen professionellen Betrieb, in der Cloud oder im eigenen Rechenzentrum, mit Sicherheit, Updates, Backups, Bereitschaft sowie Service und Support. Für yonesty findest du die Details unter [Betriebsmodelle](Betriebsmodelle.md) und [Service und Support](Service-und-Support.md).

## Deine Daten gehören dir

Über API, MCP und Datenbankzugriff kommen deine Daten jederzeit wieder heraus. Mehr dazu unter [Import und Export](Import-und-Export.md).
