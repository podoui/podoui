import { DocSection } from "../components/DocSection.js";
import { PageHeader } from "../components/PageHeader.js";
import { Preview } from "../components/Preview.js";
import { SpecTable } from "../components/SpecTable.js";
import { FIGMA_PLUGIN_URL } from "../links.js";
import { DocsLink } from "../routing.js";

export function FigmaPluginPage() {
  return (
    <>
      <PageHeader
        title="Figma 플러그인"
        intro="PODO Design System 플러그인은 원본 파일의 로컬 변수(컬렉션·모드 포함), 로컬 스타일, 모든 컴포넌트와 컴포넌트 세트를 JSON 하나로 내보내고, 다른 파일의 _podo 페이지에 복원합니다(아래 제약 참고). 로컬 프로젝트의 .podo 스펙으로 바로 보낼 수도 있어요."
      />

      <DocSection
        index={0}
        title="플러그인 설치"
        description="Figma Community 페이지에서 플러그인을 설치하세요. 같은 페이지에 플레이그라운드 파일이 함께 있어, 설치하지 않고도 '플레이그라운드로 열기(Open in Playground)'로 바로 사용해 볼 수 있습니다."
      >
        <p>
          <a
            className="home-button home-button--primary"
            href={FIGMA_PLUGIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            Figma Community에서 플러그인 열기
          </a>
        </p>
      </DocSection>

      <DocSection
        index={1}
        title="필요한 것"
        description="내보내기는 원본 PODO 파일 안에서 플러그인을 실행해야 하므로 원본 파일의 편집 권한이 필요합니다."
      >
        <ul>
          <li>원본 PODO 파일 편집 권한 (내보내기)</li>
          <li>폰트: Pretendard, IBM Plex Mono, SF Mono, Audiowide</li>
        </ul>
        <p>
          폰트가 없어도 가져오기는 중단되지 않습니다. 해당 폰트를 쓰는 텍스트가 다른 폰트로 대체될
          수 있다는 경고가 리포트에 남습니다. SF Mono는 macOS 외 환경에 없을 수 있습니다.
        </p>
      </DocSection>

      <DocSection
        index={2}
        title="1. 내보내기 (원본 PODO 파일에서)"
        description="원본 PODO Design System 파일을 열고 플러그인을 실행한 뒤 ‘JSON 내보내기’를 누르세요. 설치 버튼이 보이는 플러그인이라면 JSON 도구가 접혀 있으니 먼저 ‘고급 도구 (JSON 내보내기 / 가져오기)’를 펼치세요."
      >
        <p>
          진행 표시(페이지 로드 → 변수 → 스타일 → 컴포넌트 직렬화)가 끝나면
          &lt;파일명&gt;.podo-export.json 파일이 내려받아집니다. 컴포넌트가 많으면 파일이 수십 MB에
          이를 수 있습니다.
        </p>
        <p>
          내보내기 범위는 변수 전체와 Component 페이지입니다. 다른 페이지나 외부 라이브러리의
          컴포넌트라도 인스턴스로 참조되는 것은 함께 내장되어, 가져오기 때 External 섹션에 로컬
          컴포넌트로 복원됩니다.
        </p>
      </DocSection>

      <DocSection
        index={3}
        title="2. 가져오기 (빈 대상 파일에서)"
        description="새 파일이나 복제한 파일을 열고 플러그인을 실행하세요. ‘고급 도구 (JSON 내보내기 / 가져오기)’가 보이면 먼저 펼친 뒤, 1단계의 JSON을 고르고 ‘가져오기 실행’을 누릅니다."
      >
        <p>
          _podo 페이지가 만들어지고 변수 → 스타일 → 컴포넌트 순서로 복원됩니다. 원본 페이지마다 같은
          이름의 섹션이 생기고 그 안에 컴포넌트가 배치됩니다. 끝나면 생성된 개수와 경고 목록이
          리포트로 표시됩니다.
        </p>
        <p>
          플러그인에 디자인 시스템 스냅샷이 내장되어 있으면 ‘PODO 디자인 시스템 설치’ 버튼이 보이며,
          JSON 파일 없이 버튼 한 번으로 _podo 페이지를 만들 수 있습니다.
        </p>
        <p>
          JSON 가져오기와 ‘PODO 디자인 시스템 설치’는 모두 덮어쓰기입니다. _podo 페이지가 이미
          있으면 그 안의 내용을 지우고 다시 만들고, 이름이 같은 로컬 스타일은 지운 뒤 새로 만들며,
          같은 변수 컬렉션은 그 자리에서 갱신합니다. 작업 중인 내용을 지키려면 빈 파일이나 복제한
          파일에서 실행하세요.
        </p>
      </DocSection>

      <DocSection
        index={4}
        title="3. 프로젝트로 보내기 (Figma → 로컬 .podo)"
        description="로컬 프로젝트 터미널에서 가져오기를 대기시킨 뒤, 플러그인에서 ‘프로젝트로 보내기’를 누르면 현재 파일의 변수·스타일·컴포넌트가 프로젝트로 전송됩니다."
      >
        <Preview
          tabs={[
            {
              target: "figma-plugin-import",
              label: "터미널",
              language: "bash",
              code: "npx podo-ui import",
            },
          ]}
        >
          <p>npx podo-ui 메뉴에서 ‘피그마에서 가져오기’를 골라도 같습니다.</p>
        </Preview>
        <SpecTable
          columns={["순서", "할 일"]}
          rows={[
            [
              "1",
              "터미널에서 npx podo-ui import를 실행해 대기시킵니다. 기본 포트는 4141이고, 사용 중이면 4142~4145로 옮겨 가며 실제 포트를 터미널에 표시합니다.",
            ],
            [
              "2",
              "Figma에서 플러그인을 열고 ‘프로젝트로 보내기’를 누릅니다. 포트가 4141이 아니면 터미널에 표시된 포트로 바꿔 입력합니다.",
            ],
            [
              "3",
              "터미널에 변환 계획(생성/갱신 파일, 경고, 충돌)이 표시되고, 승인하면 .podo 아래에 토큰·테마·컴포넌트 스펙이 쓰입니다. 이후 npx podo-ui build로 반영합니다.",
            ],
          ]}
        />
        <p>
          플러그인이 접근하는 네트워크는 로컬 주소 localhost:4141~4145 뿐입니다. .podo 작업 공간을
          처음 만드는 방법과 build 명령은 <DocsLink to="/setup">설치와 토큰 적용</DocsLink>의 ‘팀
          디자인을 가져오고 싶을 때’를 확인하세요.
        </p>
      </DocSection>

      <DocSection index={5} title="알아 두면 좋은 제약">
        <ul>
          <li>
            변수 컬렉션의 표시 순서는 복제되지 않습니다. 설치 후 변수 모달의 ⋯ → Reorder
            collections에서 한 번 정렬하세요.
          </li>
          <li>
            변수 모드 개수는 대상 파일의 플랜 제한을 따릅니다. Starter 파일은 컬렉션당 모드 1개만
            허용되어 dark 같은 두 번째 모드가 빠지고 경고가 남습니다. light/dark를 모두 가져오려면
            Professional 이상 팀의 파일에서 가져오세요.
          </li>
          <li>
            프로토타입 reactions와 SLOT 컴포넌트 속성은 가능한 범위에서 복원하고, 복원하지 못한
            부분은 경고로 남깁니다.
          </li>
          <li>
            _podo 외의 페이지와 컴포넌트가 아닌 일반 캔버스 콘텐츠는 복제 대상이 아닙니다. 대상
            파일이 Starter 플랜의 3페이지 제한에 걸려 있으면 페이지 생성 단계에서 실패합니다.
          </li>
        </ul>
      </DocSection>
    </>
  );
}
