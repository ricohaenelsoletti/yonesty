---
description: "Betriebsmodelle von yonesty: SaaS als Multi-Tenant oder Single-Instanz im Rechenzentrum der Keyweb AG oder On-Premises im eigenen Netzwerk. Mit MCP, KI-Anbindung, Sicherheit und Backups."
---

# Betriebsmodelle

**yonesty passt sich deiner IT an, nicht umgekehrt.** Du kannst yonesty bequem als Cloud-Dienst nutzen oder im eigenen Netzwerk betreiben. Methoden, Funktionen und Yona sind in allen Betriebsmodellen gleich.

## Die drei Betriebsmodelle

| | SaaS Multi-Tenant | SaaS Single-Instanz | On-Premises |
|---|---|---|---|
| **Wo läuft yonesty?** | Im Rechenzentrum der Keyweb AG in Erfurt | Im Rechenzentrum der Keyweb AG in Erfurt | Im eigenen Netzwerk auf eigenen Servern |
| **Umgebung** | Gemeinsame Umgebung, Daten je Organisation sauber getrennt | Eigene Instanz nur für deine Organisation | Eigene Instanz unter deiner Kontrolle |
| **Updates** | Automatisch durch das yonesty-Team | Durch das yonesty-Team, mit leicht höherem Aufwand | Mit leicht höherem Aufwand, selbst oder durch das yonesty-Team |
| **Backups und Recovery** | Inklusive | Inklusive | In der Verantwortung des Mieters |
| **Sicheres Hosting** | yonesty-Team und Keyweb AG | yonesty-Team und Keyweb AG | In der Verantwortung des Mieters |

Das Rechenzentrum der Keyweb AG ist TÜV-zertifiziert, der Datenschutz richtet sich nach der DSGVO.

## MCP in der Cloud oder im eigenen Netz

Auch der MCP-Server, über den Yona in KI-Umgebungen wie Claude, ChatGPT oder Copilot arbeitet, kann in der Cloud oder On-Premises bereitgestellt werden. Mehr dazu unter [Yona, MCP und API](MCP.md).

## Öffentliche oder lokale KI-Modelle

Yona kann gleichermaßen mit öffentlichen KI-Modellen, zum Beispiel von Anthropic, OpenAI oder Microsoft, und mit lokalen KI-Modellen im eigenen Haus arbeiten. So entscheidest du selbst, wo deine Daten verarbeitet werden.

## Sicherheit in allen Betriebsmodellen

Die Sicherheit der Anwendung selbst ist in jedem Betriebsmodell gleich:

- **Microsoft Entra Login:** Anmeldung über das Microsoft-Konto deiner Organisation, gesteuert von deiner eigenen IT, siehe [Administration](Administration.md).
- **Multi-Faktor-Authentifizierung:** zusätzlicher Schutz bei der Anmeldung, zum Beispiel über die Microsoft-Anmeldung.
- **Benutzerrechte-Konzept:** Jede Person sieht und bearbeitet nur das, was ihre Rechte erlauben. Das gilt auch für Yona, siehe [Berechtigungen](Berechtigungen.md).

Im On-Premises-Betrieb ist der Mieter zusätzlich selbst für das sichere Hosting von yonesty verantwortlich, also für Server, Netzwerk, Backups und Wiederherstellung.

Welches Modell zu dir passt, klärst du am besten mit deinem [yonesty Partner](Partner.md).
