import { Header, Footer, Button, DocSidebar, installerUrl, handleInstallerClick } from "../components";
import imgDot from "../assets/e9ecc.svg";
import imgDot1 from "../assets/f3b91.svg";
import imgDot2 from "../assets/96285.svg";
import imgDot3 from "../assets/15b85.svg";
import imgDot4 from "../assets/1b813.svg";
import imgDot5 from "../assets/0f2aa.svg";
import imgDot6 from "../assets/edd1c.svg";

export default function Memory() {
  return (
    <div className="design-1" data-node-id="25:7739" data-name="Page / 메모리 사용량 / Light">
      <Header />
      <div className="design-90" data-node-id="25:7750" data-name="Page Header">
        <p className="design-91" data-node-id="25:7751">
          MEMORY FOOTPRINT
        </p>
        <h1 className="design-92" data-node-id="25:7752">
          시작 26 MB, 작업 중 최대 99 MB
        </h1>
        <p className="design-93" data-node-id="25:7753">
          Axyne 프로세스 자체를 상태별로 측정한 값입니다. 작업 집합(Working Set) 기준이며, 괄호 안은 전용(Private) 메모리입니다.
        </p>
      </div>
      <div className="design-104" data-node-id="25:7754" data-name="Budget">
        <div className="design-114" data-node-id="25:7764" data-name="Table">
          <div className="design-115" data-node-id="25:7765" data-name="Row">
            <p className="design-22" data-node-id="25:7766">
              상태
            </p>
            <div className="design-116" data-node-id="25:7767" data-name="Container" />
            <p className="design-22" data-node-id="25:7768">
              메모리
            </p>
          </div>
          <div className="design-117" data-node-id="25:7769" data-name="Row / 시작 직후">
            <div className="design-118" data-node-id="25:7770" data-name="Dot">
              <img alt="" className="design-21" src={imgDot} />
            </div>
            <p className="design-119" data-node-id="25:7771">
              시작 직후 (폴더만 열림)
            </p>
            <div className="design-116" data-node-id="25:7772" data-name="Container" />
            <p className="design-120" data-node-id="25:7773">
              약 26 MB (전용 5 MB)
            </p>
          </div>
          <div className="design-117" data-node-id="25:7774" data-name="Row / 터미널 탭 열기">
            <div className="design-118" data-node-id="25:7775" data-name="Dot">
              <img alt="" className="design-21" src={imgDot1} />
            </div>
            <p className="design-119" data-node-id="25:7776">
              터미널 탭 열기
            </p>
            <div className="design-116" data-node-id="25:7777" data-name="Container" />
            <p className="design-120" data-node-id="25:7778">
              +0.5 MB
            </p>
          </div>
          <div className="design-117" data-node-id="25:7779" data-name="Row / 첫 코드 파일 열기 (DirectWrite)">
            <div className="design-118" data-node-id="25:7780" data-name="Dot">
              <img alt="" className="design-21" src={imgDot2} />
            </div>
            <p className="design-119" data-node-id="25:7781">
              첫 코드 파일 열기 · DirectWrite (현재 기본값)
            </p>
            <div className="design-116" data-node-id="25:7782" data-name="Container" />
            <p className="design-120" data-node-id="25:7783">
              +54 MB → 약 83 MB
            </p>
          </div>
          <div className="design-117" data-node-id="25:7784" data-name="Row / 첫 코드 파일 열기 (GDI)">
            <div className="design-118" data-node-id="25:7785" data-name="Dot">
              <img alt="" className="design-21" src={imgDot3} />
            </div>
            <p className="design-119" data-node-id="25:7786">
              첫 코드 파일 열기 · GDI로 바꿔서
            </p>
            <div className="design-116" data-node-id="25:7787" data-name="Container" />
            <p className="design-120" data-node-id="25:7788">
              +3.6 MB → 약 30 MB
            </p>
          </div>
          <div className="design-117" data-node-id="25:7789" data-name="Row / 큰 파일 추가 (DirectWrite)">
            <div className="design-118" data-node-id="25:7790" data-name="Dot">
              <img alt="" className="design-21" src={imgDot4} />
            </div>
            <p className="design-119" data-node-id="25:7791">
              큰 파일 추가 (290 KB) · DirectWrite
            </p>
            <div className="design-116" data-node-id="25:7792" data-name="Container" />
            <p className="design-120" data-node-id="25:7793">
              +12 MB
            </p>
          </div>
          <div className="design-117" data-node-id="25:7794" data-name="Row / 큰 파일 추가 (GDI)">
            <div className="design-118" data-node-id="25:7795" data-name="Dot">
              <img alt="" className="design-21" src={imgDot5} />
            </div>
            <p className="design-119" data-node-id="25:7796">
              큰 파일 추가 (560 KB) · GDI
            </p>
            <div className="design-116" data-node-id="25:7797" data-name="Container" />
            <p className="design-120" data-node-id="25:7798">
              +2 MB
            </p>
          </div>
          <div className="design-117" data-node-id="25:7799" data-name="Row / 작은 파일 추가">
            <div className="design-118" data-node-id="25:7800" data-name="Dot">
              <img alt="" className="design-21" src={imgDot6} />
            </div>
            <p className="design-119" data-node-id="25:7801">
              작은 파일 추가 (13 KB)
            </p>
            <div className="design-116" data-node-id="25:7802" data-name="Container" />
            <p className="design-120" data-node-id="25:7803">
              +0.8 MB
            </p>
          </div>
          <div className="design-121" data-node-id="25:7809" data-name="Row / 최대">
            <p className="design-122" data-node-id="25:7810">
              탭 6개 + Git 패널 + 터미널 2개와 분할 + 자동완성
            </p>
            <div className="design-116" data-node-id="25:7811" data-name="Container" />
            <p className="design-123" data-node-id="25:7812">
              최대 99 MB (전용 93 MB)
            </p>
          </div>
        </div>
        <div className="design-124" data-node-id="25:7813" data-name="Note">
          <p className="design-125" data-node-id="25:7814">
            i
          </p>
          <p className="design-126" data-node-id="25:7815">
            설계 목표가 아닌 실측값이며, 측정 환경과 열어 둔 파일 구성에 따라 달라집니다. 현재 사용량은 상태 표시줄의 작업 집합 값으로 확인하세요.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
