// Shared glossary (용어집): the single source of words for all lessons.
// Fields: id, ko, hanja, vi (Hán-Việt reading), en, tier (★ say/write, ☆ recognize), lesson,
// pron (only when spoken differently), ff (false-friend warning), note, ex, exEn.
window.GLOSSARY = [
  // ---------- Lesson 1: 한자 roots와 Hán-Việt ----------
  {
    id: "한자어", ko: "한자어", hanja: "漢字語", vi: "hán tự ngữ", en: "Sino-Korean word",
    tier: "★", lesson: 1, pron: "[한짜어]",
    ex: "기술 문서의 단어는 대부분 한자어입니다.", exEn: "Most words in technical documents are Sino-Korean."
  },
  {
    id: "어휘", ko: "어휘", hanja: "語彙", vi: "ngữ vựng", en: "vocabulary", tier: "★", lesson: 1,
    ex: "이번 과에서는 VAS 어휘를 배웁니다.", exEn: "In this lesson we learn VAS vocabulary."
  },
  {
    id: "받침", ko: "받침", hanja: "", vi: "", en: "final consonant of a syllable", tier: "☆", lesson: 1,
    note: "Native Korean word (no hanja).",
    ex: "'검'의 받침은 ㅁ입니다.", exEn: "The final consonant of '검' is ㅁ."
  },
  {
    id: "검지", ko: "검지", hanja: "檢知", vi: "kiểm tri", en: "detection (of an event, by a rule)",
    tier: "★", lesson: 1, note: "Very common in Korean spec documents: 이벤트 검지.",
    ex: "A 시청 카메라에서 침입 이벤트가 검지되었습니다.",
    exEn: "An intrusion event was detected on an A City Hall camera."
  },
  {
    id: "검출", ko: "검출", hanja: "檢出", vi: "kiểm xuất", en: "detection (finding objects in an image)",
    tier: "★", lesson: 1, note: "객체 검출 = object detection.",
    ex: "이 모델은 사람과 차량을 검출합니다.", exEn: "This model detects people and vehicles."
  },
  {
    id: "검사", ko: "검사", hanja: "檢査", vi: "kiểm tra", en: "inspection, check", tier: "★", lesson: 1,
    ex: "설치 전에 카메라 상태를 검사합니다.", exEn: "We check the camera's condition before installation."
  },
  {
    id: "검증", ko: "검증", hanja: "檢證", vi: "kiểm chứng", en: "verification, validation",
    tier: "★", lesson: 1,
    ex: "새 모델의 정확도를 검증했습니다.", exEn: "We verified the accuracy of the new model."
  },
  {
    id: "검수", ko: "검수", hanja: "檢收", vi: "kiểm thu", en: "acceptance inspection (the customer checks and accepts)",
    tier: "★", lesson: 1, note: "In Vietnamese this is 'nghiệm thu'.",
    ex: "다음 달에 B 공항에서 시스템 검수가 있습니다.",
    exEn: "Next month there is a system acceptance inspection at B Airport."
  },
  {
    id: "감지", ko: "감지", hanja: "感知", vi: "cảm tri", en: "sensing (a sensor notices a change)",
    tier: "★", lesson: 1,
    ex: "센서가 움직임을 감지하면 조명이 켜집니다.", exEn: "When the sensor senses motion, the light turns on."
  },
  {
    id: "탐지", ko: "탐지", hanja: "探知", vi: "thám tri", en: "detection (searching for and finding)",
    tier: "★", lesson: 1,
    ex: "드론을 탐지하는 기능이 추가되었습니다.", exEn: "A drone detection feature was added."
  },
  {
    id: "인지", ko: "인지", hanja: "認知", vi: "nhận tri", en: "awareness, noticing (by a person)",
    tier: "☆", lesson: 1,
    ex: "관제요원이 상황을 빨리 인지해야 합니다.", exEn: "The operator must notice the situation quickly."
  },
  {
    id: "탐지율", ko: "탐지율", hanja: "探知率", vi: "thám tri suất", en: "detection rate", tier: "★", lesson: 1,
    ex: "이번 시험에서 탐지율은 92%였습니다.", exEn: "In this test the detection rate was 92%."
  },
  {
    id: "인식률", ko: "인식률", hanja: "認識率", vi: "nhận thức suất", en: "recognition rate",
    tier: "★", lesson: 1, pron: "[인싱뉼]",
    ex: "밤에는 번호판 인식률이 낮아집니다.", exEn: "At night the license plate recognition rate drops."
  },
  {
    id: "오탐", ko: "오탐", hanja: "誤探", vi: "ngộ thám", en: "false detection (false positive)",
    tier: "★", lesson: 1, note: "誤 오 = wrong, as in VN 'ngộ nhận'.",
    ex: "나뭇잎 그림자 때문에 오탐이 많이 발생했습니다.",
    exEn: "Many false detections happened because of leaf shadows."
  },
  {
    id: "확률", ko: "확률", hanja: "確率", vi: "xác suất", en: "probability", tier: "★", lesson: 1,
    pron: "[황뉼]", note: "Same meaning as VN 'xác suất'.",
    ex: "모델은 '사람'일 확률을 0.87로 계산했습니다.", exEn: "The model computed 0.87 as the probability of 'person'."
  },
  {
    id: "침입", ko: "침입", hanja: "侵入", vi: "xâm nhập", en: "intrusion", tier: "★", lesson: 1,
    pron: "[치밉]",
    ex: "울타리 안으로 침입한 사람을 검지합니다.", exEn: "It detects people who intrude inside the fence."
  },
  {
    id: "경보", ko: "경보", hanja: "警報", vi: "cảnh báo", en: "alarm, alert", tier: "★", lesson: 1,
    ex: "침입이 검지되면 경보가 울립니다.", exEn: "When an intrusion is detected, the alarm sounds."
  },
  {
    id: "분석", ko: "분석", hanja: "分析", vi: "phân tích", en: "analysis", tier: "★", lesson: 1,
    ex: "서버가 영상을 실시간으로 분석합니다.", exEn: "The server analyzes the video in real time."
  },
  {
    id: "영상", ko: "영상", hanja: "映像", vi: "ánh tượng", en: "video, image (from a camera)",
    tier: "★", lesson: 1, note: "Vietnamese says 'video / hình ảnh'; 영상 is the normal Korean word.",
    ex: "카메라 영상은 30일 동안 저장됩니다.", exEn: "Camera video is stored for 30 days."
  },
  {
    id: "감시", ko: "감시", hanja: "監視", vi: "giám thị", en: "surveillance, watching", tier: "★", lesson: 1,
    ff: "VN 'giám thị' = exam supervisor. KR 감시 = surveillance.",
    ex: "이 카메라는 주차장을 감시합니다.", exEn: "This camera watches the parking lot."
  },
  {
    id: "관제", ko: "관제", hanja: "管制", vi: "quản chế", en: "monitoring and control", tier: "★", lesson: 1,
    ff: "VN 'quản chế' = probation, controlled detention. KR 관제 = monitoring and control (관제센터).",
    ex: "C 공장 관제센터에서 카메라 50대를 관제합니다.", exEn: "The C Factory control center monitors 50 cameras."
  },
  {
    id: "성능", ko: "성능", hanja: "性能", vi: "tính năng", en: "performance", tier: "★", lesson: 1,
    ff: "VN 'tính năng' = feature. KR 성능 = performance. Feature = 기능.",
    ex: "새 서버는 성능이 두 배 좋아졌습니다.", exEn: "The new server's performance doubled."
  },
  {
    id: "기능", ko: "기능", hanja: "機能", vi: "cơ năng", en: "function, feature", tier: "★", lesson: 1,
    ex: "이 제품에는 얼굴 검색 기능이 있습니다.", exEn: "This product has a face search feature."
  },
  {
    id: "인식", ko: "인식", hanja: "認識", vi: "nhận thức", en: "recognition", tier: "★", lesson: 1,
    ff: "VN 'nhận thức' = awareness. In VAS, 인식 = recognition (얼굴 인식 = face recognition).",
    ex: "이 시스템은 번호판을 인식할 수 있습니다.", exEn: "This system can recognize license plates."
  },
  {
    id: "이상_abn", ko: "이상", hanja: "異常", vi: "dị thường", en: "abnormal, abnormality", tier: "★", lesson: 1,
    note: "Same sound as 以上 (or more) and 理想 (ideal).",
    ex: "이상 행동이 검지되면 관제요원에게 알립니다.",
    exEn: "When abnormal behavior is detected, the operator is notified."
  },
  {
    id: "이상_ge", ko: "이상", hanja: "以上", vi: "dĩ thượng", en: "or more (≥)", tier: "★", lesson: 1,
    note: "VN: 'trở lên'. 90% 이상 = 90% or more (90% is included).",
    ex: "목표 탐지율은 90% 이상입니다.", exEn: "The target detection rate is 90% or more."
  },
  {
    id: "이상_ideal", ko: "이상", hanja: "理想", vi: "lý tưởng", en: "ideal", tier: "☆", lesson: 1,
    ex: "낮에는 빛이 충분해서 이상적인 조건입니다.", exEn: "In daytime there is enough light, so conditions are ideal."
  },

  // ---------- Lesson 2: 발음·표기·약어 ----------
  {
    id: "발음", ko: "발음", hanja: "發音", vi: "phát âm", en: "pronunciation", tier: "★", lesson: 2,
    pron: "[바름]",
    ex: "'확률'의 발음은 [황뉼]입니다.", exEn: "The pronunciation of 확률 is [황뉼]."
  },
  {
    id: "표기", ko: "표기", hanja: "表記", vi: "biểu ký", en: "spelling, written form", tier: "☆", lesson: 2,
    ex: "외래어 표기를 틀리지 않게 조심하세요.", exEn: "Be careful not to misspell loanwords."
  },
  {
    id: "약어", ko: "약어", hanja: "略語", vi: "lược ngữ", en: "abbreviation (formal word)", tier: "★", lesson: 2,
    pron: "[야거]",
    ex: "VMS는 Video Management System의 약어입니다.", exEn: "VMS is the abbreviation of Video Management System."
  },
  {
    id: "줄임말", ko: "줄임말", hanja: "", vi: "", en: "abbreviation, short form (everyday word)",
    tier: "★", lesson: 2, pron: "[주림말]", note: "Native Korean word; 약어 is more formal.",
    ex: "'지자체'는 '지방자치단체'의 줄임말입니다.", exEn: "'지자체' is short for '지방자치단체' (local government)."
  },
  {
    id: "외래어", ko: "외래어", hanja: "外來語", vi: "ngoại lai ngữ", en: "loanword", tier: "★", lesson: 2,
    ex: "'카메라'와 '서버'는 외래어입니다.", exEn: "'Camera' and 'server' are loanwords."
  },
  {
    id: "비율", ko: "비율", hanja: "比率", vi: "tỷ suất", en: "ratio, proportion", tier: "★", lesson: 2,
    ex: "전체 경보 중 오탐의 비율은 10%입니다.", exEn: "False detections are 10% of all alarms."
  },
  {
    id: "효율", ko: "효율", hanja: "效率", vi: "hiệu suất", en: "efficiency", tier: "★", lesson: 2,
    note: "Same meaning as VN 'hiệu suất'.",
    ex: "선별관제를 쓰면 관제 효율이 높아집니다.", exEn: "Selective monitoring makes monitoring more efficient."
  },
  {
    id: "검출률", ko: "검출률", hanja: "檢出率", vi: "kiểm xuất suất", en: "detection rate (objects)",
    tier: "☆", lesson: 2,
    ex: "작은 물체는 검출률이 낮습니다.", exEn: "Small objects have a low detection rate."
  },
  {
    id: "오탐률", ko: "오탐률", hanja: "誤探率", vi: "ngộ thám suất", en: "false detection rate",
    tier: "★", lesson: 2, pron: "[오탐뉼]",
    ex: "새 모델은 오탐률이 절반으로 줄었습니다.", exEn: "The new model's false detection rate fell by half."
  },
  {
    id: "입력", ko: "입력", hanja: "入力", vi: "nhập lực", en: "input", tier: "★", lesson: 2,
    pron: "[임녁]", note: "Vietnamese usually says 'đầu vào'.",
    ex: "모델의 입력은 640×640 크기의 이미지입니다.", exEn: "The model input is a 640×640 image."
  },
  {
    id: "출력", ko: "출력", hanja: "出力", vi: "xuất lực", en: "output", tier: "★", lesson: 2,
    ex: "모델은 박스와 점수를 출력합니다.", exEn: "The model outputs boxes and scores."
  },
  {
    id: "관리", ko: "관리", hanja: "管理", vi: "quản lý", en: "management", tier: "★", lesson: 2,
    pron: "[괄리]",
    ex: "카메라 관리 화면에서 채널을 추가합니다.", exEn: "Add a channel on the camera management screen."
  },
  {
    id: "연락", ko: "연락", hanja: "連絡", vi: "liên lạc", en: "contact (getting in touch)", tier: "★", lesson: 2,
    pron: "[열락]",
    ex: "문제가 생기면 바로 연락 주세요.", exEn: "Please contact me right away if there is a problem."
  },
  {
    id: "협력", ko: "협력", hanja: "協力", vi: "hiệp lực", en: "cooperation", tier: "★", lesson: 2,
    pron: "[혐녁]",
    ex: "협력사와 함께 설치를 진행합니다.", exEn: "We do the installation together with a partner company."
  },
  {
    id: "정확도", ko: "정확도", hanja: "正確度", vi: "chính xác độ", en: "accuracy", tier: "★", lesson: 2,
    pron: "[정확또]",
    ex: "정확도를 높이려면 데이터가 더 필요합니다.", exEn: "We need more data to raise accuracy."
  },
  {
    id: "확대", ko: "확대", hanja: "擴大", vi: "khuếch đại", en: "zoom in, enlarge", tier: "★", lesson: 2,
    pron: "[확때]",
    ex: "화면을 확대해서 번호판을 확인했습니다.", exEn: "I zoomed in on the screen and checked the plate."
  },
  {
    id: "설정", ko: "설정", hanja: "設定", vi: "thiết định", en: "setting, configuration", tier: "★", lesson: 2,
    pron: "[설쩡]", note: "Speech often uses 세팅; documents use 설정.",
    ex: "검지 구역 설정을 변경했습니다.", exEn: "I changed the detection zone setting."
  },
  {
    id: "세팅", ko: "세팅", hanja: "", vi: "", en: "setup, setting (spoken)", tier: "☆", lesson: 2,
    ex: "카메라 세팅은 내일 끝낼게요.", exEn: "I'll finish the camera setup tomorrow."
  },
  {
    id: "시험", ko: "시험", hanja: "試驗", vi: "thí nghiệm", en: "test, exam", tier: "★", lesson: 2,
    ff: "VN 'thí nghiệm' = experiment. KR 시험 = test or exam (성능 시험 = performance test).",
    ex: "다음 주에 성능 시험을 진행합니다.", exEn: "We run the performance test next week."
  },
  {
    id: "자료", ko: "자료", hanja: "資料", vi: "tư liệu", en: "materials, data, documents", tier: "★", lesson: 2,
    ex: "회의 자료를 미리 보내 드리겠습니다.", exEn: "I will send the meeting materials in advance."
  },
  {
    id: "사건", ko: "사건", hanja: "事件", vi: "sự kiện", en: "case, incident (crime or police)",
    tier: "★", lesson: 2, pron: "[사껀]",
    ff: "VN 'sự kiện' = event. KR 사건 = a crime or police case. A VAS event is 이벤트.",
    ex: "경찰이 사건 현장의 영상을 요청했습니다.", exEn: "The police requested video of the incident scene."
  },
  {
    id: "사고", ko: "사고", hanja: "事故", vi: "sự cố", en: "accident", tier: "★", lesson: 2,
    ff: "VN 'sự cố' = technical problem. KR 사고 = accident (교통사고). A system failure is 장애.",
    ex: "교차로에서 교통사고가 났습니다.", exEn: "A traffic accident happened at the intersection."
  },
  {
    id: "장애", ko: "장애", hanja: "障礙", vi: "chướng ngại", en: "failure, outage (of a system)",
    tier: "★", lesson: 2,
    ff: "VN 'chướng ngại' = obstacle. KR 장애 = system failure (서버 장애); it can also mean disability.",
    ex: "어젯밤 서버 장애로 녹화가 멈췄습니다.", exEn: "Last night recording stopped because of a server failure."
  },
  {
    id: "이벤트", ko: "이벤트", hanja: "", vi: "", en: "event (detected by a VAS)", tier: "★", lesson: 2,
    ex: "오늘 침입 이벤트가 3건 발생했습니다.", exEn: "Three intrusion events occurred today."
  },
  {
    id: "알람", ko: "알람", hanja: "", vi: "", en: "alarm (spoken, on screen)", tier: "★", lesson: 2,
    ex: "알람이 울리면 화면을 확인하세요.", exEn: "When the alarm goes off, check the screen."
  },
  {
    id: "모니터링", ko: "모니터링", hanja: "", vi: "", en: "monitoring", tier: "★", lesson: 2,
    ex: "서버 상태를 24시간 모니터링합니다.", exEn: "We monitor the server status 24 hours a day."
  },
  {
    id: "네트워크", ko: "네트워크", hanja: "", vi: "", en: "network", tier: "★", lesson: 2,
    note: "Standard spelling: 네트워크 (not 네트웍).",
    ex: "네트워크가 느리면 영상이 끊깁니다.", exEn: "If the network is slow, the video breaks up."
  },
  {
    id: "메시지", ko: "메시지", hanja: "", vi: "", en: "message", tier: "☆", lesson: 2,
    note: "Standard spelling: 메시지 (not 메세지).",
    ex: "경보 메시지가 관리자에게 전송됩니다.", exEn: "An alarm message is sent to the administrator."
  },

  // ---------- Lesson 3: VAS의 이름과 역사 ----------
  {
    id: "지능형", ko: "지능형", hanja: "知能型", vi: "tri năng hình", en: "intelligent (type)", tier: "★", lesson: 3,
    ex: "지능형 CCTV는 영상을 스스로 분석합니다.", exEn: "An intelligent CCTV analyzes video by itself."
  },
  {
    id: "영상분석", ko: "영상분석", hanja: "映像分析", vi: "ánh tượng phân tích", en: "video analytics",
    tier: "★", lesson: 3,
    ex: "영상분석 서버 한 대가 채널 32개를 처리합니다.", exEn: "One video analytics server handles 32 channels."
  },
  {
    id: "솔루션", ko: "솔루션", hanja: "", vi: "", en: "solution (product)", tier: "★", lesson: 3,
    ex: "그 회사는 영상분석 솔루션을 판매합니다.", exEn: "That company sells a video analytics solution."
  },
  {
    id: "정의", ko: "정의", hanja: "定義", vi: "định nghĩa", en: "definition", tier: "★", lesson: 3,
    note: "Same as VN 'định nghĩa'.",
    ex: "먼저 용어의 정의를 확인합시다.", exEn: "Let's check the definitions of the terms first."
  },
  {
    id: "일종", ko: "일종", hanja: "一種", vi: "nhất chủng", en: "a kind of", tier: "★", lesson: 3,
    pron: "[일쫑]",
    ex: "DVR은 녹화기의 일종입니다.", exEn: "A DVR is a kind of recorder."
  },
  {
    id: "녹화", ko: "녹화", hanja: "錄畫", vi: "lục họa", en: "(video) recording", tier: "★", lesson: 3,
    pron: "[노콰]",
    ex: "모든 채널을 24시간 녹화합니다.", exEn: "All channels are recorded 24 hours a day."
  },
  {
    id: "녹화기", ko: "녹화기", hanja: "錄畫機", vi: "lục họa cơ", en: "recorder", tier: "★", lesson: 3,
    pron: "[노콰기]",
    ex: "옛날에는 테이프 녹화기를 사용했습니다.", exEn: "In the past, tape recorders were used."
  },
  {
    id: "저장", ko: "저장", hanja: "貯藏", vi: "trữ tàng", en: "saving, storage", tier: "★", lesson: 3,
    note: "VN 'tàng trữ' uses the same characters in reverse order.",
    ex: "이벤트 영상은 서버에 저장됩니다.", exEn: "Event video is saved on the server."
  },
  {
    id: "재생", ko: "재생", hanja: "再生", vi: "tái sinh", en: "playback", tier: "★", lesson: 3,
    ff: "VN 'tái sinh' = rebirth. KR 재생 = playback (영상 재생).",
    ex: "어제 녹화한 영상을 재생해 보세요.", exEn: "Try playing back the video recorded yesterday."
  },
  {
    id: "해상도", ko: "해상도", hanja: "解像度", vi: "giải tượng độ", en: "resolution", tier: "★", lesson: 3,
    note: "Vietnamese says 'độ phân giải'.",
    ex: "해상도가 높으면 작은 물체도 잘 보입니다.", exEn: "With high resolution, even small objects are easy to see."
  },
  {
    id: "화질", ko: "화질", hanja: "畫質", vi: "họa chất", en: "image quality", tier: "★", lesson: 3,
    ex: "밤에는 화질이 떨어집니다.", exEn: "Image quality drops at night."
  },
  {
    id: "규칙", ko: "규칙", hanja: "規則", vi: "quy tắc", en: "rule", tier: "★", lesson: 3,
    note: "Same as VN 'quy tắc'.",
    ex: "선을 넘으면 경보를 내는 규칙을 만들었습니다.",
    exEn: "We made a rule that raises an alarm when the line is crossed."
  },
  {
    id: "기반", ko: "기반", hanja: "基盤", vi: "cơ bàn", en: "basis; -based", tier: "★", lesson: 3,
    note: "규칙 기반 = rule-based, 딥러닝 기반 = deep-learning-based.",
    ex: "초기 영상분석은 규칙 기반이었습니다.", exEn: "Early video analytics was rule-based."
  },
  {
    id: "딥러닝", ko: "딥러닝", hanja: "", vi: "", en: "deep learning", tier: "★", lesson: 3,
    ex: "딥러닝 모델은 사람과 그림자를 잘 구분합니다.", exEn: "Deep learning models tell people and shadows apart well."
  },
  {
    id: "학습", ko: "학습", hanja: "學習", vi: "học tập", en: "learning; training (a model)", tier: "★", lesson: 3,
    pron: "[학씁]", note: "VN 'học tập' is for people. KR 학습 is also used for models: 모델 학습.",
    ex: "새 데이터로 모델을 다시 학습했습니다.", exEn: "We trained the model again with new data."
  },
  {
    id: "추론", ko: "추론", hanja: "推論", vi: "suy luận", en: "inference", tier: "★", lesson: 3,
    note: "Same as VN 'suy luận'. In AI: running a trained model.",
    ex: "추론은 현장 장비에서 실행합니다.", exEn: "Inference runs on the on-site device."
  },
  {
    id: "발전", ko: "발전", hanja: "發展", vi: "phát triển", en: "development, progress", tier: "★", lesson: 3,
    pron: "[발쩐]",
    ex: "영상분석 기술은 빠르게 발전했습니다.", exEn: "Video analytics technology developed quickly."
  },
  {
    id: "등장", ko: "등장", hanja: "登場", vi: "đăng trường", en: "appearance, arrival (of something new)",
    tier: "★", lesson: 3, note: "Vietnamese would say 'xuất hiện'.",
    ex: "2010년대에 딥러닝이 등장했습니다.", exEn: "Deep learning appeared in the 2010s."
  },
  {
    id: "도입", ko: "도입", hanja: "導入", vi: "đạo nhập", en: "introduction, adoption (of a system)",
    tier: "★", lesson: 3,
    ex: "A 시는 작년에 지능형 CCTV를 도입했습니다.", exEn: "A City adopted intelligent CCTV last year."
  },
  {
    id: "세대", ko: "세대", hanja: "世代", vi: "thế đại", en: "generation", tier: "★", lesson: 3,
    note: "Vietnamese says 'thế hệ'.",
    ex: "이것은 3세대 영상분석 시스템입니다.", exEn: "This is a third-generation video analytics system."
  },
  {
    id: "초기", ko: "초기", hanja: "初期", vi: "sơ kỳ", en: "early stage", tier: "★", lesson: 3,
    ex: "초기 CCTV는 녹화만 할 수 있었습니다.", exEn: "Early CCTV could only record."
  },
  {
    id: "한계", ko: "한계", hanja: "限界", vi: "hạn giới", en: "limit, limitation", tier: "★", lesson: 3,
    note: "VN 'giới hạn' uses the same characters in reverse order.",
    ex: "규칙 기반 분석은 한계가 있었습니다.", exEn: "Rule-based analytics had limits."
  },
  {
    id: "오경보", ko: "오경보", hanja: "誤警報", vi: "ngộ cảnh báo", en: "false alarm", tier: "★", lesson: 3,
    ex: "비가 오면 오경보가 많이 발생했습니다.", exEn: "When it rained, many false alarms happened."
  },
  {
    id: "자동", ko: "자동", hanja: "自動", vi: "tự động", en: "automatic", tier: "★", lesson: 3,
    note: "Same as VN 'tự động'.",
    ex: "이벤트가 발생하면 영상이 자동으로 저장됩니다.", exEn: "When an event happens, the video is saved automatically."
  },

  // ---------- Lesson 4: 선별관제와 활용 분야 ----------
  {
    id: "관제요원", ko: "관제요원", hanja: "管制要員", vi: "quản chế yếu viên", en: "monitoring operator",
    tier: "★", lesson: 4,
    ex: "관제요원은 3교대로 근무합니다.", exEn: "Operators work in three shifts."
  },
  {
    id: "관제센터", ko: "관제센터", hanja: "管制-", vi: "quản chế + center", en: "control center",
    tier: "★", lesson: 4,
    ex: "관제센터에는 큰 화면이 여러 개 있습니다.", exEn: "The control center has several large screens."
  },
  {
    id: "통합관제센터", ko: "통합관제센터", hanja: "統合管制-", vi: "thống hợp quản chế + center",
    en: "integrated control center", tier: "★", lesson: 4, pron: "[통합꽌제센터]",
    note: "Usually run by a city or district (지자체).",
    ex: "A 시 통합관제센터는 카메라 3,000대를 관리합니다.",
    exEn: "A City's integrated control center manages 3,000 cameras."
  },
  {
    id: "선별관제", ko: "선별관제", hanja: "選別管制", vi: "tuyển biệt quản chế", en: "selective monitoring",
    tier: "★", lesson: 4, note: "AI picks the screens that a person should look at.",
    ex: "선별관제 시스템은 이상 상황이 있는 화면만 보여 줍니다.",
    exEn: "The selective monitoring system shows only screens with abnormal situations."
  },
  {
    id: "지자체", ko: "지자체", hanja: "地方自治團體", vi: "địa phương tự trị đoàn thể", en: "local government",
    tier: "★", lesson: 4, note: "Short form of 지방자치단체.",
    ex: "많은 지자체가 선별관제를 도입하고 있습니다.", exEn: "Many local governments are adopting selective monitoring."
  },
  {
    id: "인력", ko: "인력", hanja: "人力", vi: "nhân lực", en: "manpower, staff", tier: "★", lesson: 4,
    pron: "[일력]", note: "Same as VN 'nhân lực'.",
    ex: "관제 인력이 부족합니다.", exEn: "There are not enough monitoring staff."
  },
  {
    id: "부족", ko: "부족", hanja: "不足", vi: "bất túc", en: "shortage, lack", tier: "★", lesson: 4,
    note: "Vietnamese would say 'thiếu'.",
    ex: "인력이 부족해서 모든 화면을 볼 수 없습니다.",
    exEn: "Because there are not enough staff, not every screen can be watched."
  },
  {
    id: "집중", ko: "집중", hanja: "集中", vi: "tập trung", en: "concentration, focus", tier: "★", lesson: 4,
    pron: "[집쭝]", note: "Same as VN 'tập trung'.",
    ex: "사람은 많은 화면에 오래 집중하기 어렵습니다.", exEn: "It is hard for people to focus on many screens for long."
  },
  {
    id: "실시간", ko: "실시간", hanja: "實時間", vi: "thực thời gian", en: "real time", tier: "★", lesson: 4,
    pron: "[실씨간]", note: "VN 'thời gian thực' uses the same words in reverse order.",
    ex: "AI가 영상을 실시간으로 분석합니다.", exEn: "AI analyzes the video in real time."
  },
  {
    id: "화면", ko: "화면", hanja: "畫面", vi: "họa diện", en: "screen", tier: "★", lesson: 4,
    ex: "이벤트가 발생하면 화면에 팝업이 뜹니다.", exEn: "When an event happens, a popup appears on the screen."
  },
  {
    id: "채널", ko: "채널", hanja: "", vi: "", en: "channel (one camera's video stream)", tier: "★", lesson: 4,
    note: "In VAS, 1 channel ≈ 1 camera video.",
    ex: "서버 한 대가 채널 16개를 분석합니다.", exEn: "One server analyzes 16 channels."
  },
  {
    id: "활용", ko: "활용", hanja: "活用", vi: "hoạt dụng", en: "use, application", tier: "★", lesson: 4,
    pron: "[화룡]",
    ex: "지능형 CCTV는 여러 분야에 활용됩니다.", exEn: "Intelligent CCTV is used in many fields."
  },
  {
    id: "분야", ko: "분야", hanja: "分野", vi: "phân dã", en: "field, area", tier: "★", lesson: 4,
    pron: "[부냐]", note: "Vietnamese says 'lĩnh vực'.",
    ex: "교통 분야에서는 번호판 인식이 중요합니다.", exEn: "In the traffic field, license plate recognition is important."
  },
  {
    id: "스마트시티", ko: "스마트시티", hanja: "", vi: "", en: "smart city", tier: "★", lesson: 4,
    ex: "스마트시티에서는 CCTV가 다른 시스템과 연결됩니다.", exEn: "In a smart city, CCTV is connected to other systems."
  },
  {
    id: "교통", ko: "교통", hanja: "交通", vi: "giao thông", en: "traffic, transport", tier: "★", lesson: 4,
    ex: "교통 상황을 실시간으로 확인합니다.", exEn: "We check the traffic situation in real time."
  },
  {
    id: "항만", ko: "항만", hanja: "港灣", vi: "cảng loan", en: "port, harbor", tier: "★", lesson: 4,
    ex: "항만에서는 사람과 차량의 출입을 관리합니다.", exEn: "At ports, people and vehicles going in and out are managed."
  },
  {
    id: "국방", ko: "국방", hanja: "國防", vi: "quốc phòng", en: "national defense", tier: "★", lesson: 4,
    pron: "[국빵]", note: "Same as VN 'quốc phòng'.",
    ex: "국방 분야에서는 경계 감시에 활용됩니다.", exEn: "In defense, it is used for perimeter surveillance."
  },
  {
    id: "산업안전", ko: "산업안전", hanja: "産業安全", vi: "sản nghiệp an toàn", en: "industrial safety",
    tier: "★", lesson: 4, pron: "[사너반전]", note: "Vietnamese says 'an toàn lao động'.",
    ex: "공장에서는 산업안전을 위해 안전모 착용을 확인합니다.",
    exEn: "Factories check helmet wearing for industrial safety."
  },
  {
    id: "유통", ko: "유통", hanja: "流通", vi: "lưu thông", en: "distribution, retail", tier: "★", lesson: 4,
    ff: "VN 'lưu thông' = circulation, traffic flow. KR 유통 = distribution and retail (유통 매장 = retail store).",
    ex: "유통 매장에서는 방문객 수를 셉니다.", exEn: "Retail stores count their visitors."
  },
  {
    id: "재난", ko: "재난", hanja: "災難", vi: "tai nạn", en: "disaster", tier: "★", lesson: 4,
    ff: "VN 'tai nạn' = accident. KR 재난 = disaster (flood, fire). Accident = 사고.",
    ex: "홍수 같은 재난이 발생하면 CCTV로 현장을 확인합니다.",
    exEn: "When a disaster like a flood happens, the site is checked by CCTV."
  },
  {
    id: "대응", ko: "대응", hanja: "對應", vi: "đối ứng", en: "response, handling", tier: "★", lesson: 4,
    note: "재난 대응 = disaster response. VN would say 'ứng phó'.",
    ex: "재난 상황에서는 빠른 대응이 가장 중요합니다.", exEn: "In a disaster, a fast response matters most."
  }
];
