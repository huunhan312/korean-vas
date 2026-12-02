// Course structure: parts and lessons.
// Single source for the home page, PLAN, PROGRESS and the lesson navigation.
// "file" is set only when the lesson page exists (path from the course root).
window.COURSE = {
  parts: [
    {
      n: 1, title: "기초 다지기", lessons: [1, 4], built: true,
      focus: "Defining things: A란 B를 말한다, A는 B의 일종이다",
      buildWhen: "when the student asks to start"
    },
    {
      n: 2, title: "시스템 구성", lessons: [5, 8], built: false,
      focus: "Roles and functions: ~을/를 담당하다, ~와/과 연동되다, passives (저장되다, 표출되다)",
      buildWhen: "after the Part 1 review quiz"
    },
    {
      n: 3, title: "분석기", lessons: [9, 12], built: false,
      focus: "Describing steps: 먼저, 그다음, ~한 후, ~을/를 기반으로, ~화 (경량화, 고도화)",
      buildWhen: "after the Part 2 review quiz"
    },
    {
      n: 4, title: "이벤트 검지", lessons: [13, 17], built: false,
      focus: "Conditions: ~할 경우, ~시, 이상/초과/이하/미만",
      note: "Lessons 16 and 17 have 6 events each. If that is too much for 3 sessions, split each into "
        + "2 lessons. There is no deadline, so splitting costs nothing. Decide at the Part 4 build.",
      buildWhen: "after the Part 3 review quiz"
    },
    {
      n: 5, title: "운영과 평가", lessons: [18, 21], built: false,
      focus: "Results and causes: ~% 향상/감소, ~(으)로 인해, ~에 따라",
      buildWhen: "after the Part 4 review quiz"
    },
    {
      n: 6, title: "실무", lessons: [22, 26], built: false,
      focus: "개조식, emails, comparisons: ~에 비해, 반면",
      buildWhen: "after the Part 5 review quiz"
    }
  ],

  openEnded: {
    title: "열린 학습 (open-ended)",
    start: 27,
    buildWhen: "after the core course test, one block at a time"
  },

  // Part 7+ blocks: about 4 lessons each. A new row is added before each block is built.
  blocks: [
    { n: 7, lessons: "27–30", topic: "chosen after the core course test", status: "not chosen" }
  ],

  lessons: [
    {
      n: 1, part: 1, section: 1, topic: "한자 roots와 Hán-Việt",
      key: "檢 검 · 知 지 · 率 율/률 roots; 받침 ↔ Vietnamese final sounds; false friends (성능, 감시, 관제, 인식)",
      file: "01_orientation/lesson01_hanja_roots.html"
    },
    {
      n: 2, part: 1, section: 1, topic: "발음·표기·약어",
      key: "율/률; sound changes (확률 [황뉼], 입력 [임녁]); abbreviations; loanword vs Sino-Korean; "
        + "이벤트/사건/사고/장애",
      file: "01_orientation/lesson02_pronunciation.html"
    },
    {
      n: 3, part: 1, section: 2, topic: "VAS의 이름과 역사",
      key: "지능형 CCTV, 영상분석; CCTV → DVR → NVR → 규칙 기반 → 딥러닝 → VLM; A는 B의 일종이다",
      file: "02_introduction/lesson03_names_history.html"
    },
    {
      n: 4, part: 1, section: 2, topic: "선별관제와 활용 분야", review: true,
      key: "관제요원, 선별관제, 통합관제센터, 활용 분야; 재난/사고/장애; part review quiz",
      file: "02_introduction/lesson04_selective_monitoring.html"
    },
    {
      n: 5, part: 2, section: 3, topic: "전체 구성도와 카메라",
      key: "system diagram; 고정형·PTZ·열화상, 화각, 해상도, 프레임레이트"
    },
    {
      n: 6, part: 2, section: 3, topic: "네트워크와 VMS",
      key: "RTSP, ONVIF, 코덱, 대역폭; 녹화, 재생, 검색, 보존기간"
    },
    {
      n: 7, part: 2, section: 3, topic: "분석기·검지기·후처리 개요, UI와 DB",
      key: "관제 화면, 이벤트 이력, 메타데이터, 로그, 사용자 권한"
    },
    {
      n: 8, part: 2, section: 3, topic: "외부 연동", review: true,
      key: "방송, 경광등, 문자 전송, API; 영상/화면/비디오, 설치/설정; part review quiz"
    },
    {
      n: 9, part: 3, section: 4, topic: "분석 파이프라인",
      key: "simple (검출 → 규칙) vs complex (검출 → 추적 → 자세 → 행동 → VLM)"
    },
    {
      n: 10, part: 3, section: 4, topic: "모델 유형 ①",
      key: "분류, 객체 검출, 분할, 자세 추정, 객체 추적, 재식별"
    },
    {
      n: 11, part: 3, section: 4, topic: "모델 유형 ②",
      key: "문자 인식, 차량번호 인식, 얼굴 인식, 행동 인식, 이상 탐지, VLM, 오픈어휘 검출"
    },
    {
      n: 12, part: 3, section: 4, topic: "실행 환경과 모델 생애주기", review: true,
      key: "GPU·엣지·NPU, 경량화, 양자화; 학습 → 배포; 감지/검지/탐지/검출/인식/식별; part review quiz"
    },
    {
      n: 13, part: 4, section: 5, topic: "공통 규칙 어휘 + 사람 ①",
      key: "ROI, 검지선, 체류시간, 임계치; 침입, 배회·체류, 월책"
    },
    {
      n: 14, part: 4, section: 5, topic: "사람 ②",
      key: "쓰러짐, 싸움, 군집·밀집, 안전모 미착용"
    },
    {
      n: 15, part: 4, section: 5, topic: "차량·교통 + 방치물품",
      key: "불법 주정차, 역주행, 교통사고, 차량번호 인식, 방치물품"
    },
    {
      n: 16, part: 4, section: 5, topic: "물체·재난·비행체",
      key: "물체 사라짐, FOD, 화재, 침수, 조류·야생동물, 드론"
    },
    {
      n: 17, part: 4, section: 5, topic: "장비 + 검색·연계", review: true,
      key: "가림·훼손, 화각 변경, 장비이상, 얼굴 검색, 인상착의 검색, 위치 연계; part review quiz"
    },
    {
      n: 18, part: 5, section: 6, topic: "관제 운영과 후처리",
      key: "경보 표출 → 확인 → 판정 → 조치 → 종결; 경보/알람/알림/통보"
    },
    {
      n: 19, part: 5, section: 7, topic: "성능 평가 어휘",
      key: "정탐·오탐·미탐, 탐지율, 오경보, 정밀도, 재현율, mAP, IoU"
    },
    {
      n: 20, part: 5, section: 7, topic: "시험과 인증",
      key: "시험 계획서·성적서, 검수 기준, 장시간 시험, 인증; writing results"
    },
    {
      n: 21, part: 5, section: 8, topic: "개인정보와 법규", review: true,
      key: "마스킹, 비식별화, 보존기간, 반출 승인; part review quiz"
    },
    {
      n: 22, part: 6, section: 9, topic: "프로젝트·공공사업 용어",
      key: "RFP → 제안서 → 착수 → 검수 → 납품; 발주처, 감리; SFR·PER·QUR"
    },
    {
      n: 23, part: 6, section: 10, topic: "문체, 주간보고, 이메일",
      key: "합쇼체/해요체/개조식; ~완료, ~예정; 확인 부탁드립니다"
    },
    {
      n: 24, part: 6, section: 10, topic: "회의와 발표",
      key: "의견, 동의·반대, 회의록; 발표 시작·전환·마무리"
    },
    {
      n: 25, part: 6, section: 11, topic: "대표 VAS 제품",
      key: "global top-5 + Korean market; 사양, 특장점, 도입 사례; ~에 비해"
    },
    {
      n: 26, part: 6, section: 12, topic: "종합 과제와 복습", review: true,
      key: "기능 설명서, 주간보고, 이메일, 5-minute presentation; core course test"
    }
  ]
};
