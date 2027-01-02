<!-- 한국어판. 중국어(원문): [README](../../README.md) -->
<div align="center">

[中文](../../README.md) · [**English**](README_EN.md) · [Español](README_ES.md) · [日本語](README_JA.md) · [Deutsch](README_DE.md) · [Русский](README_RU.md) · [Português](README_PT.md) · **한국어**

</div>

> ※ 이 문서는 [중국어판](../../README.md)의 번역본입니다. 내용이 다르면 중국어판이 기준입니다. 오역·오래된 내용은 Issue / PR로 수정을 환영합니다.

> **동기화 안내(2026-12-20):** 이 번역은 현재 갱신 중입니다. 최신 기준은 [중국어 원본](../../README.md)과 [영어판](README_EN.md)입니다. 현재 스타일은 기존의 `fire`(기본), `claude`, `ripple`, `codex`, `native`와 새로운 `aurora`, `pixel`, `coral`, `inset`, `orbit`, `glass`, `vinyl`, `ink`, `tide`, `origami`까지 열다섯 가지입니다. 새로운 열 스타일의 설명은 아직 이 페이지에 번역되지 않았습니다. `sliderStyle`은 프로필에 저장되고 플러그인을 다시 마운트하지 않아도 적용됩니다. `codex`는 테마 대응 컴팩트 카드에 파란 막대와 흰 원형 손잡이를 갖추고, MAX에서 파랑에서 보라로 가는 그라데이션, 떠다니는 별, 보라색 글로우를 보여 줍니다. 드래그는 미리 보기만 하며 놓거나 키보드로 확정해야 저장됩니다. 동작 줄이기에서는 정적인 MAX 그라데이션을 유지합니다. 나머지 절도 곧 동기화합니다.

> **미번역(2026-12-30):** 설정 페이지의 새 프로비저닝 설정(enabled / defaultDialect / routes / debugReport), 진단 요약, 공식 단축키, 모델별 추론 강도 기억(rememberedEfforts), 그리고 페이지 하단의 GitHub Star / issue 링크와 버전 번호가 있는 지원 푸터는 아직 이 페이지에 번역되지 않았습니다. [중국어 원본](../../README.md)과 [영어판](README_EN.md)을 참조하세요.
>
> **미번역(2026-12-31):** 열여섯 번째 스타일 `fish`(大肥鱼 / Big Fat Fish) — 파란 테두리 캡슐 레일 안에 고래 꼬리와 물결 무늬, 솟아오르는 거품, 부드러운 광택이 들어가고, 손잡이는 흰 테두리와 파란 후광, 튀어 오르는 느낌표가 달린 오려낸 大肥鱼 인물 스티커로 바뀐 심해 테마 슬라이더이며, 약 0.42초 길게 누르거나(또는 Space / Enter) 누르고 있으면 실제 大肥鱼가 “붙잡히는” 애니메이션이 재생되고 놓아도 레벨이 바뀌지 않음 — 의 설명은 아직 이 페이지에 없습니다. 열여섯 번째 스타일은 `fish`였고, 현재는 17가지이며 단축키 순환은 `… → origami → fish → whale → fire`로 이어집니다. 내장된 소재(스티커, 붙잡힘 스트립, 느낌표, 고래 꼬리)의 출처와 권리는 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)에 있습니다. [중국어 원본](../../README.md)과 [영어판](README_EN.md)을 참조하세요.
>
> **미번역(2026-12-31):** 열일곱 번째 스타일 `whale`(小鲸鱼 / Little Whale) — 왼쪽에 정박한 고래와 거품, 오른쪽에 리본 꼬리지느러미와 물방울, 가운데에는 사용자 참고 이미지에서 가져온 물결과 네 갈래 별이 채워지는 캡슐 레일을 갖춘 장식 테두리 없는 320px 심해 카드. 레일 전체가 슬라이더여서 연속 드래그 중에는 미리보기만 하고 놓을 때 스냅해 한 번만 저장하며 키보드/초기화/기억/쓰기 실패 복구를 지원 — 의 설명은 아직 이 페이지에 없습니다. 자세한 내용은 [중국어 원본](../../README.md)과 [영어판](README_EN.md), 내장된 WebP 3종은 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)를 참고하세요.

<div align="center">

# dsh-effort-slider

> **DeepSeek Harness용 구성 가능한 추론 에포트 제어 기능** — `fire`, `claude`(Matrix), `ripple`, `codex`(Codex 글로우), `native` 다섯 가지 스타일을 선택하고 새로고침 뒤에도 유지하며, 서드파티 모델에도 실제 wire 수준 에포트 제어를 제공합니다.

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

공식 모델 메뉴 두 번째 줄의 **Effort** 행을 클릭해 플러그인 패널을 엽니다. DSH 설정에서 스타일을 고르고 OFF부터 MAX까지 드래그한 뒤 놓으면 지원되는 단계에 맞춰집니다. `fire`는 WebGL 불꽃, `claude`는 Matrix 슬라이더, `ripple`은 단계별 효과와 최고 단계 에너지 매트릭스, `codex`는 테마 대응 컴팩트 카드에 파란 막대와 흰 원형 손잡이를 갖추고 MAX에서 파랑에서 보라로 가는 그라데이션, 떠다니는 별, 보라색 글로우를 보여 주며 `native`는 DSH 기본 선택기를 사용합니다. 호스트는 사용자 지정 모델에 필요한 메타데이터와 wire 다이얼렉트도 보완할 수 있으며, `debugReport`로 선택적 진단을 확인할 수 있습니다.

[기능](#기능) · [호환성](#호환성) · [설치 / 제거](#설치--제거) · [빠른 시작](#빠른-시작) · [설정](#설정) · [권한과 데이터](#권한과-데이터) · [동작 방식](#동작-방식) · [문제 해결](#문제-해결) · [개발](#개발)

**데모 스크린샷** — 다섯 가지 Effort 슬라이더 스타일(모두 MAX):

| `fire` — WebGL 불꽃 | `claude` — Matrix 슬라이더 |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="fire 스타일: MAX의 WebGL 불꽃" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="claude 스타일: MAX의 Matrix 슬라이더" width="360"> |

| `ripple` — 코랄 매트릭스 | `native` — DSH 기본 메뉴 |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="ripple 스타일: MAX의 코랄 매트릭스" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="native 스타일: DSH 기본 Effort 메뉴" width="360"> |

| `codex` — Codex 글로우 |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="codex 스타일: MAX의 파랑에서 보라로 가는 그라데이션, 떠다니는 별과 보라색 글로우" width="360"> |

</div>

---

## 기능

| 기능 | 설명 |
| --- | --- |
| 🎚️ 무단 드래그 | 0–100을 연속으로 드래그하며 `reasoningEffort`를 실시간 기록（16ms 스로틀, 드래그 중 요청 적체 없음） |
| 🎯 손을 떼면 스냅 | 놓기/포커스 이탈/키보드 조작 종료 시 가장 가까운 단계로 스냅하고 확인 기록을 한 번 더 전송 |
| 🔥 WebGL 불꽃 꼬리 | 3패스 셰이더（점화 → 흐림 → 합성）. 불꽃 앞단은 스프링 감쇠로 썸을 따라감 |
| 🏁 OFF/MAX 눈금 | 첫/마지막 단계는 항상 `OFF` / `MAX`를 표시하고 중간 단계는 API가 반환한 이름 표시 |
| 🎨 단계 표시 | 단계 이름이 패널 헤더에 실시간 표시되며 단계에 따라 색/글로우가 변함. 패널을 닫은 후 메뉴 행과 모델 시트 트리거도 같은 색 유지（v0.2.3） |
| 🌐 범용 에포트 | `reasoning` 메타데이터가 없는 서드파티 모델에 범용 5단계 눈금을 자동 부여. pi-ai 모델은 와이어 수준 사전을 자동 보완, **핫 적용**（v0.2.0） |
| ✨ Codex 글로우 | 다섯 번째 스타일(`codex`): 테마 대응 컴팩트 카드, 파란 막대, 흰 원형 손잡이. MAX에서 파랑에서 보라로 가는 그라데이션, 떠다니는 별, 보라색 글로우가 나타납니다. 드래그는 미리 보기만 하며 놓거나 키보드로 확정해야 기록됩니다. 동작 줄이기에서는 정적인 MAX 그라데이션을 유지합니다 |

기록하는 것은 `reasoningEffort`뿐이며 모델 선택은 건드리지 않습니다. 다단 추론이 없는 모델은 「当前模型不提供多档推理等级」（다단 추론 단계 없음）을 표시합니다.

### 범용 에포트 프로비저닝（v0.2.0, v0.3.0에서 단순화）

**커스텀 서드파티 모델/프로바이더에서도 추론 에포트 제어가 와이어에서 실제로 작동합니다**:

- **와이어 수준 프로비저닝（호스트, pi-ai）**: `llm-pi-ai` 설정에서 `reasoningEfforts`가 없는 커스텀 모델에 사전과 `compat` 와이어 다이얼렉트를 자동 보완（**핫 적용, 재시작 불필요**）. pi-ai가 단계를 실제 와이어 필드（`reasoning_effort` / `thinking` / OpenRouter의 `reasoning.effort` 등）로 번역하고, **같은 선언을 모델의 `reasoning` 카탈로그 메타데이터로도 노출**합니다 — 손으로 선언한 모델에 공식 **Effort** 행이 나타나는 근거가 바로 이것입니다;
- **클라이언트 폴백 눈금**: 디렉터리가 reasoning 메타데이터를 반환하지 않아도 패널은 범용 5단계 눈금으로 열립니다;
- 사용자의 기존 선언（`reasoningEfforts: false` 또는 커스텀 사전）은 항상 존중되며 덮어쓰지 않습니다.

> **어댑터 래퍼가 사라진 이유.** v0.2.5까지 호스트 측은 각 어댑터의 `resolveModel`을 감싸 `reasoning` 메타데이터를 선언하지 않은 모델에 `universalReasoning`을 주입했습니다. DSH 0.1.5에서 `llm.adapters`가 공개 접근자 없는 비공개 필드가 되어 이 경로는 불가능해졌고 — 더 이상 필요하지도 않습니다. `reasoningEfforts`는 「요청 와이어」와 「모델 카탈로그」 양쪽 모두에 먹히는 유일한 선언이기 때문입니다. 모델 수준 `compat`는 라우트가 `api: openai-completions`를 선언한 경우에만 기록합니다. pi-ai는 「해당 모델 프로토콜이 읽을 수 없는 스위치」를 거부하기 때문입니다.

커스텀 엔드포인트에서 지원하는 와이어 다이얼렉트（`effort-slider.defaultDialect` 또는 `routes.<route>`로 설정）. 다이얼렉트가 단계를 번역하는 것은 `api: openai-completions` 라우트뿐이며, 네이티브 프로토콜은 pi-ai의 내장 매핑을 사용하므로 다이얼렉트 설정은 그 와이어에서 효과가 없습니다:

| 다이얼렉트 | 와이어 효과 |
| --- | --- |
| `effort`（기본） | OpenAI 스타일 `reasoning_effort: low/medium/high/max` |
| `deepseek` | `thinking:{type}` 토글 + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }`（OpenRouter 정규화） |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + 선택적 effort |
| `qwen` | `enable_thinking` 토글 |
| `string-thinking` / `ant-ling` | `thinking` / `reasoning.effort` 문자열 |

## 호환성

| 항목 | 값 |
| --- | --- |
| DSH 버전 | **`>=0.3.0-rc.1 <0.4.1-0`** (`engines.dsh` 일치): DSH `0.3.x`와 `0.4.0-rc.x`를 지원합니다. 실제 호스트 `0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`에서 전체 E2E를 통과했습니다. 개발 타입은 `0.4.0-rc.2`로 고정(공식 `ctx.shortcuts` 서비스 계약 검증 포함); Windows에서 격리된 실제 `dsh web` 프로필로 검증 |
| 미지원 | DSH ≤ `0.2.x`(DSH 0.2.x는 `v0.5.2`에 머무르세요), 미검증 `0.4.1-alpha.x` 및 `>=0.5.0` 프리릴리스. DSH는 `engines.dsh`를 `includePrerelease: true`로 평가하므로 `<0.4.1-0` 상한이 `0.4.1-alpha.x`를 제외합니다 |
| 설치 방식 | `dsh plugin --profile web add`（번들 패치 + 호스트/브라우저 더블 하프） |
| 의존 | `ctx.sessions`（`@deepseek-ai/dsh-api-session-controller`）와 `ctx.modelDirectories`（`@deepseek-ai/dsh-client-ui-model-selection`）. 호스트: `ctx.llm`, `ctx.settings`（`SettingsForms`） |
| 클라이언트 모듈 요청 | 플랫폼 기반（`react` / `react-dom/client` / `react/jsx-runtime`） 외 없음 — DSH import은 전부 타입 전용이며 번들 시 소거됨 |

## 설치 / 제거

> **v0.11.0 안내:** DSH `>=0.3.0-rc.1 <0.4.1-0`（DSH `0.3.x` 및 `0.4.0-rc.x` / `0.4.0`）과 호환됩니다. npm 패키지와 GitHub 설치는 동일한 `lib/` 빌드 산출물을 포함합니다（`dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0`，새 기능은 [중국어](../../README.md) / [영어](README_EN.md) 문서 참조）.

```sh
# 현재 사용 가능: GitHub에서 설치（lib/ 빌드 산출물이 커밋되어 있어 로컬 빌드 불필요）
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# 또는 로컬 빌드 후 체크아웃에서 설치
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> 설치 후 **DeepSeek Harness를 재시작**하고 웹 페이지에서 **Ctrl+F5**를 한 번 누르세요.
> `lib/` 산출물이 커밋되어 있어 GitHub 설치에는 로컬 빌드가 필요 없습니다.

**오래된 DSH에 고정된 버전에서 업그레이드하는 경우?** `~/.dsh/profiles/web/cordis.patch.yml`에서 `- id: ui-effort-slider` / `disabled: true` 행을 삭제하세요. 그렇지 않으면 새 빌드가 꺼진 상태로 유지됩니다.

| 작업 | 명령 |
| --- | --- |
| 업그레이드 | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider`（또는 add 재실행）, 이후 DSH 재시작 |
| 제거 | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`, `cordis.patch.yml`에 행이 있으면 함께 제거 |

## 빠른 시작

1. 플러그인을 설치하고 DSH를 재시작한 뒤 `Ctrl+F5`를 누릅니다.
2. 컴포저 위의 모델 메뉴（루트 메뉴 두 번째 행）→ **Effort** 클릭 → Effort 슬라이더 패널이 나타납니다.
3. 드래그로 단계를 고르고 손을 떼면 자동 스냅. 패널을 닫은 후에도 모델 메뉴의 단계 값이 단계 색을 유지합니다.
4. 사고 에포트가 없는 커스텀 모델은 패널이 범용 5단계로 열리고, pi-ai 모델은 호스트 측에서 와이어 사전을 자동 보완합니다（핫 적용）.

DevTools Console에 `[effort-slider] intercept row: ...`가 보이면 인터셉트 성공입니다.

## 설정

| 항목 | 내용 |
| --- | --- |
| 플러그인 옵션 | profile entry의 `enabled` / `defaultDialect` / `routes` / `debugReport`. DSH 0.2.1에서는 SettingsForms의 volatile 필드로 노출되고 리마운트 없이 반영. 폼이 없으면 profile patch 편집 |
| 기본값 | `enabled: true`, `defaultDialect: effort`, `debugReport: false` |
| 환경 변수 | 자체 변수 없음 — DSH의 `DSH_HOME` 해석을 따름 |
| 민감 항목 | 없음 — 키/토큰/자격 증명을 읽거나 저장하지 않음 |

```yaml
effort-slider:
  enabled: true          # 프로비저닝 마스터 스위치
  defaultDialect: effort # 전역 기본 와이어 다이얼렉트
  routes:
    my-gateway: deepseek # 라우트별 재정의
  debugReport: false     # 실행마다 호스트 로그에 프로비저닝 리포트（라우트/모델/다이얼렉트/기록-또-생략）+ 요청별 에포트 추적（llm/stream） 출력
```

## 권한과 데이터

| 범위 | 내용 |
| --- | --- |
| 파일（읽기） | 없음 — 사용자 파일을 읽거나 쓰지 않음（설정은 DSH settings 서비스 경유） |
| 네트워크 | 자체 요청 없음 — 패널은 브라우저 내 Model Controller 공유 디렉터리를 읽고 쓰며, 최종 `session.selectModel` 호출은 DSH 기존 연결을 태움 |
| 자격 증명 | 절대 읽지 않음 |
| 사용자 데이터 | 읽지 않음（대화 내용/메시지/프롬프트에 접근 없음. 공유 모델 디렉터리로 현재 세션의 provider/model/`reasoningEffort`만 다룸） |

## 동작 방식

| 측 | 파일 | 역할 |
| --- | --- | --- |
| 호스트 | `lib/index.js` | 범용 에포트 프로비저닝: pi-ai의 profile entry（`llm-pi-ai`）를 찾아 `settings.describe()`로 읽고 `settings.mutate`로 와이어 다이얼렉트를 보완（`buildProvisionOps`, 멱등, 사용자 선언 존중）. `llm/adapters-updated` / `settings/document-updated`를 구독. `debugReport: true`이면 실행마다 라우트/모델별 리포트（기록된 필드 또는 생략 사유, 다이얼렉트가 적용되지 않는 곳 표기）를 한 줄 카운트 대신 출력하고, 읽기 전용 `llm/stream` 패스스루로 각 모델 호출을 `[debug] request route=… model=… effort=…`로 추적 |
| 브라우저 | `lib/client.js` | 모델 메뉴의 Effort 행 클릭을 캡처 → Effort 패널 표시. `ctx.modelDirectories.directoryFor(sessionId)`로 읽고 `directory.select({ reasoningEffort })`로 기록. 패널이 닫힌 후엔 MutationObserver가 메뉴 행 단계 색을 지킴 |

> 브라우저 측은 공식 외부 플러그인 관례를 따릅니다: 클래식 스크립트 + `window.__ModuleLoader__.load` 팩토리. `react` / `react-dom/client` / `react/jsx-runtime`은 플랫폼 externals. `effort.module.css`는 lightningcss가 클래스명을 해싱해 인라인하고, 팩토리 실행 시 `<style data-plugin>`으로 주입합니다.

## 문제 해결

| 증상 | 해결 |
| --- | --- |
| 모델 메뉴에 Effort 행이 없음 | 모델이 reasoning 메타데이터를 선언하지 않았고 호스트 프로비저닝도 작동하지 않음 — DSH 재시작을 확인하고 플러그인 설정 페이지（그 profile entry 설정）에서 `enabled` 확인. `debugReport: true`로 설정해 호스트 로그에서 모델별 프로비저닝 리포트 확인 |
| 패널에 「当前模型不支持思考强度调节」표시 | 범용 폴백 미작동 — v0.2.0+로 업그레이드 후 재시작 |
| 플러그인이 아예 로드되지 않음（행이 `disabled: true`） | 이전 빌드가 `~/.dsh/profiles/web/cordis.patch.yml`에서 꺼져 있었음. 해당 행 삭제 후 재시작 |
| 드래그해도 효과 없음 | 대상 엔드포인트의 와이어 다이얼렉트가 맞는지 확인（다이얼렉트 표 참조 — 다이얼렉트는 `api: openai-completions` 라우트에서만 번역）하거나 해당 라우트에 `defaultDialect` 명시. `debugReport: true`로 설정하면 호스트 로그가 검증 가능한 체인 전체를 커버함: 모델별 리포트가 무엇이 기록되었는지（또는 생략된 이유）를 정확히 보여주고 다이얼렉트가 적용되지 않는 라우트를 표기하며, `[debug] request route=… model=… effort=…` 행이 각 호출이 실은 단계를 증명함. 남는 것은 pi-ai 내부의 와이어 번역뿐이며 이는 어떤 플러그인도 관측할 수 없음. 패널의 `?` 버튼이 이 체크리스트를 다시 보여줌 |
| 다른 스킨 플러그인과 충돌 | Effort 행을 인터셉트하는 스킨（dsh-ui-web 계열 aurora 등）이 함께 설치된 경우 그 인터셉트를 꺼서 이중 패널 방지 |
| 라이트 모드에서 기본 「Fire」 패널이 투명해지고 제목/눈금 색상이 사라지며 `?`/`×`가 브라우저 기본 버튼 모양이 되거나, 드래그 시 검은 트랙과 사라진 노브가 나타남 | v0.9.0에서 추가된 컴팩트 변형 공용 `--v-*` 규칙이 같은 `data-slider-style`을 가진 `fire`에도 적용된 문제입니다. 이 저장소 소스에서는 수정되었습니다: 공용 규칙을 `data-effort-visual-variant`로 한정해 `fire`는 원래의 어두운 보라 글로우 카드를 되찾고(밝은 호스트에서도 원래 디자인 유지), 다른 외형은 각자의 테마 표시를 유지합니다. 이 수정은 **v0.10.0**에 포함되어 있습니다. `@txc2768651338/dsh-effort-slider@0.10.0`으로 업데이트하고 호스트를 새로고침하거나 재시작하세요. 중국어 원본([README.md](../../README.md))도 참고하세요 |
| 재시작 후에도 버전이 옛날 | `file:` 설치는 스냅샷 복사본 — `github:`으로 설치하거나 add 재실행 후 재시작 |
| 로그는 어디에? | 호스트 오류: DSH 시작 로그（`debugReport: true`이면 프로비저닝 상세와 요청별 에포트 추적이 `effort-slider: [debug]` 행으로 출력）. 클라이언트 오류: 브라우저 DevTools（F12） Console（`[effort-slider]` 접두사） |

## 프로젝트 구조

```text
src/
  index.ts                  호스트 측: SettingsForms 이음세 경유 pi-ai 와이어 프로비저닝
  effort-core.ts             순수 로직: 다이얼렉트 → 와이어 매핑, 프로비저닝 패치 생성（단위 테스트됨）
  client/
    index.ts                브라우저 측: 모델 메뉴 Effort 행 인터셉트 + 패널 앵커 + 메뉴 행 색칠
    css-modules.d.ts
    effort/
      directory.ts          ctx.modelDirectories / ctx.sessions의 구조면（순수 타입, DSH 런타임 import 없음）
      EffortPanel.tsx       Effort 패널（단계/눈금/슬라이더/글로우）
      useWebglFire.ts       WebGL2 3패스 불꽃 루프（스프링 추종 + 유휴 절전）
      shaders.ts            버텍스/점화/흐림/합성 셰이더
      effortColors.ts       단계 → 색 매핑（패널과 메뉴 행이 공유）
      effort.module.css     패널 스타일（lightningcss 인라인 주입）
      codex-slider.tsx     Codex 글로우: 카드, 미리 보기, 커밋, 동작 줄이기
      codex.module.css     Codex 글로우: 그라데이션, 떠다니는 별, 보라색 글로우(lightningcss 인라인 주입)
cordis.patch.yml           번들 패치（ui-effort-slider 행 삽입）
lib/                       빌드 산출물（client.js에 소스맵 포함）
test/                      host.spec.mjs 호스트 단위 + host-apply.spec.mjs + client.smoke.mjs
```

## 개발

```sh
pnpm install
pnpm build       # tsdown → lib/index.js（호스트 측） + lib/client.js（브라우저 측）
pnpm typecheck   # tsc --noEmit（@deepseek-ai/* 0.4.0-rc.2）
pnpm test        # 패키지 이름, 재현 가능한 빌드, 순수 프로비저닝 로직
pnpm test:live   # 실제 DSH와 브라우저 (Chromium 설치 필요; Windows는 Edge 사용)
```

`test/` 4계층, 저렴한 순서:

| 파일 | 커버 범위 |
| --- | --- |
| `host.spec.mjs` | 순수 로직: 다이얼렉트 → 와이어 매핑, 프로비저닝 패치 생성, 멱등성 |
| `package-config.spec.mjs` | 실제 bundle YAML의 패키지 이름 검증 |
| `build-determinism.mjs` | 서로 다른 경로에서 빌드한 산출물을 바이트 단위로 비교 |
| `live-profile.spec.mjs` | `DSH_TEST_VERSION`으로 지정한 실제 DSH(기본 `0.4.0-rc.2`)에 npm 패키지를 설치하고 실제 마우스/키보드 조작, 저장, 실시간 설정 변경 검증 |

CI는 typecheck, 단위 테스트, 빌드 신선도 게이트, 실제 DSH 검증 작업을 실행합니다(매트릭스: DSH `0.3.0-rc.1`, `0.3.0-rc.3`, `0.4.0-rc.2`). 실행 환경, profile, 스크린샷은 `output/`에 저장하며 모델 생성 요청은 보내지 않습니다. 기존 테스트 더블은 릴리스 검증에서 제외합니다.

**기여.** Fork → 수정 → `pnpm build` → `pnpm test` 실행 → `main`으로 PR. 사소한 수정（문서, 테스트）은 사전 협의 없이 환영합니다. 이슈에는 DSH 버전과 구체적 오류를 첨부하세요.

## 라이선스와 보안

**라이선스**: BSD-3-Clause — [LICENSE](../../LICENSE) 참조.
UI 구현은 커뮤니티 dsh-ui-web 프로젝트의 aurora 스킨（BSD-3-Clause）을 참고했으며, 전체 상위 고지와 라이선스 전문은
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)에 있습니다.

Codex 글로우 외관은 [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style)(MIT)도 참고합니다. 전체 고지는 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)를 참조하세요.

**보안**: 이 플러그인은 자격 증명을 읽지 않고 네트워크로 데이터를 보내지 않습니다（로컬 DSH와만 통신）. 보안 문제는 GitHub Security 탭의 **Report a vulnerability**로 비공개 보고해 주세요. 익스플로잇 세부사항을 공개 이슈에 올리지 마세요.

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
