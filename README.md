# Korean for Video Analytics Systems (VAS)

A self-study course in the Korean used at work in video analytics (AI CCTV): Sino-Korean terms, document style
and work communication. Lessons are web pages with Hán-Việt notes, 🔊 Korean speech, flashcards and quizzes.

**How to open the course**
- Online, on a PC or a phone: this repo's GitHub Pages site. The home page is `index.html`; the address is
  `https://<username>.github.io/<repo-name>/` (Settings → Pages shows it).
- Offline: clone or download this repo and open `index.html` in a browser.

This README is also the syllabus: the course rules, the course map and the content of every section.
Working notes: [WORKLOG.md](WORKLOG.md).

---

- Student : Nhan Nguyen
- Teacher : Claude
- Purpose : Teacher makes the materials. Student learns the Korean used at work in the VAS field.
- Length  : no time limit. The course continues until the student decides to stop.
- Focus   : language and vocabulary. The technology is only the context for learning Korean.

## Course rules

### Student profile
- Korean level: about TOPIK 4. Can talk with colleagues at a basic level.
- First language: Vietnamese. Second language: English.
- Study time: 1 hour a day, 3 days a week (days not fixed) = 3 hours per week.
- Job: AI engineer. Already knows the technology (YOLO, ROI, tracking...). The hard part is the Korean.
- Main gaps to close:
   - technical Sino-Korean words (한자어)
   - document style: 개조식 bullets, formal written Korean (~함, ~하고자 함)
   - near-synonyms (감지 / 검지 / 탐지)

### Goals of the core course (lessons 1–26)
- Read Korean VAS documents: specs, requirements, test plans, brochures.
- Write a weekly report (주간보고) and work emails in Korean.
- Explain one VAS feature in Korean in a meeting or a 5-minute presentation.
- Know about 600 core terms (★ and ☆, see Vocabulary rules).

After the core course, learning continues with open-ended blocks (section 13).

### No deadline
- There is no end date and no fixed schedule. The plan counts lessons, not weeks or months.
- One lesson = 3 sessions of 1 hour. At 3 sessions a week, that is about one lesson per week.
- Missing a week is fine. Continue from where you stopped.
- A lesson that is too big can be split into two. There is no time cost.

### Language rules
- Lesson text is in Korean, with short sentences.
- Start at TOPIK 4 level. Move step by step toward real document style (by about section 10).
- A hard word gets a Hán-Việt hint and a short English note the first time it appears.
- English explains language points (word choice, nuance, register), not the technology.
- English help fades: often in Part 1, almost none from Part 6 on.

### Vocabulary rules
- Word table columns: 한국어 | 한자 | Tiếng Việt (Hán-Việt) | English | 예문
- Every word has a tier:
   - ★ = must say and write
   - ☆ = must recognize when reading
- A work word is never removed because it is hard. Only its tier and its help change.
- Mark Hán-Việt false friends (same root, different meaning), e.g. 성능 性能 = performance, not "tính năng".
- One shared glossary (용어집) is the single source for all lessons. Same word = same meaning everywhere.
- Pace: 20–30 new words per lesson.

### Examples
- Generic only. No real project, customer, or company names.
- Use placeholders: A 시청, B 공항, C 공장, D 물류센터.
- Exception: section 11 (products) names real, public products by design.

### Format
- One scrolling HTML page per lesson (not slides), with diagrams and examples.
- Diagrams: inline SVG, Korean labels, English shown on hover.
- A button hides/shows the English and Vietnamese, for self-test.
- 🔊 buttons read Korean with the device's own Korean voice (ko-KR), so there are no audio files.
  Windows has Heami; iPhone and Mac have their own Korean voice. A 🐢 button slows the speech.
- Hosted on GitHub Pages (works on PC and iPhone); also works offline from a downloaded copy.
  No CDN, no web fonts (system Korean fonts: Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR).
- Every link is relative, so the site works from any folder or web address.
- All pages share `assets/course.css` and `assets/course.js`. Lesson topics live in `assets/course_data.js`,
  words in `glossary/glossary.js`.
- A short quiz at the end of each lesson. It gives a result line (score + missed words) to send to Claude.

### Lesson shape (same for every lesson)
1. 학습 목표 — the goal in one line
2. 핵심 어휘 — word table (see Vocabulary rules)
3. 다이어그램 — Korean labels
4. 읽기 — a short real-style text (spec, brochure, report, email)
5. 문형 — 1–2 sentence patterns
6. 헷갈리는 말 — words that are easy to confuse
7. 연습 — fill in the blank, matching, label the diagram, write 2 sentences
8. 복습 — words from 2 and 4 lessons ago

One lesson = 3 sessions of 1 hour. The lesson page marks each session:
- 1회차: steps 1–3 (new words)
- 2회차: steps 4–6 (use the words)
- 3회차: steps 7–8 + quiz (check)

### Build plan
- This file is the syllabus: what to learn, and the rules. `StudentNhan/PLAN.html` shows the list of lessons.
- Lesson pages are built one part at a time (4–5 lessons), not all at once.
- Before building a part, read `StudentNhan/progress_data.js` and adjust:
   - pace (20–30 words per lesson)
   - help (more Hán-Việt hints, more examples)
   - review (missed words come back more often)
   - tier (a rare, very formal word may move from ★ to ☆)
- The student sends quiz result lines to Claude. Claude records them in `StudentNhan/progress_data.js`,
  which `StudentNhan/PROGRESS.html` shows.
- Claude records build notes and plan changes in WORKLOG.md (the only working Markdown file besides this one).
- Publishing: Claude only changes files and runs `python tools/check_course.py`. The student does all git work
  (commit, push); GitHub Pages then updates the site in about a minute.

### Folder layout
```
Course_KoreanVAS/
├── README.md               syllabus: what to learn, and the rules (this file; also the GitHub front page)
├── WORKLOG.md              working notes for the next session: decisions, file map, open items
├── index.html              course home: start here (also the GitHub Pages home page)
├── .nojekyll               empty file: GitHub Pages serves the files as they are (no Jekyll build)
├── .gitignore              system files git should skip
├── tools/                  check_course.py: checks to run after every build
├── assets/                 course.css, course.js (shared page engine), course_data.js (parts + lessons)
├── glossary/               glossary.js (shared 용어집, one source for all lessons) + index.html
├── StudentNhan/            PLAN.html, PROGRESS.html, progress_data.js (the student's own pages and data)
├── 01_orientation/         one HTML page per lesson: lessonNN_<topic>.html
├── 02_introduction/
└── ...                     one folder per section (01–12), then one per Part 7+ block
```

## Course map

Core course: 26 lessons in 6 parts. Then Part 7+ continues with no end.

| Part | Lessons | Sections | Language focus |
|---|---|---|---|
| 1 | 1–4 | 1. 오리엔테이션, 2. VAS 소개 | Defining things: A란 B를 말한다, A는 B의 일종이다 |
| 2 | 5–8 | 3. 구성 요소 | Roles: ~을/를 담당하다, ~와/과 연동되다, passives (저장되다, 표출되다) |
| 3 | 9–12 | 4. 분석기 | Steps: 먼저, 그다음, ~한 후, ~을/를 기반으로, ~화 (경량화, 고도화) |
| 4 | 13–17 | 5. 이벤트 검지 | Conditions: ~할 경우, ~시, 이상/초과/이하/미만 |
| 5 | 18–21 | 6. 관제·후처리, 7. 평가·시험·인증, 8. 법규 | Results and causes: ~% 향상/감소, ~(으)로 인해 |
| 6 | 22–26 | 9. 프로젝트, 10. 커뮤니케이션, 11. 제품, 12. 종합 과제 | 개조식, emails, comparisons: ~에 비해, 반면 |
| 7+ | 27 → | 13. Open-ended blocks | Chosen for each block |

- A review quiz at the end of each part and each Part 7+ block.
- After lesson 26: the core course test (all ★ words so far).

### Confusing words (planned lessons)

| Words | Section |
|---|---|
| 율 / 률 (spelling) | 1 |
| 영상 / 화면 / 비디오, 설치 / 설정 | 3 |
| 감지 / 검지 / 탐지 / 검출 / 인식 / 식별 | 4, 5 |
| 이상 / 초과 / 이하 / 미만; 이상 (以上, ≥) vs 이상 (異常, abnormal) | 5 |
| 경보 / 알람 / 알림 / 통보 | 6 |
| 오탐 / 미탐 / 오경보 / 오인식 | 7 |
| 합쇼체 / 해요체 / 개조식 | 10 |

## 1. 오리엔테이션 — how to learn VAS vocabulary
- 한자 roots: one character opens many words.
   - 檢 검 (kiểm): 검지, 검출, 검사, 검증, 검수
   - 知 지 (tri): 검지, 감지, 탐지, 인지
   - 率 율/률 (suất): 탐지율, 인식률, 오탐률
- Hán-Việt bridge: 침입 侵入 = xâm nhập, 경보 警報 = cảnh báo, 분석 分析 = phân tích, 검증 檢證 = kiểm chứng
- Hán-Việt false friends:
   - 성능 性能 = performance (VN "tính năng" = feature; Korean "feature" = 기능)
   - 감시 監視 = surveillance (VN "giám thị" = exam supervisor)
   - 인식 認識 = recognition in VAS, e.g. 얼굴 인식 (VN "nhận thức" = awareness)
- Spelling: 율 after a vowel or ㄴ (탐지율), 률 after other final consonants (인식률, 오탐률).
- Sound changes in technical words: 인식률 [인싱뉼], 확률 [황뉼], 정확도 [정확또].
- Abbreviations: how Koreans say them (NVR 엔브이알, ROI 알오아이, FPS 에프피에스).
- Loanwords (외래어): 카메라, 서버, 채널, 스트림, 프레임, 이벤트, 라벨링.
  When does Korean use a loanword, and when a Sino-Korean word? (알람 vs 경보)
- How to use this course: tiers, review, quiz, and sending quiz results to Claude (PROGRESS page).

## 2. VAS 소개
- What Korean colleagues call it: 지능형 CCTV, 지능형 영상분석, 영상분석 솔루션, 관제 시스템.
  The word "VAS" is rarely said.
- History: 아날로그 CCTV → DVR → IP 카메라·NVR → 규칙 기반 영상분석 → 딥러닝 → VLM
- Why it is needed: one 관제요원 watches hundreds of cameras → 선별관제
  (AI chooses which screens a person should look at).
- Where it is used: 스마트시티·통합관제센터, 교통, 공항·항만, 국방, 산업안전, 유통·매장, 재난 대응
- Basic words: 영상, 화면, 채널, 프레임, 실시간, 녹화, 재생, 관제, 감시

## 3. VAS 구성 요소
- Start with one whole-system diagram: 카메라 → VMS → 분석기 → 이벤트 검지기 → 후처리 → UI·DB
- 카메라·엣지 장비: 고정형, PTZ, 돔, 열화상, 화각, 해상도, 프레임레이트, 설치 위치·높이
- 네트워크·스트리밍: RTSP, ONVIF, 코덱 (H.264 / H.265), 대역폭, 지연
- 영상 관리 시스템 (VMS): 채널 등록, 실시간 영상, 녹화, 재생, 검색, NVR, 스토리지, 보존기간
- 분석기 (Analyzer): overview only (details in section 4)
- 이벤트 검지기 (Event scanner): overview only (details in section 5)
- UI와 DB: 관제 화면, 설정 화면, 이벤트 이력, 메타데이터, 로그, 사용자 권한
- 이벤트 후처리: overview only (details in section 6)
- 외부 연동: 방송 장비, 경광등, 문자 (SMS) 전송, 통합 플랫폼, API

## 4. 분석기 (Analyzer)
- Analysis pipeline, with a diagram and the data at each step (박스, ID, 관절 좌표, 라벨):
   - Simple: one model + a rule. 객체 검출 → 검지선 규칙 → 이벤트
   - Complex: a chain of models. 객체 검출 → 추적 → 자세 추정 → 행동 분류 → VLM 확인
- Popular AI model types. One card each: Korean name, what it outputs, one example sentence.
   - 분류, 객체 검출, 분할, 자세 추정, 객체 추적, 재식별 (ReID)
   - 문자 인식 (OCR), 차량번호 인식 (LPR), 얼굴 인식, 행동 인식, 이상 탐지
   - VLM, 오픈어휘 검출
- Where the model runs: 서버 (GPU), 엣지 장비, NPU. Words: 추론, 처리 속도, 동시 처리 채널 수
- Making the model smaller and faster: 경량화, 양자화 (INT8), 최적화
- Model life cycle: 학습 데이터, 라벨링, 학습, 검증, 추가학습, 재학습, 배포

## 5. 이벤트 검지 (Event scanner)
- Common rule words first: 관심영역 (ROI), 검지선, 방향, 체류시간, 지속시간, 임계치, 감도, 스케줄, 확정 판정
- Every event uses one template, with a diagram:
  정의 · 다이어그램 · 검지 방식 · 설정 항목 · 경보 조건 · 오탐 원인 · 예문 3개
- Choose the words and diagrams so each event adds as much new vocabulary as possible.
- Events (about 24), grouped:
   - 사람: 침입, 배회·체류, 월책 (월담), 쓰러짐, 싸움, 군집·밀집, 안전모 미착용
   - 차량·교통: 불법 주정차, 역주행, 교통사고, 차량번호 인식
   - 물체: 방치물품 (유기), 물체 사라짐 (도난), FOD (이물질)
   - 환경·재난: 화재 (화염·연기), 침수
   - 동물·비행체: 조류·야생동물, 드론
   - 카메라·장비: 가림·훼손, 화각 변경, 장비이상 (영상 신호 끊김)
   - 검색·연계: 얼굴 검색, 인상착의 검색, 위치 연계
- Mark the events that have a public performance certification test (e.g. KISA 지능형 CCTV 성능 인증).
  Check the current list by web search when building.
- Practice number conditions: 이상 (≥), 초과 (>), 이하 (≤), 미만 (<)

## 6. 관제 운영과 이벤트 후처리
- Flow diagram: 이벤트 발생 → 경보 표출 (팝업) → 관제요원 확인 → 정탐·오탐 판정 → 조치 → 종결 → 보고
- 조치 words: 출동 요청, 현장 방송, 유관기관 통보 (112 · 119)
- Data saved: 스냅샷, 이벤트 클립, 메타데이터, 처리 이력
- After the event: 영상 검색, 영상 반출, 통계·리포트, 오탐 피드백 → 재학습

## 7. 성능 평가·시험·인증
- Result words: 정탐, 오탐, 미탐, 탐지율, 오경보, 정밀도, 재현율, F1, mAP, IoU, 혼동 행렬
- Test documents: 시험 계획서, 시험 절차서, 시험 성적서, 검수 기준
- Test types: 기능 시험, 성능 시험, 장시간 안정성 시험 (24시간), 현장 시험
- Certification: what a performance certification is, and the words used in it
- Writing results: 목표 대비, ~% 향상, ~% 감소, 채널당 하루 ~건 이하

## 8. 개인정보와 법규
- Words: 개인정보보호법, 영상정보처리기기, 안내판, 마스킹, 비식별화, 보존기간, 열람 요청, 반출 승인
- Overview only, for vocabulary. Not legal advice.

## 9. 프로젝트·공공사업 용어
- Project flow diagram:
  사업 공고 → 제안요청서 (RFP) → 제안서 → 제안 발표 → 계약 → 착수 → 설계 → 구축 → 시험 → 검수 → 납품 → 유지보수
- People and roles: 발주처, 수요기관, 주관사, 협력사, PM, 감리
- Requirement types: SFR (기능), PER (성능), QUR (품질), and others
- Reading practice: one generic requirement line, then the matching test line

## 10. 업무 커뮤니케이션
- Register: when to use 합쇼체, 해요체, 개조식, 문어체
- 주간보고 (개조식): ~완료, ~진행 중, ~예정, 이슈, 요청 사항
- 이메일: opening, closing, request, reply, scheduling (~드립니다, 확인 부탁드립니다, 회신 부탁드립니다)
- 회의: giving an opinion, agreeing, disagreeing politely, checking questions, 회의록
- 발표: opening, moving to the next part, closing, answering questions

## 11. 대표 VAS 제품
- Find the top-5 most well-known VAS products in the world by web search. State the criteria and the date.
  Cite the sources.
- Add 3–5 well-known products in the Korean market (public information only).
  Do not include the student's own company.
- Use it as a reading lesson. Brochure words: 제품 사양, 주요 기능, 특장점, 도입 사례, 레퍼런스, 라이선스, 호환성, 확장성
- Comparison grammar: ~에 비해, ~보다 우수하다, 반면
- Practice: compare two products in a Korean table, then write 3 sentences.

## 12. 종합 과제와 복습 (end of the core course)
- Write a one-page 기능 설명서 for one event at a generic site.
- Write one 주간보고 and one email about that work.
- Prepare a 5-minute presentation. Claude asks meeting-style questions; Student answers in Korean.
- Core course test: all ★ words so far.

## 13. Part 7+ — open-ended learning (no end)
- Starts after lesson 26 and continues until the student decides to stop.
- Built in blocks of about 4 lessons. Before each block, Claude proposes 2–3 topics based on the progress data,
  and the student picks one.
- Every block keeps the same rules, lesson shape and 3 sessions. Review of old ★ words never stops.
- Topic menu (examples; the menu can grow):
   - More events and fields: 항만, 철도·지하철, 스마트 팩토리, 건설 현장, 학교·어린이 보호구역
   - Reading series: generic RFP parts, test reports, technical manuals, Korean IT news about AI CCTV
   - Writing series: 기능 설명서, 장애 보고서, 회의록, 기술 제안서 sections
   - Speaking role-plays with Claude: 회의, 고객 문의 응대, 장애 대응 전화, 현장 설치 협의
   - Grammar for documents: 문어체 endings, 피동 / 사동, linking endings in long sentences
   - Weak-area repair: a block built only from the review queue
