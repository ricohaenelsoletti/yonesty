---
description: "Betriebsmodelle von yonesty: yonesty Cloud, yonesty Private Cloud im Rechenzentrum der Keyweb AG oder yonesty On-Premises im eigenen Netzwerk. Mit MCP, KI-Anbindung, Sicherheit und Backups."
---

# Betriebsmodelle

**yonesty passt sich deiner IT an, nicht umgekehrt.** Du kannst yonesty bequem als Cloud-Dienst nutzen oder im eigenen Netzwerk betreiben. Methoden, Funktionen und Yona sind in allen Betriebsmodellen gleich.

## Die drei Betriebsmodelle

| | yonesty Cloud (Multi-Tenant SaaS) | yonesty Private Cloud (Single-Tenant) | yonesty On-Premises (Self-Hosted) |
|---|---|---|---|
| **Wo läuft yonesty?** | Im Rechenzentrum der Keyweb AG in Erfurt | Im Rechenzentrum der Keyweb AG in Erfurt | Im eigenen Netzwerk auf eigenen Servern |
| **Umgebung** | Gemeinsame Umgebung, Daten je Organisation sauber getrennt | Eigene Instanz nur für deine Organisation | Eigene Instanz unter deiner Kontrolle |
| **Updates** | Automatisch durch das yonesty-Team | Durch das yonesty-Team, mit leicht höherem Aufwand | Mit leicht höherem Aufwand, selbst oder durch das yonesty-Team |
| **Backups und Recovery** | Inklusive | Inklusive | In der Verantwortung des Mieters |
| **Sicheres Hosting** | yonesty-Team und Keyweb AG | yonesty-Team und Keyweb AG | In der Verantwortung des Mieters |

Das Rechenzentrum der Keyweb AG ist TÜV-zertifiziert, der Datenschutz richtet sich nach der DSGVO.

Eine eigene Instanz nur für deine Organisation gibt es also in zwei Varianten: im Rechenzentrum als yonesty Private Cloud oder im eigenen Netzwerk als yonesty On-Premises.

## Preise je Betriebsmodell

Die Organisationspakete S, M und L gelten für die yonesty Cloud. yonesty Private Cloud und yonesty On-Premises laufen über das **Custom-Organisationspaket** und werden fair kalkuliert, weil die regelmäßigen Updates dort etwas mehr Aufwand machen. Siehe [Preise und Organisationspakete](Preise-und-Pakete.md).

## Verfügbarkeit, Backups und Wiederherstellung

- **Verfügbarkeit:** In der yonesty Cloud und der yonesty Private Cloud strebt der Anbieter eine Verfügbarkeit von 95 % im Jahresmittel an, wie in den [AGB und Mietbedingungen](AGB.md) beschrieben.
- **Backups:** In der yonesty Cloud und der yonesty Private Cloud werden Backups eine Woche lang aufbewahrt und danach überschrieben.
- **Wiederherstellung:** In der Regel innerhalb eines Werktages.

yonesty ist eine nicht-kritische Anwendung. Fällt sie einmal aus, läuft das Tagesgeschäft deiner Organisation weiter. Bei yonesty On-Premises sorgt der Mieter selbst für Backups und Wiederherstellung.

## Verschlüsselung und Protokollierung

- **Verschlüsselung:** Daten werden bei der Übertragung und bei der Speicherung verschlüsselt.
- **Protokollierung:** Änderungen werden protokolliert. Die Protokolle sehen nur Organisations-Administratoren, nicht die normalen Nutzerinnen und Nutzer. Das regeln das Benutzerrechte-Konzept und die Systemrollen.

## Systemvoraussetzungen für yonesty On-Premises

Server, Betriebssystem, Datenbank und Netzwerk besprechen wir individuell im Projekt, passend zu deiner IT-Landschaft.

## Wechsel zwischen den Betriebsmodellen

Ein Umzug von der yonesty Cloud oder Private Cloud ins eigene Netzwerk oder umgekehrt ist einfach möglich, solange beide Umgebungen auf derselben yonesty-Version laufen. Alle Betriebsmodelle haben dieselbe technische Basis. Siehe auch [Import und Export](Import-und-Export.md).

## Unterauftragnehmer und Auftragsverarbeitung

Den Auftragsverarbeitungsvertrag (AVV) und die eingesetzten Unterauftragnehmer vereinbaren wir mit jedem Kunden individuell.

## MCP in der Cloud oder im eigenen Netz

Auch der MCP-Server, über den Yona in KI-Umgebungen wie Claude, ChatGPT oder Copilot arbeitet, kann in der Cloud oder im eigenen Netzwerk bereitgestellt werden. Mehr dazu unter [Yona, MCP und API](MCP.md).

## Öffentliche oder lokale KI-Modelle

Yona kann gleichermaßen mit öffentlichen KI-Modellen, zum Beispiel von Anthropic, OpenAI oder Microsoft, und mit lokalen KI-Modellen im eigenen Haus arbeiten. So entscheidest du selbst, wo deine Daten verarbeitet werden.

## Sicherheit in allen Betriebsmodellen

Die Sicherheit der Anwendung selbst ist in jedem Betriebsmodell gleich:

- **Microsoft Entra Login:** Anmeldung über das Microsoft-Konto deiner Organisation, gesteuert von deiner eigenen IT, siehe [Administration](Administration.md).
- **Multi-Faktor-Authentifizierung:** zusätzlicher Schutz bei der Anmeldung, zum Beispiel über die Microsoft-Anmeldung.
- **Benutzerrechte-Konzept:** Jede Person sieht und bearbeitet nur das, was ihre Rechte erlauben. Das gilt auch für Yona, siehe [Berechtigungen](Berechtigungen.md).

Bei yonesty On-Premises ist der Mieter zusätzlich selbst für das sichere Hosting von yonesty verantwortlich, also für Server, Netzwerk, Backups und Wiederherstellung.

Welches Modell zu dir passt, klärst du am besten mit deinem [yonesty Partner](Partner.md). Natürlich steht dir auch das yonesty-Team direkt zur Verfügung, über das Kontaktformular auf [yonesty.cloud](https://yonesty.cloud/kontakt.html).
