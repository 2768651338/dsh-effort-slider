<!-- English translation. Chinese (canonical): [README](../../README.md). Other languages in docs/lang/: README_JA / README_ES / README_DE / README_RU / README_PT / README_KO -->
<div align="center">

# dsh-effort-slider

> **A configurable reasoning-effort control for DeepSeek Harness** — choose among the `fire`, `claude` (Matrix), `ripple`, `codex` (Codex glow), `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide`, `origami`, `fish` (Big Fat Fish), `whale` (Little Whale), and `native` slider styles, keep the selected style across reloads, and give third-party models real wire-level effort control.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

[中文](../../README.md) · **English** · [Español](README_ES.md) · [日本語](README_JA.md) · [Deutsch](README_DE.md) · [Русский](README_RU.md) · [Português](README_PT.md) · [한국어](README_KO.md)

</div>

> ※ This document is an English translation of the [Chinese README](../../README.md); where they differ, the Chinese version is authoritative. Corrections via Issue / PR are welcome.

Click the **Effort** row (second row of the official model menu) to open the plugin panel. Choose the visual style in DSH settings, drag between OFF and MAX, and let the control snap to a supported level on release. `fire` provides the WebGL flame treatment, `claude` provides the Matrix slider, `ripple` adds tier-specific bursts and an apex energy matrix, `codex` provides a blue-to-purple rail with a white knob, drifting stars and an apex bloom, `aurora` is a cyan-blue-to-violet rail with an apex sweep, `pixel` is a pixel grid with a scanning light, `coral` is a warm coral dial with confirmation ripples, `inset` is a machined recessed groove, `orbit` is an orbital ring around the active node, `glass` is a frosted glass capsule, `vinyl` pairs brushed amber grooves with a miniature record knob, `ink` pairs an ink-wash rail with a carved cinnabar seal, `tide` brings a deep-sea rail, sea-glass knob and rising bubbles, `origami` folds a faceted ribbon with a kite-cut knob, `fish` puts a blue-outlined pale capsule rail with a whale-tail water ripple, rising bubbles and a die-cut Big Fat Fish portrait sticker as the slider knob (with white outline, blue aura, bobbing speech sparks and a breathing idle); pressing and holding plays a real Big Fat Fish being held and poked sticker animation, `whale` recreates the reference's whale capsule progress bar with a docked little whale on the left, a bow-tied tail and droplets on the right, and a wave-and-sparkle blue fill that is dragged continuously along the whole rail and snaps on release, and `native` hands the row back to DSH. The host can provision effort metadata and wire dialects for custom third-party models, with optional `debugReport` diagnostics.

[Features](#features) · [Compatibility](#compatibility) · [Install / Uninstall](#install--uninstall) · [Quick Start](#quick-start) · [Configuration](#configuration) · [Permissions & Data](#permissions--data) · [How It Works](#how-it-works) · [Troubleshooting](#troubleshooting) · [Development](#development)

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

**Big Fat Fish exclusive slider (`fish`)** — idle knob vs. pressed-and-held grabbed sticker:

| Click/drag: the Big Fat Fish portrait sticker is the knob | Press and hold: a real grabbed 大肥鱼 animation sticker |
| --- | --- |
| <img src="../../assets/screenshots/slider-fish.png" alt="Big Fat Fish slider: a blue-outlined pale capsule rail holding a whale-tail watermark and bubbles, with the Big Fat Fish portrait sticker as the knob and two blue speech sparks above its right side" width="288"> | <img src="../../assets/screenshots/slider-fish-grabbed.png" alt="Big Fat Fish slider while held: a sticker pops up showing 大肥鱼 being held in a hand and poked" width="288"> |

**Little Whale slider (`whale`)** — light and dark themes:

| Light theme (MAX): whale with wave-and-sparkle capsule rail | Dark theme (Medium): sea-surface card with high-contrast blue fill |
| --- | --- |
| <img src="../../assets/screenshots/slider-whale.png" alt="Little Whale slider: a little whale and bubbles on the left, a bow-tied tail and two droplets on the right, and a capsule rail filled with bright blue waves and four-point sparkles" width="320"> | <img src="../../assets/screenshots/slider-whale-dark.png" alt="Little Whale slider in dark mode: deep-sea card with the reference-colored whale, tail and bright blue wave fill" width="320"> |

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
| 🐟 Big Fat Fish exclusive | Sixteenth appearance (`fish`): a blue-outlined pale capsule rail with a bright blue gradient fill that carries a whale-tail water ripple and three rising bubbles, plus one soft diagonal sheen sweeping slowly across; an **84×64px Big Fat Fish portrait sticker is the knob itself**, with a thick white die-cut outline, soft blue aura, 16px overflow above and below the rail and two blue speech sparks bouncing at its upper right. Idle breathing and a slight hover spark-up keep it alive, and dragging lifts and tilts it slightly. Dragging moves the sticker and fills the rail from the same continuous progress value with no lag, and only the release commits the snapped level. Press and hold the sticker for about 0.42 s (or hold Space / Enter on the focused slider) to "pick it up": the sticker swaps to a 16-frame sticker animation of the real 大肥鱼 being held and poked, gently swinging and tilting ±16° with pointer movement while held; releasing only plays a bounce-back drop and **never changes or writes the effort**. The first Esc puts the fish back, the second closes the panel. Reduced motion stops every decorative animation and freezes the sticker on its first frame with clear state feedback |
| 🐋 Little Whale progress rail | Seventeenth appearance (`whale`): follows the reference layout exactly — a little whale and bubbles on the left, a bow-tied tail with droplets on the right, and a blue-violet outlined capsule rail between them. Its bright blue fill carries the waves and four-point sparkles extracted from the reference, revealed as progress grows instead of being stretched, with a stronger glow at maximum. The whole rail is the slider: pressing anywhere previews continuously, releasing snaps and writes once, and keyboard/reset/memory/write-failure rollback all work. The whale breathes and floats gently at idle, lifts and tilts while dragging; one soft sheen sweeps across every non-OFF level and speeds up at maximum. The card has no decorative border and switches surface and ink with the host theme; under reduced motion the float, sheen and transitions stop while the static waves remain |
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

> **v0.11.0 publication status:** Source is pushed to GitHub `main` (tag `v0.11.0`, release commit `2303e0a`), and both the GitHub Release `v0.11.0` (Latest) and npm `@txc2768651338/dsh-effort-slider@0.11.0` (`latest`) are published. This release adds two dedicated slider styles, `fish` (Big Fat Fish) and `whale` (Little Whale), for 17 styles in total; the default remains `fire`. It supports DSH `0.3.x` and `0.4.0-rc.x` (`engines.dsh` = `>=0.3.0-rc.1 <0.4.1-0`). All three GitHub Actions CI matrix jobs (`0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`) passed real-host validation, and local typecheck / build / test plus the Windows isolated-host `0.4.0-rc.2` E2E passed as well; the Electron desktop app, native Windows host windows and final `0.4.0` were not individually tested. The npm package, GitHub install and local builds share the same version and `lib/` build artifacts. Restart DSH and refresh the page once after installing. Verification scope, evidence and known limitations are in the [v0.11.0 release verification record](docs/testing/release-v0.11.0-20270102.md).

```sh
# npm (recommended, pinned version)
dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0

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
| Plugin options | The plugin's profile entry config (`enabled` / `sliderStyle` / `defaultDialect` / `routes` / `debugReport` / `rememberedEfforts`); the plugin settings page exposes the first five visually (slider style, provisioning switch, default wire dialect, per-route override table and debug report), while `rememberedEfforts` is maintained automatically by successful panel commits and the Model effort memory section; DSH exposes them as volatile fields through SettingsForms. `sliderStyle` is persisted and updates the client live: `fire` keeps the existing WebGL flame panel (default), `native` hands the Effort row back to DSH, `claude` (persisted key) keeps the existing theme-aware Matrix slider, `ripple` selects the separate Ripple matrix appearance, `codex` selects the Codex glow card, `aurora` selects the cyan-violet gradient glow, `pixel` selects the pixel-grid treatment, `coral` selects the warm coral treatment, `inset` selects the recessed groove, `orbit` selects the orbital-ring treatment, `glass` selects the frosted-glass treatment, `vinyl` selects the vinyl-record sleeve, `ink` selects the ink seal and xuan-paper wash, `tide` selects the deep-sea tide with rising bubbles, `origami` selects the folded-paper facets, `fish` selects the Big Fat Fish exclusive slider: a blue-outlined capsule rail with a whale-tail watermark, rising bubbles and soft sheen under a breathing portrait sticker knob with bouncing speech sparks that can be pressed and held to play the grabbed sticker animation, and `whale` selects the Little Whale progress rail: a docked whale and bubbles on the left, a bow-tied tail with droplets on the right, and a wave-and-sparkle blue fill driven continuously by dragging the whole capsule rail, snapping only on release and supporting keyboard, reset, memory and reduced motion. `codex` uses a white or charcoal card according to the light/dark theme, a blue ordinary fill, and activates the blue-to-purple rail, drifting stars and violet bloom only when the active level has `max` as its id. Changes take effect without a plugin remount. |
| Defaults | `enabled: true`, `sliderStyle: fire`, `defaultDialect: effort`, `routes: {}`, `debugReport: false`, `rememberedEfforts: {}` |
| Environment variables | None of its own; follows DSH's `DSH_HOME` resolution |
| Sensitive items | None — no keys, tokens, or credentials are read or stored |

```yaml
effort-slider:
  enabled: true          # provisioning master switch
  sliderStyle: fire      # fire (original), native (DSH menu), claude (existing Matrix slider), ripple (Ripple matrix), codex (Codex glow), aurora, pixel, coral, inset, orbit, glass, vinyl, ink, tide, origami, fish (Big Fat Fish), whale (Little Whale)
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
- **Diagnostics summary**: generated live from the saved settings, showing the current value of all five fields, with a **Copy diagnostics** button for bug reports (it never includes session content or credentials). It only reports client-visible facts plus the current configuration: host-side per-model provisioning results and per-request logs are not available to the client, so the summary never claims that a dialect is already effective. The `?` hint in `fire`, `ripple` and the 10 compact variants also shows the current route, effective dialect (with its source) and switch states; for the Claude, Codex, Big Fat Fish and Little Whale appearances, use the settings-page diagnostics summary.
- **Support footer**: at the very bottom of the settings page, a borderless bar with a subtle 3% surface tint. On the left are "点个 Star ⭐ · 遇到问题？提 issue ↗" (Chinese UI) or "Star on GitHub ⭐ · Report an issue ↗" (English UI) linking to this GitHub repository and its Issues page with `target="_blank"` and `rel="noopener noreferrer"`, keyboard Tab focus and a visible focus ring. On the right is the version (`v…`), injected from `package.json` at build time by `tsdown` so it never drifts. Clicking a link logs `[effort-slider] support link opened` to the browser console and performs no prefetch.

**Shortcuts and model effort memory (usage efficiency)**: the plugin registers five rebindable commands through DSH's official `ctx.shortcuts`: open / toggle the reasoning effort panel (`dsh-effort-slider.open`, default `Primary+Alt+E`), step up (`dsh-effort-slider.effort-up`, default `Primary+Alt+]`), step down (`dsh-effort-slider.effort-down`, default `Primary+Alt+[`), next slider style (`dsh-effort-slider.style-next`, default `Primary+Alt+.`) and previous slider style (`dsh-effort-slider.style-prev`, default `Primary+Alt+-`). `Primary` is Ctrl on Windows/Linux and Command on macOS. Commands resolve in the page region and inside the plugin panel's own controls (including the focused slider), and never fire from other inputs, editors, terminals or over modals. Open/toggle and effort stepping stay inactive in `native` style, while the two style-switching commands also work in `native` so you can switch back to a custom slider without opening Settings. The Shortcuts section of the plugin settings page lists all five commands with their current keycaps from the DSH shortcut catalog and lets you Record shortcut, Restore default or Unbind directly — press a new combination while recording (Esc cancels) and it is persisted on this device through the official shortcuts.edit API, so no separate DSH shortcut settings page is required. Conflicting, modifier-less or platform-disallowed combinations are rejected before saving with an explanation naming the conflicting command (web Linux defaults are unbound because DSH restricts web combinations there). After a shortcut successfully opens/closes the panel, steps the effort or switches the style, a non-blocking success toast appears at the bottom of the page (open/close confirmation, new level name, or `已切换滑块样式：<name>` / `Slider style: <name>`), disappears automatically after about 1.8 seconds and respects reduced-motion preferences; opening the panel with the mouse does not show a toast. Stepping follows the current model's declared effort order (with a declared model default it starts there; from the "Default" placeholder, up selects the first non-OFF level and down falls to OFF); it does nothing at boundaries, before the directory is ready, when not routable or when the write is rejected. Writes reuse `directory.select` and keep provider/model unchanged. **Style switching** cycles through all 17 styles in the settings-card order (`fire → claude → native → ripple → codex → aurora → pixel → coral → inset → orbit → glass → vinyl → ink → tide → origami → fish → whale → fire`; `style-prev` goes in reverse), wrapping around at both ends. It writes `sliderStyle` through the same shared `configForms` form as the settings page, applying live and persisting to the profile: an open panel re-skins immediately, and switching to `native` closes the custom panel. Rapid repeated presses enter a serial write queue (the cursor advances up front so no press is lost or reordered). If the settings form is not ready, is read-only or `configForms` is unavailable, the shortcut passes through without intercepting the key; if a write is rejected or throws, no success toast is shown, a console `warn` is recorded and the applied style stays unchanged, with subsequent presses computed from the real applied style. Successful switches log `console.info` for traceability.

**Model effort memory** (Host Config `rememberedEfforts`, shape `provider → model → effort id`, default `{}`, at most 200 models): after the panel successfully commits an explicit effort it writes that model's memory through the existing ConfigForm (throttled drag previews are not recorded; release, blur, keyboard, click commits and shortcut steps are); choosing or resetting to Default clears that model's memory. When the panel opens for a session with no explicit `reasoningEffort`, and the remembered effort is still offered by the model and differs from the model's declared default, the header shows a compact "Last: <level>" button that writes only when clicked. It is never applied automatically, so it cannot fight the user's explicit Default choice or silently jump to a costly level. The settings page's Model effort memory section lists every entry (provider / model / effort) with per-entry removal and a two-step clear-all, for all 17 styles; memory stores only those three ids and no session content or credentials.

Choose **Slider style** in this plugin's DSH settings form. The choice is saved by DSH and survives page reloads. Native mode uses DSH's own level picker; the custom appearances share the same model directory and effort writer. **Matrix slider** (`claude`) keeps its existing implementation, taking visual inspiration from the compact effort control in [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) (MIT), with a lit dot-matrix gauge, a slim vertical knob and a filled groove that follow DSH's light/dark palette and reduced-motion preference.

**Ripple matrix** (`ripple`) is a separate appearance that leaves the other styles unchanged. Confirming a new level — by clicking, releasing a drag, or using the keyboard — fires a tier-specific selection burst. The lowest tier settles with a quiet inward ring; successive tiers add one or two light sweeps, a glow wave, staggered rings and four to eight sparks; the apex tier fires a double halo with eight crown sparks. Dragging through levels updates the tier presentation immediately but does not replay the burst; only releasing on a different level confirms it. Clicking the current level, restoring the provider default, or receiving a host echo does not replay the burst. Reaching the maximum level unfolds the existing theme-aware apex canvas dot-matrix field on the track, even while dragging, and keeps it while the maximum level stays active. The effort-level FX and strength helpers are adapted from the same upstream effort picker under MIT. Ripple inherits DSH's light/dark colors through local tokens; with reduced motion enabled the burst animation is cleared and the apex matrix stays as a still redraw, while hiding the page pauses animation and restoring it does not replay the burst.

**Codex glow** (`codex`) is the fifth appearance. Its reasoning-effort card draws on the visual language of [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT), independently integrated with this plugin's model directory and accessible slider. The panel uses a compact rounded card with a 16px radius, 12px padding, a 1px border and a soft elevation shadow. In light mode the card is white with near-black primary and neutral gray secondary text; in dark mode it uses a `#2d2d2d` charcoal surface with `#fcfcfc` primary text. Ordinary levels use a `#2b68cb` blue title and fill, while the apex title becomes `#7744c4` (sharpened to `#4c9bfe` for the dark fill and `#b98cff` for the dark apex title). The white round knob has no blue outline and gains tactile depth and hover emphasis through layered shadows. A compact 22px square reset control with a 6px corner radius sits at the card's top right; the rail position and knob follow the interaction through separate easing curves. Keyboard focus keeps a clear visible outline as an intentional accessibility addition over the reference motion treatment.

The blue fill fades into the blue-to-purple rail with 18 drifting stars only when the active level's `id === 'max'`. A reordered model directory or a final stop with a non-max id does not light the violet apex treatment. Entering the apex releases 12 radial violet particles around the white knob; leaving it fades the apex layers back to the ordinary blue fill. Pointer dragging previews the value in real time, but `reasoningEffort` is written only on release or a keyboard commit, and an external cancel, model change or failed write returns to the actually applied effort. The reset button returns to the model's actual default effort. Under `prefers-reduced-motion`, motion, flowing glow and particles are disabled while the static apex gradient and stars remain. `fire` stays the default, and the four original appearances, persisted keys and write protocol are unchanged.

**Big Fat Fish exclusive slider** (`fish`, settings card placed after `origami`) is a standalone custom slider component that does not rely on a native range input. Its card is 288px wide and about 185px high with an 18px radius: light mode uses a sea-blue-white gradient with deep-blue ink (`#16324d`), dark mode a deep-sea gradient with pale sea-foam ink (`#e9f4ff`), and the title weight is compensated from 600 to 560 in dark mode. Following the user's reference image, the rail is a **blue-outlined capsule with a pale blue-lavender channel, a thin white outer ring and a soft blue halo**; the bright blue gradient fill carries a whale-tail and wave watermark extracted from that reference (`assets/fish/fish-tail.webp`, shown and gently swaying on every non-OFF level), three small bubbles rise from the watermark with staggered delays, and when `data-active` is set a single wide, blurred diagonal sheen slowly sweeps across the fill (at MAX the sheen and tail drift speed up). The old repeating scalloped waves, water-bead ticks and solid white dots are gone; level stops are shown by the OFF / Low / Medium / High / MAX labels above the rail. An **84×64px Big Fat Fish portrait sticker** replaces the ordinary slider: extracted from the reference (big blue eyes, open smile, maid headpiece, whale ears and tail), with a thick white die-cut outline and soft blue aura, compressed into a 297×227 WebP and inlined at build time (`assets/fish/fish-idle.webp`); it overflows the rail by 16px above and below. Two blue speech sparks at its upper right (`assets/fish/fish-sparks.webp`) bounce out of phase, the sticker breathes and floats gently at idle with faster sparks on hover, and lifts with a slight tilt while dragging. The sticker position and fill width are both driven by one continuous CSS variable, `--fish-ratio`, written directly to the DOM without transitions so the sticker tracks the pointer with no lag (fill width = progress × (inner rail width − 42px); the 254px inner width inside the 2px blue outline gives 212px at MAX: exactly 0 at OFF with no stray blue cap, reaching the sticker center at MAX); only the rounded level updates the title during a drag, and the release commits the snapped stop once through `directory.select` with a short bouncy snap. Clicking empty rail space jumps the sticker there and starts a drag; a quick tap changes nothing.

Press and hold the sticker for about **0.42 s** (a rounded linear progress ring appears around the sticker while it presses down slightly and the hint becomes "被拎起来啦 · 松手放回原位"), or focus the slider and hold Space / Enter, to enter the "picked up" state: the idle sticker and its speech sparks fade out and an 80px rounded sticker pops up in place, playing a 16-frame, 1.6-second loop of the real Big Fat Fish being held in a hand and poked (the online sticker artwork including its handwritten "用户坏~!/不要啦~!" lines; repacked into a 2560×160 horizontal WebP strip played by `steps(16)`, restarting on every new hold; source and credits are recorded in [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)). While held, the sticker swings like a pendulum and follows horizontal pointer movement 1:1 with a ±12px offset and ±16° tilt; releasing only plays the bounce-back landing animation and restores the idle sticker, **never committing a level or writing `reasoningEffort`**. The first Esc puts the fish back (the slider stops that key event from bubbling), and a second Esc closes the panel. Pointer cancellation, lost capture, window blur, a hidden page, disabling the control or a directory switch immediately clear the hold timer and grabbed state and return to the applied level; rapid repeated holds never pile up animations.

Keyboard users keep full `role="slider"` semantics: arrows / Home / End / PageUp / PageDown commit through the same directory, holding Space / Enter enters the grabbed state (auto-repeated keydowns are ignored), releasing puts the fish back, and Escape does the same. A 2px focus outline appears for keyboard focus only, never for pointer input. A visually hidden `role="status"` region announces "大肥鱼被拎起来了 / 大肥鱼回到原位", and the slider's `aria-describedby` points at the hold hint. Every grab and release logs `console.info('[effort-slider] fish knob grabbed/released', { level, holdMs/heldMs })`; a failed write briefly shows "写入失败" and reverts the fish to the applied level, the reset button reuses the same declared-default write as Codex, and the "Last: <level>" memory suggestion is available too. Under `prefers-reduced-motion: reduce` the idle breathing, rail sheen, pendulum, frame playback and all transitions are disabled, and the grabbed state freezes on frame 0 of the sticker while keeping the state and hint text readable. Both WebP assets are inlined as data URLs into `lib/client.js` at build time, so no network request is made at runtime and the published package needs no separate `assets/` folder.

**Little Whale slider** (`whale`, settings card placed after `fish`) is a standalone custom slider component that does not rely on a native range input. Its card is 320px wide and about 172px high with an 18px radius and, following the global UI guideline, no decorative border — only a sea-surface gradient, a 1px inner highlight and a soft elevation shadow. Light mode uses a sea-blue-white gradient with deep-blue ink (`#17324e`), dark mode a `#162b3e → #0a1828` deep-sea gradient with pale sea-foam ink (`#e9f4ff`), and the title weight is compensated from 600 to 560 in dark mode. Following the user's reference image, the layout is fixed: **a little whale, bubbles and water spout on the left; a bow-tied tail fin and two droplets on the right; a blue-violet outlined capsule rail with twin highlights in between**. The whale and tail are extracted from the reference and inlined at build time (`assets/whale/whale-head.webp` 326×252 and `whale-tail.webp` 233×240; the tail asset's inner channel is transparent so the fill can run all the way into the right end cap), with a lightly redrawn white sticker outline around the whale. At idle the whale plays a 4.2-second gentle breathing float (3s at MAX, 2.7s on hover); while dragging it lifts, tilts and scales to 1.035. The fill artwork (`assets/whale/whale-fill.webp`, 769×71) takes the reference's blue base, waves and four-point sparkles, stops before its rounded end cap and mirrors the wave pattern out to the full-rail width. CSS keeps the reference aspect ratio with `aspect-ratio: 1188 / 314`; the fill sits inside the capsule channel at 97.218% of the rail width and is driven by one continuous variable, `--whale-ratio`, written directly to the DOM (exactly 0 at OFF and reaching the right inner edge at MAX). The width transition is disabled during a drag so the fill tracks the pointer with no lag, then a 200ms light snap animates the release. `background-size: cover` reveals the pattern from the left instead of squashing it on short fills. On every non-OFF level a 36%-wide soft sheen sweeps once every 4.8s (3.3s with a stronger blue glow at MAX); under reduced motion all of that stops while the static waves, sparkles and level feedback remain.

**Little Whale interaction**: pressing anywhere on the rail jumps the fill to that point and starts a continuous drag. While dragging, only the rounded level updates the title, label and `aria-valuenow`, and **`directory.select` is called once on release**; arrows / Home / End / PageUp / PageDown commit through the same directory. A 2px focus outline appears for keyboard focus only, never for pointer input. Pointer cancellation, lost capture, window blur, a hidden page, disabling the control or a model/catalog switch clears the drag and returns to the applied level without a stray write. Reset, the model switcher and the "Last: <level>" suggestion reuse the shared logic; a rejected write briefly shows "写入失败" and snaps the optimistic preview back. Successful commits and resets log `console.info('[effort-slider] whale level committed', { level, index })` and `console.info('[effort-slider] whale reset to default', { level })`, while failures log `console.warn`. Full `role="slider"` semantics, `aria-valuemin/max/now/valuetext` and an `aria-describedby` pointing at the drag hint are kept. Under `prefers-reduced-motion: reduce` the whale float, sheen and every transition stop while the static fill remains readable. The `?` troubleshooting hint does not apply to this standalone card; use the settings-page Diagnostics summary.

The six new compact styles reuse the native range input, the same effort-level writer, a visible focus outline and the same accessibility semantics. `aurora` fills the rail with a cyan-blue-to-violet gradient and soft glow, and plays one short sweep only at the maximum tier. `pixel` combines a dotted-grid track, striped blue fill, staggered square ticks and a square knob; its scan accelerates at high and maximum tiers. `coral` is a warm dial whose round knob carries radial tick marks. Releasing on a committed non-default tier answers with two fading ripple rings; the default tier does not show the ripples, and dragging a preview hides them. `inset` pairs a machined recessed groove with a raised knob using light and dark theme variables: a soft neutral metallic finish in light mode and a dark groove with a silver knob in dark mode. `orbit` stays on a deep-space card; a fine ring rotates steadily around the active node, speeds up at high tier, and adds a counter-rotating dashed outer ring with stronger cyan-violet glow at maximum. `glass` combines a translucent shell, `backdrop-filter` background blur and a colored light tube in light and dark palettes. All except the deliberately dark `orbit` follow the host theme; under `prefers-reduced-motion`, decorative animation stops while static rails, effects and ticks remain.

The four newer appearances continue to use the same native range, effort-level writer and accessibility structure, adding decorative layers without changing pointer, keyboard or snapping behavior. `vinyl` turns the rail into smoked vinyl inside a warm record sleeve: brushed amber grooves surround a miniature record-shaped knob, and a diagonal glint sweeps from leisurely to fast by tier, staying off at the idle tier. `ink` uses xuan-paper grain as its surface, spreads an ink-wash gradient along the rail and carves the square knob like a cinnabar seal; its ink halo softly breathes. `tide` places a flowing tide line on a deep teal sea, with foam highlights drifting continuously and accelerating at high and maximum tiers; three staggered bubbles rise beside the sea-glass pebble knob. `origami` fills the rail with layered colored-paper planes and gives the kite-shaped, faceted knob a crisp ridge highlight; its diagonal sweep accelerates from slow at ordinary tiers to fast at maximum and stays off at idle. All four adapt their surface, type and rail colors to DSH's light and dark themes. Under `prefers-reduced-motion`, the glint, ink-halo breathing, tide line and bubbles stop while the static facets, grain and rail remain.

## Permissions & Data

| Scope | What it touches |
| --- | --- |
| Files (read) | None — no user files are read or written (settings go through DSH's settings service) |
| Network | No background network requests of its own — the panel reads and writes the Model Controller's in-browser directory and the resulting `session.selectModel` call rides DSH's existing connection; the settings-page Star / issue links only open GitHub in a new tab when clicked; all four Big Fat Fish assets (idle sticker, speech sparks, whale-tail watermark and grabbed strip) and all three Little Whale assets (whale head, bow-tied tail and wave fill) are inlined as data URLs at build time, so nothing is downloaded at runtime |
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
| Big Fat Fish slider: how do I play with it / hold does nothing | Choose 大肥鱼 (`fish`) on the Slider style settings page. Press and hold the Big Fat Fish portrait sticker for about 0.42 s (keep still within 4–6px, otherwise the gesture intentionally becomes a drag), or focus the slider and hold Space / Enter, to pick it up and play the grabbed sticker; releasing puts it back with a bounce and never changes the level. Esc puts it down first and a second Esc closes the panel. With system reduced motion enabled every decorative animation stops and the sticker freezes on its first frame; a rejected write briefly shows Write failed and reverts to the applied level. All artwork is inlined in `lib/client.js`, so no network connection is needed |
| Little Whale slider: how do I drag it / why is there no round knob | Choose 小鲸鱼 (`whale`) on the Slider style settings page. Following the reference, the whole capsule rail is the slider: the whale stays docked on the left and the tail on the right; press anywhere on the rail and drag left or right to preview continuously, then release to snap and write. You can also focus it and use arrows / Home / End / PageUp / PageDown. The whale and tail artwork is inlined; in dark mode the fill stays the reference's bright blue. Reduced motion only stops the float and sheen, never dragging or keyboard control |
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
      fish-slider.tsx       Big Fat Fish slider: continuously tracked 84x64 portrait sticker knob, hold-to-grab sticker animation, keyboard hold/drop and accessible status
      fish.module.css       Big Fat Fish reference styling: blue-outlined capsule rail, whale-tail/bubbles/sheen, sticker breathing/sparks bob, hold ring, 16-frame playback and reduced motion (inlined via lightningcss)
      whale-slider.tsx      Little Whale slider: borderless 320px sea card, whole-rail continuous drag, snap commit, keyboard/reset/failure rollback and accessibility
      whale.module.css      Little Whale reference styling: capsule channel, 97.218% continuous fill, whale float/drag lift, soft sheen and reduced motion (inlined via lightningcss)
assets/whale/
  whale-head.webp         326x252 left whale, bubbles and spout with a white sticker outline (inlined at build time)
  whale-tail.webp         233x240 bow-tied tail, droplets and right end cap with a transparent inner channel (inlined at build time)
  whale-fill.webp         769x71 wave and four-point-sparkle fill artwork (mirrored to full-rail width, inlined at build time)
assets/fish/
  char-source.webp        user-provided transparent Big Fat Fish character source (kept for provenance)
  fish-idle.webp          297x227 portrait sticker extracted from the reference (white outline + blue aura, inlined at build time)
  fish-sparks.webp        55x54 pair of blue speech sparks extracted from the reference (inlined at build time)
  fish-tail.webp          180x69 whale-tail and wave watermark extracted from the reference (inlined at build time)
  fish-grabbed-strip.webp 16-frame horizontal grabbed/poked animation strip (inlined at build time)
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
| `live-profile.spec.mjs` | Launch the published DSH version selected by `DSH_TEST_VERSION` (default `0.4.0-rc.2`), install the actual npm-packed tarball with its CLI, and operate the real UI in Edge/Chromium: scoped client boot, mouse/keyboard OFF/MAX persistence, outside click/Escape, reload, a narrow viewport, live dialect updates and all 17 styles — including the real Big Fat Fish hold-to-grab sticker, pointer swing with zero writes, Space hold, reduced-motion first frame, and the Little Whale continuous rail drag, single commit on release, keyboard/reset, reduced motion and light/dark reload persistence. `build-determinism.mjs` copies `assets/fish` and `assets/whale` into each temporary checkout so inlined images still build byte-identically across paths. CI covers DSH `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`; the separately distributed unscoped slider uses the same Host entry id and must be disabled before using this package. Do not run both active in one profile. |

CI runs typecheck, unit tests, the build-freshness gate and live DSH validation for `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`. All matrix profiles validate the supported setup with this scoped package active; they do not co-install the legacy bundle because its shared Host entry id makes simultaneous Settings writes ambiguous. On Windows, test runtimes, profiles, screenshots and reports go under `E:\Codex\Workspace\dsh-effort-slider-20261101`, with process temporary files under `E:\Codex\Temp`; other platforms use ignored `output/`. Set `DSH_TEST_WORKSPACE` to override the evidence directory. Live checks cover configuration, the model directory and Session selection without sending a model generation request. Historical fixture tests are excluded from the release checks. `npm pack` and publishing run `prepack`, rebuilding and checking the shipped artifact.

The hot-update bridge feature-detects DSH 0.2.1's internal HMR transaction context before enqueueing work. Settings writes still use the revision-checked public API and its exclusive queue. The live test reads the host version from `DSH_TEST_VERSION`; CI validates `0.3.0-rc.1`, `0.3.0-rc.3` and `0.4.0-rc.2`.

**Contributing.** Fork → change → `pnpm build` → run `pnpm test` → open a PR against `main`. Small fixes (docs, tests) are welcome without prior discussion; report issues with the DSH version and the exact error.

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
The Big Fat Fish idle portrait sticker, blue speech sparks and whale-tail water ripple (`assets/fish/fish-idle.webp`, `fish-sparks.webp`, `fish-tail.webp`) were cropped, isolated and given a redrawn white die-cut outline / blue aura from the reference image supplied by the user; the 16-frame grabbed animation still comes from a Big Fat Fish reaction animation circulating online (a 320×320 GIF obtained via the MFuns article “蓝色大肥鱼～”, credited in that article to @薄暮暝HakuboME / @薄暮絵儚HakuboEMO); the previously supplied transparent character source (`assets/fish/char-source.webp`) is kept for provenance only and is no longer inlined. The Little Whale slider's left whale, bubbles and spout, right bow-tied tail and droplets, capsule rail styling and wave-and-sparkle fill (`assets/whale/whale-head.webp`, `whale-tail.webp`, `whale-fill.webp`) were cropped, isolated, channel-keyed, mirrored and WebP-compressed from the reference image supplied by the user for this task. All are only cropped, isolated, resampled, extended and repacked as WebP and inlined without changing the original rights holders, and will be removed or replaced if a rights holder objects. Full upstream notices and license texts are in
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
