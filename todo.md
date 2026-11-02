# Podo v2 Todo

기준 문서: `plan.md`
작성일: 2026-06-11

## 진행 규칙

- [x] 각 작업은 완료 기준을 만족할 때만 체크한다.
- [x] 스펙 변경은 반드시 schema, sample JSON, validation test를 함께 수정한다.
- [x] 생성물 변경은 source JSON에서 다시 빌드 가능한 상태여야 한다.
- [x] 설치 프로젝트용 기능은 `.podo` 경로 밖의 파일을 임의로 덮어쓰지 않는다.
- [x] 사용자 프로젝트에 쓰기 작업을 하는 CLI/MCP 기능은 dry-run과 diff 확인을 먼저 제공한다.

## Phase 0: 저장소 기반 작업

- [x] pnpm workspace 기반 모노레포 초기화
  - 완료 기준: `pnpm-workspace.yaml`이 있고 `packages/*`, `examples/*`가 workspace로 인식된다.
- [x] root `package.json` 생성
  - 완료 기준: `type: module`, 공통 scripts, package manager, repository, license가 정의된다.
- [x] TypeScript 공통 설정 생성
  - 완료 기준: root `tsconfig.base.json`과 패키지별 `tsconfig.json`이 연결된다.
- [x] lint/format/test 기본 도구 결정 및 설정
  - 완료 기준: `pnpm lint`, `pnpm typecheck`, `pnpm test` 명령이 존재한다.
- [x] Changesets 초기화
  - 완료 기준: `.changeset/config.json`이 생성되고 version/publish 흐름이 문서화된다.
- [x] main 브랜치 배포 구조 분석 결과 반영
  - 완료 기준: npm `exports`, `files`, `bin`, `prepublishOnly` 설계 초안이 root 또는 docs에 반영된다.
- [x] 패키지 네이밍 최종 결정
  - 완료 기준: `@podoui/*` scoped package와 단일 `podo-ui` subpath export 중 1차 배포 전략이 확정된다.

## Phase 1: 스펙 고정

### Token Schema

- [x] DTCG 기반 token JSON schema 작성
  - 완료 기준: `$type`, `$value`, `$description`, `$extensions`, alias reference를 검증한다.
- [x] Podo 전용 token extension 정의
  - 완료 기준: `$extensions.podo.themeable`, `roles`, `scope`, `deprecated`, `migration` 필드가 타입화된다.
- [x] token category 구조 정의
  - 완료 기준: `primitive`, `semantic`, `component`, `theme` 계층이 문서화되고 샘플이 있다.
- [x] typography composite token 모델 정의
  - 완료 기준: fontFamily, fontSize, lineHeight, weight, letterSpacing, paragraphSpacing를 검증한다.
- [x] spacing/radius/shadow/motion token 모델 정의
  - 완료 기준: 단위, scale, alias, theme override가 검증된다.
- [x] color token 모델 정의
  - 완료 기준: hex, alpha, semantic alias, light/dark override가 검증된다.

### Component Schema

- [x] component JSON schema 작성
  - 완료 기준: id, name, category, status, anatomy, slots, props, states, tokens, targets를 검증한다.
- [x] props type system 정의
  - 완료 기준: boolean, string, number, enum, union, object, event handler 타입을 표현한다.
- [x] slot model 정의
  - 완료 기준: default slot, named slot, required slot, repeated slot, fallback을 표현한다.
- [x] variant/state model 정의
  - 완료 기준: variant 조합, state별 token binding, disabled/loading/focusVisible 상태를 표현한다.
- [x] anatomy model 정의
  - 완료 기준: root, label, icon, helper 등 part 이름과 target별 매핑을 표현한다.
- [x] target support model 정의
  - 완료 기준: web/react/hono/native 지원 여부와 제한 사항을 스펙에 표현한다.
- [x] accessibility spec model 정의
  - 완료 기준: role, aria, keyboard interaction, focus management 요구사항을 표현한다.

### Icon Schema

- [x] icon manifest schema 작성
  - 완료 기준: fontFamily, icons, codepoint, source, tags, groups를 검증한다.
- [x] icon group schema 작성
  - 완료 기준: 그룹 추가/삭제/정렬과 아이콘 중복 포함 규칙을 검증한다.
- [x] stable codepoint lock schema 작성
  - 완료 기준: 기존 아이콘의 codepoint가 의도 없이 바뀌지 않도록 lock 파일을 검증한다.

### .podo Schema

- [x] `.podo/config.json` schema 작성
  - 완료 기준: environment, darkMode, themes, build target, outDir를 검증한다.
- [x] `.podo/lock.json` schema 작성
  - 완료 기준: package version, schema version, migration state, generated hash를 검증한다.
- [x] `.podo` override merge 규칙 정의
  - 완료 기준: package default와 project override의 우선순위가 테스트된다.

### 샘플 스펙

- [x] Button 샘플 component spec 작성
  - 완료 기준: props, slots, variants, states, tokens, examples가 포함된다.
- [x] Input 샘플 component spec 작성
  - 완료 기준: value, invalid, disabled, helper/error 상태가 포함된다.
- [x] Field 샘플 component spec 작성
  - 완료 기준: label, description, error, required, control slot이 포함된다.
- [x] Typography 샘플 token spec 작성
  - 완료 기준: landing/dashboard h1/body 값 차이가 표현된다.
- [x] Color 샘플 token spec 작성
  - 완료 기준: light/dark semantic color가 표현된다.
- [x] Icon group 샘플 spec 작성
  - 완료 기준: navigation/editor 그룹과 codepoint lock이 표현된다.

### Validation

- [x] `@podoui/spec` 패키지 생성
  - 완료 기준: schema, zod parser, TypeScript type export가 포함된다.
- [x] schema validation test 작성
  - 완료 기준: valid sample은 통과하고 invalid sample은 명확한 에러를 낸다.
- [x] reference validation 구현
  - 완료 기준: 존재하지 않는 token alias, circular reference, broken component token binding을 검출한다.
- [x] schema versioning 정책 작성
  - 완료 기준: breaking/non-breaking schema change 기준이 문서화된다.

## Phase 2: 토큰과 아이콘 빌드

### Token Resolver

- [x] `@podoui/tokens` 패키지 생성
  - 완료 기준: token load, merge, resolve API가 export된다.
- [x] token file loader 구현
  - 완료 기준: package default와 `.podo/tokens`를 함께 로드한다.
- [x] alias resolver 구현
  - 완료 기준: `{color.primary}` 형태 참조와 JSON Pointer 참조를 해석한다.
- [x] theme resolver 구현
  - 완료 기준: landing/dashboard/custom, light/dark 조합의 resolved token set을 만든다.
- [x] component token resolver 구현
  - 완료 기준: component token이 primitive/semantic token을 참조해 최종 값으로 풀린다.
- [x] token validation CLI API 구현
  - 완료 기준: 중복 이름, 잘못된 단위, circular alias를 에러로 표시한다.

### Token Outputs

- [x] CSS variables 생성기 구현
  - 완료 기준: theme별 `[data-podo-theme]`, `[data-color-scheme]` CSS가 생성된다.
- [x] TypeScript token object 생성기 구현
  - 완료 기준: ESM import 가능한 typed token object가 생성된다.
- [x] React Native token object 생성기 구현
  - 완료 기준: RN에서 사용할 number/string 값이 단위 변환되어 생성된다.
- [x] token JSON bundle 생성기 구현
  - 완료 기준: MCP가 읽는 resolved JSON bundle이 생성된다.
- [x] sourcemap 또는 origin metadata 생성
  - 완료 기준: resolved 값이 어느 원본 파일/토큰에서 왔는지 추적된다.

### Legacy Grid Compatibility

- [x] 기존 grid 시스템 호환 산출물 구현
  - 완료 기준: v1 `scss/layout/grid.scss`의 `.grid`, `.grid-fix-{2..6}`, `.w-*`, `.w-full`, `.w-{n}_{d}`, `.w-{n}px` 동작과 12/6/4 컬럼 규칙을 유지하는 CSS/SCSS 산출물이 생성된다.
- [x] grid 호환성 테스트 작성
  - 완료 기준: 기존 grid 클래스와 PC/tablet/mobile column/gap/padding 규칙이 snapshot으로 고정된다.

### Icon Build

- [x] `@podoui/icons` 패키지 생성
  - 완료 기준: icon manifest parser와 build API가 export된다.
- [x] SVG source 규칙 정의
  - 완료 기준: viewBox, currentColor, width/height 제거 규칙이 문서화된다.
- [x] SVG optimizer 도입
  - 완료 기준: 빌드 전에 SVG가 일관된 형태로 정리된다.
- [x] SVG to WOFF 빌드 구현
  - 완료 기준: `PodoIcons.woff`와 CSS font-face가 생성된다.
- [x] WOFF2 산출 여부 결정 및 구현
  - 완료 기준: 웹 성능을 위한 `woff2` 생성 여부가 결정되고 빌드에 반영된다.
- [x] icon class CSS 생성
  - 완료 기준: `.podo-icon-chevron-left::before` 또는 동등한 클래스가 생성된다.
- [x] TypeScript icon name union 생성
  - 완료 기준: React/Web 컴포넌트에서 icon name 자동완성이 된다.
- [x] React Native icon 산출물 생성
  - 완료 기준: RN용 glyph map 또는 SVG component 산출물이 생성된다.
- [x] icon group build 구현
  - 완료 기준: 특정 그룹만 포함한 subset font를 만들 수 있다.
- [x] codepoint lock 검증 구현
  - 완료 기준: 기존 아이콘 codepoint 변경 시 빌드가 실패한다.

### Build 검증

- [x] landing/dashboard light/dark 토큰 빌드 테스트
  - 완료 기준: 네 조합의 CSS/TS/RN 출력 snapshot이 생성된다.
- [x] icon font snapshot 테스트
  - 완료 기준: manifest, CSS, font metadata가 안정적으로 생성된다.
- [x] 빌드 성능 기준 설정
  - 완료 기준: token/icon build 최대 실행 시간이 문서화된다.

## Phase 3: 컴포넌트 코드 생성 MVP

### 공통 Core

- [x] `@podoui/core` 패키지 생성
  - 완료 기준: 공통 state, interaction, a11y helper를 export한다.
- [x] component registry 구현
  - 완료 기준: component spec을 이름/category/target으로 조회할 수 있다.
- [x] renderer contract 정의
  - 완료 기준: web/react/hono/native renderer가 구현해야 할 인터페이스가 문서화된다.
- [x] accessibility helper 구현
  - 완료 기준: id 연결, aria-describedby, focusVisible, keyboard handler를 재사용한다.
- [x] state machine 또는 behavior module 패턴 확정
  - 완료 기준: 기능성 컴포넌트가 behavior와 renderer를 분리한다.

### Web Components

- [x] `@podoui/web` 패키지 생성
  - 완료 기준: Custom Element 등록 API와 CSS import가 제공된다.
- [x] Web Component 기반 기술 확정
  - 완료 기준: Lit 사용 여부와 직접 Custom Element 구현 범위가 문서화된다.
- [x] Button web renderer 구현
  - 완료 기준: slots, variants, states, CSS variables가 동작한다.
- [x] Input web renderer 구현
  - 완료 기준: value, disabled, invalid, focus 상태가 동작한다.
- [x] Field web renderer 구현
  - 완료 기준: label/helper/error/control slot과 aria 연결이 동작한다.
- [x] Icon web renderer 구현
  - 완료 기준: icon font와 group subset을 사용할 수 있다.
- [x] Typography web renderer 구현
  - 완료 기준: theme별 typography token이 적용된다.
- [x] Web Component visual tests 작성
  - 완료 기준: 기본/variant/theme/dark mode 스냅샷이 있다.

### React

- [x] `@podoui/react` 패키지 생성
  - 완료 기준: React entry와 typed component exports가 제공된다.
- [x] React 구현 전략 확정
  - 완료 기준: Web Component wrapper와 native React renderer 중 MVP 전략이 결정된다.
- [x] Button React renderer 구현
  - 완료 기준: typed props, ref, event handler, icon slots가 동작한다.
- [x] Input React renderer 구현
  - 완료 기준: controlled/uncontrolled value와 a11y 연결이 동작한다.
- [x] Field React renderer 구현
  - 완료 기준: children control과 error/helper UI가 동작한다.
- [x] React hooks 또는 provider 구현
  - 완료 기준: theme provider와 color scheme 전환 API가 제공된다.
- [x] React tests 작성
  - 완료 기준: Testing Library 기반 interaction 테스트가 통과한다.

### Hono TSX

- [x] `@podoui/hono` 패키지 생성
  - 완료 기준: Hono JSX에서 import 가능한 TSX 컴포넌트를 제공한다.
- [x] Hono renderer 범위 확정
  - 완료 기준: SSR/정적 컴포넌트와 interactive 컴포넌트의 경계가 문서화된다.
- [x] Button Hono renderer 구현
  - 완료 기준: class/style/token이 SSR HTML로 출력된다.
- [x] Input Hono renderer 구현
  - 완료 기준: form attribute와 a11y 속성이 SSR HTML에 반영된다.
- [x] Field Hono renderer 구현
  - 완료 기준: label/helper/error 연결이 SSR HTML에 반영된다.
- [x] Hono critical CSS helper 구현
  - 완료 기준: 초기 theme CSS와 dark mode script 삽입 방식이 제공된다.
- [x] Hono examples 작성
  - 완료 기준: Hono 앱에서 `c.render` 또는 JSX 응답으로 동작한다.

### React Native

- [x] `@podoui/native` 패키지 생성
  - 완료 기준: RN entry와 typed component exports가 제공된다.
- [x] RN token adapter 구현
  - 완료 기준: px/rem 등 웹 단위가 RN number/string으로 변환된다.
- [x] RN theme provider 구현
  - 완료 기준: landing/dashboard, light/dark 전환이 가능하다.
- [x] Button native renderer 구현
  - 완료 기준: Pressable 기반 variants/states가 동작한다.
- [x] Input native renderer 구현
  - 완료 기준: TextInput 기반 value/error/disabled가 동작한다.
- [x] Field native renderer 구현
  - 완료 기준: label/helper/error와 accessibilityLabel 연결이 동작한다.
- [x] Icon native renderer 구현
  - 완료 기준: SVG 또는 glyph map 방식으로 아이콘이 표시된다.
- [x] RN example app 작성
  - 완료 기준: Expo 또는 RN 샘플에서 기본 컴포넌트가 렌더링된다.

### Codegen

- [x] `@podoui/codegen` 또는 내부 codegen 모듈 생성
  - 완료 기준: component spec에서 target별 파일을 생성할 수 있다.
- [x] codegen template 구조 작성
  - 완료 기준: renderer별 template와 shared helper가 분리된다.
- [x] generated file header 정책 작성
  - 완료 기준: 생성 파일임을 표시하고 수동 수정 금지 안내가 들어간다.
- [x] codegen idempotency 테스트 작성
  - 완료 기준: 같은 입력으로 두 번 빌드해도 diff가 없다.

## Phase 4: CLI와 `.podo`

### CLI Foundation

- [x] `@podoui/cli` 패키지 생성
  - 완료 기준: `podo` bin이 로컬에서 실행된다.
- [x] CLI command router 구현
  - 완료 기준: `init`, `build`, `validate`, `update`, `migrate`, `mcp` 명령이 등록된다.
- [x] project root 탐색 구현
  - 완료 기준: package.json 또는 git root 기준으로 설치 프로젝트 루트를 찾는다.
- [x] config loader 구현
  - 완료 기준: `.podo/config.json`이 없을 때 명확한 안내를 출력한다.
- [x] CLI logging/error format 정의
  - 완료 기준: validation error, warning, next action이 읽기 쉽게 출력된다.

### Init

- [x] `podo init` 인터랙티브 wizard 구현
  - 완료 기준: environment, theme, dark mode, outDir를 설정한다.
- [x] non-interactive init 옵션 구현
  - 완료 기준: CI나 템플릿에서 `podo init --target react --theme dashboard`가 동작한다.
- [x] `.podo` 디렉토리 생성 구현
  - 완료 기준: config, lock, tokens, themes, components, icons, generated, cache 구조를 만든다.
- [x] framework 감지 구현
  - 완료 기준: React, Hono, React Native 프로젝트를 package.json 기반으로 추정한다.
- [x] framework별 bootstrap 파일 생성
  - 완료 기준: React provider, Hono CSS helper, RN provider 연결 예시를 만든다.

### Build

- [x] `podo build` 구현
  - 완료 기준: config target에 맞춰 token/icon/component build를 실행한다.
- [x] target별 build 옵션 구현
  - 완료 기준: `--target web|react|hono|native`가 동작한다.
- [x] outDir 쓰기 정책 구현
  - 완료 기준: `.podo/generated`와 프로젝트 지정 outDir 중 선택 가능하다.
- [x] build dry-run 구현
  - 완료 기준: 생성/수정/삭제될 파일 목록을 실제 쓰기 전에 볼 수 있다.
- [x] build cache 구현
  - 완료 기준: 입력 hash가 같으면 불필요한 재생성을 건너뛴다.

### Validate

- [x] `podo validate` 구현
  - 완료 기준: `.podo` config, tokens, themes, components, icons를 모두 검증한다.
- [x] validation report 파일 출력 옵션 구현
  - 완료 기준: JSON report를 CI에서 사용할 수 있다.
- [x] schema mismatch 감지 구현
  - 완료 기준: lock schema version이 현재 패키지와 다르면 migrate 안내를 한다.

## Phase 6: MCP

### MCP Server

- [x] `@podoui/mcp` 패키지 생성
  - 완료 기준: MCP stdio server가 실행된다.
- [x] `podo mcp` CLI 연결
  - 완료 기준: `npx podo mcp` 또는 동등한 명령으로 서버가 시작된다.
- [x] MCP data loader 구현
  - 완료 기준: package default와 설치 프로젝트 `.podo` 정보를 함께 읽는다.
- [x] MCP tool registration 구조 구현
  - 완료 기준: 도구별 파일이 분리되고 테스트 가능하다.

### Read Tools

- [x] `get_system_overview` 구현
  - 완료 기준: version, targets, themes, components, config summary를 반환한다.
- [x] `search_tokens` 구현
  - 완료 기준: 이름, 역할, 타입, 값으로 토큰을 검색한다.
- [x] `get_token` 구현
  - 완료 기준: 원본 값, resolved 값, theme별 값, origin metadata를 반환한다.
- [x] `search_components` 구현
  - 완료 기준: name, category, slot, prop, target으로 검색한다.
- [x] `get_component_spec` 구현
  - 완료 기준: 특정 컴포넌트의 JSON 스펙을 반환한다.
- [x] `get_component_example` 구현
  - 완료 기준: web/react/hono/native별 사용 예시를 반환한다.
- [x] `validate_podo_project` 구현
  - 완료 기준: `.podo` 검증 결과를 MCP 응답으로 반환한다.
- [x] `explain_migration` 구현
  - 완료 기준: update 시 변경점과 충돌 가능성을 설명한다.

### Write/Suggest Tools

- [x] `suggest_component_spec` 구현
  - 완료 기준: 사용자 요구를 기반으로 component spec 초안을 반환하되 파일은 쓰지 않는다.
- [x] write tool 정책 작성
  - 완료 기준: `write_*` 도구는 dry-run, 경로 제한, validation을 반드시 거친다.
- [x] MCP 보안 가이드 작성
  - 완료 기준: Claude Code/Codex 등록 방법과 안전한 사용 범위를 문서화한다.

### AI 사용성

- [x] Claude Code 등록 문서 작성
  - 완료 기준: `claude mcp add podo -- npx podo mcp` 흐름이 검증된다.
- [x] Codex 사용 문서 작성
  - 완료 기준: MCP 또는 JSON fallback 경로가 문서화된다.
- [x] AI prompt examples 작성
  - 완료 기준: 컴포넌트 생성, 토큰 조회, migration 설명 예시가 있다.

## Phase 7: 업데이트와 마이그레이션

- [x] migration manifest schema 작성
  - 완료 기준: from/to version, operations, risk level, notes를 검증한다.
- [x] JSON Patch 기반 migration runner 구현
  - 완료 기준: renameToken, moveComponentProp, removeDeprecatedToken 등 기본 op가 동작한다.
- [x] `podo update --dry-run` 구현
  - 완료 기준: 새 버전과 현재 `.podo` 차이를 쓰기 없이 보고한다.
- [x] conflict detector 구현
  - 완료 기준: 사용자 override와 새 기본 스펙 변경이 충돌하면 명확히 표시한다.
- [x] lockfile update 구현
  - 완료 기준: migration 성공 후 `.podo/lock.json`이 갱신된다.
- [x] rollback 전략 문서화
  - 완료 기준: migration 전 backup 또는 git diff 기반 복구 방법이 안내된다.

## Phase 9: 예제와 문서

- [x] web example 작성
  - 완료 기준: Custom Elements와 icon font, theme switching이 보인다.
- [x] React example 작성
  - 완료 기준: Provider, Button/Input/Field, dark mode가 보인다.
- [x] Hono example 작성
  - 완료 기준: SSR HTML, critical CSS, form example이 보인다.
- [x] React Native example 작성
  - 완료 기준: theme provider와 기본 컴포넌트가 보인다.
- [x] 설치 가이드 작성
  - 완료 기준: npm install, `podo init`, `podo build`, framework 연결이 설명된다.
- [x] 토큰 작성 가이드 작성
  - 완료 기준: DTCG 형식, alias, theme override, naming rule이 설명된다.
- [x] 컴포넌트 스펙 작성 가이드 작성
  - 완료 기준: props, slots, variants, states, a11y, target support 작성법이 설명된다.
- [x] 아이콘 가이드 작성
  - 완료 기준: SVG 준비, group, codepoint lock, woff build 사용법이 설명된다.
- [x] 업데이트/마이그레이션 가이드 작성
  - 완료 기준: `podo update`, dry-run, conflict 처리 방법이 설명된다.
- [x] MCP 사용 가이드 작성
  - 완료 기준: Claude Code/Codex에서 사용할 수 있는 도구와 예시가 설명된다.

## Phase 10: 테스트와 품질 기준

- [x] unit test 기준 수립
  - 완료 기준: schema, resolver, codegen, CLI 핵심 로직에 테스트가 있다.
- [x] visual regression test 기준 수립
  - 완료 기준: web/react 컴포넌트의 theme/variant snapshot이 있다.
- [x] accessibility test 기준 수립
  - 완료 기준: 기본 컴포넌트에 role/aria/keyboard interaction 테스트가 있다.
- [x] build output snapshot 기준 수립
  - 완료 기준: token/icon/component 산출물이 snapshot으로 검증된다.
- [x] cross-target parity test 작성
  - 완료 기준: 같은 spec이 web/react/hono/native에서 의미상 같은 props와 token을 사용한다.
- [x] CLI e2e test 작성
  - 완료 기준: temp project에서 `podo init/build/validate/update`가 실행된다.
- [x] MCP integration test 작성
  - 완료 기준: MCP tools가 sample `.podo` 프로젝트에서 올바른 응답을 반환한다.
- [x] package size budget 설정
  - 완료 기준: web/react/native/cli/mcp 패키지의 목표 크기가 문서화된다.
- [x] performance budget 설정
  - 완료 기준: token build, component build 목표 시간이 문서화된다.

## Phase 11: 문서 사이트 (Docs Site)

기준: shadcn/ui 스타일 문서 사이트. `@podoui/react`를 그대로 렌더링하는 라이브 프리뷰. 정적(Vite) 빌드.

- [x] `@podoui/docs` 패키지 뼈대
  - 완료 기준: `packages/docs`가 pnpm workspace로 인식되고 `@podoui/react`를 workspace 의존성으로 import한다.
  - 완료 기준: Vite + React로 dev 서버 실행과 정적 `dist` 빌드가 된다.
  - 완료 기준: 헤더, 사이드바 내비게이션, 콘텐츠 레이아웃, 컴포넌트별 라우팅 틀이 있어 컴포넌트 추가가 라우트/사이드바 항목 추가만으로 가능하다.
- [x] Button 문서 페이지
  - 완료 기준: 현재 `@podoui/react`의 Button을 실제로 렌더링하는 라이브 프리뷰가 있다(hover/disabled 동작).
  - 완료 기준: react/web/hono/native 4타깃 코드 스니펫을 탭으로 보여준다. react/web은 `button.component.json`의 examples와, hono/native는 각 렌더러 사용법과 일치한다.
  - 완료 기준: 현재 Figma·JSON 스펙의 theme 8종(solid/outline × primary/assistive/white/danger) × size(xs/sm/md/lg)와 normal/hover/pressed/disabled 상태를 보여주는 쇼케이스가 있다.
  - 완료 기준: theme/size/prefix/suffix/disabled/fill/onPress/onClick을 담은 props 테이블이 있고, 값이 `button.component.json`과 일치한다.
- [x] v2 소개 페이지와 기여자 메타데이터
  - 완료 기준: 첫 접속과 GNB 로고 클릭이 `#/` 소개 페이지를 열고, 문서 라우트의 사이드바 동작을 유지한다.
  - 완료 기준: v1 소개 페이지의 흐름을 참고해 JSON 스펙·멀티 런타임·Figma/CLI 연동을 설명하며 데스크톱/모바일과 light/dark에 대응한다.
  - 완료 기준: 기여자 5명이 소개 페이지 하단과 루트 `README.md`, 공개 npm 패키지 및 Figma 플러그인 메타데이터에 같은 이름·역할·이메일로 기록되고 자동 정합성 검사가 있다.
  - 완료 기준: Figma Community의 Additional contributors 수동 등록 절차와 자동 배포 불가 사유가 운영 문서에 명시된다.
  - 완료 기준: 소개 라우팅 테스트, docs 프로덕션 빌드, Figma 플러그인 검증이 통과한다.
- [x] 문서 코드 예제 프레임워크 전환 개선
  - 완료 기준: 모든 프레임워크 탭에서 줄 번호 열이 안정적으로 정렬되고 긴 코드의 가로 스크롤 중에도 번호가 유지된다.
  - 완료 기준: Hono CSR(React island)과 Hono SSR(`podo-ui/hono`) 예제를 가능한 컴포넌트에서 별도 탭으로 제공한다.
  - 완료 기준: 소개 페이지의 지원 환경 설명에서 Web Components를 제외한다.
  - 완료 기준: 탭 전환 테스트, docs 프로덕션 빌드, 브라우저 시각 검증이 통과한다.
- [x] 간격·그리드·아이콘 Foundation 문서와 Editor 테마 보정
  - 완료 기준: JSON spacing token과 v1 호환 간격을 시각 예제 및 CSS 변수 표로 제공한다.
  - 완료 기준: 12/6/4 반응형 grid, breakpoint, span 및 호환 class 범위를 실제 grid 예제로 제공한다.
  - 완료 기준: Editor 툴바가 light/dark scheme에서 올바른 elevation token을 사용한다.
  - 완료 기준: 기본 JSON manifest의 전체 아이콘이 생성 산출물 기반 갤러리에 빠짐없이 표시된다.
  - 완료 기준: 문서 라우팅 테스트, 전체 품질 검사, light/dark 브라우저 시각 검증이 통과한다.
- [x] 최신 Figma 원본 기반 Foundation 전체 세트 정합화
  - 완료 기준: 다운로드된 `PODO Design System.fig`의 `spacing/0`~`spacing/18` 변수 전체를 JSON 원본과 문서에 반영한다.
  - 완료 기준: 비어 있지 않은 Figma 아이콘 컴포넌트 138개를 모두 생성하고, 기존 런타임 호환 아이콘을 유지한 전체 갤러리를 제공한다.
  - 완료 기준: Spacing·Grid·Icon 설명이 v2 JSON 토큰, 12/6/4 호환 그리드, 공개 Icon 크기 API와 충돌하지 않는다.
  - 완료 기준: 문서 라우팅 테스트, 전체 품질 검사, 브라우저 시각 검증 및 Codex strict review가 통과한다.
- [x] Hono 기반 문서 clean URL과 페이지 전환 스크롤 복원
  - 완료 기준: 문서 내부 링크와 직접 접속 주소가 `#/…` 대신 `/…` 경로를 사용하며 기존 해시 주소는 clean URL로 자동 교체된다.
  - 완료 기준: 내부 페이지 전환과 브라우저 앞/뒤 이동 시 새 문서의 최상단으로 이동한다.
  - 완료 기준: Cloudflare Worker의 Hono 진입점이 정적 자산을 제공하고 확장자 없는 문서 경로를 SPA 셸로 폴백해 직접 접속·새로고침을 지원한다.
  - 완료 기준: React, Next.js, Hono CSR/SSR, React Native별 프로젝트 전체 테마 적용과 의미 기반 색상 토큰 사용 예제를 제공하고 필요한 공개 API를 검증한다.
  - 완료 기준: 라우팅·Worker 테스트, 전체 품질 검사, 브라우저 검증 및 Codex strict review가 통과한다.

## Phase 12: Figma 가져오기 (plugin → CLI 원스텝)

기준: `plan.md` 18장. 플러그인 export(podo-clone JSON)를 localhost 브리지로 CLI에 전송해 `.podo`에 반영한다.

- [x] podo-clone schema를 `@podoui/spec`에 추가
  - 완료 기준: `figma-plugin/src/schema.ts`의 PodoExport 형식이 CLI 쪽에서 Zod로 검증된다.
  - 완료 기준: 커밋된 축소 export 픽스처(`packages/spec/samples/podo-clone.sample.json`)가 valid sample로 상시 통과하고, 로컬 전용(gitignored) `figma-plugin/snapshot.json`은 존재할 때만 추가 검증한다(fresh clone 재현성 유지).
- [x] 플러그인 "프로젝트로 보내기" 구현
  - 완료 기준: `manifest.json` `networkAccess.allowedDomains`에 localhost가 추가되고, UI 버튼이 기존 export 결과를 `POST http://127.0.0.1:<port>/import`로 전송한다. 포트는 UI에서 변경 가능하다.
  - 완료 기준: 전송 성공/실패(CLI 미대기 포함)가 플러그인 UI에 표시된다.
- [x] CLI 로컬 수신 서버 구현
  - 완료 기준: Node 내장 `http`만 사용, 127.0.0.1 바인딩, CORS(`*`)와 OPTIONS preflight(PNA 포함) 처리, 유효 요청 1건 처리 후 종료한다. `Origin`이 존재하면서 `null`이 아닌 요청은 403으로 거부하고, 거부/불합격 요청은 세션을 끊지 않고 계속 대기한다.
  - 완료 기준: 기본 포트 4141 점유 시 순차 fallback하고 실제 대기 포트를 안내 메시지로 출력한다.
  - 완료 기준: 수신 payload가 schema 검증을 통과하지 못하면 쓰기 없이 명확한 에러를 출력한다.
- [x] podo-clone → spec 변환기 구현
  - 완료 기준: 변수 컬렉션·모드가 token document(theme/color-scheme override 포함)로 변환된다.
  - 완료 기준: 텍스트·이펙트 스타일이 typography/shadow 토큰으로 변환된다.
  - 완료 기준: 컴포넌트(variant 속성, boundVariables)가 component spec 초안과 token binding으로 변환된다.
  - 완료 기준: 매핑 불가 항목이 실패가 아닌 warning 목록으로 리포트된다.
  - 완료 기준: 커밋된 `podo-clone.sample.json` 픽스처 기반 변환 테스트가 있고 idempotent하다(로컬 `snapshot.json`이 있으면 전체 변환도 추가 검증).
- [x] `.podo` 쓰기 플로우 연결
  - 완료 기준: 변환 결과가 `.podo/tokens/`, `.podo/themes/`, `.podo/components/local/`에만 쓰이고, dry-run diff 승인 후에만 실제 쓰기가 일어난다. 네트워크 수신 payload는 `--yes`와 무관하게 항상 대화식 확인을 요구한다(`--yes` 무인 적용은 `--file` 전용).
  - 완료 기준: 기존 `.podo` 오버라이드와의 충돌이 diff에 표시된다.
- [x] `podo import` 명령 등록
  - 완료 기준: `podo import`(대기 모드)와 `podo import --file <path>`(export JSON 직접 지정, 비대화식)가 동작한다.
- [x] `podoui` wrapper 패키지 생성
  - 완료 기준: npm 이름 `podoui` 확보가 확인되고, bin `podoui` 실행 시 인터랙티브 메뉴(가져오기/init/build)가 뜨며 가져오기가 `podo import`와 동일 코드 경로를 탄다.
- [x] e2e 테스트
  - 완료 기준: temp project에서 수신 서버에 픽스처 JSON을 POST하면 dry-run 리포트가 생성되고, 승인 시 `.podo`에 결과가 쓰인다.

## 릴리스 준비 체크리스트

- [x] 모든 package `exports` 검증
- [x] ESM/CJS 지원 범위 결정 및 문서화
- [x] TypeScript declaration 출력 검증
- [x] npm `files` 필드 검증
- [x] bin 실행 권한 검증
- [x] `prepublishOnly` 또는 CI publish pipeline 검증
- [x] Changesets version/publish dry-run 검증
- [x] README 작성
- [x] CHANGELOG 생성
- [x] license 포함
- [x] example projects build 검증
- [x] MCP 패키지 실행 검증
- [x] canary 배포 전략 문서화

## 1차 MVP 완료 기준

- [x] JSON token/component/icon/config schema가 있다.
- [x] Button, Input, Field, Icon, Typography 샘플 스펙이 있다.
- [x] landing/dashboard와 light/dark token build가 된다.
- [x] icon woff와 manifest가 생성된다.
- [x] web/react/hono/native 중 최소 web/react/hono Button이 렌더링된다.
- [x] `podo init`, `podo validate`, `podo build`가 동작한다.
- [x] `.podo` 설정이 생성되고 build 산출물에 반영된다.
- [x] MCP read tools로 token/component 조회가 가능하다.
- [x] 설치 가이드와 MCP 사용 가이드가 있다.

## 2차 MVP 완료 기준

- [x] React Native 기본 컴포넌트가 동작한다.
- [x] `podo update --dry-run`과 migration report가 동작한다.
- [x] Claude Code/Codex가 MCP로 Podo 스펙을 조회해 코드 작성에 활용할 수 있다.

## 보류하거나 나중에 결정할 항목

- [x] Web Component 구현을 Lit으로 고정할지 직접 Custom Element로 갈지 결정
- [x] React를 Web Component wrapper로 만들지 native React renderer로 만들지 결정
- [x] Hono에서 Declarative Shadow DOM을 공식 지원 범위에 넣을지 결정
- [x] React Native 아이콘을 font glyph로 갈지 SVG component로 갈지 결정
- [x] 단일 `podo-ui` 패키지와 `@podoui/*` 멀티 패키지 배포 중 1차 전략 결정
- [x] Figma 연동을 plugin, REST sync, GitHub Action 중 어디까지 1차 지원할지 결정

## Claude 보고서 기반 보정 작업

- [x] P1: 테마와 기존 grid 반영 보강
  - 완료 기준: v2 수정 범위의 기본 color scheme은 `light`, `dark`, `auto`로 명확히 제한한다.
  - 완료 기준: 기존 v1 grid 시스템은 새 토큰 재설계 없이 호환 산출물/문서/테스트 기준으로 유지된다.
- [x] P2: Button spec 완성
  - 완료 기준: 기존 Button의 theme, variant, size, state, alignment 조합이 JSON spec과 test에 반영된다.
  - 완료 기준: Button 기본값과 token binding이 v1 문서/SCSS 기준과 충돌하지 않는다.
- [x] P3: 기존 컴포넌트 spec fixture 확장
  - 완료 기준: v1 `public/ai/components`에 있던 주요 컴포넌트가 최소 JSON spec fixture로 이식된다.
  - 완료 기준: 누락 컴포넌트 목록과 의도적으로 보류한 범위가 문서화된다.
- [x] P4: 설치 프로젝트 반영 플로우 연결 검증
  - 완료 기준: `.podo` 기반 project override/build/update 흐름 경로가 CLI 문서와 테스트로 검증된다.
  - 완료 기준: dry-run, validation, diff 확인 없이 설치 프로젝트 파일을 덮어쓰지 않는다.

## 백로그: 다음 작업 (2026-07-13 기준)

세션 진행 중 확인된 미결 항목. 우선순위 순이 아니라 영역별 분류.

### A. 배포·인프라

- [x] 원격 push 권한 해결 (2026-07-20 확인: `git push` 정상 동작, origin/main 동기화됨)
- [x] npm 배포 파이프라인 가동 (2026-07-20 완료)
  - `podo-ui@2.0.1` 배포됨 (기존 주소 유지). 단일 패키지에 전 모듈 내장,
    `podo-ui/react` 등 subpath + `podo`/`podo-ui`(메뉴)/`podo-mcp` bin.
  - `@podoui/*`는 워크스페이스 내부 이름(전부 private) — npm `@podo` org는 타인
    소유, `podoui` 이름은 npm 유사명 정책으로 등록 불가.
  - 검증: 빈 외부 프로젝트에서 `npm install podo-ui` 후 subpath import,
    `npx podo init/validate`, `npx podo-ui` 동작 확인. 배포는 `pnpm release`
    (podo-ui만 publish; changeset publish는 workspace: 미치환이라 사용 안 함).
- [x] 배포 후 docs를 "진짜 소비자"로 전환
  - 현재 `packages/docs`의 `theme.css`는 컴포넌트 CSS 수동 미러, `data/colors.ts`·`typography.ts`는 토큰 값 복제.
  - 완료 기준: docs가 `podo build` 산출물(tokens.css, components.css)을 소비하고 수동 미러·값 복제가 제거된다.
  - (2026-07-25 완료: docs 자체 `.podo` 계약에서 생성한 tokens/components/icons 산출물을 직접 소비하고, 설치·Icon·DatePicker 문서 및 light/dark 실제 사용 예제를 추가.)
- [x] `examples/react`를 실행 가능한 소비자 앱으로 복구
  - 현재 옛 Button API를 쓰는 타입체크용 스텁 (dev 서버 없음, 실행 불가).
  - 완료 기준: `podo init && podo build` 실사용 후 dev 서버에서 새 API 컴포넌트가 렌더된다.
  - (2026-07-21 완료: Vite 앱으로 복구 — `podo init/build` 실사용, 생성물 커밋(--force 재생성 바이트 동일 확인), dev 서버를 agent-browser로 구동 검증 — 다크모드 토큰 반영·아이콘 폰트 로드·전 컴포넌트 렌더 확인.)

### B. Figma 정합 (상세: figma-props-alignment.md)

- [ ] Code Connect publish
  - `.figma.tsx` 12개(button/chip/input/field/switch/textarea/table/checkbox/radio/toast/tooltip/badge) 작성·parse 검증 완료. 남은 것: 팀 Figma 플랜(Org/Enterprise) 확인 → 토큰 발급 → `npx figma connect publish`.
  - (2026-07-22 상태: publish 직전까지 완료 — import 해석·원본 파일 키 교체(uaLVvCUnvoWj4oz6ZMXxwP)·Field footer 매핑까지 끝나 `figma connect publish` 검증 "All Code Connect files are valid". 업로드만 403: PODO 계정에서 전 스코프 체크로 재발급해도 **PAT 화면에 Code Connect 스코프 항목 자체가 미노출** — Code Connect는 Organization/Enterprise 플랜 + Full/Dev 시트 전용이라, 디자인 파일이 속한 조직의 플랜 또는 PODO 계정 시트가 미달인 상태로 확인됨. 남은 것: 플랜/시트 확인 후 ① Org 플랜+Full/Dev 시트 확보 → 재발급 토큰으로 publish 1회, 또는 ② 플랜 업그레이드 전까지 보류(parse 정합성은 `pnpm figma:check`로 CI 검증 지속).)
- [ ] AGENTS.md에 어휘 규칙 명문화 + 컴포넌트 작업 체크리스트에 figma.tsx 갱신 단계 추가
- [ ] 디자이너에게 시안 수정 요청 (코드는 시안 픽셀 그대로 반영해 둔 상태)
  - Chip `outline-strong`의 selected가 solid와 동일 렌더 (외곽선 없음) — 수정되면 web CSS/theme.css/native의 "pending a design fix" 주석 지점 갱신
  - Chip 문서(538:6615) size 태그가 `sm/md` ↔ 컴포넌트셋·코드는 `md/lg` — 문서 태그 정리 필요 (코드는 md(base)/lg로 셋과 정렬 완료)
  - Chip 테마 태그 오타 `soild`
  - Input state 태그에 `hover` 누락 (본문·프리뷰엔 있음)
  - Button 문서 용어 `layout` ↔ 컴포넌트 variant 실명 `type` — 통일 필요
  - Tooltip 문서(541:8679) 인트로 문단이 토스트 설명 복붙 — 툴팁 설명으로 교체 필요 (코드 문서에는 툴팁용 인트로를 새로 작성해 둠)
  - Tooltip 셋(388:2125) theme 어휘가 뒤집힘: 팀 기준 default는 어두운 배경인데 셋 변형명은 어두운 쪽이 `reverse`, 문서 설명 문구도 반대 — 코드가 번역 중(figma.tsx), 셋 어휘 정리 필요
  - Badge 문서(541:11262) 색상 표기·도트 두 곳의 properties 태그 오타 `rad` → `red`
  - Badge red 도트 색이 accent.50(#F15764) ↔ 같은 테마의 텍스트는 error.50(#F23B3B) — 다른 도트는 모두 자기 테마의 50 강도를 쓰는데 red만 어긋남. 의도 확인 필요 (코드는 시안 그대로 accent.50 반영, "pending a design check" 주석 지점: web CSS/theme.css/native)
  - Badge 셋(474:3218)의 `state` 불리언이 theme에서 유도되는 중복 속성 (natural~info는 항상 true, gray~orange는 항상 false) — 셋에서 제거하면 변형 관리가 단순해짐 (코드는 theme+dot만 매핑)
  - Input/Textarea 시안에 danger+focused 조합 상태가 없음 — 코드는 "danger 테두리 색 유지 + 두께만 2px(포커스 표시)"로 결정 (유효성 실패 자동 포커스 시 danger가 파란 포커스 색에 덮이지 않도록). 시안에 해당 조합 추가/확정 요청. Select도 동일 규칙 적용됨
  - Select Menu-cell 셋(328:11855)에 hover/pressed 변형이 없음 — 코드는 hover·키보드 활성 셀에 gray.10(#F4F4F5) 배경을 임시 적용. 셀 hover 스펙 확정 요청
  - Select 다중 선택 칩이 많을 때의 처리 시안 규정 없음 — 코드는 "+N" 축약(기본 3개, maxChips)으로 결정, 표기는 14px subtil(#50555E) 텍스트. 확정 요청
  - Select 메뉴 최대 높이 규정 없음 — 코드는 10줄(474px)에서 잘라 내부 스크롤로 결정. 확정 요청
  - Select 상태 섹션(523:14405) 설명 오타 "사용지가" → "사용자가" (코드 문서에는 교정해서 반영)
  - Select 다중 선택 "모두 해제" 표시 시안 규정 없음 — 코드는 clearable prop으로 체브론 앞 ✕ 버튼(gray.50, hover gray.60)으로 결정. 확정 요청
- [ ] ~~(보류) Figma→코드 동기화 파이프라인~~ → Phase 12 (Figma 가져오기)로 승격 (2026-07-20)

### C. 컴포넌트·품질

- [x] 전 플랫폼 전역 디자인 토큰 사용 흐름과 설치 문서 전면 개편
  - 완료 기준: 일반 HTML/CSS, React, Next.js, Hono CSR, Hono SSR, React Native에서 앱 루트에 테마를 한 번 적용하고 컴포넌트 밖에서도 생성 토큰을 사용하는 복사 가능한 예제가 있다.
  - 완료 기준: 웹 CSS 변수와 React Native Provider 토큰 접근이 실제 공개 API·생성물 이름으로 검증되며, 누락된 런타임 접근 API가 있으면 테스트와 함께 보강된다.
  - 완료 기준: 루트 및 npm 패키지 README와 사이트 설치 안내가 설치 → 첫 화면 → 전역 테마/토큰 → 프로젝트 토큰 생성 순서의 자연스러운 한국어 안내로 재작성된다.
  - 완료 기준: 전체 품질 검사, 브라우저 검증 및 독립 Codex strict review가 통과한다.
- [x] v1 레이아웃 유틸리티 이식과 문서화
  - 완료 기준: Border, Radius, Shadow/Elevation, Display/Visibility 계약이 검증된 JSON을 원본으로 CSS/SCSS 산출된다.
  - 완료 기준: `podo-ui/styles.css`가 실제 호환 클래스를 포함하고, 현재 테마 속성 및 v1 반응형 구간을 지원한다.
  - 완료 기준: 예제 사이트에 실제 배포 클래스를 사용하는 유틸리티 문서와 전체 값·플랫폼 지원 범위가 추가된다.
- [x] Editor 외부 이미지 처리와 DatePicker 문서 예제 오버레이 보정
  - 완료 기준: React/Next.js/Hono CSR의 파일 선택·붙여넣기·드롭과 React Native picker가 외부 업로드 콜백을 지원한다.
  - 완료 기준: 플랫폼별 사용 예제와 Hono SSR 경계를 문서화하고 DatePicker Usage 팝업이 예제 프레임에 잘리지 않는다.
- [ ] 다음 컴포넌트 시안 작업 계속 (Button/Chip/Input/Field 완료; 워크플로: 스펙 → 4렌더러 → 테스트 → docs → figma.tsx)
- [x] Pretendard 폰트 자산 확정
  - 토큰의 `fontAsset.dataUrl`이 `"AAAA"` 플레이스홀더. docs는 임시로 jsDelivr CDN 로드 중.
  - 완료 기준: 실제 woff2 임베드 또는 CDN 전략 확정이 토큰/빌드에 반영된다.
  - (2026-07-21 확정: CDN 미사용 — `pretendard` npm 패키지 셀프호스팅(동적 서브셋)으로 docs/examples가 로드하고, 샘플 토큰 fontAsset.dataUrl은 실제 PretendardVariable 서브셋(8.2KB, OFL-1.1) 바이트로 교체. 전체 폰트 임베드는 웹 성능상 배제.)
- [x] 옛 primary(#5B5BD6) 잔재 정리 여부 결정
  - 남은 위치: `plan.md`(설계 기록), `packages/mcp/src/defaults.ts`, `packages/cli/src/index.ts` (bootstrap 기본 brand 색).
  - 완료 기준: 새 프로젝트 bootstrap 기본색을 #426CED로 바꿀지 결정하고 반영한다.
  - (2026-07-21 확인: packages/ 소스에 #5B5BD6 없음 — mcp/cli 기본 brand 모두 #426CED. plan.md의 설계 기록만 남으며 이는 의도된 이력.)
- [ ] 스펙 데이터화 (렌더러 하드코딩 제거)
  - size 수치(xs 32/sm 36/md 42/lg 52 등)가 스펙에 설명 문자열로만 있고 실값은 각 렌더러 CSS에 중복.
  - 완료 기준: 스펙 JSON이 수치를 데이터로 갖고 codegen이 렌더러 타입/CSS를 생성해 enum·수치 중복이 사라진다.

### D. 문서 사이트 검색·분석 (사용자 우선 요청, 2026-09-07)

- [x] SEO·GEO·AEO와 Google 연동 배포 기반
  - 완료 기준: JSON 경로 원본에서 전체 문서 HTML, 페이지별 검색·소셜 메타데이터, 구조화 데이터, sitemap/robots/llms.txt가 재현 가능하게 생성된다.
  - 완료 기준: SPA 이동 시 메타데이터가 갱신되고 없는 문서는 HTTP 404 및 noindex를 반환한다.
  - 완료 기준: 검증된 GA4 ID와 Search Console 인증 토큰을 Actions variables로 주입할 수 있고 운영 origin의 수동 페이지 조회·중복 방지와 계정 연결 절차가 문서화된다.
  - 완료 기준: 로컬 품질 검사와 독립 Codex·Claude 리뷰를 통과한다.
- [x] 실제 Google 계정 연결 및 수집 확인
  - 완료 기준: 실측정 ID와 소유권 토큰 적용 후 Search Console 인증·사이트맵 제출, GA4 실시간 조회 및 Search Console 링크를 확인한다.

### E. 로컬 MCP 시작과 사이트 안내 (사용자 우선 요청, 2026-09-07)

- [x] 명령어 하나로 MCP 실행 및 AI 도구 연결 안내
  - 완료 기준: `npx -y podo-ui mcp`로 기본 스펙을 조회하고 `--root`로 프로젝트를 지정할 수 있으며 stdio 연결과 설치 bin 경로를 테스트한다.
  - 완료 기준: 사이트 Guide에 복사 가능한 실행·Claude Code·Codex·JSON 설정, 사용 예시와 문제 해결을 제공하고 README/운영 문서를 일치시킨다.
  - 완료 기준: 로컬 품질 검사와 독립 Codex·Claude 리뷰를 통과한다.

### F. Hono React 완전 패리티 + podo-ui 2.3.11 (사용자 우선 요청, 2026-11-17)

계획 원문: 하네스 `podoui-hono-parity-plan-v8`(승인 sha c3ff360f). 클라이언트 동작은 `packages/react/src` TSX 를 `hono/jsx/dom` 별칭으로 번들한 단일 엔트리 `podo-ui/hono/client`(island), 서버 SSR 은 `packages/hono` 확장. 패리티 정본 `docs/hono-parity.md`.

- [x] T1 준비 — 패리티 표·아이콘 폰트·React 선행 수정·spec·core·DOM→vnode 스파이크
  - 완료 기준: `docs/hono-parity.md` 가 React 공개 export 전수(행 수 = export 수)를 담고 모든 행에 전달 규칙·이벤트명·detail·island 여부·마운트 후 승인 차이·테스트 ID 가 있으며 비island 콜백 표가 완성돼 있다.
  - 완료 기준: React·Hono 컴포넌트 소스의 인라인 `<svg` 가 0이고, 컴포넌트 내부 아이콘은 PODO 아이콘 폰트(`podo-icon`) 마크업을 쓰며 `chevron-down` 이 기본 아이콘 폰트·CSS·문서 `/icon`·MCP 프로젝트 목록에 존재한다.
  - 완료 기준: React 소스의 ARIA 불리언 직렬화·모듈 레벨 JSX 상수 grep 0, Select·DatePicker·Editor 의 폼 제출 `name`(+Editor `defaultValue`) 추가 후 기존 React 테스트 통과(아이콘·`name`·`defaultValue` 외 스냅샷 변화 0).
  - 완료 기준: spec·`parity.test.ts`·core(`serializeProps`/`reviveProps` 왕복) 테스트와 `domToVNode` 스파이크(Table 행 선택·Tooltip hover·Chip 라벨·Select prefix, jsdom) 가 통과한다.
- [x] T2 정적 pass-through — Hono Input·Textarea·Button 네이티브 속성 전달, 비island `data-podo-*`, EditorView SSR, 샘플 앱 골격
  - 완료 기준: 새 prop 미지정 시 기존 스냅샷 불변, EditorView SSR 이 React `renderToStaticMarkup` 과 정규화 동일.
- [x] T3 단일 클라이언트 엔트리 + Select + Chip — `dist/hono/client.js`, island 프로토콜(래퍼·id·슬롯·defer 집계), 패리티 테스트 A·B·C
  - 완료 기준: 계획 §4 T3 행의 jsdom 동작·패리티·중복 로드·`release:verify` 가 통과한다.
  - T1 결정 반영(`docs/hono-parity.md` §1.4·§7): configure 키는 래퍼 `data-podo-id`·`id` 는 React 위치 유지(D-1), Switch island(D-2), Field 카운트 위임 갱신(D-3).
  - 계획 완료 조건의 Select `Home`/`End`·옵션 그룹은 **React 계약에 없음**이라 제외(2026-11-17 결정 D-9, 구현 안 함).
  - T1 에서 넘어온 정리: `packages/hono/src/client/dom-to-vnode.ts` 초안이 지금도 `tsc` 로 `dist/hono/client/` 에 빌드돼 `podo-ui` 패키지에 들어가요(공개 export 없음). T3 에서 실제 클라이언트 구현으로 이어 쓰거나, 폐기하면 소스·생성물 제외를 함께 처리.
- [x] T4 DatePicker — Hono SSR + island, 조합별 패리티·제출값·configure
- [x] T5 Toaster·Toast·Tooltip·Table + 중첩 island(중첩 Chip 제거·중첩 defer)
- [x] T6 Editor — 같은 `client.js` 번들, `uploadUrl`·`validator` configure, 표 셀 안 Editor
- [x] T7 실브라우저 QA(ego-browser) — 샘플 앱, 아이콘 전후 스크린샷
- [x] T8 릴리스 2.3.11 — version·CHANGELOG(2.3.10 복원 포함)·SetupPage·README·AGENTS.md, 태그·Actions·npm·소비자 설치 확인
- [ ] (범위 밖 기록, 2026-11-17 D-7) `packages/spec/samples/components/select.component.json` 이 스키마 위반 — `states[2].name = "completed"` 가 상태 enum 밖이라 `parseComponentDocument` 가 실패해요(HEAD `c866cae6` 부터). 지금은 이 파일을 파싱하는 테스트가 없어요.
  - 완료 기준: 상태 이름을 스키마 어휘로 바꾸거나 스키마에 추가하고, 샘플 컴포넌트 전체를 파싱하는 테스트가 통과한다.
- 시안 확인 요청(Figma, 코드는 아래로 결정):
  - Select 펼침 체브론·Chip/Toast 닫기·Select 체크 아이콘을 인라인 SVG 에서 PODO 아이콘 폰트(`chevron-down`·`close`·`check`)로 교체 — `chevron-down` 은 Figma 원본 글리프, `close`·`check` 는 기존 기본 폰트 글리프 그대로(Figma 1.2px 선보다 굵음, 2026-11-17 결정 D-6). 선 두께·크기 차이는 T7 스크린샷으로 확인 요청 — **해소(2026-11-19, podo-ui 2.4.2)**: `close`·`check` 도 문서 프로젝트 Figma 원본 글리프로 교체(D-6 후속), 굵기 차이 없음
  - Tooltip 화살표(4×16 포인터)는 아이콘이 아닌 모양이라 아이콘 폰트 대신 CSS `clip-path` 로 같은 좌표를 그림 — 시안 확인 요청
  - Hono 전용 확장(시안 없음): 폼 제출 `name`(Select hidden·DatePicker hidden·Editor textarea), Editor `uploadUrl`, island 래퍼(`display: contents`) — 시안 영향 없음 확인 요청

### G. DatePicker 기본 direction auto · 웹컴포넌트 Toast 폭 (2026-11-18)

계획 원문: 하네스 `podoui-datepicker-toast-plan-v4`. `docs/hono-parity.md` §7 D-15·D-18 후속, podo-ui 2.4.0.

- [x] C1 DatePicker 기본 `direction` 을 `"down"` → `"auto"` (React 한 곳, Hono 는 같은 소스)
  - 완료 기준: `datepicker.tsx` 기본값 `"auto"`·JSDoc 「뷰포트 기준」, spec `default: "auto"`, 기본 down 서술 grep 0, 신규 React 테스트(하단 → `podo-dp-dropdownUp` / 상단 → 없음 / `direction="down"` 명시 → 없음, `offsetHeight` mock) 와 기존 React·Hono 테스트 통과(Hono 스냅샷 변화 0), D-18 비고 갱신.
- [x] C2 웹컴포넌트 CSS 사본(`podoWebComponentCss`) `.podo-toaster .podo-toast` 에 `box-sizing: border-box`
  - 완료 기준: 정본 `styles.css` 와 같은 위치에 선언, `index.test.ts` 단언 추가·통과, 스냅샷 변화는 추가 선언 줄만, 정본↔사본 Toast 대조표 보고, D-15 비고 갱신.
- [x] C3 릴리스 준비 2.4.0 — `packages/podo-ui/package.json` version·루트 `CHANGELOG.md` 수기 갱신(2.3.11 선례 — 새 changeset 없음, 되돌리기: `direction="down"` 명시)
  - 완료 기준: version·CHANGELOG·D-15/D-18 비고·이 절의 버전이 모두 2.4.0(기존 잔존 changeset 은 그대로 — `changeset status` 표시 버전은 판정에 쓰지 않음), `pnpm check`·`build`·`release:verify`·`changeset:dry-run` exit 0, 실브라우저(ego-browser) DatePicker 하단 위로 열림·Toast 폭 일치 확인.

### H. DatePicker 드롭다운 경계 맞춤 (2026-11-18, 2.4.1)

계획 원문: 하네스 `podoui-datepicker-fit-plan-v4`(합의 `podoui-datepicker-fit-consensus-v3`). G(2.4.0) 실브라우저 QA 의 미충족분 — DatePicker 만. 시작 시 `npm view podo-ui version` = `2.4.0`(2.4.0 publish 됨).

- [x] C1 샘플 `/datepicker-fit`(A 뷰포트 중간 · B 드로어 모사 · C 작은 경계 · D datetime 시간 패널)
  - 완료 기준: A·B·C·D 영역 렌더·메뉴 등록, 라이브러리 소스 변경 0, `pnpm build` exit 0.
- [x] C2 단위 테스트 「auto fits inside its clipping boundary」(계획 §4 표 전 사례, 외부 동작만 단언)
  - 완료 기준: 수정 전 실행 결과가 before 열과 사례별로 일치(불일치는 보고), 수정 후 after 열 전부 통과.
- [x] C3 `auto` 경계 = 뷰포트 ∩ 가장 가까운 잘림 조상(portal 이면 뷰포트), 넓은 쪽 + 가용 높이 `max-height`·내부 스크롤, 명시 `down`/`up` 은 방향 고정·맞춤 없음
  - 완료 기준: 기존 DatePicker·Hono 테스트 통과(Hono 스냅샷 변화 0), `styles.css` 변경 0, 새 prop 없음. 높이 맞춤은 달력 패널만(시간 패널 제외 — 2026-11-18 총괄 판정, 선택 버튼 잘림 회귀 방지). 지원 범위: 가용 높이 ≥ 패널 padding 32px + 한 줄 정도.
- [x] R3 「위 공간이 큰데 아래로 열림」 원인 — 측정 시점 문제로 확인·총괄 판정으로 종결
  - 판정(2026-11-18 총괄, 실측 근거): 668 사례는 측정 시점 문제 — 배치 계산 전 2프레임(아래 712~1063)을 잰 값이고 최종 위치는 위(313~664, map-admin dev 2.4.0·샘플 동일). 라이브러리 배치 버그 아님. 2프레임 깜빡임은 계획 §6 「안 함」.
- [x] C4 릴리스 준비 2.4.1 — `packages/podo-ui/package.json` version·루트 `CHANGELOG.md` 수기(새 changeset 없음)·D-18 비고
  - 완료 기준: version·CHANGELOG·D-18·이 절 제목이 모두 2.4.1, `pnpm check`·`build`·`release:verify`·`changeset:dry-run` exit 0, 실브라우저(ego-browser) `/datepicker-fit` 확인.

### I. Figma 플러그인 사이트 안내 (사용자 우선 요청, 2026-11-02)

- [x] Figma Community 플러그인 설명서와 설치 링크
  - 완료 기준: 사이트 Guide에 `/figma-plugin` 문서가 추가되어 내보내기·가져오기·프로젝트로 보내기 사용법, 요구 사항(편집 권한·폰트 경고), 제약과 CLI 안내 링크를 `figma-plugin/README.md`와 일치하게 제공한다.
  - 완료 기준: Community 플러그인 URL이 docs 상수 한 곳에서 관리되고, 문서와 설치 안내(`/setup`)에서 링크되며 플레이그라운드 파일로 바로 써 볼 수 있음을 안내한다.
  - 완료 기준: 경로 메타데이터·프리렌더·sitemap에 포함되고 라우팅/링크 테스트, docs 프로덕션 빌드, 브라우저 검증과 독립 리뷰를 통과한다.
