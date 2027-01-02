<!-- Versão em português. Chinês (original): [README](../../README.md) -->
<div align="center">

[中文](../../README.md) · [**English**](README_EN.md) · [Español](README_ES.md) · [日本語](README_JA.md) · [Deutsch](README_DE.md) · [Русский](README_RU.md) · **Português** · [한국어](README_KO.md)

</div>

> ※ Este documento é uma tradução do [original em chinês](../../README.md); em caso de divergência, prevalece a versão em chinês. Correções via Issue / PR são bem-vindas.

> **Nota de sincronização (2026-12-20):** Esta tradução está em atualização; as versões vigentes são a [principal em chinês](../../README.md) e a [em inglês](README_EN.md). Agora há quinze estilos: os anteriores `fire` (padrão), `claude`, `ripple`, `codex` e `native`, além dos dez novos `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide` e `origami`. As descrições dos dez novos estilos ainda não foram traduzidas nesta página. `sliderStyle` é salvo no perfil e entra em vigor sem remontar o plugin. `codex` é um cartão compacto adaptado ao tema com trilho azul e botão branco; ao chegar a MAX surgem o gradiente azul-violeta, estrelas à deriva e um brilho violeta. Arrastar apenas pré-visualiza; soltar ou usar o teclado confirma o valor, e com movimento reduzido o gradiente estático de MAX é mantido. As demais seções serão sincronizadas em breve.

> **Ainda não traduzido (2026-12-30):** Os novos controles de provisionamento (enabled, defaultDialect, routes, debugReport), o resumo de diagnóstico, os atalhos oficiais, a memória de esforço por modelo (rememberedEfforts) e o novo rodapé de suporte com links de Star/issue do GitHub e número da versão ainda não foram traduzidos aqui; consulte a [versão principal em chinês](../../README.md) e a [em inglês](README_EN.md).
>
> **Ainda não traduzido (2026-12-31):** O décimo sexto estilo `fish` (大肥鱼 / Big Fat Fish) — um deslizador de tema marinho com cápsula contornada de azul, marca de cauda de baleia/onda, bolhas subindo e brilho suave; o botão é agora uma figura recortada do retrato de 大肥鱼 com contorno branco, halo azul e sinais de exclamação saltitantes, e ao segurar por cerca de 0,42 s (ou Espaço/Enter) reproduz uma animação real de 大肥鱼 «agarrada» sem alterar o nível ao soltar — ainda não está descrito nesta página. O décimo sexto estilo foi `fish`; agora são 17 estilos e o ciclo de atalhos termina em `… → origami → fish → whale → fire`. A origem e os direitos dos materiais embutidos (figura, tira de captura, exclamações e cauda de baleia) estão em [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md). Consulte a [versão principal em chinês](../../README.md) e a [em inglês](README_EN.md).
>
> **Ainda não traduzido (2026-12-31):** O décimo sétimo estilo `whale` (小鲸鱼 / Little Whale) — um cartão marinho sem borda de 320px com a baleia e bolhas ancoradas à esquerda, a cauda com laço e gotas à direita e uma cápsula cujo preenchimento de ondas e estrelas de quatro pontas vem da referência do usuário; toda a pista é arrastada continuamente, ajusta e grava uma única vez ao soltar, mantendo teclado, redefinição, memória e reversão de erros — ainda não está descrito aqui. Os detalhes estão na [versão principal em chinês](../../README.md) e na [em inglês](README_EN.md); os três WebPs embutidos estão documentados em [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

<div align="center">

# dsh-effort-slider

> **Um controle configurável de esforço de raciocínio para DeepSeek Harness** — escolha os estilos `fire`, `claude` (Matrix), `ripple`, `codex` (brilho Codex) ou `native`, mantenha a escolha após recarregar e ofereça aos modelos de terceiros um controle real de esforço no nível do protocolo.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

Clique na linha **Effort** (segunda linha do menu oficial) para abrir o painel do plugin. Escolha o estilo nas configurações do DSH, arraste entre OFF e MAX e solte para ajustar ao nível suportado. `fire` mostra a chama WebGL, `claude` oferece o slider Matrix, `ripple` acrescenta efeitos por nível e uma matriz de energia no máximo, `codex` oferece um cartão compacto adaptado ao tema com trilho azul e botão branco que, ao chegar a MAX, passa a um gradiente azul-violeta com estrelas à deriva e brilho violeta, e `native` devolve a linha ao seletor nativo do DSH. O host também pode fornecer metadados e dialetos de protocolo para modelos personalizados, com diagnósticos opcionais por meio de `debugReport`.

[Funcionalidades](#funcionalidades) · [Compatibilidade](#compatibilidade) · [Instalação / Desinstalação](#instalação--desinstalação) · [Início rápido](#início-rápido) · [Configuração](#configuração) · [Permissões e dados](#permissões-e-dados) · [Como funciona](#como-funciona) · [Solução de problemas](#solução-de-problemas) · [Desenvolvimento](#desenvolvimento)

**Capturas de demonstração** — os cinco estilos do controle de Effort, todos em MAX:

| `fire` — Chama WebGL | `claude` — Slider Matrix |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="Estilo fire: chama WebGL em MAX" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="Estilo claude: slider Matrix em MAX" width="360"> |

| `ripple` — Matriz coral | `native` — Menu nativo do DSH |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="Estilo ripple: matriz coral em MAX" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="Estilo native: menu nativo de Effort do DSH" width="360"> |

| `codex` — Brilho Codex |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="Estilo codex: gradiente azul-violeta, estrelas à deriva e brilho violeta em MAX" width="360"> |

</div>

---

## Funcionalidades

| Funcionalidade | Descrição |
| --- | --- |
| 🎚️ Arrasto contínuo | Arrasto contínuo de 0–100 que grava `reasoningEffort` em tempo real (throttle de 16 ms, sem acúmulo de requisições durante o arrasto) |
| 🎯 Ajuste ao soltar | Ao soltar / perder o foco / encerrar via teclado, ajusta ao nível mais próximo e envia uma gravação de confirmação |
| 🔥 Rastro de fogo WebGL | Shaders de três passadas (ignição → desfoque → composição); a frente do fogo segue o polegar com amortecimento de mola |
| 🏁 Marcas OFF/MAX | Primeiro e último níveis sempre mostram `OFF` / `MAX`; níveis intermediários mostram o nome retornado pela API |
| 🎨 Status do nível | O nome do esforço aparece no cabeçalho do painel, colorido/brilhante por nível; a linha do menu e o gatilho do assento de modelo mantêm a mesma cor ao fechar (v0.2.3) |
| 🌐 Esforço universal | Modelos de terceiros sem metadados `reasoning` ganham automaticamente a escala universal de 5 níveis; modelos pi-ai recebem os dicionários de protocolo corrigidos, **aplicado a quente** (v0.2.0) |
| ✨ Brilho Codex | Quinto estilo (`codex`): cartão compacto adaptado ao tema com trilho azul e botão branco; em MAX exibe gradiente azul-violeta, estrelas à deriva e brilho violeta. Arrastar apenas pré-visualiza; soltar ou usar o teclado grava o valor, e com movimento reduzido o gradiente estático de MAX é mantido |

Só `reasoningEffort` é gravado — a seleção de modelo não é tocada. Modelos sem raciocínio multinível mostram 「当前模型不提供多档推理等级」 (o modelo atual não oferece vários níveis de raciocínio).

### Provisão universal de esforço (v0.2.0, simplificada na v0.3.0)

**Qualquer modelo/provedor personalizado de terceiros ganha controle de esforço de raciocínio que realmente funciona no protocolo**:

- **Provisionamento no nível do protocolo (host, pi-ai)**: para modelos `llm-pi-ai` sem `reasoningEfforts`, o dicionário e o dialeto de protocolo `compat` são corrigidos (**aplicado a quente, sem reinício**); o pi-ai traduz o nível em campos reais do protocolo (`reasoning_effort` / `thinking` / `reasoning.effort` do OpenRouter, etc.) **e** publica a mesma declaração como metadados `reasoning` do catálogo do modelo — é por isso que a linha oficial **Effort** aparece num modelo declarado à mão;
- **Escala de reserva no cliente**: se o diretório não retorna metadados de raciocínio, o painel ainda abre com a escala universal de 5 níveis;
- Declarações existentes do usuário (`reasoningEfforts: false` ou um dicionário personalizado) são sempre respeitadas e nunca sobrescritas.

> **Por que não há mais wrapper de adaptadores.** Até a v0.2.5, a metade host também embrulhava o `resolveModel` de cada adaptador para injetar `universalReasoning` em modelos que não declaravam metadados `reasoning`. O DSH 0.1.5 tornou `llm.adapters` um campo privado sem acessador público — esse caminho ficou impossível, e também desnecessário: `reasoningEfforts` é a única declaração que alimenta tanto a requisição real quanto o catálogo de modelos. O `compat` no nível do modelo só é gravado quando a rota declara `api: openai-completions`, porque o pi-ai recusa um interruptor que o protocolo do modelo não consegue ler.

Dialetos de protocolo suportados para endpoints personalizados (defina `effort-slider.defaultDialect` ou `routes.<rota>`).
Um dialeto traduz níveis apenas em rotas `api: openai-completions` — protocolos nativos usam o mapeamento integrado do
pi-ai, então o dialeto não tem efeito no protocolo ali:

| Dialeto | Efeito no protocolo |
| --- | --- |
| `effort` (padrão) | `reasoning_effort: low/medium/high/max` estilo OpenAI |
| `deepseek` | chave `thinking:{type}` + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }` (normalizado pelo OpenRouter) |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + esforço opcional |
| `qwen` | chave `enable_thinking` |
| `string-thinking` / `ant-ling` | strings `thinking` / `reasoning.effort` |

## Compatibilidade

| Item | Valor |
| --- | --- |
| Versão do DSH | **`>=0.3.0-rc.1 <0.4.1-0`** (`engines.dsh` igual): cobre DSH `0.3.x` e `0.4.0-rc.x`. E2E completo aprovado em hosts reais `0.3.0-rc.1`, `0.3.0-rc.3` e `0.4.0-rc.2`. Tipos de desenvolvimento fixados em `0.4.0-rc.2` (incluindo o contrato oficial de `ctx.shortcuts`); perfis reais isolados de `dsh web` no Windows |
| Não suportado | DSH ≤ `0.2.x` (para DSH 0.2.x fique na `v0.5.2`), `0.4.1-alpha.x` não verificada e pré-lançamentos `>=0.5.0`; o DSH avalia `engines.dsh` com `includePrerelease: true`, então `<0.4.1-0` exclui `0.4.1-alpha.x` |
| Mecanismo de instalação | `dsh plugin --profile web add` (patch de bundle + dupla metade) |
| Depende de | `ctx.sessions` (`@deepseek-ai/dsh-api-session-controller`) e `ctx.modelDirectories` (`@deepseek-ai/dsh-client-ui-model-selection`); host: `ctx.llm`, `ctx.settings` (`SettingsForms`) |
| Requisições de módulos do cliente | nenhuma além da base da plataforma (`react`, `react-dom/client`, `react/jsx-runtime`) — todos os imports de DSH são apenas de tipos e são apagados no bundle |

## Instalação / Desinstalação

> **Versão v0.11.0:** compatível com DSH `>=0.3.0-rc.1 <0.4.1-0` (DSH `0.3.x` e `0.4.0-rc.x` / `0.4.0`). O pacote npm e a instalação via GitHub contêm os mesmos artefatos `lib/` compilados (`dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0`; novidades em [chinês](../../README.md) / [inglês](README_EN.md)).

```sh
# Disponível agora: instalar do GitHub (os artefatos de lib/ estão commitados, sem build local necessário)
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# Ou construir localmente e instalar a partir de um checkout
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> Depois de instalar, **reinicie o DeepSeek Harness** e pressione **Ctrl+F5** uma vez na página web.
> Os artefatos de `lib/` estão commitados: instalações via GitHub não precisam de build local.

**Vem de uma versão presa a um DSH antigo?** Remova qualquer linha `- id: ui-effort-slider` / `disabled: true` de `~/.dsh/profiles/web/cordis.patch.yml`, senão o novo build continua desligado.

| Ação | Comando |
| --- | --- |
| Atualizar | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider` (ou rodar `add` de novo), depois reiniciar o DSH |
| Desinstalar | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider` e remover sua linha do `cordis.patch.yml`, se houver |

## Início rápido

1. Instale o plugin, reinicie o DSH, pressione `Ctrl+F5`.
2. Abra o menu de modelos acima do composer → clique em **Effort** → o painel deslizante de Effort aparece.
3. Arraste para escolher um nível; ajusta ao soltar. Depois de fechar o painel, o valor de esforço mantém sua cor na linha do menu.
4. Para modelos personalizados sem esforço de raciocínio, o painel abre com a escala universal de 5 níveis; modelos pi-ai recebem os dicionários de protocolo corrigidos no host (aplicado a quente).

Uma linha `[effort-slider] intercept row: ...` no Console do DevTools significa que a interceptação funciona.

## Configuração

| Item | Detalhes |
| --- | --- |
| Opções do plugin | `enabled` / `defaultDialect` / `routes` / `debugReport` no profile entry; campos volatile de SettingsForms no DSH 0.2.1, aplicados sem remontar. Sem formulário, edite o profile patch |
| Padrões | `enabled: true`, `defaultDialect: effort`, `debugReport: false` |
| Variáveis de ambiente | nenhuma própria; segue a resolução de `DSH_HOME` do DSH |
| Itens sensíveis | nenhum — nenhuma chave, token ou credencial é lida ou armazenada |

```yaml
effort-slider:
  enabled: true          # interruptor mestre do provisionamento
  defaultDialect: effort # dialeto de protocolo padrão global
  routes:
    my-gateway: deepseek # sobrescrita por rota
  debugReport: false     # relatório de provisionamento por execução (rota/modelo/dialeto/gravado-ou-omitido) + rastreio de esforço por requisição (llm/stream) no log do host
```

## Permissões e dados

| Escopo | O que toca |
| --- | --- |
| Arquivos (leitura) | nenhum — nenhum arquivo de usuário é lido ou gravado (configurações vão pelo serviço de settings do DSH) |
| Rede | nenhuma própria — o painel lê e grava o diretório no navegador do Model Controller; a chamada resultante a `session.selectModel` anda na conexão existente do DSH |
| Credenciais | nunca lidas |
| Dados do usuário | não lidos (sem acesso ao conteúdo de conversas/mensagens/prompts; apenas provider/model/`reasoningEffort` da sessão atual pelo diretório de modelos compartilhado) |

## Como funciona

| Metade | Arquivo | Papel |
| --- | --- | --- |
| Host | `lib/index.js` | Provisionamento universal de esforço: localiza a profile entry do pi-ai (`llm-pi-ai`), lê via `settings.describe()`, corrige os dialetos de protocolo via `settings.mutate` (`buildProvisionOps`, idempotente, respeita declarações do usuário); escuta `llm/adapters-updated` / `settings/document-updated`. Com `debugReport: true`, cada execução registra um relatório por rota/modelo (campos gravados ou omissão e seu motivo, com nota onde o dialeto não se aplica) em vez da contagem de uma linha, e rastreia cada chamada como `[debug] request route=… model=… effort=…` por meio de uma passagem somente leitura por `llm/stream` |
| Navegador | `lib/client.js` | Captura cliques na linha Effort do menu de modelos → mostra o painel Effort; lê `ctx.modelDirectories.directoryFor(sessionId)` e grava via `directory.select({ reasoningEffort })`; um MutationObserver mantém viva a cor de nível da linha do menu após fechar o painel |

> A metade navegador segue a convenção oficial de plugins externos: script clássico + fábrica `window.__ModuleLoader__.load`; `react` / `react-dom/client` / `react/jsx-runtime` são externals de plataforma; `effort.module.css` é hasheado e inlineado pelo lightningcss, injetado como `<style data-plugin>` quando a fábrica roda.

## Solução de problemas

| Sintoma | Solução |
| --- | --- |
| Não há linha Effort no menu de modelos | O modelo não declara metadados de raciocínio e o provisionamento do host não está ativo — confirme que o DSH foi reiniciado e verifique `enabled` na página de configurações do plugin (sua configuração de profile entry); defina `debugReport: true` e confira o log do host para o relatório de provisionamento por modelo |
| O painel mostra 「当前模型不支持思考强度调节」 | O fallback universal não está ativo — atualize para v0.2.0+ e reinicie |
| O plugin não carrega de jeito nenhum (linha com `disabled: true`) | Um build antigo foi desligado em `~/.dsh/profiles/web/cordis.patch.yml`; apague essa linha e reinicie |
| Arrastar não tem efeito | Verifique se o dialeto de protocolo do endpoint alvo corresponde (veja a tabela de dialetos — dialetos traduzem apenas em rotas `api: openai-completions`) ou defina `defaultDialect` para a rota. Com `debugReport: true` o log do host cobre toda a cadeia verificável: o relatório por modelo diz exatamente o que foi gravado (ou omitido, e por quê) e sinaliza rotas onde o dialeto não se aplica, e as linhas `[debug] request route=… model=… effort=…` provam qual nível cada chamada carrega. Resta apenas a tradução de protocolo dentro do pi-ai, que nenhum plugin pode observar. O botão `?` do painel repete esta lista de verificação |
| Conflitos com outros plugins de skin | Se outra skin que intercepta a linha Effort estiver instalada (ex.: a skin aurora do dsh-ui-web), desative a interceptação dela para evitar painéis duplicados |
| No modo claro, o painel padrão «Fire» fica transparente, o título e a escala perdem as cores, `?`/`×` mostram botões padrão do navegador, ou ao arrastar aparece a trilha preta sem o botão | As regras compartilhadas `--v-*` adicionadas em v0.9.0 para as variantes compactas também atingiam `fire`, que igualmente tem `data-slider-style`. O código-fonte deste repositório já contém a correção: as regras compartilhadas são restritas a `data-effort-visual-variant`; `fire` recupera seu próprio cartão escuro com brilho violeta (também em um host claro) e as demais variantes mantêm o tratamento de tema. A correção já está incluída em **v0.10.0**: atualize para `@txc2768651338/dsh-effort-slider@0.10.0` e atualize ou reinicie o host. Veja também a versão principal em chinês ([README.md](../../README.md)) |
| A versão continua antiga depois de reiniciar | Instalações `file:` são cópias de snapshot — use a especificação `github:` ou rode `add` de novo antes de reiniciar |
| Onde estão os logs? | Erros do host: log de inicialização do DSH (com `debugReport: true`, os detalhes do provisionamento e os rastreios de esforço por requisição aparecem como linhas `effort-slider: [debug]`); erros do cliente: Console do DevTools do navegador (F12) (prefixo `[effort-slider]`) |

## Estrutura do projeto

```text
src/
  index.ts                  metade host: provisionamento de protocolo pi-ai via a costura do SettingsForms
  effort-core.ts             lógica pura: mapeamento dialeto → protocolo, geração de patches de provisionamento (testada)
  client/
    index.ts                metade navegador: interceptação da linha Effort + âncora do painel + coloração da linha do menu
    css-modules.d.ts
    effort/
      directory.ts          face estrutural de ctx.modelDirectories / ctx.sessions (só tipos, sem import do runtime do DSH)
      EffortPanel.tsx       Painel Effort (níveis / marcas / deslizador / brilho)
      useWebglFire.ts       Loop de fogo WebGL2 de três passadas (seguimento por mola + sono em ociosidade)
      shaders.ts            shaders de vértice / ignição / desfoque / composição
      effortColors.ts       mapeamento nível → cor (compartilhado por painel e linha do menu)
      effort.module.css     estilos do painel (inline via lightningcss)
      codex-slider.tsx     Brilho Codex: cartão, pré-visualização, confirmação e movimento reduzido
      codex.module.css     Brilho Codex: gradiente, estrelas à deriva e brilho violeta (inline via lightningcss)
cordis.patch.yml           patch de bundle (insere a linha ui-effort-slider)
lib/                       artefatos de build (client.js com sourcemap)
test/                      testes unitários host.spec.mjs + host-apply.spec.mjs + client.smoke.mjs
```

## Desenvolvimento

```sh
pnpm install
pnpm build       # tsdown → lib/index.js (metade host) + lib/client.js (metade navegador)
pnpm typecheck   # tsc --noEmit (@deepseek-ai/* 0.4.0-rc.2)
pnpm test        # identidade do pacote, build reproduzível e lógica pura
pnpm test:live   # DSH real e navegador (instalar Chromium; Windows usa Edge)
```

Camadas de `test/`, da mais barata para a mais cara:

| Arquivo | Escopo |
| --- | --- |
| `host.spec.mjs` | Lógica pura: mapeamento dialeto → protocolo, geração de patches de provisionamento, idempotência |
| `package-config.spec.mjs` | Identidade do pacote no YAML real do bundle |
| `build-determinism.mjs` | Compara byte a byte os builds em dois diretórios |
| `live-profile.spec.mjs` | Instala o pacote npm em um DSH real (padrão `0.4.0-rc.2`) selecionado por `DSH_TEST_VERSION` e verifica mouse, teclado, persistência e alterações ao vivo |

CI executa os dois comandos (matriz: DSH `0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`). Ambiente, perfil e capturas ficam em `output/`; nenhuma solicitação de geração é enviada. Os testes históricos com doubles ficam fora da validação de lançamento.

**Contribuir.** Fork → mudar → `pnpm build` → rodar `pnpm test` → abrir um PR contra `main`. Correções pequenas (docs, testes) são bem-vindas sem discussão prévia; reporte issues com a versão do DSH e o erro exato.

## Licença e segurança

**Licença**: BSD-3-Clause — veja [LICENSE](../../LICENSE).
A implementação da UI referencia a skin aurora do projeto comunitário dsh-ui-web (BSD-3-Clause); avisos completos de origem e textos de licença em
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

O brilho Codex também se inspira em [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style) (MIT); os avisos completos estão em [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

**Segurança**: este plugin não lê credenciais e não envia nada pela rede (fala apenas com o DSH local). Para reportar um problema de segurança em privado, use **Report a vulnerability** na aba Security do GitHub — não abra uma issue pública com detalhes de exploração.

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
