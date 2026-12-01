import { Header, Footer, Button, DocSidebar, installerUrl, handleInstallerClick } from "../components";

export default function MemoryDoc() {
  return (
    <div className="design-160" data-node-id="25:6827" data-name="Docs / 메모리 사용량">
      <Header />
      <div className="design-185" data-node-id="25:6839" data-name="Docs Layout">
        <DocSidebar />
        <div className="design-186" data-node-id="25:6871" data-name="Article">
          <p className="design-187" data-node-id="25:6872">
            설계 / 메모리 사용량
          </p>
          <h1 className="design-188" data-node-id="25:6873">
            메모리 사용량
          </h1>
          <p className="design-189" data-node-id="25:6874">
            아래는 Axyne 프로세스 자체를 상태별로 측정한 값입니다. 작업 집합(Working Set) 기준이며, 괄호 안은 전용(Private) 메모리입니다.
          </p>
          <h2 id="section-1" className="design-190" data-node-id="25:6875">상태별 실측값</h2>
          <div className="design-195" data-node-id="25:6876" data-name="Table">
            <div className="design-196" data-node-id="25:6877" data-name="Text stack">
              <p className="design-236" data-node-id="25:6878">
                상태
              </p>
              <p className="design-237" data-node-id="25:6879">
                메모리
              </p>
            </div>
            <div className="design-217" data-node-id="25:6880" data-name="Text stack">
              <p className="design-238" data-node-id="25:6881">
                시작 직후 (폴더만 열림)
              </p>
              <p className="design-239" data-node-id="25:6882">
                약 26 MB (전용 5 MB)
              </p>
            </div>
            <div className="design-217" data-node-id="25:6883" data-name="Text stack">
              <p className="design-238" data-node-id="25:6884">
                터미널 탭 열기
              </p>
              <p className="design-239" data-node-id="25:6885">
                +0.5 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6886" data-name="Text stack">
              <p className="design-238" data-node-id="25:6887">
                첫 코드 파일 열기 · DirectWrite (현재 기본값)
              </p>
              <p className="design-239" data-node-id="25:6888">
                +54 MB → 약 83 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6889" data-name="Text stack">
              <p className="design-238" data-node-id="25:6890">
                첫 코드 파일 열기 · GDI로 바꿔서
              </p>
              <p className="design-239" data-node-id="25:6891">
                +3.6 MB → 약 30 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6892" data-name="Text stack">
              <p className="design-238" data-node-id="25:6893">
                큰 파일 추가 (290 KB) · DirectWrite
              </p>
              <p className="design-239" data-node-id="25:6894">
                +12 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6895" data-name="Text stack">
              <p className="design-238" data-node-id="25:6896">
                큰 파일 추가 (560 KB) · GDI
              </p>
              <p className="design-239" data-node-id="25:6897">
                +2 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6898" data-name="Text stack">
              <p className="design-238" data-node-id="25:6899">
                작은 파일 추가 (13 KB)
              </p>
              <p className="design-239" data-node-id="25:6900">
                +0.8 MB
              </p>
            </div>
            <div className="design-217" data-node-id="25:6904" data-name="Text stack">
              <p className="design-240" data-node-id="25:6905">
                탭 6개 + Git 패널 + 터미널 2개와 분할 + 자동완성
              </p>
              <p className="design-241" data-node-id="25:6906">
                최대 99 MB (전용 93 MB)
              </p>
            </div>
          </div>
          <h2 id="section-2" className="design-190" data-node-id="25:6907">실측 확인</h2>
          <p className="design-210" data-node-id="25:6908">
            작업 집합(Working Set)을 GetProcessMemoryInfo로 1초마다 읽어 상태 표시줄에 표시하고, 90 MB를 넘으면 경고색으로 바꿉니다. 위 표의 최대치(99 MB)는 탭 6개 · Git 패널 · 터미널 2개를 열어 둔 상태이므로, 그만큼 열어 두면 경고색이 켜집니다. 경고색은 고장이 아니라 "이제 정리할 때"라는 신호이고, 안 쓰는 탭을 닫으면 다시 내려갑니다.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
