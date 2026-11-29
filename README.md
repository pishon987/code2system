# From Code to AI Cluster : SoC 엔지니어가 바라보는 System의 이해

> **삼성전자 메모리사업부 CTRL개발팀 정우성 Distinguished Engineer**  
> 반도체 소자(Transistor)부터 로직 설계(RTL/EDA), SSD 컨트롤러 아키텍처, 그리고 초거대 AI 슈퍼컴퓨터(NVIDIA Vera Rubin & AI Rack)와 에이전틱 AI 트렌드까지 아우르는 시스템 아키텍처 종합 프레젠테이션입니다.

[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://pishon987.github.io/from-code-to-system/)
[![PDF Download](https://img.shields.io/badge/Download-PDF_(5MB)-ef4444?style=for-the-badge&logo=adobeacrobatreader)](From_Code_to_System.pdf)
[![Total Slides](https://img.shields.io/badge/Slides-52_Pages-10b981?style=for-the-badge)](#목차--주요-내용)

---

## 🌐 웹 프레젠테이션 미리보기 (Interactive Web App)

본 저장소에는 GitHub Pages를 통해 브라우저에서 바로 반응형으로 감상할 수 있는 고품질 정적 웹 애플리케이션(`index.html`)이 포함되어 있습니다.

![Slide Preview](slides/slide_01.webp)

### ✨ 주요 기능
1. **극적인 시네마 전체화면 발표 모드 (Cinema Presentation Mode)**:
   - 🖥️ 상단 **[🖥️ 전체화면 발표]** 버튼, 단축키 **`F`**, 또는 슬라이드 **더블 클릭**으로 즉시 진입
   - 브라우저 주소창, 네비게이션, 테두리 없이 **100% 딥 블랙(#000) 배경에 슬라이드가 화면 가득 확장**
   - **자동 숨김(Auto-Hide)**: 마우스가 멈추면 2.5초 후 커서와 컨트롤러가 사라져 완벽한 몰입감 제공
   - **스마트 클릭 영역**: 화면 좌측 클릭 시 이전 슬라이드, 우측 클릭 시 다음 슬라이드로 부드럽게 전환
   - **블랙아웃(Blackout, `B` 키)**: 발표 중 청중의 시선을 발표자에게 집중시킬 수 있는 암전 기능
2. **듀얼 뷰 모드 (Dual View Mode)**:
   - 🖥️ **슬라이드 뷰**: 프레젠테이션 전용 모드 (좌우 화살표, 모바일 스와이프, 전체화면 `F`)
   - 📑 **연속 스크롤 뷰**: 리포트나 기술 문서처럼 위에서 아래로 한눈에 읽어 내려가는 문서 모드
3. **초고속 & 고화질 (1920x1080 WebP 최적화)**:
   - 52장의 고화질 슬라이드 전체 용량이 **4.35 MB**에 불과하여 모바일과 웹에서 즉각 로딩됩니다.
4. **스마트 네비게이션 & 검색**:
   - 🔍 **실시간 키워드 검색**: 슬라이드 내 포함된 텍스트 및 제목 실시간 필터링
   - 🔲 **전체 목차 그리드 (단축키 `O`)**: 52개 슬라이드 썸네일 그리드로 원하는 페이지 즉시 이동
   - 📝 **슬라이드 상세 서랍**: 발표 슬라이드에 담긴 핵심 텍스트와 노트를 우측 패널에서 확인
5. **원본 PDF 원클릭 다운로드**:
   - 상단 메뉴의 [PDF 다운로드] 버튼을 통해 4.96 MB 고화질 벡터 PDF를 바로 열람 및 소장할 수 있습니다.

### ⌨️ 편리한 단축키 가이드
| 단축키 | 동작 |
| :--- | :--- |
| **`F`** 또는 **슬라이드 더블클릭** | 전체화면 발표 모드 켜기 / 끄기 |
| **`→`**, **`Space`**, **`Enter`**, **`PageDown`** | 다음 슬라이드 이동 |
| **`←`**, **`Backspace`**, **`PageUp`** | 이전 슬라이드 이동 |
| **`Home`** / **`End`** | 첫 페이지(1번) / 마지막 페이지(52번)로 이동 |
| **`O` (Overview)** | 전체 슬라이드 52장 목차(그리드 뷰) 열기 / 닫기 |
| **`B`** 또는 **`.`** | 화면 암전 (Blackout) 발표 일시정지 모드 |
| **`ESC`** | 전체화면 종료 또는 모달/서랍 닫기 |

---

## 📚 목차 & 주요 내용 (Overview)

### 🚀 Intro (Slide 1 ~ 4)
- 연사 소개: HDD/SSD 컨트롤러 설계, System Architect, AI Transformation
- *"나보다 똑똑한 AI 시대, 엔지니어는 무엇을 해야 하는가?"*

### 💻 Part 1. From Code to Chip (반도체 설계 및 제조 | Slide 5 ~ 22)
- **요구사항 분석부터 아키텍처 설계**
- **소자에서 논리로**: 트랜지스터(MOSFET), CMOS 인버터, 논리 게이트
- **상태 보존과 클록**: Flip-Flop과 조합 논리회로(Combinational Logic)
- **RTL 설계 & 시뮬레이션 검증**: Verilog/SystemVerilog, Testbench, UVM
- **Logic Synthesis & Timing Closure**: Setup/Hold Time, Static Timing Analysis (STA)
- **P&R (Place & Route) & Floor Planning**: 물리적 배치와 배선 최적화
- **Silicon Sign-off & Tape-out**: DRC/LVS 검증, 포토마스크 제작
- **Wafer Fab 공정 & 첨단 패키징**: 2.5D(CoWoS), 3D 칩렛(Chiplet) 패키징

### 💾 Part 2. SSD Controller Architecture (스토리지 시스템 | Slide 23 ~ 34)
- **SSD 컨트롤러의 역할**: 비휘발성 NAND 플래시 메모리와 고속 호스트 인터페이스의 가교
- **NAND Flash 물리적 특성**: Block Erase, Page Read/Write, 전자 트랩과 마모 현상
- **Host Interface**: PCIe 5.0, NVMe 2.0 프로토콜과 고속 DMA 엔진
- **FTL (Flash Translation Layer)**: LBA(Logical Block Address) ↔ PBA(Physical Block Address) 매핑 매커니즘
- **수명 및 성능 극대화 알고리즘**:
  - Wear Leveling (Dynamic / Static)
  - Garbage Collection (GC) 및 Write Amplification Factor (WAF) 최소화
  - Data Integrity: 강력한 ECC / LDPC 에러 정정 엔진
  - Multi-Channel / Multi-Way 병렬성 극대화 구조

### ⚡ Part 3. AI Supercomputer & Systems Perspective (Slide 35 ~ 46)
- **컴퓨팅 패러다임의 대전환**: CPU 중심 연산 → 대규모 GPU/가속기 클러스터
- **Agentic AI와 시스템 요구사항**: 다단계 추론, 대규모 Context Window, I/O 폭증
- **NVIDIA Vera Rubin 아키텍처 심층 분석**:
  - HBM4 초고대역폭 메모리
  - NVLink Fabric 6 스위치 네트워크
- **AI 클러스터 병목 현상과 해결책**:
  - GPU Memory Wall을 극복하기 위한 Memory Hierarchy (HBM → CXL / DDR → PCIe 5.0 SSD)
  - AI 랙 단위의 전력, 발열, 냉각(Liquid Cooling) 및 네트워크 토폴로지

### 💡 Part 4. 트렌드 & 엔지니어 인사이트 (Slide 47 ~ 52)
- **기술 트렌드 진화**: Chatbot → Prompt Engineering → Agentic AI & Harness Engineering
- **"AI가 사람을 모조리 대신하는가?"**
  - *"아닙니다. AI를 능숙하게 활용하는 다른 사람이 대신할 것입니다."*
- **엔지니어의 지속 가능한 성장 키워드**:
  - **탁월함 vs 특별함**
  - **데이터 vs 드라마**
  - **스펙 vs 스토리**
  - **Identity · Meta · Grit**

---

## 🛠️ GitHub 및 GitHub Pages 배포 방법

이 폴더의 파일들을 GitHub에 올려서 전 세계 누구나 접속 가능한 웹사이트로 배포하는 방법입니다.

### 방법 1. GitHub 웹사이트에서 바로 올리기 (가장 쉽고 추천!)

1. **GitHub 로그인 및 리포지토리 생성**:
   - [GitHub.com](https://github.com/)에 로그인합니다.
   - 우측 상단의 `+` 버튼 클릭 → **`New repository`** 선택
   - **Repository name** 입력: 예) `from-code-to-system`
   - **Public**으로 설정
   - `Add a README file` 체크박스는 **해제**한 채로 하단의 **`Create repository`** 클릭

2. **파일 업로드**:
   - 생성된 빈 리포지토리 페이지에서 **`uploading an existing file`** 링크 클릭
   - `from-code-to-system-web` 폴더 안의 모든 파일과 폴더를 드래그 앤 드롭합니다:
     - `index.html`
     - `README.md`
     - `From_Code_to_System.pdf`
     - `slides.json`
     - `slides/` 폴더 전체 (안의 `slide_01.webp` ~ `slide_52.webp`)
   - 하단의 **`Commit changes`** 버튼 클릭

3. **GitHub Pages 활성화 (무료 호스팅 웹사이트 만들기)**:
   - 리포지토리 상단의 **`Settings`** 탭 클릭
   - 좌측 사이드바에서 **`Pages`** 메뉴 선택
   - **Build and deployment > Source**: `Deploy from a branch` 선택
   - **Branch**: `main` 선택 / 폴더: `/ (root)` 선택 후 **`Save`** 클릭
   - 1~2분 뒤 페이지를 새로고침하면 상단에 **`Your site is live at https://<username>.github.io/<repository-name>/`** 주소가 나타납니다!

---

### 방법 2. Git CLI를 사용하여 배포하기

만약 로컬 컴퓨터에 Git이 설치되어 있다면 터미널에서 다음 명령어로 배포할 수 있습니다.

```bash
# 1. 작업 폴더로 이동
cd "C:\check\code to chip\from-code-to-system-web"

# 2. 로컬 git 초기화 및 커밋
git init
git add .
git commit -m "feat: Publish From Code to AI Cluster interactive web presentation"

# 3. 원격 저장소 연결 및 푸시
git branch -M main
git remote add origin https://github.com/<본인아이디>/from-code-to-system.git
git push -u origin main
```
이후 방법 1의 **3단계(Pages 설정)**와 동일하게 GitHub Pages를 켜주시면 됩니다.

---

## 📂 파일 구성 (Directory Structure)

```
from-code-to-system-web/
├── index.html                  # 인터랙티브 반응형 웹 프레젠테이션 앱
├── README.md                   # 리포지토리 소개 및 배포 가이드 문서
├── From_Code_to_System.pdf     # 52슬라이드 고화질 원본 PDF (4.96 MB)
├── slides.json                 # 슬라이드별 제목, 파트, 텍스트 메타데이터 (JSON)
└── slides/                     # 1920x1080 고해상도 최적화 WebP 슬라이드 이미지 (4.35 MB)
    ├── slide_01.webp
    ├── slide_02.webp
    ├── ...
    └── slide_52.webp
```

---

## 📄 License & Credits
- **Author**: 정우성 Distinguished Engineer (삼성전자 메모리사업부 CTRL개발팀)
- **Web App Design & Architecture**: High-Performance Responsive Web Presentation Engine
