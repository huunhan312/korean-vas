// Shared engine for every course page.
// Needs (loaded before this file): course_data.js, glossary.js, and on student pages progress_data.js.
(function () {
  "use strict";

  const STORE = "kvas:";
  const body = document.body;
  const root = body.dataset.root || "";
  const course = window.COURSE || { parts: [], lessons: [], blocks: [] };
  const glossary = window.GLOSSARY || [];
  const progress = window.PROGRESS || null;
  const byId = {};
  glossary.forEach((w) => { byId[w.id] = w; });

  // ---------- small helpers ----------

  // Saved settings are optional: storage can be blocked, so every access is guarded.
  function load(key, fallback) {
    try {
      const v = localStorage.getItem(STORE + key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(STORE + key, JSON.stringify(value));
    } catch (e) {
      // Ignore: the page works without saved settings.
    }
  }

  function esc(s) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
    return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, (c) => map[c]);
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function numbers(text) {
    return String(text || "").split(",").map((s) => s.trim()).filter(Boolean).map(Number);
  }

  function lessonByN(n) {
    return course.lessons.find((l) => l.n === n);
  }

  function partOfLesson(n) {
    return course.parts.find((p) => n >= p.lessons[0] && n <= p.lessons[1]);
  }

  // ---------- messages on the page ----------

  function showError(msg) {
    let bar = document.getElementById("kvas-error");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "kvas-error";
      bar.className = "error-bar";
      body.prepend(bar);
    }
    bar.textContent += "⚠ " + msg + "   ";
  }

  window.addEventListener("error", (e) => showError(e.message));

  let noticeShown = false;

  function notice(msg) {
    if (noticeShown) {
      return;
    }
    noticeShown = true;
    const n = document.createElement("div");
    n.className = "notice";
    n.textContent = msg;
    body.prepend(n);
  }

  // ---------- sound (browser voice, ko-KR) ----------

  const sound = { voice: null, slow: load("slow", false) };

  function pickVoice() {
    if (!("speechSynthesis" in window)) {
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    sound.voice = voices.find((v) => /^ko/i.test(v.lang)) || null;
  }

  if ("speechSynthesis" in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  function say(text) {
    if (!("speechSynthesis" in window)) {
      notice("이 브라우저는 음성을 지원하지 않습니다. (This browser has no speech support.)");
      return;
    }
    if (!sound.voice) {
      pickVoice();
    }
    // iPhone may report an empty voice list at first but still speaks with lang ko-KR,
    // so warn only when the list is loaded and has no Korean voice.
    if (!sound.voice && window.speechSynthesis.getVoices().length) {
      notice("한국어 음성을 찾지 못했습니다. 기기 설정에서 한국어 음성을 추가하세요. (Add a Korean voice in settings.)");
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    if (sound.voice) {
      u.voice = sound.voice;
    }
    u.rate = sound.slow ? 0.6 : 0.95;
    window.speechSynthesis.speak(u);
  }

  function sayButton(text) {
    return "<button type=\"button\" class=\"say\" data-say=\"" + esc(text) + "\" title=\"듣기 (listen)\">🔊</button>";
  }

  // ---------- top bar and toggles ----------

  const show = { en: load("show-en", true), vi: load("show-vi", true) };

  function buildTopbar() {
    const bar = document.getElementById("topbar");
    if (!bar) {
      return;
    }
    bar.innerHTML =
      "<a href=\"" + root + "index.html\">🏠 홈</a>" +
      "<a href=\"" + root + "glossary/index.html\">📖 용어집</a>" +
      "<a href=\"" + root + "StudentNhan/PLAN.html\">🗓 계획</a>" +
      "<a href=\"" + root + "StudentNhan/PROGRESS.html\">📈 진도</a>" +
      "<span class=\"spacer\"></span>" +
      "<button type=\"button\" class=\"btn\" data-toggle=\"en\" title=\"Show or hide English\">EN</button>" +
      "<button type=\"button\" class=\"btn\" data-toggle=\"vi\" title=\"Show or hide Tiếng Việt\">VI</button>" +
      "<button type=\"button\" class=\"btn\" data-toggle=\"slow\" title=\"Slow speech\">🐢 느리게</button>";
  }

  function applyToggles() {
    body.classList.toggle("hide-en", !show.en);
    body.classList.toggle("hide-vi", !show.vi);
    document.querySelectorAll("[data-toggle]").forEach((b) => {
      const k = b.dataset.toggle;
      const on = k === "slow" ? sound.slow : show[k];
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  document.addEventListener("click", (e) => {
    const sayBtn = e.target.closest("[data-say]");
    if (sayBtn) {
      say(sayBtn.dataset.say);
      return;
    }
    const t = e.target.closest("[data-toggle]");
    if (!t) {
      return;
    }
    const k = t.dataset.toggle;
    if (k === "slow") {
      sound.slow = !sound.slow;
      save("slow", sound.slow);
    } else {
      show[k] = !show[k];
      save("show-" + k, show[k]);
    }
    applyToggles();
  });

  // ---------- words ----------

  // Two entries can share the same Korean spelling (이상 異常 / 以上); then show the hanja too.
  function displayKo(w) {
    const twins = glossary.filter((x) => x.ko === w.ko).length;
    return twins > 1 && w.hanja ? w.ko + " (" + w.hanja + ")" : w.ko;
  }

  function tierMark(w) {
    const title = w.tier === "★" ? "★ say and write" : "☆ recognize when reading";
    return "<span class=\"tier\" title=\"" + title + "\">" + esc(w.tier) + "</span>";
  }

  function wordHead() {
    return "<thead><tr><th></th><th>한국어</th><th>한자</th><th class=\"vi\">Tiếng Việt</th>" +
      "<th class=\"en\">English</th><th>예문</th></tr></thead>";
  }

  function wordRow(w) {
    const pron = w.pron ? " <span class=\"pron\">" + esc(w.pron) + "</span>" : "";
    const ff = w.ff ? "<div class=\"ff\">⚠ " + esc(w.ff) + "</div>" : "";
    const note = w.note ? "<div class=\"wnote\">" + esc(w.note) + "</div>" : "";
    const ex = w.ex
      ? esc(w.ex) + " " + sayButton(w.ex) + "<div class=\"ex-en en\">" + esc(w.exEn) + "</div>"
      : "";
    return "<tr>" +
      "<td>" + sayButton(w.ko) + "</td>" +
      "<td><span class=\"ko\">" + esc(w.ko) + "</span>" + tierMark(w) + pron + "</td>" +
      "<td class=\"c-hanja hanja\">" + esc(w.hanja || "—") + "</td>" +
      "<td class=\"vi\">" + esc(w.vi || "—") + ff + "</td>" +
      "<td class=\"en\">" + esc(w.en) + note + "</td>" +
      "<td>" + ex + "</td>" +
      "</tr>";
  }

  function missingRow(id) {
    return "<tr><td colspan=\"6\" class=\"missing\">⚠ missing word id: " + esc(id) + "</td></tr>";
  }

  function buildWordTables() {
    document.querySelectorAll("table[data-words]").forEach((table) => {
      const ids = table.dataset.words.split(",").map((s) => s.trim()).filter(Boolean);
      const rows = ids.map((id) => (byId[id] ? wordRow(byId[id]) : missingRow(id)));
      table.classList.add("words");
      table.innerHTML = wordHead() + "<tbody>" + rows.join("") + "</tbody>";
    });
  }

  // ---------- flashcards ----------

  function buildFlashcards(box) {
    const lessons = numbers(box.dataset.lessons);
    const tier = box.dataset.tier || "";
    let cards = glossary.filter((w) => lessons.includes(w.lesson) && (!tier || w.tier === tier));
    let i = 0;
    let open = false;

    function draw() {
      if (!cards.length) {
        box.innerHTML = "<p class=\"muted\">카드가 없습니다.</p>";
        return;
      }
      const w = cards[i];
      const back = open
        ? "<div class=\"back\"><div class=\"hanja\">" + esc(w.hanja || "—") + "</div>" +
          "<div class=\"vi\">" + esc(w.vi || "") + "</div>" +
          "<div class=\"en\">" + esc(w.en) + "</div>" +
          "<div>" + esc(w.ex || "") + "</div></div>"
        : "";
      box.innerHTML =
        "<div class=\"card\"><div class=\"front\">" + esc(displayKo(w)) + " " + sayButton(w.ko) + "</div>" +
        back + "</div>" +
        "<div class=\"fc-controls\">" +
        "<button type=\"button\" class=\"btn\" data-fc=\"prev\">◀ 이전</button>" +
        "<button type=\"button\" class=\"btn primary\" data-fc=\"flip\">" + (open ? "뜻 숨기기" : "뜻 보기") +
        "</button>" +
        "<button type=\"button\" class=\"btn\" data-fc=\"next\">다음 ▶</button>" +
        "<button type=\"button\" class=\"btn\" data-fc=\"shuffle\">🔀 섞기</button>" +
        "<span class=\"fc-count\">" + (i + 1) + " / " + cards.length + "</span></div>";
    }

    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-fc]");
      if (!b) {
        return;
      }
      const act = b.dataset.fc;
      if (act === "flip") {
        open = !open;
      } else if (act === "next") {
        i = (i + 1) % cards.length;
        open = false;
      } else if (act === "prev") {
        i = (i - 1 + cards.length) % cards.length;
        open = false;
      } else if (act === "shuffle") {
        cards = shuffle(cards);
        i = 0;
        open = false;
      }
      draw();
    });
    draw();
  }

  // ---------- quiz ----------

  function meaningQuestion(w, pool) {
    const others = shuffle(pool.filter((x) => x.ko !== w.ko && x.en !== w.en)).slice(0, 3);
    const opts = shuffle([w].concat(others));
    return {
      q: "「" + displayKo(w) + "」의 뜻은? (meaning)",
      options: opts.map((x) => x.en),
      answer: opts.indexOf(w),
      word: w.id
    };
  }

  function hanVietQuestion(w, pool) {
    const others = shuffle(pool.filter((x) => x.ko !== w.ko && x.vi)).slice(0, 3);
    const opts = shuffle([w].concat(others));
    return {
      q: "Hán-Việt \"" + w.vi + "\" (" + w.hanja + ") → 한국어로?",
      options: opts.map((x) => x.ko),
      answer: opts.indexOf(w),
      word: w.id
    };
  }

  // Auto questions alternate: meaning question, then Hán-Việt question (when the word has one).
  function autoQuestions(lessons, count) {
    const pool = glossary.filter((w) => lessons.includes(w.lesson) && w.tier === "★");
    return shuffle(pool).slice(0, count).map((w, n) => {
      return n % 2 === 1 && w.vi ? hanVietQuestion(w, pool) : meaningQuestion(w, pool);
    });
  }

  function questionHtml(q, n, key) {
    const opts = q.options.map((o, k) => {
      return "<label class=\"opt\"><input type=\"radio\" name=\"" + key + "-" + n + "\" value=\"" + k + "\"> " +
        esc(o) + "</label>";
    }).join("");
    return "<div class=\"q\" data-qn=\"" + n + "\"><div class=\"q-text\">" + (n + 1) + ". " + esc(q.q) +
      "</div>" + opts + "<div class=\"fb\"></div></div>";
  }

  function copyText(text, btn) {
    const done = () => { btn.textContent = "✔ 복사됨 (copied)"; };
    const fallback = () => {
      const t = document.createElement("textarea");
      t.value = text;
      body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
        done();
      } catch (e) {
        btn.textContent = "복사 실패 — select the text and copy it";
      }
      t.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function buildQuiz(box) {
    const key = box.dataset.quiz;
    const fixed = (window.QUIZ && window.QUIZ[key]) || [];
    const lessons = numbers(box.dataset.autoLessons);
    const autoCount = Number(box.dataset.auto || 0);
    const label = box.dataset.label || "Quiz";
    const kind = box.dataset.kind || "lesson";
    let qs = [];
    let summary = "";

    function start() {
      qs = fixed.concat(autoQuestions(lessons, autoCount));
      box.innerHTML = qs.map((q, n) => questionHtml(q, n, key)).join("") +
        "<div class=\"quiz-actions\"><button type=\"button\" class=\"btn primary\" data-q=\"check\">" +
        "채점하기 (check)</button></div><div class=\"result\"></div>";
    }

    function check() {
      let score = 0;
      const missed = [];
      qs.forEach((q, n) => {
        const picked = box.querySelector("input[name=\"" + key + "-" + n + "\"]:checked");
        const ok = !!picked && Number(picked.value) === q.answer;
        const item = box.querySelector("[data-qn=\"" + n + "\"]");
        const explain = q.explain ? " <span class=\"en\">— " + esc(q.explain) + "</span>" : "";
        item.classList.toggle("correct", ok);
        item.classList.toggle("wrong", !ok);
        item.querySelector(".fb").innerHTML = (ok ? "✔ 정답" : "✘ 정답: " + esc(q.options[q.answer])) + explain;
        if (ok) {
          score += 1;
        } else if (q.word && byId[q.word]) {
          missed.push(byId[q.word].ko);
        }
      });
      const unique = Array.from(new Set(missed));
      const missedText = unique.length ? unique.join(", ") : "none";
      summary = kind === "review"
        ? label + " quiz " + score + "/" + qs.length + ", missed: " + missedText
        : label + " done, quiz " + score + "/" + qs.length + ", missed: " + missedText;
      box.querySelector(".result").innerHTML =
        "<p class=\"score\">점수: " + score + " / " + qs.length + "</p>" +
        "<p>이 줄을 복사해서 Claude에게 보내세요. <span class=\"en\">(Copy this line and send it to Claude; " +
        "Claude updates your PROGRESS page.)</span></p>" +
        "<pre class=\"copy-text\">" + esc(summary) + "</pre>" +
        "<button type=\"button\" class=\"btn primary\" data-q=\"copy\">📋 복사 (copy)</button> " +
        "<button type=\"button\" class=\"btn\" data-q=\"retry\">다시 풀기 (new quiz)</button>";
    }

    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-q]");
      if (!b) {
        return;
      }
      if (b.dataset.q === "check") {
        check();
      } else if (b.dataset.q === "retry") {
        start();
      } else if (b.dataset.q === "copy") {
        copyText(summary, b);
      }
    });
    start();
  }

  // ---------- writing drafts and session checkboxes ----------

  function buildDrafts() {
    document.querySelectorAll("textarea.write[data-key]").forEach((t) => {
      t.value = load("draft:" + t.dataset.key, "");
      t.addEventListener("input", () => save("draft:" + t.dataset.key, t.value));
    });
  }

  function updateSessionCount() {
    const boxes = Array.from(document.querySelectorAll("input[data-session]"));
    const out = document.getElementById("session-count");
    if (out && boxes.length) {
      out.textContent = boxes.filter((b) => b.checked).length + "/" + boxes.length;
    }
  }

  function buildSessionChecks() {
    document.querySelectorAll("input[data-session]").forEach((c) => {
      c.checked = load("session:" + c.dataset.session, false);
      c.addEventListener("change", () => {
        save("session:" + c.dataset.session, c.checked);
        updateSessionCount();
      });
    });
    updateSessionCount();
  }

  // ---------- lesson navigation ----------

  function lessonLink(l, before, after) {
    if (!l) {
      return "<span></span>";
    }
    const text = before + l.n + "과 · " + esc(l.topic) + after;
    if (!l.file) {
      return "<span class=\"muted\">" + text + " (준비 중)</span>";
    }
    return "<a href=\"" + root + l.file + "\">" + text + "</a>";
  }

  function buildLessonNav() {
    const nav = document.getElementById("lesson-nav");
    const n = Number(body.dataset.lesson || 0);
    if (!nav || !n) {
      return;
    }
    nav.innerHTML = lessonLink(lessonByN(n - 1), "◀ ", "") + lessonLink(lessonByN(n + 1), "", " ▶");
  }

  // ---------- student progress helpers ----------

  function lessonStatus(n) {
    const rec = progress && progress.lessons && progress.lessons[n];
    return rec && rec.status ? rec.status : "todo";
  }

  function statusChip(s) {
    const cls = s === "done" ? "done" : s === "todo" ? "todo" : "doing";
    return "<span class=\"status " + cls + "\">" + esc(s) + "</span>";
  }

  // ---------- home page ----------

  function buildHome(box) {
    const parts = course.parts.map((p) => {
      const rows = course.lessons.filter((l) => l.part === p.n).map((l) => {
        const title = l.file ? "<a href=\"" + l.file + "\">" + esc(l.topic) + "</a>" : esc(l.topic);
        const flag = l.file ? "<span class=\"status built\">열림</span>" : "<span class=\"status todo\">준비 중</span>";
        return "<tr><td>" + l.n + "과</td><td>" + title + "</td><td>" + flag + "</td><td>" +
          statusChip(lessonStatus(l.n)) + "</td></tr>";
      }).join("");
      return "<h3>Part " + p.n + " · " + esc(p.title) + "</h3>" +
        "<div class=\"table-wrap\"><table><thead><tr><th>과</th><th>주제</th><th>페이지</th><th>진도</th>" +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    }).join("");
    const open = "<h3>Part 7+ · " + esc(course.openEnded.title) + "</h3>" +
      "<p>27과부터는 끝이 없습니다. 블록(약 4과)마다 주제를 함께 고릅니다. " +
      "<span class=\"en\">(No end: topics are chosen together, one block at a time.)</span></p>";
    box.innerHTML = parts + open;
  }

  // ---------- glossary page ----------

  function buildGlossaryPage(box) {
    const lessonNums = Array.from(new Set(glossary.map((w) => w.lesson))).sort((a, b) => a - b);
    box.innerHTML =
      "<div class=\"controls\">" +
      "<input type=\"search\" id=\"g-search\" placeholder=\"검색 (Korean, hanja, VN, EN)\">" +
      "<select id=\"g-lesson\"><option value=\"\">모든 과 (all lessons)</option>" +
      lessonNums.map((n) => "<option value=\"" + n + "\">" + n + "과</option>").join("") + "</select>" +
      "<select id=\"g-tier\"><option value=\"\">★ + ☆</option><option value=\"★\">★ only</option>" +
      "<option value=\"☆\">☆ only</option></select>" +
      "<span id=\"g-count\" class=\"muted\"></span></div>" +
      "<div class=\"table-wrap\"><table id=\"g-table\" class=\"words\"></table></div>";
    const search = box.querySelector("#g-search");
    const lessonSel = box.querySelector("#g-lesson");
    const tierSel = box.querySelector("#g-tier");

    function draw() {
      const q = search.value.trim().toLowerCase();
      const lesson = Number(lessonSel.value || 0);
      const tier = tierSel.value;
      const list = glossary.filter((w) => {
        if (lesson && w.lesson !== lesson) {
          return false;
        }
        if (tier && w.tier !== tier) {
          return false;
        }
        const hay = [w.ko, w.hanja, w.vi, w.en].join(" ").toLowerCase();
        return !q || hay.includes(q);
      });
      box.querySelector("#g-table").innerHTML = wordHead() + "<tbody>" + list.map(wordRow).join("") + "</tbody>";
      box.querySelector("#g-count").textContent = list.length + " / " + glossary.length + " 단어";
    }

    [search, lessonSel, tierSel].forEach((c) => c.addEventListener("input", draw));
    draw();
  }

  // ---------- PLAN page ----------

  function courseMapSvg() {
    const items = course.parts.map((p) => ({
      top: "Part " + p.n, mid: p.title, low: p.lessons[0] + "–" + p.lessons[1] + "과", built: p.built
    }));
    items.push({ top: "Part 7+", mid: "열린 학습", low: course.openEnded.start + "과 →", built: false, open: true });
    const w = 124;
    const gap = 14;
    const boxes = items.map((it, k) => {
      const x = 8 + k * (w + gap);
      const cls = it.open ? "d-box3" : it.built ? "d-box1" : "d-box";
      const arrow = k < items.length - 1
        ? "<line class=\"d-arrow\" x1=\"" + (x + w) + "\" y1=\"60\" x2=\"" + (x + w + gap - 2) + "\" y2=\"60\"/>"
        : "";
      return "<rect class=\"" + cls + "\" x=\"" + x + "\" y=\"14\" width=\"" + w + "\" height=\"92\" rx=\"10\"/>" +
        "<text class=\"d-s\" x=\"" + (x + w / 2) + "\" y=\"38\">" + esc(it.top) + "</text>" +
        "<text class=\"d-t\" x=\"" + (x + w / 2) + "\" y=\"66\">" + esc(it.mid) + "</text>" +
        "<text class=\"d-s\" x=\"" + (x + w / 2) + "\" y=\"92\">" + esc(it.low) + "</text>" + arrow;
    }).join("");
    const width = 16 + items.length * w + (items.length - 1) * gap;
    return "<figure class=\"diagram wide\"><svg viewBox=\"0 0 " + width + " 120\" role=\"img\" " +
      "aria-label=\"Course map: Parts 1 to 6, then open-ended Part 7+\">" + boxes + "</svg>" +
      "<figcaption>파란색 = 페이지 열림 (built) · 주황색 = 끝없는 열린 학습 (no end)</figcaption></figure>";
  }

  function lessonTable(p) {
    const rows = course.lessons.filter((l) => l.part === p.n).map((l) => {
      const page = l.file ? "<a href=\"" + root + l.file + "\">열기</a>" : "<span class=\"muted\">준비 중</span>";
      const review = l.review ? " <b>(review)</b>" : "";
      return "<tr><td>" + l.n + "</td><td>" + l.section + "</td><td>" + esc(l.topic) + review + "</td><td>" +
        esc(l.key) + "</td><td>" + page + "</td></tr>";
    }).join("");
    return "<div class=\"table-wrap\"><table><thead><tr><th>과</th><th>섹션</th><th>주제</th><th>핵심</th>" +
      "<th>페이지</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  function buildPlan(box) {
    const start = progress && progress.startDate ? progress.startDate : "아직 없음 (not set)";
    const facts = "<div class=\"cards\">" +
      "<div class=\"stat\"><div class=\"label\">시작일 (start date)</div><div class=\"value\">" + esc(start) +
      "</div></div>" +
      "<div class=\"stat\"><div class=\"label\">학습 시간 (study time)</div><div class=\"value\">주 3회 × 1시간" +
      "</div></div>" +
      "<div class=\"stat\"><div class=\"label\">속도 (pace)</div><div class=\"value\">과당 20–30단어</div></div>" +
      "<div class=\"stat\"><div class=\"label\">마감 (deadline)</div><div class=\"value\">없음 (none)</div></div>" +
      "</div>";
    const parts = course.parts.map((p) => {
      const note = p.note ? "<p class=\"note-en\">" + esc(p.note) + "</p>" : "";
      return "<h3>Part " + p.n + " · " + esc(p.title) + " (" + p.lessons[0] + "–" + p.lessons[1] + "과)</h3>" +
        "<p><b>문형 초점:</b> " + esc(p.focus) + "</p>" + note + lessonTable(p);
    }).join("");
    const blocks = course.blocks.map((b) => "<tr><td>" + b.n + "</td><td>" + esc(b.lessons) + "</td><td>" +
      esc(b.topic) + "</td><td>" + esc(b.status) + "</td></tr>").join("");
    const open = "<h3>Part 7+ · " + esc(course.openEnded.title) + " (" + course.openEnded.start + "과 →)</h3>" +
      "<p>끝이 없습니다. 블록마다 약 4과입니다. 블록 전에 Claude가 주제 2–3개를 제안하고, 학생이 하나를 고릅니다." +
      " <span class=\"en\">(No end. Before each block Claude proposes 2–3 topics from section 13 of the syllabus, " +
      "based on PROGRESS, and the student picks one.)</span></p>" +
      "<div class=\"table-wrap\"><table><thead><tr><th>블록</th><th>과</th><th>주제</th><th>상태</th></tr></thead>" +
      "<tbody>" + blocks + "</tbody></table></div>";
    const build = course.parts.map((p) => "<tr><td>" + p.n + "</td><td>" + p.lessons[0] + "–" + p.lessons[1] +
      "</td><td>" + esc(p.buildWhen) + "</td><td>" +
      (p.built ? "<span class=\"status built\">built</span>" : "<span class=\"status todo\">not built</span>") +
      "</td></tr>").join("") +
      "<tr><td>7+</td><td>" + course.openEnded.start + " →</td><td>" + esc(course.openEnded.buildWhen) +
      "</td><td><span class=\"status todo\">not built</span></td></tr>";
    const routine = document.getElementById("plan-routine");
    box.innerHTML = facts + courseMapSvg() + (routine ? routine.innerHTML : "") +
      "<h2>과 목록 (lessons)</h2>" + parts + open +
      "<h2>제작 일정 (build schedule)</h2><p>파트 하나씩 만듭니다. 만들기 전에 Claude가 진도를 읽고 조정합니다. " +
      "<span class=\"en\">(One part at a time; Claude reads PROGRESS first and adjusts the part.)</span></p>" +
      "<div class=\"table-wrap\"><table><thead><tr><th>Part</th><th>과</th><th>만드는 때</th><th>상태</th></tr>" +
      "</thead><tbody>" + build + "</tbody></table></div>";
  }

  // ---------- PROGRESS page ----------

  function progressMapSvg() {
    const cell = 34;
    const gap = 6;
    let x = 8;
    const parts = course.parts.map((p) => {
      const ls = course.lessons.filter((l) => l.part === p.n);
      const startX = x;
      const cells = ls.map((l) => {
        const s = lessonStatus(l.n);
        const cls = s === "done" ? "d-box2" : s === "todo" ? "d-box" : "d-box3";
        const out = "<rect class=\"" + cls + "\" x=\"" + x + "\" y=\"30\" width=\"" + cell + "\" height=\"" + cell +
          "\" rx=\"6\"><title>" + l.n + "과 · " + esc(l.topic) + " · " + esc(s) + "</title></rect>" +
          "<text class=\"d-s\" x=\"" + (x + cell / 2) + "\" y=\"52\">" + l.n + "</text>";
        x += cell + gap;
        return out;
      }).join("");
      const label = "<text class=\"d-s\" x=\"" + ((startX + x - gap) / 2) + "\" y=\"20\">Part " + p.n + "</text>";
      x += 14;
      return label + cells;
    }).join("");
    return "<figure class=\"diagram wide\"><svg viewBox=\"0 0 " + x + " 76\" role=\"img\" " +
      "aria-label=\"Progress map of the 26 core lessons\">" + parts + "</svg>" +
      "<figcaption>회색 = 시작 전 (todo) · 주황 = 진행 중 (1/3, 2/3) · 초록 = 완료 (done) · " +
      "칸에 마우스를 올리거나 칸을 누르면 주제가 보입니다.</figcaption></figure>";
  }

  function buildProgress(box) {
    if (!progress) {
      box.innerHTML = "<p class=\"missing\">progress_data.js was not loaded.</p>";
      return;
    }
    const done = course.lessons.filter((l) => lessonStatus(l.n) === "done");
    const doneSet = new Set(done.map((l) => l.n));
    const met = glossary.filter((w) => doneSet.has(w.lesson));
    const metStar = met.filter((w) => w.tier === "★").length;
    const started = course.lessons.some((l) => lessonStatus(l.n) !== "todo");
    const current = course.lessons.find((l) => lessonStatus(l.n) !== "done");
    const currentText = !started ? "시작 전 (not started)"
      : current ? current.n + "과 (" + lessonStatus(current.n) + ")" : "core course done";
    const reviews = progress.partReviews || {};
    const reviewsDone = Object.keys(reviews).filter((k) => reviews[k] && reviews[k].score).length;
    const queue = progress.reviewQueue || [];
    const stat = (label, value) => "<div class=\"stat\"><div class=\"label\">" + label + "</div>" +
      "<div class=\"value\">" + value + "</div></div>";
    const summary = "<div class=\"cards\">" +
      stat("시작일 (start date)", esc(progress.startDate || "아직 없음")) +
      stat("지금 공부하는 과 (current)", esc(currentText)) +
      stat("완료한 과 (lessons done)", done.length + " <span class=\"muted\">/ 26 core</span>") +
      stat("파트 복습 (part reviews)", reviewsDone + " <span class=\"muted\">/ 6</span>") +
      stat("배운 단어 (words met)", met.length + " <span class=\"muted\">(★ " + metStar + ")</span>") +
      stat("복습할 단어 (review queue)", String(queue.length)) +
      "</div><p class=\"muted\">마지막 업데이트 (last updated): " + esc(progress.lastUpdated || "") + " · " +
      esc(progress.studyTime || "") + "</p>";

    const logRows = course.lessons.map((l) => {
      const rec = (progress.lessons && progress.lessons[l.n]) || {};
      const title = l.file ? "<a href=\"" + root + l.file + "\">" + esc(l.topic) + "</a>" : esc(l.topic);
      return "<tr><td>" + l.n + "</td><td>" + l.part + "</td><td>" + title + "</td><td>" +
        statusChip(lessonStatus(l.n)) + "</td><td>" + esc(rec.date || "") + "</td><td>" + esc(rec.quiz || "") +
        "</td><td>" + esc((rec.missed || []).join(", ")) + "</td><td>" + esc(rec.note || "") + "</td></tr>";
    }).join("");
    const log = "<h2>과별 기록 (lesson log)</h2><div class=\"table-wrap\"><table><thead><tr><th>과</th>" +
      "<th>Part</th><th>주제</th><th>상태</th><th>완료일</th><th>퀴즈</th><th>틀린 단어</th><th>메모</th></tr>" +
      "</thead><tbody>" + logRows + "</tbody></table></div>";

    const reviewRows = course.parts.map((p) => {
      const r = reviews[p.n] || {};
      const name = p.n === 6 ? "6 (core course test)" : String(p.n);
      return "<tr><td>" + name + "</td><td>" + p.lessons[1] + "과</td><td>" + esc(r.score || "") + "</td><td>" +
        esc(r.weak || "") + "</td><td>" + esc(r.change || "") + "</td></tr>";
    }).join("");
    const reviewTable = "<h2>파트 복습 (part review)</h2><div class=\"table-wrap\"><table><thead><tr>" +
      "<th>Part</th><th>마지막 과</th><th>점수</th><th>약한 부분</th><th>다음 파트 조정 (Claude)</th></tr></thead>" +
      "<tbody>" + reviewRows + "</tbody></table></div>";

    const qRows = queue.map((q) => {
      const w = glossary.find((x) => x.ko === q.ko) || {};
      return "<tr><td>" + sayButton(q.ko) + " <b>" + esc(q.ko) + "</b></td><td class=\"hanja\">" +
        esc(w.hanja || "") + "</td><td class=\"vi\">" + esc(w.vi || "") + "</td><td class=\"en\">" +
        esc(w.en || "") + "</td><td>" + esc(q.missed) + "</td><td>" + esc(q.last || "") + "</td><td>" +
        esc(q.right) + " / 3</td></tr>";
    }).join("") || "<tr><td colspan=\"7\" class=\"muted\">아직 없습니다. (Empty: no missed words yet.)</td></tr>";
    const queueTable = "<h2>복습할 단어 (review queue)</h2><p>틀린 단어는 다음 과들의 복습에 다시 나옵니다. " +
      "3번 연속 맞히면 목록에서 지웁니다. <span class=\"en\">(Missed words come back in later reviews. " +
      "A word leaves the list after 3 right answers in a row.)</span></p>" +
      "<div class=\"table-wrap\"><table><thead><tr><th>단어</th><th>한자</th><th class=\"vi\">Tiếng Việt</th>" +
      "<th class=\"en\">English</th><th>틀린 횟수</th><th>마지막</th><th>연속 정답</th></tr></thead><tbody>" +
      qRows + "</tbody></table></div>";

    const sc = progress.selfCheck || { columns: [], items: [] };
    const scHead = sc.columns.map((c) => "<th>" + esc(c) + "</th>").join("");
    const scRows = sc.items.map((it) => "<tr><td>" + esc(it.can) + "</td>" +
      sc.columns.map((c, k) => "<td>" + esc((it.scores || [])[k] || "") + "</td>").join("") + "</tr>").join("");
    const selfCheck = "<h2>할 수 있는 일 (can-do self-check)</h2><p>1–5점 (1 = 못 함, 5 = 쉬움). 시작할 때, " +
      "Part 3 후, Part 6 후에 적습니다. <span class=\"en\">(In Part 7+, a new column every 2 blocks.)</span></p>" +
      "<div class=\"table-wrap\"><table><thead><tr><th>할 수 있는 일</th>" + scHead + "</tr></thead><tbody>" +
      scRows + "</tbody></table></div>";

    box.innerHTML = summary + progressMapSvg() + log + reviewTable + queueTable + selfCheck;
  }

  // ---------- start ----------

  // Put each diagram in its own scroll box. On a phone the diagram keeps a readable size and scrolls sideways,
  // while its caption stays in place.
  function wrapDiagrams() {
    document.querySelectorAll("figure.diagram > svg").forEach((svg) => {
      const box = document.createElement("div");
      box.className = "d-scroll";
      svg.parentNode.insertBefore(box, svg);
      box.appendChild(svg);
    });
  }

  // Phones have no hover, so a tap on a diagram box shows its English (the <title>) in a tip for 4 seconds.
  function setupDiagramTips() {
    const tip = document.createElement("div");
    tip.className = "d-tip";
    tip.hidden = true;
    body.appendChild(tip);
    let timer = 0;
    document.addEventListener("click", (e) => {
      const svg = e.target.closest ? e.target.closest("figure.diagram svg") : null;
      for (let el = e.target; svg && el && el !== svg; el = el.parentNode) {
        const title = Array.from(el.children || []).find((c) => c.tagName.toLowerCase() === "title");
        if (title) {
          tip.textContent = title.textContent;
          tip.hidden = false;
          clearTimeout(timer);
          timer = setTimeout(() => {
            tip.hidden = true;
          }, 4000);
          return;
        }
      }
      tip.hidden = true;
    });
  }

  buildTopbar();
  applyToggles();
  buildWordTables();
  document.querySelectorAll(".flashcards").forEach(buildFlashcards);
  document.querySelectorAll(".quiz[data-quiz]").forEach(buildQuiz);
  buildDrafts();
  buildSessionChecks();
  buildLessonNav();
  const home = document.getElementById("course-home");
  if (home) {
    buildHome(home);
  }
  const g = document.getElementById("glossary-app");
  if (g) {
    buildGlossaryPage(g);
  }
  const plan = document.getElementById("plan-app");
  if (plan) {
    buildPlan(plan);
  }
  const prog = document.getElementById("progress-app");
  if (prog) {
    buildProgress(prog);
  }
  // Last, because the PLAN and PROGRESS pages create their map diagrams above.
  wrapDiagrams();
  setupDiagramTips();
  body.dataset.ready = "1";
}());
