---
description: "Yona ist der KI-Assistent in yonesty: kontextbezogen, rollenabhängig und immer innerhalb der Zugriffsrechte. Auch als Yona Agent in Claude, ChatGPT und Copilot."
---

# Wer ist Yona?

<figure>
    <img src="/assets/Yona-Icon.png" width="50px" margin="left">
</figure>

**Yona ist deine KI-Kollegin in yonesty.** Du fragst per Stimme oder im Chat, Yona gibt Auskunft und hilft dir, die Daten deiner Organisation zu verstehen. Willst du Daten pflegen, stellt dir Yona Leitfragen und führt dich durch. Wie ein Navigationssystem, nur dass du nicht alles selbst eintippen musst.

Yona ist die intelligente Orientierungshilfe in yonesty. Immer kontextbezogen, immer rollenabhängig und immer innerhalb der verfügbaren Zugriffsrechte.

Yona unterstützt Menschen in allen Rollen dabei, sich in ihrer Organisation besser zurechtzufinden, Zusammenhänge zu verstehen und fundierte Entscheidungen zu treffen.

Yona kennt die Organisation, ihre Ziele, Rollen, Prozesse, Fähigkeiten, Teams, Verantwortlichkeiten und Aktivitäten. Dadurch können Fragen nicht nur beantwortet, sondern in ihrem organisatorischen Zusammenhang eingeordnet werden.

<figure>
    <img src="/screenshots/yonesty-Pyramide.png">
    <figcaption>Ganz oben kann nun Yona glänzen und begeistern.</figcaption>
</figure>

## Was macht Yona besonders?

Yona arbeitet immer:

- kontextbezogen
- rollenabhängig
- organisationsspezifisch
- auf Basis der vorhandenen Zugriffsrechte

Dadurch erhalten unterschiedliche Personen unterschiedliche Antworten, obwohl sie dieselbe Frage stellen.

Yona zeigt ausschließlich Informationen an, auf die die jeweilige Person Zugriff hat.

## Wo steht Yona zur Verfügung?

Yona ist Teil von yonesty und kann zusätzlich in KI-Umgebungen genutzt werden:

- **In der yonesty-Webanwendung:** direkt dort, wo Rollen, Prozesse, Ziele und Aktivitäten gepflegt werden.
- **Als Yona Agent in KI-Umgebungen:** Über das Model Context Protocol (MCP) läuft Yona in jedem KI-Assistenten, der MCP unterstützt, als Yona Agent. Erprobt sind **Claude**, **ChatGPT** und **Microsoft Copilot**. So steht das Wissen aus yonesty dort zur Verfügung, wo im Alltag ohnehin mit KI gearbeitet wird.
- **Andere Programme über die API:** Über die Schnittstelle lassen sich weitere Systeme anbinden, zum Beispiel ERP-Systeme wie **SAP** oder **Microsoft Dynamics 365**.

Die Personen in yonesty werden mit **Microsoft 365 Entra ID** synchronisiert.

<figure>
    <img src="/screenshots/yonesty-Yona-Anbindungen.svg">
    <figcaption>Yona ist Teil von yonesty: lesen und verstehen über den MCP-Server, schreiben über die API. In KI-Umgebungen läuft Yona als Yona Agent.</figcaption>
</figure>

### Zugriffsrechte gelten immer

Egal ob in der Webanwendung, über MCP oder über die API: **Es gelten immer die Zugriffsrechte der Person, die mit yonesty arbeitet.** Niemand sieht oder ändert über eine KI oder eine Schnittstelle mehr, als er in yonesty selbst darf. Das ist die Grundlage für Datensicherheitsprüfungen und für die Abstimmung mit dem Betriebsrat.

Die technischen Details stehen unter [Yona, MCP und API](MCP.md), die Einrichtung in Claude unter [Yona in Claude einrichten](Claude-Einrichtung.md), der Personen-Sync unter [Microsoft Azure Synchronisation Personen](Administration.md).

## Wie Wissen in yonesty kommt: gesteuerte Interviews

Der beste Weg, Informationen in yonesty zu bringen, sind **gesteuerte Interviews mit Yona**. Yona kennt die Datenstruktur von yonesty und

- fragt gezielt nach,
- weist auf Lücken hin,
- macht Widersprüche sichtbar.

So entsteht Schritt für Schritt ein vollständiges und stimmiges Bild der Organisation. Gerade weil Organisationen so viele Daten haben, werden Entscheidungen auf Basis von Daten mit KI-Unterstützung wichtig und zugleich einfach.

## Anwendungsbeispiele

### Führungskraft

Eine Führungskraft fragt:

> Welche Ziele meines Teams sind aktuell gefährdet?

Yona berücksichtigt dabei die sichtbaren Ziele, Verantwortlichkeiten, Aktivitäten und Feedbacks der jeweiligen Organisationseinheit.

<figure>
    <img src="/screenshots/yonesty-Yona-Teamleiter.png">
    <figcaption>Yona unterstützt auch Teamleiter (hier im Beispiel Julian, Marketing Leiter) bei der Steuerung Ihrer Teams und Teamziele</figcaption>
</figure>


### CEO

Der CEO fragt zum Beispiel im Juni:

> Wir haben Halbjahresmeeting und ich benötige als CEO eine gute Übersicht über alle Ziele und Erreichung nach Ampel Gelb, Grün und Rot. Bitte erstelle mir einen schnellen Überblick, damit ich gut vorbereitet bin und Ideen entwickeln kann, wie wir unsere Ziele noch erreichen können."

<figure>
    <img src="/screenshots/yonesty-Yona-CEO-Prompt.png">
    <figcaption>Yona unterstützt bei der Vorbereitung von Ziele Gesprächen (zum Beispiel im OKR Zyklus)</figcaption>
</figure>

### Mitarbeiter

Ein Mitarbeiter fragt:

> Welche nächsten Schritte sind für mich geplant?

Yona betrachtet die für diese Person sichtbaren Aktivitäten, Rollen und Ziele.

<figure>
    <img src="/screenshots/yonesty-Yona-Markus-Schichtleiter.png">
    <figcaption>Yona hilft Mitarbeitenden in ihrer Rolle und nächsten Schritten, hier am Beispiel von Markus Adler, Schichtleiter bei der Hammer und Nagel GmbH</figcaption>
</figure>

### Administrator

Ein Administrator fragt:

> Welche Prozesse haben aktuell keine verantwortliche Rolle?

Yona analysiert die verfügbaren Organisationsdaten und beantwortet die Frage aus administrativer Sicht.

## Was Yona kann: Beispiel GLUE 2030

Wie weit Yona trägt, zeigt das Demo-Unternehmen [Hammer und Nagel GmbH](demo-hammer-und-nagel-gmbh.md). Dort wurde mit Yona das komplette Zielemanagement zur Strategie **GLUE 2030** in yonesty abgebildet. Yona hat in jedem Schritt mitgearbeitet:

1. **Strategie:** Vision, sechs Durchbruchsziele, sechs strategische Initiativen und 24 Handlungsfelder, strukturiert in yonesty erfasst. Siehe [Strategie](Strategie.md).
2. **Dashboard:** strategische Initiativen und Handlungsfelder, darunter je Handlungsfeld die Definitions of Done, mit Jahresfilter. Plan und Ist kommen live aus yonesty.
3. **Umsetzungslogik:** Je Handlungsfeld gibt es Definitions of Done. Um sie zu erreichen und zu verfolgen, gibt es auf der nächsten Ebene Objectives mit Key Results, darunter die Zwei-Wochen-Aufgaben mit Ergebnis, Risiken, Entscheidungen und Ampel.
4. **Kommunikation:** zwei Folien für die Betriebsversammlung und eine Roadmap „Neue Märkte 2030“, direkt aus den Daten in yonesty.

<figure>
    <img src="/screenshots/yonesty-Yona-GLUE2030-Betriebsversammlung-1.png">
    <figcaption>Betriebsversammlung, Folie 1: Herausforderungen, Vision 2030 und die sechs Durchbruchsziele</figcaption>
</figure>

<figure>
    <img src="/screenshots/yonesty-Yona-GLUE2030-Betriebsversammlung-2.png">
    <figcaption>Betriebsversammlung, Folie 2: die sechs strategischen Initiativen mit Fortschritt der Key Results, live aus yonesty</figcaption>
</figure>

<figure>
    <img src="/screenshots/yonesty-Yona-GLUE2030-Roadmap-Neue-Maerkte.png">
    <figcaption>Roadmap „Neue Märkte 2030“: Etappen und Definitions of Done je Handlungsfeld, Quelle yonesty</figcaption>
</figure>

**Der nächste Schritt:** In den Handlungsfeldern werden die Zwei-Wochen-Aufgaben als Aktivitäten zu den Key Results hinterlegt. So wird der Fortschritt bis auf die Aufgabenebene messbar und zahlt sichtbar auf die großen strategischen Initiativen ein.

Das Ergebnis: eine Strategie, die nicht in PowerPoint und Excel verstreut ist, sondern als lebendiges Modell in yonesty steht, von der Vision bis zur Aufgabe.

## Das Selbstverständnis von Yona

Yona trifft keine Entscheidungen.

Yona hilft Menschen dabei, bessere Entscheidungen zu treffen.

Yona ersetzt kein Wissen.

Yona hilft dabei, vorhandenes Wissen schneller zu finden, Zusammenhänge zu erkennen und Orientierung zu geben.

Yona verbindet Informationen zu einem Gesamtbild und unterstützt Organisationen dabei, schneller zu lernen, Zusammenhänge zu verstehen und sich gezielt weiterzuentwickeln.

## Kurz gesagt

Yona ist die aktive Unterstützung für alle Menschen in einer Organisation.

Unabhängig von Rolle, Position oder Aufgabe hilft Yona dabei, relevante Informationen zu finden, Zusammenhänge zu verstehen und die nächsten sinnvollen Schritte zu erkennen.

Dabei arbeitet Yona immer auf Basis der Informationen in yonesty, des aktuellen Kontexts und der verfügbaren Berechtigungen.
