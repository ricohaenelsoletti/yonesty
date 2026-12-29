---
description: "Wie Yona technisch arbeitet: lesen und verstehen über den MCP-Server, schreiben über die API, Anbindung an SAP, Dynamics 365 und Microsoft 365."
---

# Yona, MCP und API

**Wie Yona technisch arbeitet und wie andere Systeme angebunden werden**

> Stand: Dezember 2026 · yonesty, eine Marke der RHB

---

## Auf einen Blick

yonesty ist das **Backend**: Hier liegen Strategie, Ziele, Prozesse, Rollen, Fähigkeiten, Feedback und Aktivitäten. Zugegriffen wird auf zwei Wegen: über die **API** von Oberflächen und Programmen, zum Beispiel dem yonesty Frontend oder externen Tools, und über **MCP** von KI-Assistenten wie Claude, ChatGPT, Copilot oder Mistral.

<figure>
    <img src="/screenshots/yonesty-Backend-API-MCP.svg">
    <figcaption>yonesty als Backend: Zugriff über API und MCP</figcaption>
</figure>

**yonesty ersetzt keine Anwendung, sondern kommt als Navigationssystem dazu.** ERP, CRM, HR, MIS, Microsoft 365 oder Google Workspace, DMS, Tickets, Produktdaten und alle weiteren Anwendungen bleiben wichtig. Jede liefert ihren eigenen Nutzen mit ihren eigenen Daten, und jede braucht einen professionellen Betrieb mit Sicherheit durch Rollen und Berechtigungen. Auch der KI-Agent sieht nur, was die jeweilige Person sehen darf. Dazu gehören außerdem Updates, Backups, Bereitschaft sowie Service und Support. Du arbeitest wie gewohnt direkt in der jeweiligen Anwendung, oder zentral mit KI-Agenten. Der Agent spricht über API und MCP mit allen Anwendungen, und yonesty zeigt ihm dabei, wohin die Organisation will.

<figure>
    <img src="/screenshots/yonesty-Navigationssystem-Anwendungen.svg">
    <figcaption>yonesty als Navigationssystem in der Anwendungslandschaft: direkt in der Anwendung oder zentral mit KI-Agenten arbeiten</figcaption>
</figure>

Mehr zum Zusammenspiel der Anwendungen findest du unter [Architektur](Architektur.md).

## Warum MCP?

yonesty ist das Navigationssystem für Organisationen: Rollen, Prozesse, Ziele, Fähigkeiten, Teams und Aktivitäten sind dort zu einem lebendigen Modell verbunden. Mit Yona lassen sich diese Zusammenhänge per Frage sichtbar machen.

Das **Model Context Protocol (MCP)** ist ein offener Standard, über den KI-Assistenten sicher auf Daten und Werkzeuge anderer Systeme zugreifen können. yonesty stellt dafür einen eigenen MCP-Server bereit. So kommt Yona dorthin, wo viele ohnehin schon mit KI arbeiten.

Yona trifft keine Entscheidungen, sondern hilft Menschen, bessere Entscheidungen zu treffen. **Your next step with honesty.**

---

## MCP und API im Zusammenspiel

<figure>
    <img src="/screenshots/yonesty-Yona-Anbindungen.svg">
    <figcaption>Yona ist Teil von yonesty: lesen und verstehen über den MCP-Server, schreiben über die API. In KI-Umgebungen läuft Yona als Yona Agent.</figcaption>
</figure>

### Wo Yona arbeitet

**Yona ist Teil von yonesty.** Technisch ist Yona ein KI-Assistent (Bot), der über den yonesty-MCP-Server auf die Organisationsdaten zugreift. Yona steht direkt in der yonesty-Webanwendung zur Verfügung.

**Yona als Agent in KI-Umgebungen.** Über den MCP-Server läuft Yona auch in jedem KI-Assistenten, der MCP unterstützt, als **Yona Agent**. Erprobt sind **Claude**, **ChatGPT** und **Microsoft Copilot**. Wie die Einrichtung in Claude funktioniert, steht unter [Yona in Claude einrichten](Claude-Einrichtung.md).

### Lesen und verstehen: über den MCP-Server

Wer etwas über die eigene Organisation wissen oder verstehen will, führt am besten **eine Unterhaltung mit Yona**. Yona nutzt dafür den MCP-Server. Er kennt die Datenstruktur von yonesty, also Ziele, Prozesse, Rollen, Personen, Aktivitäten und ihre Beziehungen untereinander. Yona kann deshalb:

- Fragen im organisatorischen Zusammenhang beantworten,
- Zusammenhänge über mehrere Bereiche hinweg erklären,
- Reportings und Auswertungen erstellen, ohne eigenes BI-Werkzeug,
- in gesteuerten Interviews nachfragen und auf Lücken und Widersprüche hinweisen.

### Schreiben: über die API

Yona kann auch schreiben. Dafür nutzt sie technisch die **API**, denn Schreibvorgänge sind klare, eindeutige Anweisungen wie Anlegen oder Ändern. Das Verständnis, *was* geschrieben werden soll, kommt aus dem Dialog mit Yona. Die Ausführung läuft dann direkt und ressourcenschonend über die API.

### Andere Programme anbinden: über die API

Die API steht auch anderen Programmen offen. Die Anbindung an ERP-Systeme wie **SAP** oder **Microsoft Dynamics 365** ist technisch vorbereitet. Sie wird je Organisation individuell eingerichtet, am besten über einen kleinen Konnektor.

> **Beispiel:** Umsatzmeldungen aus dem ERP fließen automatisch als Fortschritt in das Ziele-Management. So sieht man in yonesty jederzeit, wo ein Umsatzziel steht, ohne Zahlen von Hand zu übertragen.

### Überblick

| | MCP-Server | API |
|---|---|---|
| Zweck | Lesen und verstehen | Schreiben |
| Arbeitsweise | Dialog, kennt Datenstruktur und Zusammenhänge | Klare Befehle wie Anlegen oder Ändern |
| Genutzt von | Yona in yonesty und als Yona Agent in KI-Umgebungen | Yona beim Schreiben, Konnektoren zu ERP und anderen Programmen |

> **Für beide Wege gilt:** Es gelten immer die Zugriffsrechte der Person, die über MCP oder API mit yonesty arbeitet. Niemand sieht oder ändert über eine KI oder eine Schnittstelle mehr, als er in yonesty selbst darf.

**Personen-Sync.** Unabhängig von MCP und API gleicht yonesty die Personen mit **Microsoft 365 Entra ID** ab. Die Einrichtung steht unter [Microsoft Azure Synchronisation Personen](Administration.md).


---

## Yona in KI-Umgebungen einrichten

- **Claude:** Schritt-für-Schritt-Anleitung unter [Yona in Claude einrichten](Claude-Einrichtung.md)

---

## Ausblick

**Version 2:**
- Anmeldung pro Person über den Login von yonesty (Authentifizierung statt API-Token)
- Absicherung mit Multi-Faktor-Authentifizierung (MFA)

**Yona wird aktiver:**
- Schrittweise mehr schreibende Mitarbeit über die bereits verfügbaren Aktivitäten hinaus

---

## Weitere Informationen

- yonesty Dokumentation: [docs.yonesty.cloud](https://docs.yonesty.cloud)
- yonesty Website: [yonesty.cloud](https://yonesty.cloud)
- Fragen? Schreib uns über das [Kontaktformular auf yonesty.cloud](https://yonesty.cloud/kontakt.html) oder wende dich an deinen [yonesty Partner](Partner.md).
