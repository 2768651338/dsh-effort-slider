<!-- Deutsche Version. Chinesisch (Original): [README](../../README.md) -->
<div align="center">

[中文](../../README.md) · [**English**](README_EN.md) · [Español](README_ES.md) · [日本語](README_JA.md) · **Deutsch** · [Русский](README_RU.md) · [Português](README_PT.md) · [한국어](README_KO.md)

</div>

> ※ Dieses Dokument ist eine Übersetzung des [chinesischen Originals](../../README.md); bei Abweichungen gilt die chinesische Fassung. Korrekturen per Issue / PR sind willkommen.

> **Hinweis zum Synchronisierungsstand (2026-12-20):** Diese Übersetzung wird derzeit nachgezogen; verbindlich sind die aktuelle [chinesische Hauptversion](../../README.md) und die [englische Fassung](README_EN.md). Es gibt inzwischen fünfzehn Stile: die bisherigen `fire` (Standard), `claude`, `ripple`, `codex` und `native` sowie die zehn neueren `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide` und `origami`. Die Beschreibungen der zehn neueren Stile sind auf dieser Seite noch nicht übersetzt. `sliderStyle` wird im Profil gespeichert und wirkt ohne Remount. `codex` ist eine kompakte, themefähige Karte mit blauer Schiene und weißem Knopf; erst bei MAX erscheinen der blau-violette Verlauf, driftende Sterne und violettes Glühen. Ziehen zeigt nur eine Vorschau; geschrieben wird beim Loslassen oder per Tastatur. Reduzierte Bewegung behält den statischen MAX-Verlauf. Weitere Abschnitte werden noch angeglichen.

> **Noch nicht übersetzt (2026-12-30):** Die neuen Bereitstellungs-Einstellungen (enabled, defaultDialect, routes, debugReport), die Diagnoseübersicht, die offiziellen Tastenkürzel, das Modell-Aufwandsgedächtnis (rememberedEfforts) und die neue Support-Fußzeile mit GitHub-Star-/Issue-Links und Versionsnummer sind hier noch nicht übersetzt; maßgeblich sind die [chinesische Hauptversion](../../README.md) und die [englische Fassung](README_EN.md).
>
> **Noch nicht übersetzt (2026-12-31):** Der sechzehnte Stil `fish` (大肥鱼 / Big Fat Fish) – ein Tiefsee-Schieber mit blau umrandeter Kapselschiene, eingebetteter Walflossen-/Wellenmarke, aufsteigenden Blasen und weichem Glanz; der Schieber selbst ist ein gestanzter 大肥鱼-Portrait-Sticker mit weißer Kontur, blauem Schein und hüpfenden Ausrufezeichen. Per Langdruck (ca. 0,42 s bzw. Leertaste/Eingabe) wird ein echtes, im Netz verbreitetes 大肥鱼-Reaktionssticker als „gegriffen“-Animation abgespielt, ohne den Aufwand zu ändern – ist auf dieser Seite noch nicht beschrieben. Der sechzehnte Stil war `fish`; inzwischen sind es 17 Stile, die Tastenkürzel-Schleife lautet `… → origami → fish → whale → fire`. Herkunft und Rechte der eingebetteten Materialien (Sticker, Greif-Streifen, Ausrufezeichen, Walflosse) stehen in [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md). Maßgeblich sind die [chinesische Hauptversion](../../README.md) und die [englische Fassung](README_EN.md).
>
> **Noch nicht übersetzt (2026-12-31):** Der siebzehnte Stil `whale` (小鲸鱼 / Little Whale) – eine 320px breite, randlose Tiefsee-Karte mit links angedocktem Wal samt Blasen, rechts Schleifen-Heckflosse und Tropfen sowie einer Kapselschiene, deren Wellen- und Sternenfüllung aus der Nutzer-Referenz stammt. Die ganze Schiene ist der Schieber: kontinuierlich ziehen, erst beim Loslassen schnappen und einmal schreiben, Tastatur/Reset/Erinnerung/Fehler-Rückfall inklusive. Die Einzelheiten stehen in der [chinesischen Hauptversion](../../README.md) und der [englischen Fassung](README_EN.md); die drei eingebetteten WebP-Materialien sind in [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) dokumentiert.

<div align="center">

# dsh-effort-slider

> **Eine konfigurierbare Reasoning-Effort-Steuerung für DeepSeek Harness** — wähle die Stile `fire`, `claude` (Matrix), `ripple`, `codex` (Codex-Leuchten) oder `native`, behalte die Auswahl über Reloads hinweg und gib Drittanbieter-Modellen echte Effort-Steuerung auf Wire-Ebene.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

Klicke auf die **Effort**-Zeile (zweite Zeile des offiziellen Modellmenüs), um das Plugin-Panel zu öffnen. Wähle den Stil in den DSH-Einstellungen, ziehe zwischen OFF und MAX und lasse los, damit der Wert auf eine unterstützte Stufe einrastet. `fire` zeigt die WebGL-Flamme, `claude` den Matrix-Schieberegler, `ripple` stufenspezifische Effekte und eine Energiematrix auf der höchsten Stufe, `codex` zeigt eine kompakte, themefähige Karte mit blauer Schiene und weißem Knopf, die bei MAX zu einem blau-violetten Verlauf mit driftenden Sternen und violettem Glühen wird, während `native` die Zeile an DSH zurückgibt. Für benutzerdefinierte Modelle kann der Host außerdem Metadaten und Wire-Dialekte bereitstellen; `debugReport` liefert optionale Diagnosen.

[Funktionen](#funktionen) · [Kompatibilität](#kompatibilität) · [Installation / Deinstallation](#installation--deinstallation) · [Schnellstart](#schnellstart) · [Konfiguration](#konfiguration) · [Berechtigungen & Daten](#berechtigungen--daten) · [Funktionsweise](#funktionsweise) · [Fehlerbehebung](#fehlerbehebung) · [Entwicklung](#entwicklung)

**Demo-Screenshots** — die fünf Effort-Slider-Stile, alle bei MAX:

| `fire` — WebGL-Flamme | `claude` — Matrix-Regler |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="fire-Stil: WebGL-Flamme bei MAX" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="claude-Stil: Matrix-Regler bei MAX" width="360"> |

| `ripple` — Korallfarbene Matrix | `native` — DSH-Standardmenü |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="ripple-Stil: korallfarbene Matrix bei MAX" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="native-Stil: DSH-Standardmenü für Effort" width="360"> |

| `codex` — Codex-Leuchten |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="codex-Stil: blau-violetter Verlauf, driftende Sterne und violettes Glühen bei MAX" width="360"> |

</div>

---

## Funktionen

| Funktion | Beschreibung |
| --- | --- |
| 🎚️ Stufenloses Ziehen | Kontinuierliches Ziehen von 0–100, das `reasoningEffort` in Echtzeit schreibt (16-ms-Drossel, kein Stau von Anfragen beim Ziehen) |
| 🎯 Einrasten beim Loslassen | Rastet beim Loslassen / Fokusverlust / Ende der Tastatureingabe auf die nächste Stufe ein, mit einer Bestätigungsschreibung |
| 🔥 WebGL-Feuerschweif | Drei-Pass-Shader (Zünden → Weichzeichnen → Komposition); die Feuerfront folgt dem Daumen mit Federdämpfung |
| 🏁 OFF/MAX-Marken | Erste und letzte Stufe zeigen immer `OFF` / `MAX`; mittlere Stufen zeigen den von der API zurückgegebenen Namen |
| 🎨 Stufenstatus | Der Effort-Name steht live im Panel-Kopf, farbig/leuchtend je nach Stufe; Menüzeile und Modell-Seat-Trigger behalten die Farbe nach dem Schließen (v0.2.3) |
| 🌐 Universeller Effort | Drittanbieter-Modelle ohne `reasoning`-Metadaten erhalten automatisch die universelle 5-Stufen-Skala; pi-ai-Modelle bekommen ihre Wire-Wörterbücher eingepatcht, **per Hot-Apply** (v0.2.0) |
| ✨ Codex-Leuchten | Fünfter Stil (`codex`): eine kompakte, themefähige Karte mit blauer Schiene und weißem Knopf; bei MAX blau-violetter Verlauf, driftende Sterne und violettes Glühen. Ziehen zeigt nur eine Vorschau, Loslassen oder Tastatur schreiben den Wert; reduzierte Bewegung behält den statischen MAX-Verlauf |

Geschrieben wird nur `reasoningEffort` — die Modellauswahl bleibt unberührt. Modelle ohne mehrstufiges Reasoning zeigen 「当前模型不提供多档推理等级」 (kein mehrstufiges Reasoning verfügbar).

### Universale Effort-Bereitstellung (v0.2.0, in v0.3.0 vereinfacht)

**Jedes benutzerdefinierte Drittanbieter-Modell bzw. jeder Anbieter erhält eine Thinking-Effort-Steuerung, die auf der Leitung wirklich funktioniert**:

- **Wire-Level-Bereitstellung (Host, pi-ai)**: für `llm-pi-ai`-Modelle ohne `reasoningEfforts` werden Wörterbuch und `compat`-Wire-Dialekt eingepatcht (**Hot-Apply, kein Neustart**); pi-ai übersetzt die Stufe in echte Wire-Felder (`reasoning_effort` / `thinking` / OpenRouter `reasoning.effort` usw.) **und** veröffentlicht dieselbe Deklaration als `reasoning`-Katalog-Metadaten des Modells — genau deshalb erscheint bei handdeklarierten Modellen überhaupt die offizielle **Effort**-Zeile;
- **Client-Fallback-Skala**: liefert das Verzeichnis keine Reasoning-Metadaten, öffnet das Panel trotzdem mit der universellen 5-Stufen-Skala;
- Vorhandene Nutzerdeklarationen (`reasoningEfforts: false` oder ein eigenes Wörterbuch) werden immer respektiert und nie überschrieben.

> **Warum es den Adapter-Wrapper nicht mehr gibt.** Bis v0.2.5 umwickelte die Host-Hälfte auch das `resolveModel` jedes Adapters, um Modellen ohne `reasoning`-Metadaten `universalReasoning` zu injizieren. DSH 0.1.5 machte `llm.adapters` zu einem privaten Feld ohne öffentlichen Accessor — dieser Weg ist damit unmöglich, und auch unnötig: `reasoningEfforts` ist die eine Deklaration, die sowohl den Request-Wire als auch den Modellkatalog speist. Modell-Level-`compat` wird nur geschrieben, wenn die Route `api: openai-completions` deklariert, weil pi-ai einen Schalter ablehnt, den das Protokoll des Modells nicht lesen kann.

Unterstützte Wire-Dialekte für eigene Endpunkte (setze `effort-slider.defaultDialect` oder `routes.<Route>`). Ein Dialekt
übersetzt Stufen nur auf `api: openai-completions`-Routen — native Protokolle nutzen pi-ais eingebaute Zuordnung, der
Dialekt hat dort also keine Draht-Wirkung:

| Dialekt | Wire-Effekt |
| --- | --- |
| `effort` (Standard) | OpenAI-Stil `reasoning_effort: low/medium/high/max` |
| `deepseek` | `thinking:{type}`-Schalter + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }` (OpenRouter-normalisiert) |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + optionaler Effort |
| `qwen` | `enable_thinking`-Schalter |
| `string-thinking` / `ant-ling` | `thinking` / `reasoning.effort`-Strings |

## Kompatibilität

| Punkt | Wert |
| --- | --- |
| DSH-Version | **`>=0.3.0-rc.1 <0.4.1-0`** (`engines.dsh` identisch): deckt DSH `0.3.x` und `0.4.0-rc.x` ab. Vollständige E2E auf echten Hosts `0.3.0-rc.1`, `0.3.0-rc.3` und `0.4.0-rc.2` bestanden. Entwicklungstypen auf `0.4.0-rc.2` festgelegt (inklusive offiziellem `ctx.shortcuts`-Vertrag); isolierte echte `dsh web`-Profile unter Windows |
| Nicht unterstützt | DSH ≤ `0.2.x` (für DSH 0.2.x bei `v0.5.2` bleiben), ungeprüfte `0.4.1-alpha.x` und `>=0.5.0`-Vorabversionen; DSH prüft `engines.dsh` mit `includePrerelease: true`, daher schließt `<0.4.1-0` `0.4.1-alpha.x` aus |
| Installationsmechanismus | `dsh plugin --profile web add` (Bundle-Patch + doppelte Hälfte) |
| Abhängigkeiten | `ctx.sessions` (`@deepseek-ai/dsh-api-session-controller`) und `ctx.modelDirectories` (`@deepseek-ai/dsh-client-ui-model-selection`); Host: `ctx.llm`, `ctx.settings` (`SettingsForms`) |
| Client-Modulanfragen | keine über die Plattformbasis hinaus (`react`, `react-dom/client`, `react/jsx-runtime`) — alle DSH-Imports sind reine Typimports und werden beim Bundling entfernt |

## Installation / Deinstallation

> **Version v0.11.0:** Kompatibel mit DSH `>=0.3.0-rc.1 <0.4.1-0` (DSH `0.3.x` und `0.4.0-rc.x` / `0.4.0`). Das npm-Paket und die GitHub-Installation enthalten dieselben `lib/`-Build-Artefakte (`dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0`; neue Funktionen siehe [Chinesisch](../../README.md) / [Englisch](README_EN.md)).

```sh
# Derzeit verfügbar: von GitHub installieren (die committeten lib/-Artefakte brauchen keinen lokalen Build)
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# Oder lokal bauen und aus einem Checkout installieren
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> Nach der Installation **DeepSeek Harness neu starten** und auf der Webseite einmal **Ctrl+F5** drücken.
> Die `lib/`-Artefakte sind committet, GitHub-Installationen brauchen keinen lokalen Build.

**Kommst du von einer Version, die an ein altes DSH gepinnt war?** Entferne jede Zeile `- id: ui-effort-slider` / `disabled: true` aus `~/.dsh/profiles/web/cordis.patch.yml`, sonst bleibt der neue Build ausgeschaltet.

| Aktion | Befehl |
| --- | --- |
| Upgrade | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider` (oder `add` erneut ausführen), danach DSH neu starten |
| Deinstallation | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`, danach seine Zeile aus `cordis.patch.yml` entfernen, falls vorhanden |

## Schnellstart

1. Plugin installieren, DSH neu starten, `Ctrl+F5` drücken.
2. Modellmenü über dem Composer öffnen → auf **Effort** klicken → das Effort-Schieberegler-Panel erscheint.
3. Ziehen, um eine Stufe zu wählen; beim Loslassen rastet sie ein. Nach dem Schließen behält der Effort-Wert seine Farbe auf der Menüzeile.
4. Bei benutzerdefinierten Modellen ohne Thinking-Effort öffnet sich das Panel mit der universellen 5-Stufen-Skala; pi-ai-Modelle bekommen ihre Wire-Wörterbücher hostseitig eingepatcht (Hot-Apply).

Eine Zeile `[effort-slider] intercept row: ...` in der DevTools-Konsole bedeutet, dass die Abfangung funktioniert.

## Konfiguration

| Punkt | Details |
| --- | --- |
| Plugin-Optionen | `enabled` / `defaultDialect` / `routes` / `debugReport` im Profile-Entry; in DSH 0.2.1 volatile SettingsForms-Felder, Änderungen ohne Remount. Ohne Formular den Profile-Patch bearbeiten |
| Standardwerte | `enabled: true`, `defaultDialect: effort`, `debugReport: false` |
| Umgebungsvariablen | keine eigenen; folgt der `DSH_HOME`-Auflösung von DSH |
| Sensible Punkte | keine — es werden keine Schlüssel, Tokens oder Zugangsdaten gelesen oder gespeichert |

```yaml
effort-slider:
  enabled: true          # Master-Schalter fürs Provisioning
  defaultDialect: effort # globaler Standard-Wire-Dialekt
  routes:
    my-gateway: deepseek # Override pro Route
  debugReport: false     # Bereitstellungsbericht pro Durchlauf (Route/Modell/Dialekt/Schreiben-oder-Skip) + Aufwands-Trace pro Anfrage (llm/stream) im Host-Log
```

## Berechtigungen & Daten

| Bereich | Was es berührt |
| --- | --- |
| Dateien (Lesen) | keine — es werden keine Nutzerdateien gelesen oder geschrieben (Settings laufen über den Settings-Dienst von DSH) |
| Netzwerk | keine eigenen — das Panel liest und schreibt das In-Browser-Verzeichnis des Model Controllers; der resultierende `session.selectModel`-Aufruf reitet auf der bestehenden DSH-Verbindung |
| Zugangsdaten | werden nie gelesen |
| Nutzerdaten | werden nicht gelesen (kein Zugriff auf Unterhaltungsinhalte/Nachrichten/Prompts; nur provider/model/`reasoningEffort` der aktuellen Session über das gemeinsame Modellverzeichnis) |

## Funktionsweise

| Hälfte | Datei | Rolle |
| --- | --- | --- |
| Host | `lib/index.js` | Universale Effort-Bereitstellung: lokalisiert den pi-ai-Profile-Entry (`llm-pi-ai`), liest ihn via `settings.describe()`, patcht Wire-Dialekte via `settings.mutate` (`buildProvisionOps`, idempotent, respektiert Nutzerdeklarationen); hört auf `llm/adapters-updated` / `settings/document-updated`. Mit `debugReport: true` protokolliert jeder Durchlauf einen Bericht pro Route/Modell (geschriebene Felder oder Skip-Grund, mit Hinweis, wo der Dialekt nicht greift) statt der Einzeilenzählung, und jeder Modellaufruf wird als `[debug] request route=… model=… effort=…` über eine nur lesende `llm/stream`-Durchleitung verfolgt |
| Browser | `lib/client.js` | Fängt Klicks auf die Effort-Zeile des Modellmenüs ab → zeigt das Effort-Panel; liest `ctx.modelDirectories.directoryFor(sessionId)` und schreibt über `directory.select({ reasoningEffort })`; ein MutationObserver hält die Stufenfarbe der Menüzeile nach dem Schließen am Leben |

> Die Browser-Hälfte folgt der offiziellen Konvention für externe Plugins: klassisches Skript + `window.__ModuleLoader__.load`-Factory; `react` / `react-dom/client` / `react/jsx-runtime` sind Plattform-Externals; `effort.module.css` wird von lightningcss gehasht und inline eingebettet, injiziert als `<style data-plugin>`, wenn die Factory läuft.

## Fehlerbehebung

| Symptom | Lösung |
| --- | --- |
| Keine Effort-Zeile im Modellmenü | Das Modell deklariert keine Reasoning-Metadaten und das Host-Provisioning greift nicht — prüfe, ob DSH neu gestartet wurde, und prüfe `enabled` auf der Settings-Seite des Plugins (seine Profile-Entry-Konfiguration); setze `debugReport: true` und prüfe das Host-Log auf den Bereitstellungsbericht pro Modell |
| Panel sagt 「当前模型不支持思考强度调节」 | Universeller Fallback nicht aktiv — auf v0.2.0+ upgraden und neu starten |
| Plugin lädt gar nicht (Zeile zeigt `disabled: true`) | Ein früherer Build wurde in `~/.dsh/profiles/web/cordis.patch.yml` abgeschaltet; Zeile löschen und neu starten |
| Ziehen zeigt keine Wirkung | Prüfe, ob der Wire-Dialekt des Ziel-Endpunkts passt (siehe Dialekt-Tabelle — Dialekte übersetzen nur auf `api: openai-completions`-Routen), oder setze `defaultDialect` für diese Route. Mit `debugReport: true` deckt das Host-Log die gesamte prüfbare Kette ab: der Bericht pro Modell sagt genau, was geschrieben (oder übersprungen, und warum) wurde, und markiert Routen, auf denen der Dialekt nicht greift; die Zeilen `[debug] request route=… model=… effort=…` belegen, welche Stufe jeder Aufruf trägt. Es bleibt nur die Draht-Übersetzung in pi-ai, die kein Plugin beobachten kann. Der `?`-Button des Panels wiederholt diese Checkliste |
| Konflikte mit anderen Skin-Plugins | Ist ein weiterer Skin installiert, der die Effort-Zeile abfängt (z. B. der Aurora-Skin von dsh-ui-web), deaktiviere dessen Abfangen, um Doppelpanels zu vermeiden |
| Im hellen Modus wird das Standard-Panel „Fire“ transparent, Titel und Skala verlieren ihre Farben, `?`/`×` zeigen Browser-Standardknöpfe, oder beim Ziehen erscheinen schwarze Spur und fehlender Knopf | Die gemeinsamen `--v-*`-Regeln der in v0.9.0 ergänzten kompakten Varianten trafen auch `fire`, das ebenfalls `data-slider-style` trägt. Im Quellcode dieses Repositorys ist das behoben: Die gemeinsamen Regeln gelten nur noch für `data-effort-visual-variant`; `fire` erhält seine eigene dunkle Karte mit violettem Glow zurück (auch im hellen Host), alle anderen Varianten behalten ihre Theme-Darstellung. Dieser Fix ist in **v0.10.0** enthalten: Aktualisieren Sie auf `@txc2768651338/dsh-effort-slider@0.10.0` und starten Sie den Host neu oder laden Sie ihn neu. Siehe auch die chinesische Hauptversion ([README.md](../../README.md)) |
| Version zeigt nach Neustart noch die alte | `file:`-Installationen sind Snapshot-Kopien — die `github:`-Spec verwenden oder `add` erneut ausführen, dann neu starten |
| Wo sind die Logs? | Host-Fehler: DSH-Startlog (mit `debugReport: true` erscheinen Bereitstellungs-Details und Aufwands-Traces pro Anfrage als `effort-slider: [debug]`-Zeilen); Client-Fehler: Browser-DevTools (F12) Konsole (Präfix `[effort-slider]`) |

## Projektstruktur

```text
src/
  index.ts                  Host-Hälfte: pi-ai-Wire-Provisioning über die SettingsForms-Naht
  effort-core.ts             reine Logik: Dialekt → Wire-Mapping, Provisioning-Patch-Erzeugung (unit-getestet)
  client/
    index.ts                Browser-Hälfte: Abfangen der Effort-Zeile + Panel-Anker + Menüzeilen-Färbung
    css-modules.d.ts
    effort/
      directory.ts          strukturelle Fläche von ctx.modelDirectories / ctx.sessions (nur Typen, kein DSH-Runtime-Import)
      EffortPanel.tsx       Effort-Panel (Stufen / Marken / Regler / Glow)
      useWebglFire.ts       WebGL2-Drei-Pass-Feuerschleife (Feder-Follow + Idle-Schlaf)
      shaders.ts            Vertex- / Zünd- / Weichzeichnungs- / Kompositions-Shader
      effortColors.ts       Stufe → Farbmapping (Panel und Menüzeile teilen es)
      effort.module.css     Panel-Stile (inline via lightningcss)
      codex-slider.tsx     Codex-Leuchten: Karte, Vorschau, Schreiben und reduzierte Bewegung
      codex.module.css     Codex-Leuchten: Verlauf, driftende Sterne und violette Glut (inline via lightningcss)
cordis.patch.yml           Bundle-Patch (fügt die ui-effort-slider-Zeile ein)
lib/                       Build-Artefakte (client.js mit Sourcemap)
test/                      host.spec.mjs Unit-Tests + host-apply.spec.mjs + client.smoke.mjs
```

## Entwicklung

```sh
pnpm install
pnpm build       # tsdown → lib/index.js (Host-Hälfte) + lib/client.js (Browser-Hälfte)
pnpm typecheck   # tsc --noEmit (@deepseek-ai/* 0.4.0-rc.2)
pnpm test        # Paketname, reproduzierbarer Build und reine Provisioning-Logik
pnpm test:live   # Echte DSH-Anwendung und Browser (Chromium installieren; Windows nutzt Edge)
```

`test/`-Schichten, vom billigsten zuerst:

| Datei | Umfang |
| --- | --- |
| `host.spec.mjs` | Reine Logik: Dialekt → Wire-Mapping, Provisioning-Patch-Erzeugung, Idempotenz |
| `package-config.spec.mjs` | Paketidentität aus dem echten YAML-Bundle prüfen |
| `build-determinism.mjs` | Artefakte aus zwei Verzeichnissen byteweise vergleichen |
| `live-profile.spec.mjs` | Ein per `DSH_TEST_VERSION` gewähltes echtes DSH (Standard `0.4.0-rc.2`) mit dem npm-Paket installieren; echte Maus-/Tastatureingaben, Speicherung und Live-Updates prüfen |

CI führt typecheck, Unit-Tests, das Build-Freshness-Gate und die Live-DSH-Prüfung aus (Matrix: DSH `0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`). Laufzeit, Profil und Screenshots liegen unter `output/`; es werden keine Modellanfragen gesendet. Historische Fixture-Tests gehören nicht zur Release-Prüfung.

**Beitragen.** Fork → ändern → `pnpm build` → `pnpm test` ausführen → PR gegen `main` öffnen. Kleine Fixes (Doku, Tests) sind ohne vorherige Absprache willkommen; Issues mit DSH-Version und exakter Fehlermeldung melden.

## Lizenz & Sicherheit

**Lizenz**: BSD-3-Clause — siehe [LICENSE](../../LICENSE).
Die UI-Implementierung referenziert den Aurora-Skin des Community-Projekts dsh-ui-web (BSD-3-Clause); vollständige Upstream-Hinweise und Lizenztexte in
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

Das Codex-Leuchten orientiert sich außerdem an [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT); die vollständigen Hinweise stehen in [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

**Sicherheit**: dieses Plugin liest keine Zugangsdaten und sendet nichts über das Netzwerk (spricht nur mit dem lokalen DSH). Sicherheitsprobleme bitte privat melden über GitHubs **Report a vulnerability** im Security-Tab — keine öffentlichen Issues mit Exploit-Details.

## Star History

<div align="center">

<a href="https://star-history.com/#2768651338/dsh-effort-slider&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date" />
  </picture>
</a>

</div>

---

<div align="center">

BSD-3-Clause © [2768651338](https://github.com/2768651338)

</div>
