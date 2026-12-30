<!-- English translation. Chinese (canonical): [README](../../README.md). Other languages in docs/lang/: README_JA / README_ES / README_DE / README_RU / README_PT / README_KO -->
<div align="center">

# dsh-effort-slider

> **A configurable reasoning-effort control for DeepSeek Harness** — choose among the `fire`, `claude` (Matrix), `ripple`, `codex` (Codex glow), `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide`, `origami`, and `native` slider styles, keep the selected style across reloads, and give third-party models real wire-level effort control.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.10.1-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

[中文](../../README.md) · **English** · [Español](README_ES.md) · [日本語](README_JA.md) · [Deutsch](README_DE.md) · [Русский](README_RU.md) · [Português](README_PT.md) · [한국어](README_KO.md)

</div>

> ※ This document is an English translation of the [Chinese README](../../README.md); where they differ, the Chinese version is authoritative. Corrections via Issue / PR are welcome.

Click the **Effort** row (second row of the official model menu) to open the plugin panel. Choose the visual style in DSH settings, drag between OFF and MAX, and let the control snap to a supported level on release. `fire` provides the WebGL flame treatment, `claude` provides the Matrix slider, `ripple` adds tier-specific bursts and an apex energy matrix, `codex` provides a blue-to-purple rail with a white knob, drifting stars and an apex bloom, `aurora` is a cyan-blue-to-violet rail with an apex sweep, `pixel` is a pixel grid with a scanning light, `coral` is a warm coral dial with confirmation ripples, `inset` is a machined recessed groove, `orbit` is an orbital ring around the active node, `glass` is a frosted glass capsule, `vinyl` pairs brushed amber grooves with a miniature record knob, `ink` pairs an ink-wash rail with a carved cinnabar seal, `tide` brings a deep-sea rail, sea-glass knob and rising bubbles, `origami` folds a faceted ribbon with a kite-cut knob, and `native` hands the row back to DSH. The host can provision effort metadata and wire dialects for custom third-party models, with optional `debugReport` diagnostics.

[Features](#features) · [Compatibility](#compatibility) · [Install / Uninstall](#install--uninstall) · [Quick Start](#quick-start) · [Configuration](#configuration) · [Permissions & Data](#permissions--data) · [How It Works](#how-it-works) · [Troubleshooting](#troubleshooting) · [Development](#development) · [Project Documentation](#project-documentation)

**Demo screenshots** — the five existing effort-slider styles, all shown at max:

| `fire` — WebGL flame | `claude` — Matrix slider |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="fire style: WebGL flame at max effort" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="claude style: Matrix slider at max effort" width="360"> |

| `ripple` — Coral matrix | `native` — DSH native menu |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="ripple style: coral matrix at max effort" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="native style: DSH native effort menu" width="360"> |

| `codex` — Codex glow |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="codex style: blue-to-purple rail, drifting stars and violet bloom at max effort" width="360"> |

**Ten new styles, captured in the real app** — light theme at max, from the isolated DSH `0.3.0-rc.1` Chromium session:

| `aurora` — Aurora flow | `pixel` — Pixel scale | `coral` — Coral warmth |
| --- | --- | --- |
| <img src="../../assets/screenshots/slider-aurora.png" alt="Aurora flow: cyan-to-violet gradient rail and a pale round knob" width="281"> | <img src="../../assets/screenshots/slider-pixel.png" alt="Pixel scale: a pixel grid, blue segmented rail and square white knob" width="281"> | <img src="../../assets/screenshots/slider-coral.png" alt="Coral warmth: peach surface, coral gradient rail and warm round knob" width="281"> |
| `inset` — Inset groove | `orbit` — Orbit ring | `glass` — Glass lens |
| <img src="../../assets/screenshots/slider-inset.png" alt="Inset groove: silver-gray recessed rail and raised metal knob" width="281"> | <img src="../../assets/screenshots/slider-orbit.png" alt="Orbit ring: deep navy card, blue-violet node and surrounding halo" width="281"> | <img src="../../assets/screenshots/slider-glass.png" alt="Glass lens: milky translucent surface, blue-violet-pink tube and translucent knob" width="281"> |

The next four:

| `vinyl` — Vinyl record | `ink` — Ink seal | `tide` — Ocean tide |
| --- | --- | --- |
| <img src="../../assets/screenshots/slider-vinyl.png" alt="Vinyl record: a warm record sleeve, brushed amber groove rail and vinyl-record knob" width="281"> | <img src="../../assets/screenshots/slider-ink.png" alt="Ink seal: warm xuan-paper surface, ink-dark rail and cinnabar square seal knob" width="281"> | <img src="../../assets/screenshots/slider-tide.png" alt="Ocean tide: deep teal sea rail, moving foam highlights and sea-glass pebble knob" width="281"> |
| `origami` — Origami facets | | |
| <img src="../../assets/screenshots/slider-origami.png" alt="Origami facets: soft paper surface, colored folded-paper rail and kite-shaped faceted knob" width="281"> | | |

The matching real dark-theme captures are stored in [`assets/screenshots`](../../assets/screenshots) with a `-dark.png` suffix. The keyboard captures retain the visible focus outline; colours, composition and motion remain subject to the real-host verification noted below.

---

## Features

| Feature | Description |
| --- | --- |
| 🎚️ Stepless dragging | Continuous 0–100 dragging that writes `reasoningEffort` in real time (16 ms throttle, no request pile-up while dragging) |
| 🎯 Snap on release | Snaps to the nearest level on release / blur / keyboard end, with one confirmation write |
| 🔥 WebGL fire trail | Three-pass shaders (ignite → blur → composite); the fire front follows the thumb with spring damping |
| 🌊 Ripple matrix | Separate appearance (`ripple`): confirming a new level (click, drag release or keyboard) fires a tier-specific selection burst of rings, sweeps, sparks and light; the maximum level unfolds an energy matrix. The existing `fire`, `claude` and `native` appearances stay unchanged |
| ✨ Codex glow | Fifth appearance (`codex`): a compact rounded card with a white surface, near-black type and neutral secondary text in light mode, or charcoal surfaces and near-white type in dark mode. The ordinary level uses a blue fill track; only an active level with `id === 'max'` fades into a blue-to-purple rail with 18 drifting stars and a flowing violet bloom. Entering the apex releases 12 particles around the white round knob. Pointer dragging only previews; release or a keyboard commit writes the effort. Reduced motion keeps the static apex rail |
| 🎨 Six compact appearances | `aurora`: cyan-blue-to-violet rail, glassy highlight and one sweep at MAX; `pixel`: pixel grid, square ticks and knob, and a scan that speeds up by tier; `coral`: warm coral/peach surface, ticked knob and two fading ripple rings when a non-default tier is confirmed; `inset`: a recessed groove and raised metallic knob with light/dark themes; `orbit`: spinning rings on a fixed deep-space card, with a faster apex orbit, a second dashed ring and blue-violet glow; `glass`: a frosted capsule with backdrop blur, blue-violet-pink light tube and translucent round knob. All six reuse the native range input, keyboard handling and accessibility semantics |
| 🎨 Four new appearances | `vinyl`: amber grooves inside a warm record sleeve with a miniature vinyl knob and a glint that accelerates by tier; `ink`: xuan-paper grain, an ink-wash rail and a cinnabar square knob with a softly breathing ink halo; `tide`: a deep-sea teal rail with moving foam highlights, a sea-glass pebble knob and bubbles rising beside it; `origami`: a layered colored-paper faceted rail, kite-cut knob and iridescent glint that accelerates by tier. All four reuse the native range input, keyboard handling and accessibility semantics |
| ⚙️ Provisioning settings & diagnostics | The settings page exposes `enabled`, `defaultDialect`, `routes` and `debugReport` alongside the slider style, plus a copyable diagnostics summary; the `?` hint in `fire`, `ripple` and the 10 compact variants shows the current route, effective dialect (with its source) and switch states live |
| ⌨️ Official shortcuts & model effort memory | Registers five rebindable commands through DSH's official `ctx.shortcuts` (open/toggle panel, step up, step down, next slider style, previous slider style), and shows them in a Shortcuts section on the plugin settings page where you can record a new combination, restore defaults or unbind (successful shortcut actions show a lightweight toast at the bottom of the page); every successfully committed explicit effort is remembered per model in `rememberedEfforts`, and when a session has no explicit effort the panel header offers a one-click "Last: <level>" suggestion (never auto-applied); the settings page lists, removes or clears remembered entries |
| ⭐ Support footer | Adds a borderless support bar at the bottom of the settings page with "Star on GitHub" and "Report an issue" links that open in a new tab only when clicked (no background requests), plus a version label automatically kept in sync with `package.json`, adapting to light/dark themes and Chinese/English UI |
| 🏁 OFF/MAX ticks | First/last levels always show `OFF` / `MAX`; middle levels show the API-returned name |
| 🎨 Level status | Effort name shown in the panel header, colored/glowing per level; menu row and model-seat trigger keep the same color after closing (v0.2.3) |
| 🌐 Universal effort | Third-party models without `reasoning` metadata automatically get the universal 5-level scale; pi-ai models get wire-level dictionaries patched in, **hot-applied** (v0.2.0) |

Only `reasoningEffort` is written — model selection is untouched. Models with no multi-level reasoning show 「当前模型不提供多档推理等级」 (no multi-level reasoning available).

### Universal effort provisioning (v0.2.0, simplified in v0.3.0)

**Any custom third-party model/provider gets thinking-effort control that actually works on the wire**:

- **Wire-level provisioning (host, pi-ai)**: for `llm-pi-ai` models missing `reasoningEfforts`, the dictionary and `compat` wire dialect
  are patched in (**hot-applied, no restart**); pi-ai translates the level into real wire fields
  (`reasoning_effort` / `thinking` / OpenRouter `reasoning.effort`, etc.) **and** advertises the same declaration as the model's
  `reasoning` catalog metadata — which is what makes the official **Effort** row appear for a hand-declared model at all;
- **Client fallback scale**: if the directory returns no reasoning metadata, the panel still opens with the universal 5-level scale;
- Existing user declarations (`reasoningEfforts: false` or a custom dictionary) are always respected and never overwritten.

> **Why there is no adapter wrapper any more.** Up to v0.2.5 the host half also wrapped each adapter's `resolveModel` to inject
> `universalReasoning` into models that declared no `reasoning` metadata. DSH 0.1.5 made `llm.adapters` a private field with no
> public accessor, so that path is impossible — and unnecessary: `reasoningEfforts` is the one declaration that feeds both the
> request wire and the model catalog. Model-level `compat` is only written when the route declares `api: openai-completions`,
> because pi-ai refuses a switch the model's protocol cannot read.

Supported wire dialects for custom endpoints (set `effort-slider.defaultDialect` or `routes.<route>`). A dialect translates
levels on `api: openai-completions` routes only — native protocols use pi-ai's built-in mapping, so the dialect setting
has no wire effect there:

| Dialect | Wire effect |
| --- | --- |
| `effort` (default) | OpenAI-style `reasoning_effort: low/medium/high/max` |
| `deepseek` | `thinking:{type}` toggle + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }` (OpenRouter normalized) |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + optional effort |
| `qwen` | `enable_thinking` toggle |
| `string-thinking` / `ant-ling` | `thinking` / `reasoning.effort` strings |

## Compatibility

| Item | Value |
| --- | --- |
| DSH version | **`>=0.3.0-rc.1 <0.4.1-0`** (`engines.dsh` matches): covers DSH `0.3.x` and `0.4.0-rc.x`. Full E2E passed on real hosts `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`. Other versions in the range (including final `0.4.0`) share the same code path and are not individually tested. Development types pinned to 0.4.0-rc.2 (including the official `ctx.shortcuts` service contract), real isolated `dsh web` profiles on Windows |
| Unsupported | DSH ≤ `0.2.x` (stay on `v0.5.2` for DSH 0.2.x), unverified `0.4.1-alpha.x` and `>=0.5.0` pre-releases. DSH evaluates `engines.dsh` with `includePrerelease: true`, so the `<0.4.1-0` upper bound excludes `0.4.1-alpha.x` |
| Install mechanism | `dsh plugin --profile web add` (bundle patch + dual half) |
| Depends on | `ctx.sessions` (`@deepseek-ai/dsh-api-session-controller`) and `ctx.modelDirectories` (`@deepseek-ai/dsh-client-ui-model-selection`); host: `ctx.llm`, `ctx.settings` (`SettingsForms`) |
| Client module requests | none beyond the platform baseline (`react`, `react-dom/client`, `react/jsx-runtime`) — all DSH imports are type-only and erased |

## Install / Uninstall

> **v0.10.1 publication status:** Source is pushed to GitHub `main` (tag `v0.10.1`, release commit `4a8de40`), and both the GitHub Release `v0.10.1` (Latest) and npm `@txc2768651338/dsh-effort-slider@0.10.1` (`latest`) are published. This is the DSH 0.4.0-rc.2 adaptation release: devDependencies, CI matrix, and type contracts now cover 0.4.0-rc.2, while runtime behavior matches v0.10.0 (the settings-page version label is now v0.10.1). It supports DSH `0.3.x` and `0.4.0-rc.x` (`engines.dsh` = `>=0.3.0-rc.1 <0.4.1-0`); all three GitHub Actions CI matrix jobs (`0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`) and local typecheck / build / test passed, and the Electron desktop app and final `0.4.0` were not individually tested. The npm package, GitHub install and local builds share the same version and `lib/` build artifacts. Restart DSH and refresh the page once after installing.

```sh
# npm (recommended, pinned version)
dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.10.1

# Or install directly from GitHub (the committed lib/ artifacts need no local build)
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# Or build locally and install from a checkout
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> After installing, **restart DeepSeek Harness** and press **Ctrl+F5** once in the web page.
> The `lib/` artifacts are committed, so GitHub installs need no local build.
> The npm tarball also bundles every language README under `docs/lang/`.

**Coming from a version pinned to an old DSH?** Remove any `- id: ui-effort-slider` / `disabled: true`
row from `~/.dsh/profiles/web/cordis.patch.yml`, otherwise the new build stays switched off.

| Action | Command |
| --- | --- |
| Upgrade | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider` (or re-run `add`), then restart DSH |
| Uninstall | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`, then remove its row from `cordis.patch.yml` if any |

## Quick Start

1. Install the plugin, restart DSH, press `Ctrl+F5`.
2. Open the model menu above the composer → click **Effort** → the Effort slider panel appears.
3. Drag to choose a level; it snaps on release. After the panel closes, the effort value keeps its color on the menu row.
4. For custom models with no thinking effort, the panel opens with the universal 5-level scale; pi-ai models get their wire dictionaries patched on the host side (hot-applied).

A `[effort-slider] intercept row: ...` line in DevTools Console means interception is working.

## Configuration

| Item | Details |
| --- | --- |
| Plugin options | The plugin's profile entry config (`enabled` / `sliderStyle` / `defaultDialect` / `routes` / `debugReport` / `rememberedEfforts`); the plugin settings page exposes the first five visually (slider style, provisioning switch, default wire dialect, per-route override table and debug report), while `rememberedEfforts` is maintained automatically by successful panel commits and the Model effort memory section; DSH exposes them as volatile fields through SettingsForms. `sliderStyle` is persisted and updates the client live: `fire` keeps the existing WebGL flame panel (default), `native` hands the Effort row back to DSH, `claude` (persisted key) keeps the existing theme-aware Matrix slider, `ripple` selects the separate Ripple matrix appearance, `codex` selects the Codex glow card, `aurora` selects the cyan-violet gradient glow, `pixel` selects the pixel-grid treatment, `coral` selects the warm coral treatment, `inset` selects the recessed groove, `orbit` selects the orbital-ring treatment, `glass` selects the frosted-glass treatment, `vinyl` selects the vinyl-record sleeve, `ink` selects the ink seal and xuan-paper wash, `tide` selects the deep-sea tide with rising bubbles, and `origami` selects the folded-paper facets. `codex` uses a white or charcoal card according to the light/dark theme, a blue ordinary fill, and activates the blue-to-purple rail, drifting stars and violet bloom only when the active level has `max` as its id. Changes take effect without a plugin remount. |
| Defaults | `enabled: true`, `sliderStyle: fire`, `defaultDialect: effort`, `routes: {}`, `debugReport: false`, `rememberedEfforts: {}` |
| Environment variables | None of its own; follows DSH's `DSH_HOME` resolution |
| Sensitive items | None — no keys, tokens, or credentials are read or stored |

```yaml
effort-slider:
  enabled: true          # provisioning master switch
  sliderStyle: fire      # fire (original), native (DSH menu), claude (existing Matrix slider), ripple (Ripple matrix), codex (Codex glow), aurora, pixel, coral, inset, orbit, glass, vinyl, ink, tide, origami
  defaultDialect: effort # global default wire dialect
  routes:
    my-gateway: deepseek # per-route override
  debugReport: false     # per-run provisioning report (route/model/dialect/write-or-skip) + per-request effort trace (llm/stream) in the host log
  rememberedEfforts: {}  # model effort memory (provider → model → effort id); maintained by the plugin, empty by default
```

Besides slider style, the plugin settings page now includes **Provisioning** and **Diagnostics summary** sections (the Provisioning section opens with a prominent notice telling users who are not sure to keep the defaults and leave them unchanged):

- `enabled`: master switch for reasoning-effort provisioning. Turning it off stops filling effort dictionaries for custom models that do not declare `reasoning`; **dictionaries already written are not rolled back** (hot-applied).
- `defaultDialect`: default wire dialect dropdown. Each of the eight dialects carries a one-line wire-effect hint (e.g. `qwen` → `enable_thinking`). Wire dialects translate effort only on routes declaring `api: openai-completions`.
- `routes`: per-route override table. Assign a different dialect to individual routes; route names are trimmed, must be non-empty and unique, and an empty table clears all overrides. Edits are written as one `routes` object only when you press **Save overrides**; a rejected save keeps your draft and shows an error, and **Revert** discards unsaved edits.
- `debugReport`: diagnostics report switch; when on, the host log records a per-model provisioning report and per-request effort traces (search `effort-slider: [debug]`).
- **Diagnostics summary**: generated live from the saved settings, showing the current value of all five fields, with a **Copy diagnostics** button for bug reports (it never includes session content or credentials). It only reports client-visible facts plus the current configuration: host-side per-model provisioning results and per-request logs are not available to the client, so the summary never claims that a dialect is already effective. The `?` hint in `fire`, `ripple` and the 10 compact variants also shows the current route, effective dialect (with its source) and switch states; for the Claude and Codex appearances, use the settings-page diagnostics summary.
- **Support footer**: at the very bottom of the settings page, a borderless bar with a subtle 3% surface tint. On the left are "点个 Star ⭐ · 遇到问题？提 issue ↗" (Chinese UI) or "Star on GitHub ⭐ · Report an issue ↗" (English UI) linking to this GitHub repository and its Issues page with `target="_blank"` and `rel="noopener noreferrer"`, keyboard Tab focus and a visible focus ring. On the right is the version (`v…`), injected from `package.json` at build time by `tsdown` so it never drifts. Clicking a link logs `[effort-slider] support link opened` to the browser console and performs no prefetch.

**Shortcuts and model effort memory (usage efficiency)**: the plugin registers five rebindable commands through DSH's official `ctx.shortcuts`: open / toggle the reasoning effort panel (`dsh-effort-slider.open`, default `Primary+Alt+E`), step up (`dsh-effort-slider.effort-up`, default `Primary+Alt+]`), step down (`dsh-effort-slider.effort-down`, default `Primary+Alt+[`), next slider style (`dsh-effort-slider.style-next`, default `Primary+Alt+.`) and previous slider style (`dsh-effort-slider.style-prev`, default `Primary+Alt+-`). `Primary` is Ctrl on Windows/Linux and Command on macOS. Commands resolve in the page region and inside the plugin panel's own controls (including the focused slider), and never fire from other inputs, editors, terminals or over modals. Open/toggle and effort stepping stay inactive in `native` style, while the two style-switching commands also work in `native` so you can switch back to a custom slider without opening Settings. The Shortcuts section of the plugin settings page lists all five commands with their current keycaps from the DSH shortcut catalog and lets you Record shortcut, Restore default or Unbind directly — press a new combination while recording (Esc cancels) and it is persisted on this device through the official shortcuts.edit API, so no separate DSH shortcut settings page is required. Conflicting, modifier-less or platform-disallowed combinations are rejected before saving with an explanation naming the conflicting command (web Linux defaults are unbound because DSH restricts web combinations there). After a shortcut successfully opens/closes the panel, steps the effort or switches the style, a non-blocking success toast appears at the bottom of the page (open/close confirmation, new level name, or `已切换滑块样式：<name>` / `Slider style: <name>`), disappears automatically after about 1.8 seconds and respects reduced-motion preferences; opening the panel with the mouse does not show a toast. Stepping follows the current model's declared effort order (with a declared model default it starts there; from the "Default" placeholder, up selects the first non-OFF level and down falls to OFF); it does nothing at boundaries, before the directory is ready, when not routable or when the write is rejected. Writes reuse `directory.select` and keep provider/model unchanged. **Style switching** cycles through all 15 styles in the settings-card order (`fire → claude → native → ripple → codex → aurora → pixel → coral → inset → orbit → glass → vinyl → ink → tide → origami → fire`; `style-prev` goes in reverse), wrapping around at both ends. It writes `sliderStyle` through the same shared `configForms` form as the settings page, applying live and persisting to the profile: an open panel re-skins immediately, and switching to `native` closes the custom panel. Rapid repeated presses enter a serial write queue (the cursor advances up front so no press is lost or reordered). If the settings form is not ready, is read-only or `configForms` is unavailable, the shortcut passes through without intercepting the key; if a write is rejected or throws, no success toast is shown, a console `warn` is recorded and the applied style stays unchanged, with subsequent presses computed from the real applied style. Successful switches log `console.info` for traceability.

**Model effort memory** (Host Config `rememberedEfforts`, shape `provider → model → effort id`, default `{}`, at most 200 models): after the panel successfully commits an explicit effort it writes that model's memory through the existing ConfigForm (throttled drag previews are not recorded; release, blur, keyboard, click commits and shortcut steps are); choosing or resetting to Default clears that model's memory. When the panel opens for a session with no explicit `reasoningEffort`, and the remembered effort is still offered by the model and differs from the model's declared default, the header shows a compact "Last: <level>" button that writes only when clicked. It is never applied automatically, so it cannot fight the user's explicit Default choice or silently jump to a costly level. The settings page's Model effort memory section lists every entry (provider / model / effort) with per-entry removal and a two-step clear-all, for all 15 styles; memory stores only those three ids and no session content or credentials.

Choose **Slider style** in this plugin's DSH settings form. The choice is saved by DSH and survives page reloads. Native mode uses DSH's own level picker; the custom appearances share the same model directory and effort writer. **Matrix slider** (`claude`) keeps its existing implementation, taking visual inspiration from the compact effort control in [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) (MIT), with a lit dot-matrix gauge, a slim vertical knob and a filled groove that follow DSH's light/dark palette and reduced-motion preference.

**Ripple matrix** (`ripple`) is a separate appearance that leaves the other styles unchanged. Confirming a new level — by clicking, releasing a drag, or using the keyboard — fires a tier-specific selection burst. The lowest tier settles with a quiet inward ring; successive tiers add one or two light sweeps, a glow wave, staggered rings and four to eight sparks; the apex tier fires a double halo with eight crown sparks. Dragging through levels updates the tier presentation immediately but does not replay the burst; only releasing on a different level confirms it. Clicking the current level, restoring the provider default, or receiving a host echo does not replay the burst. Reaching the maximum level unfolds the existing theme-aware apex canvas dot-matrix field on the track, even while dragging, and keeps it while the maximum level stays active. The effort-level FX and strength helpers are adapted from the same upstream effort picker under MIT. Ripple inherits DSH's light/dark colors through local tokens; with reduced motion enabled the burst animation is cleared and the apex matrix stays as a still redraw, while hiding the page pauses animation and restoring it does not replay the burst.

**Codex glow** (`codex`) is the fifth appearance. Its reasoning-effort card draws on the visual language of [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT), independently integrated with this plugin's model directory and accessible slider. The panel uses a compact rounded card with a 16px radius, 12px padding, a 1px border and a soft elevation shadow. In light mode the card is white with near-black primary and neutral gray secondary text; in dark mode it uses a `#2d2d2d` charcoal surface with `#fcfcfc` primary text. Ordinary levels use a `#2b68cb` blue title and fill, while the apex title becomes `#7744c4` (sharpened to `#4c9bfe` for the dark fill and `#b98cff` for the dark apex title). The white round knob has no blue outline and gains tactile depth and hover emphasis through layered shadows. A compact 22px square reset control with a 6px corner radius sits at the card's top right; the rail position and knob follow the interaction through separate easing curves. Keyboard focus keeps a clear visible outline as an intentional accessibility addition over the reference motion treatment.

The blue fill fades into the blue-to-purple rail with 18 drifting stars only when the active level's `id === 'max'`. A reordered model directory or a final stop with a non-max id does not light the violet apex treatment. Entering the apex releases 12 radial violet particles around the white knob; leaving it fades the apex layers back to the ordinary blue fill. Pointer dragging previews the value in real time, but `reasoningEffort` is written only on release or a keyboard commit, and an external cancel, model change or failed write returns to the actually applied effort. The reset button returns to the model's actual default effort. Under `prefers-reduced-motion`, motion, flowing glow and particles are disabled while the static apex gradient and stars remain. `fire` stays the default, and the four original appearances, persisted keys and write protocol are unchanged.

The six new compact styles reuse the native range input, the same effort-level writer, a visible focus outline and the same accessibility semantics. `aurora` fills the rail with a cyan-blue-to-violet gradient and soft glow, and plays one short sweep only at the maximum tier. `pixel` combines a dotted-grid track, striped blue fill, staggered square ticks and a square knob; its scan accelerates at high and maximum tiers. `coral` is a warm dial whose round knob carries radial tick marks. Releasing on a committed non-default tier answers with two fading ripple rings; the default tier does not show the ripples, and dragging a preview hides them. `inset` pairs a machined recessed groove with a raised knob using light and dark theme variables: a soft neutral metallic finish in light mode and a dark groove with a silver knob in dark mode. `orbit` stays on a deep-space card; a fine ring rotates steadily around the active node, speeds up at high tier, and adds a counter-rotating dashed outer ring with stronger cyan-violet glow at maximum. `glass` combines a translucent shell, `backdrop-filter` background blur and a colored light tube in light and dark palettes. All except the deliberately dark `orbit` follow the host theme; under `prefers-reduced-motion`, decorative animation stops while static rails, effects and ticks remain.

The four newer appearances continue to use the same native range, effort-level writer and accessibility structure, adding decorative layers without changing pointer, keyboard or snapping behavior. `vinyl` turns the rail into smoked vinyl inside a warm record sleeve: brushed amber grooves surround a miniature record-shaped knob, and a diagonal glint sweeps from leisurely to fast by tier, staying off at the idle tier. `ink` uses xuan-paper grain as its surface, spreads an ink-wash gradient along the rail and carves the square knob like a cinnabar seal; its ink halo softly breathes. `tide` places a flowing tide line on a deep teal sea, with foam highlights drifting continuously and accelerating at high and maximum tiers; three staggered bubbles rise beside the sea-glass pebble knob. `origami` fills the rail with layered colored-paper planes and gives the kite-shaped, faceted knob a crisp ridge highlight; its diagonal sweep accelerates from slow at ordinary tiers to fast at maximum and stays off at idle. All four adapt their surface, type and rail colors to DSH's light and dark themes. Under `prefers-reduced-motion`, the glint, ink-halo breathing, tide line and bubbles stop while the static facets, grain and rail remain.

## Permissions & Data

| Scope | What it touches |
| --- | --- |
| Files (read) | None — no user files are read or written (settings go through DSH's settings service) |
| Network | No background network requests of its own — the panel reads and writes the Model Controller's in-browser directory and the resulting `session.selectModel` call rides DSH's existing connection; the settings-page Star / issue links only open GitHub in a new tab when clicked |
| Credentials | Never read |
| User data | Not read (no access to conversation content/messages/prompts; only the current session's provider/model/`reasoningEffort` through the shared model directory) |
| Effort memory | Stored only as provider id, model id and effort id (up to 200 models) in the plugin's DSH setting `rememberedEfforts`; no session content, prompts or credentials are stored |

## How It Works

| Half | File | Role |
| --- | --- | --- |
| Host | `lib/index.js` | Universal effort provisioning: locates the pi-ai profile entry (`llm-pi-ai`), reads it via `settings.describe()`, patches wire dialects (`buildProvisionOps`, idempotent, respects user declarations) via `settings.mutate`; listens to `llm/adapters-updated` / `settings/document-updated`. With `debugReport: true`, each provisioning run logs a per-route/per-model report (written fields or skip reason, plus a note where the wire dialect does not apply) instead of the one-line count, and each model call is traced as `[debug] request route=… model=… effort=…` through a read-only `llm/stream` passthrough |
| Browser | `lib/client.js` | Captures clicks on the model menu's Effort row → shows the Effort panel; reads `ctx.modelDirectories.directoryFor(sessionId)` and writes through `directory.select({ reasoningEffort })`; a MutationObserver keeps the menu-row level color alive after the panel closes |

> The browser half follows the official external-plugin convention: classic script + `window.__ModuleLoader__.load` factory;
> `react` / `react-dom/client` / `react/jsx-runtime` are platform externals;
> `effort.module.css` is hashed and inlined by lightningcss, injected as `<style data-plugin>` when the factory runs.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `duplicate factory registration for "dsh-effort-slider"` followed by `web boot: 1 entry did not activate` | npm 0.5.1 shipped a stale client factory with the unscoped name. Install the rebuilt v0.5.2 package into the affected profile, then restart DSH. Repeated reloads cannot correct the installed artifact. The unscoped `dsh-effort-slider` npm package is maintained separately; this project's factory id must be `@txc2768651338/dsh-effort-slider` |
| No Effort row in the model menu | The model declares no reasoning metadata and host provisioning is not in effect — confirm DSH was restarted and check `enabled` on the plugin's settings page (its profile entry config); set `debugReport: true` and check the host log for the per-model provisioning report |
| Panel says 「当前模型不支持思考强度调节」 | Universal fallback not active — upgrade to v0.2.0+ and restart |
| Plugin does not load at all (row shows `disabled: true`) | An earlier build was switched off in `~/.dsh/profiles/web/cordis.patch.yml`; delete that row and restart |
| Dragging has no effect | First check the current route, effective dialect and switch states in the settings-page Diagnostics summary or the panel's `?` hint (`fire`, `ripple` and the 10 compact variants). Then check whether the target endpoint's wire dialect matches (see the dialect table — dialects translate only on `api: openai-completions` routes) or set `defaultDialect` for that route. With `debugReport: true` the host log covers the whole chain you can verify: the per-model report states exactly what was written (or skipped, and why) and flags routes where the dialect does not apply, and `[debug] request route=… model=… effort=…` lines prove which level each call carries. That leaves only the wire translation inside pi-ai, which no plugin can observe. The panel's `?` button repeats this checklist |
| Another slider appears after this package is installed | The separately maintained unscoped `dsh-effort-slider` also uses the `ui-effort-slider` entry and the same CSS tag. In DSH's plugin manager, disable that competing bundle, keep `@txc2768651338/dsh-effort-slider` enabled, and fully restart DSH. Its package can remain installed. Installation coexistence does not mean both sliders can control the same menu |
| Conflicts with other skin plugins | If another skin that intercepts the Effort row is installed (e.g. the aurora skin of dsh-ui-web), disable its interception to avoid double panels |
| Shortcuts do nothing or need rebinding | Open the Shortcuts section on the plugin settings page to view and customize "Open / toggle reasoning effort panel", "Increase reasoning effort", "Decrease reasoning effort", "Switch to next slider style" and "Switch to previous slider style": click Record shortcut and press the new combination (Esc cancels), or use Restore default / Unbind. Recorded bindings are saved to this device through DSH's official shortcuts.edit; conflicting, modifier-less or platform-disallowed combinations are explained before saving; defaults are `Primary+Alt+E`, `Primary+Alt+]`, `Primary+Alt+[`, `Primary+Alt+.` and `Primary+Alt+-`. They intentionally do not fire from inputs, editors, terminals or modals. In `native` style open/toggle and stepping do not take over, while style switching still works and can switch back to a custom style. Web Linux stays unbound by default due to host web-binding restrictions. A failed shortcut write only logs a console warning and never changes the applied level or slider style |
| A "Last: <level>" button appears in the panel | It means the session has no explicit effort and this model has a still-valid remembered effort. It applies only on click; choosing or resetting to Default clears the memory, and the settings page's Model effort memory section supports per-entry removal or a two-step clear-all. Nothing is written automatically |
| In light mode the default Fire slider panel turns transparent, its title and scale lose their palette, `?`/`×` show browser-default button chrome, or dragging shows a black track bed with a missing knob | This was a known bug in the v0.9.0 release package (shared `--v-*` rules for compact appearances also matched `fire`, which carries `data-slider-style`), fixed in **v0.10.0**: shared rules are scoped by `data-effort-visual-variant`, so `fire` regains its own dark purple-glow card (also its original look under a light host) and every other appearance keeps its own theme treatment. Upgrade to `@txc2768651338/dsh-effort-slider@0.10.0` and refresh or restart the host |
| Version still shows old after restart | `file:` installs are snapshot copies — use the `github:` spec or re-run `add` before restarting |
| Where are the logs? | Host errors: DSH startup log (with `debugReport: true`, provisioning details and per-request effort traces are logged as `effort-slider: [debug]` lines); client errors: browser DevTools (F12) Console (`[effort-slider]` prefix) |

## Project Structure

```text
src/
  index.ts                  host half: pi-ai wire provisioning via the SettingsForms seam
  effort-core.ts             pure logic: dialect → wire mapping, provisioning patches (unit-tested)
  client/
    index.ts                browser half: intercept the Effort row + panel anchor + menu-row coloring
    css-modules.d.ts
    effort/
      directory.ts          structural face of ctx.modelDirectories / ctx.sessions (type-only, no DSH runtime import)
      EffortPanel.tsx       Effort panel (levels / ticks / slider / glow)
      useWebglFire.ts       WebGL2 three-pass fire loop (spring follow + idle sleep)
      shaders.ts             vertex / ignite / blur / composite shaders
      effortColors.ts        level → color mapping (panel and menu row share it)
      effort.module.css      panel styles (inlined via lightningcss)
      codex-slider.tsx      Codex glow slider: theme-aware card, pointer/keyboard preview, commits and reduced motion
      codex.module.css      Codex glow visuals, gradient rail, drifting stars and apex bloom (inlined via lightningcss)
cordis.patch.yml           bundle patch (inserts the ui-effort-slider row)
lib/                        built artifacts (client.js ships with sourcemap)
test/                      host.spec.mjs unit tests + host-apply.spec.mjs + client.smoke.mjs
```

## Development

```sh
pnpm install
pnpm build       # tsdown → lib/index.js (host half) + lib/client.js (browser half)
pnpm typecheck   # tsc --noEmit against @deepseek-ai/* 0.4.0-rc.2 (including the official shortcuts service contract)
pnpm test        # package identity, reproducible builds, and pure provisioning logic
pnpm exec playwright install chromium # once, when Chromium is not installed (Windows uses Edge)
pnpm test:live   # pack and install this release in a real DSH 0.4.0-rc.2 host, then operate its UI
 # select the host with DSH_TEST_VERSION (CI covers 0.3.0-rc.1, 0.3.0-rc.3 and 0.4.0-rc.2); v0.5.2 is the last release for DSH 0.2.x.
```

`test/` layers, cheapest first:

| File | Scope |
| --- | --- |
| `package-config.spec.mjs` | Parse the bundle YAML and shipped JavaScript with YAML/TypeScript; require one factory with the scoped distribution package identity and a prepack build gate |
| `build-determinism.mjs` | Build unchanged sources in two workspace directories and compare all three artifacts byte for byte |
| `host.spec.mjs` | Pure logic: dialect → wire mapping, provisioning patch generation, idempotency |
| `live-profile.spec.mjs` | Launch the published DSH version selected by `DSH_TEST_VERSION` (default `0.4.0-rc.2`), install the actual npm-packed tarball with its CLI, and operate the real UI in Edge/Chromium: scoped client boot, mouse/keyboard OFF/MAX persistence, outside click/Escape, reload, a narrow viewport, and live dialect updates. CI covers DSH `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`; the separately distributed unscoped slider uses the same Host entry id and must be disabled before using this package. Do not run both active in one profile. |

CI runs typecheck, unit tests, the build-freshness gate and live DSH validation for `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`. All matrix profiles validate the supported setup with this scoped package active; they do not co-install the legacy bundle because its shared Host entry id makes simultaneous Settings writes ambiguous. On Windows, test runtimes, profiles, screenshots and reports go under `E:\Codex\Workspace\dsh-effort-slider-20261101`, with process temporary files under `E:\Codex\Temp`; other platforms use ignored `output/`. Set `DSH_TEST_WORKSPACE` to override the evidence directory. Live checks cover configuration, the model directory and Session selection without sending a model generation request. Historical fixture tests are excluded from the release checks. `npm pack` and publishing run `prepack`, rebuilding and checking the shipped artifact.

The hot-update bridge feature-detects DSH 0.2.1's internal HMR transaction context before enqueueing work. Settings writes still use the revision-checked public API and its exclusive queue. The live test reads the host version from `DSH_TEST_VERSION`; CI validates `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`.

**Contributing.** Fork → change → `pnpm build` → run `pnpm test` → open a PR against `main`. Small fixes (docs, tests) are welcome without prior discussion; report issues with the DSH version and the exact error.

## Project Documentation

The project documentation rules live in [`AGENTS.md`](../../AGENTS.md). The Chinese [README.md](../../README.md) is the primary version; every user-visible feature, configuration change, compatibility change, and fix must be reflected in the Chinese README and synchronized translations in `docs/lang/` (including this English README) in the same change set. Each GitHub Release must include matching `## 中文` and `## English` sections, with versions, commands, validation results, and known limits checked against repository evidence.

- [Settings-page provisioning controls and diagnostics: implementation and verification record (2026-12-30)](../testing/settings-diagnostics-20261230.md)
- [Usage efficiency: official shortcuts and model effort memory implementation and verification record (2026-12-30)](../testing/usage-efficiency-20261230.md)
- [Shortcut list and customization on the plugin settings page: implementation and verification record (2026-12-30)](../testing/shortcut-settings-ui-20261230.md)
- [Settings-page support footer: implementation and verification record (2026-12-30)](../testing/settings-support-footer-20261230.md)
- [Switching slider styles with keyboard shortcuts: implementation and verification record (2026-12-30)](../testing/style-shortcuts-20261230.md)
- [v0.10.0 release verification record (GitHub push / Release / npm, 2026-12-30)](../testing/release-v0.10.0-20261230.md)
- [DSH 0.4.0-rc.2 adaptation record (development baseline / type contracts / CI / real host, 2026-12-30)](../testing/adaptation-dsh-0.4.0-rc.2-20261230.md)
- [v0.10.1 release verification record (GitHub push / Release / npm, 2026-12-30)](../testing/release-v0.10.1-20261230.md)

### Promo film

**“Effort, made effortless.”** A 62.5-second, 1920×1080, 30 fps product film for `v0.9.0`, with project-supplied MP3 music (beat-aligned edit, fades, and loudness normalization) and on-screen Chinese copy. Starting from the feel of one gesture, it tours the default WebGL fire follower, three core responses, universal reasoning effort for third-party models, 15 appearances, and the GitHub direct-install flow.

[Watch the film](../promo/dsh-effort-slider-promo-1080p.mp4) · [Poster](../promo/dsh-effort-slider-promo-poster.png) · [Storyboard](../promo/dsh-effort-slider-promo-storyboard.jpg) · [Production and verification notes](../promo/README.md) · [Reproducible project archive](../promo/dsh-effort-slider-promo-source.zip)

## License & Security

**License**: BSD-3-Clause — see [LICENSE](../../LICENSE).
The fire slider and effort-menu integration reference the aurora skin of the
community dsh-ui-web project (Apache-2.0 upstream repository and BSD-3-Clause
aurora package). The existing Claude matrix and compact slider reference
[dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) (MIT). The
separate Ripple matrix appearance also adapts that project's MIT-licensed
effort-level selection FX (halo, sparks and light sweep), strength helpers and
maximum-level energy-matrix treatment. The Codex glow appearance draws on the
compact card, blue-to-purple rail, white round knob, drifting stars and violet
apex bloom of [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT).
Full upstream notices and license texts are in
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

**Security**: this plugin reads no credentials and sends nothing over the network (only talks to the local DSH). To report a security issue privately, use GitHub's **Report a vulnerability** on the Security tab — do not open a public issue with exploit details.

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
