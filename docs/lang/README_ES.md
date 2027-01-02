<!-- Versión en español. Chino (original): [README](../../README.md) -->
<div align="center">

[中文](../../README.md) · [**English**](README_EN.md) · **Español** · [日本語](README_JA.md) · [Deutsch](README_DE.md) · [Русский](README_RU.md) · [Português](README_PT.md) · [한국어](README_KO.md)

</div>

> ※ Este documento es una traducción del [original en chino](../../README.md); en caso de discrepancia prevalece la versión china. Las correcciones vía Issue / PR son bienvenidas.

> **Nota de sincronización (2026-12-20):** Esta traducción está en proceso de actualización; las versiones vigentes son la [principal en chino](../../README.md) y la [inglesa](README_EN.md). Ahora hay quince estilos: los anteriores `fire` (predeterminado), `claude`, `ripple`, `codex` y `native`, y los diez nuevos `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide` y `origami`. Las descripciones de los diez estilos nuevos todavía no están traducidas en esta página. `sliderStyle` se guarda en el perfil y surte efecto sin remontar el plugin. `codex` es una tarjeta compacta adaptada al tema con riel azul y botón blanco; al llegar a MAX aparecen el degradado azul-violeta, estrellas a la deriva y un resplandor violeta. Arrastrar solo previsualiza; soltar o usar el teclado confirma el valor, y con movimiento reducido se conserva el degradado estático de MAX. El resto de las secciones se sincronizará próximamente.

> **Pendiente de traducción (2026-12-30):** Los nuevos controles de aprovisionamiento (enabled, defaultDialect, routes, debugReport), el resumen de diagnóstico, los atajos oficiales, la memoria de esfuerzo por modelo (rememberedEfforts) y el nuevo pie de soporte con enlaces de GitHub Star / issue y número de versión aún no están traducidos aquí; consulta la [versión principal en chino](../../README.md) y la [inglesa](README_EN.md).
>
> **Pendiente de traducción (2026-12-31):** El decimosexto estilo `fish` (大肥鱼 / Big Fat Fish) —un deslizador marino con una cápsula de contorno azul, marca de ballena/ola, burbujas ascendentes y brillo suave; el mando es ahora una pegatina recortada del retrato de 大肥鱼 con borde blanco, halo azul y signos de exclamación que rebotan, y al mantener pulsado unos 0,42 s (o Espacio/Enter) reproduce una animación real de 大肥鱼 «atrapada» sin cambiar el nivel— todavía no está descrito en esta página. El decimosexto estilo fue `fish`; ahora son 17 estilos y el ciclo de atajos termina en `… → origami → fish → whale → fire`. La procedencia y los derechos de los materiales incrustados (pegatina, tira de captura, signos de exclamación y ballena) figuran en [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md). Consulta la [versión principal en chino](../../README.md) y la [inglesa](README_EN.md).
>
> **Pendiente de traducción (2026-12-31):** El decimoséptimo estilo `whale` (小鲸鱼 / Little Whale) —una tarjeta marina sin borde de 320px con la ballena y burbujas ancladas a la izquierda, la cola con lazo y gotas a la derecha, y una cápsula cuya carga de olas y destellos procede de la referencia del usuario; toda la pista se arrastra de forma continua, ajusta y escribe una sola vez al soltar, y conserva teclado, reinicio, memoria y reversión de errores— aún no está descrito aquí. Los detalles están en la [versión principal en chino](../../README.md) y la [inglesa](README_EN.md); los tres recursos WebP incrustados se documentan en [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

<div align="center">

# dsh-effort-slider

> **Un control configurable del esfuerzo de razonamiento para DeepSeek Harness** — elige los estilos `fire`, `claude` (Matrix), `ripple`, `codex` (resplandor Codex) o `native`, conserva el estilo entre recargas y proporciona control real del esfuerzo a modelos de terceros a nivel de protocolo.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

Haz clic en la fila **Effort** (segunda fila del menú oficial) para abrir el panel del plugin. Selecciona el estilo en la configuración de DSH, arrastra entre OFF y MAX y suelta para ajustar el nivel. `fire` muestra la llama WebGL, `claude` ofrece el deslizador Matrix, `ripple` añade efectos por nivel y una matriz de energía en el máximo, `codex` ofrece una tarjeta compacta adaptada al tema, con riel azul y botón blanco que al llegar a MAX pasan a un degradado azul-violeta con estrellas a la deriva y resplandor violeta, y `native` devuelve la fila al selector nativo de DSH. El host también puede completar metadatos y dialectos de protocolo para modelos personalizados, con diagnósticos opcionales mediante `debugReport`.

[Características](#características) · [Compatibilidad](#compatibilidad) · [Instalación / Desinstalación](#instalación--desinstalación) · [Inicio rápido](#inicio-rápido) · [Configuración](#configuración) · [Permisos y datos](#permisos-y-datos) · [Cómo funciona](#cómo-funciona) · [Solución de problemas](#solución-de-problemas) · [Desarrollo](#desarrollo)

**Capturas de demostración** — los cinco estilos del control de Effort, todos en MAX:

| `fire` — Llama WebGL | `claude` — Deslizador Matrix |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="Estilo fire: llama WebGL en MAX" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="Estilo claude: deslizador Matrix en MAX" width="360"> |

| `ripple` — Matriz coral | `native` — Menú nativo de DSH |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="Estilo ripple: matriz coral en MAX" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="Estilo native: menú nativo de Effort de DSH" width="360"> |

| `codex` — Resplandor Codex |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="Estilo codex: degradado azul-violeta, estrellas a la deriva y resplandor violeta en MAX" width="360"> |

</div>

---

## Características

| Característica | Descripción |
| --- | --- |
| 🎚️ Arrastre continuo | Arrastre 0–100 continuo que escribe `reasoningEffort` en tiempo real (estrangulación de 16 ms, sin acumulación de peticiones mientras arrastras) |
| 🎯 Ajuste al soltar | Al soltar / perder el foco / terminar con el teclado, se ajusta al nivel más cercano y envía una escritura de confirmación |
| 🔥 Estela de fuego WebGL | Shaders de tres pasadas (ignición → desenfoque → composición); el frente del fuego sigue el pulgar con amortiguación de resorte |
| 🏁 Marcas OFF/MAX | El primer y el último nivel muestran siempre `OFF` / `MAX`; los niveles intermedios muestran el nombre devuelto por la API |
| 🎨 Estado del nivel | El nombre del esfuerzo se muestra en la cabecera del panel, coloreado/brillante según el nivel; la fila del menú y el disparador del asiento de modelos conservan el mismo color al cerrar (v0.2.3) |
| 🌐 Esfuerzo universal | Los modelos de terceros sin metadatos `reasoning` obtienen automáticamente la escala universal de 5 niveles; los modelos pi-ai reciben los diccionarios a nivel de cable parcheados, **aplicado en caliente** (v0.2.0) |
| ✨ Resplandor Codex | Quinto estilo (`codex`): tarjeta compacta adaptada al tema con riel azul y botón blanco; al llegar a MAX muestra un degradado azul-violeta, estrellas a la deriva y resplandor violeta. Arrastrar solo previsualiza; soltar o usar el teclado escribe el valor, y con movimiento reducido se conserva el degradado estático de MAX |

Solo se escribe `reasoningEffort` — la selección de modelo no se toca. Los modelos sin razonamiento multinivel muestran 「当前模型不提供多档推理等级」 (el modelo actual no ofrece varios niveles de razonamiento).

### Ajuste universal de esfuerzo (v0.2.0, simplificado en v0.3.0)

**Cualquier modelo/proveedor personalizado de terceros obtiene un control del esfuerzo de razonamiento que de verdad funciona en el cable**:

- **Aprovisionamiento a nivel de cable (host, pi-ai)**: para los modelos `llm-pi-ai` sin `reasoningEfforts`, se parchean el diccionario y el dialecto de cable `compat` (**aplicado en caliente, sin reinicio**); pi-ai traduce el nivel a campos reales del cable (`reasoning_effort` / `thinking` / `reasoning.effort` de OpenRouter, etc.) **y** publica la misma declaración como metadatos `reasoning` del catálogo del modelo — gracias a eso aparece la fila oficial **Effort** en un modelo declarado a mano;
- **Escala de respaldo en el cliente**: si el directorio no devuelve metadatos de razonamiento, el panel se abre igualmente con la escala universal de 5 niveles;
- Las declaraciones existentes del usuario (`reasoningEfforts: false` o un diccionario personalizado) siempre se respetan y nunca se sobrescriben.

> **Por qué ya no hay envoltorio de adaptadores.** Hasta la v0.2.5, la parte host también envolvía el `resolveModel` de cada adaptador para inyectar `universalReasoning` en los modelos que no declaraban metadatos `reasoning`. DSH 0.1.5 convirtió `llm.adapters` en un campo privado sin accesor público, así que esa vía es imposible — y ya no es necesaria: `reasoningEfforts` es la única declaración que alimenta tanto la solicitud real como el catálogo de modelos. El `compat` a nivel de modelo solo se escribe cuando la ruta declara `api: openai-completions`, porque pi-ai rechaza un interruptor que el protocolo del modelo no puede leer.

Dialectos de cable admitidos para endpoints personalizados (configura `effort-slider.defaultDialect` o `routes.<ruta>`).
Un dialecto traduce niveles solo en rutas `api: openai-completions` — los protocolos nativos usan el mapeo integrado de
pi-ai, así que el dialecto no tiene efecto en el cable allí:

| Dialecto | Efecto en el cable |
| --- | --- |
| `effort` (predeterminado) | `reasoning_effort: low/medium/high/max` estilo OpenAI |
| `deepseek` | conmutador `thinking:{type}` + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }` (normalizado por OpenRouter) |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + esfuerzo opcional |
| `qwen` | conmutador `enable_thinking` |
| `string-thinking` / `ant-ling` | cadenas `thinking` / `reasoning.effort` |

## Compatibilidad

| Elemento | Valor |
| --- | --- |
| Versión de DSH | **`>=0.3.0-rc.1 <0.4.1-0`** (`engines.dsh` igual): cubre DSH `0.3.x` y `0.4.0-rc.x`; E2E completo superado en hosts reales `0.3.0-rc.1`, `0.3.0-rc.3` y `0.4.0-rc.2`. Tipos de desarrollo fijados en `0.4.0-rc.2` (incluido el contrato oficial de `ctx.shortcuts`); perfiles reales aislados de `dsh web` en Windows |
| No compatible | DSH ≤ `0.2.x` (para DSH 0.2.x quédate en `v0.5.2`), `0.4.1-alpha.x` no verificada y versiones preliminares `>=0.5.0`; DSH evalúa `engines.dsh` con `includePrerelease: true`, por lo que `<0.4.1-0` excluye `0.4.1-alpha.x` |
| Mecanismo de instalación | `dsh plugin --profile web add` (parche de bundle + doble mitad) |
| Depende de | `ctx.sessions` (`@deepseek-ai/dsh-api-session-controller`) y `ctx.modelDirectories` (`@deepseek-ai/dsh-client-ui-model-selection`); host: `ctx.llm`, `ctx.settings` (`SettingsForms`) |
| Peticiones de módulos del cliente | ninguna más allá de la base de la plataforma (`react`, `react-dom/client`, `react/jsx-runtime`) — todos los import de DSH son solo de tipos y se eliminan al empaquetar |

## Instalación / Desinstalación

> **Versión v0.11.0:** compatible con DSH `>=0.3.0-rc.1 <0.4.1-0` (DSH `0.3.x` y `0.4.0-rc.x` / `0.4.0`). El paquete de npm y la instalación desde GitHub incluyen los mismos artefactos `lib/` compilados (`dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0`; novedades en [chino](../../README.md) / [inglés](README_EN.md)).

```sh
# Disponible ahora: instalar desde GitHub (los artefactos de lib/ ya están versionados, no hace falta compilar)
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# O compilar localmente e instalar desde un checkout
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> Tras instalar, **reinicia DeepSeek Harness** y pulsa **Ctrl+F5** una vez en la página web.
> Los artefactos de `lib/` están comprometidos: las instalaciones desde GitHub no requieren compilación local.

**¿Vienes de una versión fijada a un DSH antiguo?** Elimina cualquier fila `- id: ui-effort-slider` / `disabled: true` de `~/.dsh/profiles/web/cordis.patch.yml`, o la nueva compilación seguirá desactivada.

| Acción | Comando |
| --- | --- |
| Actualizar | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider` (o reejecutar `add`), luego reiniciar DSH |
| Desinstalar | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`, y quitar su fila de `cordis.patch.yml` si la hay |

## Inicio rápido

1. Instala el plugin, reinicia DSH, pulsa `Ctrl+F5`.
2. Abre el menú de modelos sobre el composer → haz clic en **Effort** → aparece el panel deslizante de Effort.
3. Arrastra para elegir un nivel; se ajusta al soltar. Tras cerrar el panel, el valor de esfuerzo conserva su color en la fila del menú.
4. Para modelos personalizados sin esfuerzo de razonamiento, el panel se abre con la escala universal de 5 niveles; los modelos pi-ai reciben sus diccionarios de cable parcheados en el host (aplicado en caliente).

Una línea `[effort-slider] intercept row: ...` en la Consola de DevTools significa que la intercepción funciona.

## Configuración

| Elemento | Detalles |
| --- | --- |
| Opciones del plugin | `enabled` / `defaultDialect` / `routes` / `debugReport` en el profile entry; campos volatile de SettingsForms en DSH 0.2.1, aplicados sin remontar. Si no hay formulario, edite el profile patch |
| Valores por defecto | `enabled: true`, `defaultDialect: effort`, `debugReport: false` |
| Variables de entorno | ninguna propia; sigue la resolución de `DSH_HOME` de DSH |
| Elementos sensibles | ninguno — no se leen ni almacenan claves, tokens ni credenciales |

```yaml
effort-slider:
  enabled: true          # interruptor maestro del aprovisionamiento
  defaultDialect: effort # dialecto de cable por defecto global
  routes:
    my-gateway: deepseek # anulación por ruta
  debugReport: false     # informe de aprovisionamiento por pasada (ruta/modelo/dialecto/escrito-u-omitido) + traza de esfuerzo por solicitud (llm/stream) en el log del host
```

## Permisos y datos

| Alcance | Qué toca |
| --- | --- |
| Archivos (lectura) | ninguno — no se leen ni escriben archivos de usuario (los ajustes van por el servicio de settings de DSH) |
| Red | ninguna propia — el panel lee y escribe el directorio en el navegador del Model Controller; la llamada resultante a `session.selectModel` viaja por la conexión existente de DSH |
| Credenciales | nunca se leen |
| Datos de usuario | no se leen (sin acceso al contenido de conversaciones/mensajes/prompts; solo provider/model/`reasoningEffort` de la sesión actual a través del directorio de modelos compartido) |

## Cómo funciona

| Mitad | Archivo | Función |
| --- | --- | --- |
| Host | `lib/index.js` | Aprovisionamiento universal de esfuerzo: localiza la profile entry de pi-ai (`llm-pi-ai`), la lee vía `settings.describe()`, parchea los dialectos de cable vía `settings.mutate` (`buildProvisionOps`, idempotente, respeta las declaraciones del usuario); escucha `llm/adapters-updated` / `settings/document-updated`. Con `debugReport: true`, cada pasada registra un informe por ruta/modelo (campos escritos u omisión y su motivo, con nota donde el dialecto no aplica) en lugar del recuento de una línea, y traza cada llamada como `[debug] request route=… model=… effort=…` mediante un paso de solo lectura por `llm/stream` |
| Navegador | `lib/client.js` | Captura los clics en la fila Effort del menú de modelos → muestra el panel Effort; lee `ctx.modelDirectories.directoryFor(sessionId)` y escribe con `directory.select({ reasoningEffort })`; un MutationObserver mantiene vivo el color de nivel de la fila del menú tras cerrar el panel |

> La parte del navegador sigue la convención oficial de plugins externos: script clásico + factoría `window.__ModuleLoader__.load`; `react` / `react-dom/client` / `react/jsx-runtime` son externals de plataforma; `effort.module.css` se hashea e incrusta con lightningcss, inyectado como `<style data-plugin>` cuando se ejecuta la factoría.

## Solución de problemas

| Síntoma | Solución |
| --- | --- |
| No hay fila Effort en el menú de modelos | El modelo no declara metadatos de razonamiento y el aprovisionamiento del host no actúa — confirma que reiniciaste DSH y revisa `enabled` en la página de ajustes del plugin (su configuración de profile entry); pon `debugReport: true` y revisa el log del host para ver el informe de aprovisionamiento por modelo |
| El panel dice 「当前模型不支持思考强度调节」 | El respaldo universal no está activo — actualiza a v0.2.0+ y reinicia |
| El plugin no carga en absoluto (la fila muestra `disabled: true`) | Una compilación anterior quedó desactivada en `~/.dsh/profiles/web/cordis.patch.yml`; borra esa fila y reinicia |
| Arrastrar no tiene efecto | Comprueba si el dialecto de cable del endpoint coincide (ver tabla de dialectos — los dialectos solo traducen en rutas `api: openai-completions`) o fija `defaultDialect` para esa ruta. Con `debugReport: true` el log del host cubre toda la cadena verificable: el informe por modelo indica exactamente qué se escribió (u omitió, y por qué) y señala las rutas donde el dialecto no aplica, y las líneas `[debug] request route=… model=… effort=…` prueban qué nivel lleva cada llamada. Solo queda la traducción de cable dentro de pi-ai, que ningún plugin puede observar. El botón `?` del panel repite esta lista de comprobación |
| Conflictos con otros plugins de piel | Si tienes otra piel que intercepta la fila Effort (p. ej. la piel aurora de dsh-ui-web), desactiva su intercepción para evitar paneles dobles |
| En modo claro el panel predeterminado «Fire» se vuelve transparente, el título y la escala pierden su paleta, `?`/`×` muestran botones nativos del navegador o al arrastrar aparece un carril negro sin el botón | Las reglas compartidas `--v-*` añadidas en v0.9.0 para las variantes compactas también coincidían con `fire`, que igualmente lleva `data-slider-style`. Ya está corregido en el código fuente de este repositorio: las reglas compartidas se limitan a `data-effort-visual-variant`; `fire` recupera su propia tarjeta oscura con brillo violeta (también en un host claro) y las demás variantes conservan su tema. La corrección ya está incluida en **v0.10.0**: actualiza a `@txc2768651338/dsh-effort-slider@0.10.0` y refresca o reinicia el host. Consulta la versión principal en chino ([README.md](../../README.md)) |
| La versión sigue mostrando la antigua tras reiniciar | Las instalaciones `file:` son copias instantáneas — usa la especificación `github:` o reejecuta `add` antes de reiniciar |
| ¿Dónde están los registros? | Errores del host: log de arranque de DSH (con `debugReport: true`, los detalles del aprovisionamiento y las trazas de esfuerzo por solicitud aparecen como líneas `effort-slider: [debug]`); errores del cliente: Consola de DevTools del navegador (F12) (prefijo `[effort-slider]`) |

## Estructura del proyecto

```text
src/
  index.ts                  mitad host: aprovisionamiento de cable pi-ai vía la costura de SettingsForms
  effort-core.ts             lógica pura: mapeo dialecto → cable, generación de parches de aprovisionamiento (testeada)
  client/
    index.ts                mitad navegador: intercepción de la fila Effort + ancla del panel + coloreado de la fila del menú
    css-modules.d.ts
    effort/
      directory.ts          cara estructural de ctx.modelDirectories / ctx.sessions (solo tipos, sin import del runtime de DSH)
      EffortPanel.tsx       Panel Effort (niveles / marcas / deslizador / brillo)
      useWebglFire.ts       Bucle de fuego WebGL2 de tres pasadas (seguimiento con resorte + reposo en inactividad)
      shaders.ts            shaders de vértices / ignición / desenfoque / composición
      effortColors.ts       mapeo nivel → color (compartido por panel y fila del menú)
      effort.module.css     estilos del panel (incrustados vía lightningcss)
      codex-slider.tsx     Resplandor Codex: tarjeta, vista previa, confirmación y movimiento reducido
      codex.module.css     Resplandor Codex: degradado, estrellas a la deriva y resplandor violeta (inline vía lightningcss)
cordis.patch.yml           parche de bundle (inserta la fila ui-effort-slider)
lib/                       artefactos compilados (client.js incluye sourcemap)
test/                      pruebas unitarias host.spec.mjs + host-apply.spec.mjs + client.smoke.mjs
```

## Desarrollo

```sh
pnpm install
pnpm build       # tsdown → lib/index.js (mitad host) + lib/client.js (mitad navegador)
pnpm typecheck   # tsc --noEmit (@deepseek-ai/* 0.4.0-rc.2)
pnpm test        # identidad del paquete, compilación reproducible y lógica pura
pnpm test:live   # DSH real y navegador (instalar Chromium; Windows usa Edge)
```

Capas de `test/`, de la más barata a la más costosa:

| Archivo | Alcance |
| --- | --- |
| `host.spec.mjs` | Lógica pura: mapeo dialecto → cable, generación de parches de aprovisionamiento, idempotencia |
| `package-config.spec.mjs` | Identidad del paquete leyendo el YAML real del bundle |
| `build-determinism.mjs` | Comparación byte a byte de compilaciones en dos directorios |
| `live-profile.spec.mjs` | Instala el paquete npm en un DSH real (por defecto `0.4.0-rc.2`) seleccionado por `DSH_TEST_VERSION` y verifica ratón, teclado, persistencia y cambios en vivo |

CI ejecuta ambos comandos (matriz: DSH `0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`). El entorno, perfil y capturas se guardan en `output/`; no se envían solicitudes de generación. Las pruebas históricas con dobles se excluyen de la validación del lanzamiento.

**Contribuir.** Fork → cambiar → `pnpm build` → ejecutar `pnpm test` → abrir un PR contra `main`. Los arreglos pequeños (documentación, pruebas) son bienvenidos sin discusión previa; reporta issues con la versión de DSH y el error exacto.

## Licencia y seguridad

**Licencia**: BSD-3-Clause — ver [LICENSE](../../LICENSE).
La implementación de la interfaz referencia la piel aurora del proyecto comunitario dsh-ui-web (BSD-3-Clause); los avisos completos de origen y los textos de licencia están en
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

El resplandor Codex también se inspira en [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT); los avisos completos están en [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

**Seguridad**: este plugin no lee credenciales ni envía nada por la red (solo habla con el DSH local). Para reportar un problema de seguridad de forma privada, usa **Report a vulnerability** en la pestaña Security de GitHub — no abras un issue público con detalles de explotación.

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
