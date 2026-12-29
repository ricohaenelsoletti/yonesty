---
description: "Architektur von yonesty: yonesty als Navigationssystem neben ERP, CRM, HR, MIS und Microsoft 365 oder Google. Zugriff direkt oder zentral über deinen KI-Agenten per API und MCP, mit Rollen und Rechten."
---

# Architektur

**yonesty ersetzt keine Anwendung, sondern kommt als Navigationssystem dazu.** ERP, CRM, HR und alle anderen Anwendungen bleiben, wie sie sind. yonesty gibt ihnen Orientierung: wohin die Organisation will, wer wofür verantwortlich ist und was der nächste Schritt ist. Du arbeitest direkt in jeder Anwendung oder zentral mit deinem KI-Agenten.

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

**Zentral mit deinem KI-Agenten.** Du arbeitest mit einem KI-Agenten wie Claude, ChatGPT, Copilot oder Mistral. Der Agent spricht über **API und MCP** mit allen Anwendungen, holt sich, was er braucht, und yonesty zeigt ihm dabei, wohin die Organisation will.

Beide Wege lassen sich frei kombinieren. Niemand muss umlernen, und wer mag, arbeitet zentral über ein KI-Frontend.

## API und MCP

- **API:** Schnittstelle für Oberflächen und Programme, zum Beispiel das yonesty Frontend oder externe Tools wie SAP oder Dynamics 365. Über die API wird gelesen und geschrieben.
- **MCP:** Schnittstelle für KI-Agenten. Über MCP liest und versteht ein Agent die Daten und ihre Zusammenhänge.

<figure>
    <img src="/screenshots/yonesty-Backend-API-MCP.svg">
    <figcaption>yonesty als Backend: Zugriff über API und MCP</figcaption>
</figure>

Mehr dazu unter [Yona, MCP und API](MCP.md) und [Yona in Claude einrichten](Claude-Einrichtung.md).

## Sicherheit mit Rollen und Berechtigungen

Das Schutzschild in der Grafik steht für alle Anwendungen: **Rollen und Rechtekonzepte gelten weiter.** Nicht jeder darf auf alle Daten zugreifen, und daran ändert auch ein KI-Agent nichts. Er sieht nur, was die jeweilige Person sehen darf. In yonesty regeln das die [Berechtigungen](Berechtigungen.md), die Anmeldung läuft über Microsoft Entra mit MFA.

## Professioneller Betrieb

Jede Anwendung braucht einen professionellen Betrieb mit Sicherheit, Updates, Backups, Bereitschaft sowie Service und Support. Für yonesty findest du die Details unter [Betriebsmodelle](Betriebsmodelle.md) und [Service und Support](Service-und-Support.md).

## Deine Daten gehören dir

Über API, MCP und Datenbankzugriff kommen deine Daten jederzeit wieder heraus. Mehr dazu unter [Import und Export](Import-und-Export.md).
