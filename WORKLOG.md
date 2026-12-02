# WORKLOG: Korean VAS course

Working notes for whoever continues this work (Nhan, or Claude in a later session).
Read this first. Then read `README.md` (the syllabus and rules), `StudentNhan/progress_data.js` (where the student
is), and `assets/course_data.js` (the lesson list).

**This repo is public** (GitHub Pages). Never write private details into any file here: no company, customer or
project names, no e-mail addresses, nothing copied from real work documents.

---

## 1. Summary

| | |
|---|---|
| Request | "read Korean_VAS_course.md and check the requirements ... show which parts need to modify or add" |
| Date | 2026-12-02 (one session) |
| Result | Syllabus rewritten (core 26 lessons + open-ended Part 7+). **Part 1 built (lessons 1–4).** |
| Hosting | Public GitHub repo + GitHub Pages, so the student can study on any PC or an iPhone. |
| Status | Student has not started yet. Next step: student studies lessons 1–4 and sends quiz result lines. |

## 2. Session log

### 2026-12-02: review and syllabus rewrite

- **Review of the original 33-line spec.** Main gaps: no student level; topics without language goals; no lessons
  for work communication; no structure for the course length; no place for daily work words (evaluation, testing,
  projects).
- **Student answers:** Korean about TOPIK 4 (basic talk with colleagues); first language Vietnamese, so add a
  Hán-Việt column; generic examples only.
- **Student asked:** "adapt to my level, mean you will remove the difficult voca?" Answer: no. The course adapts
  pace, help, review and the ★/☆ tier. Hard work words stay.
- **Changed:** `Korean_VAS_course.md` rewritten: course rules, course map, confusing-word plan, sections.
  The original was copied to `Korean_VAS_course.md.bak` (that file was later removed; see open items).
- **Study time given:** 1 hour a day, 3 days a week, days not fixed (3 h/week). Pace unchanged.
  Each lesson is 3 sessions (1회차, 2회차, 3회차); progress status counts sessions (`1/3`, `2/3`, `done`).
- **No time limit (student request):** "remove condition of 6-month ... unlimited until I give up".
  Weeks → lessons, months → parts. The 26 lessons are the core course; open-ended Part 7+ blocks follow
  (syllabus section 13). "Final test" → "core course test".

### 2026-12-02 (later): Part 1 built, student pages moved to HTML

- **Student request:** "only keep WORKLOG in md, put PLAN and PROGRESS into a dir named StudentNhan and present
  in html with necessary assets". `PLAN.md` and `PROGRESS.md` were replaced by `StudentNhan/PLAN.html`,
  `StudentNhan/PROGRESS.html` and `StudentNhan/progress_data.js`, then deleted. The syllabus stays Markdown
  (the student's own spec file).
- **Built Part 1:** lessons 1–4 (100 glossary words: 27 + 28 + 24 + 21), home page, glossary page.
  Each lesson: 8 steps in 3 sessions, inline SVG diagrams (2 per lesson), flashcards, a quiz with a result line,
  writing boxes saved in the browser. Lesson 4 also has the 20-question Part 1 review quiz.
- **Checked:** `python tools/check_course.py` passes (ids, counts, 120-char lines, comment rule).
  All 8 pages rendered in headless Edge with no script errors; a scripted test confirmed quiz grading, the
  result line format, retry, flashcards and the EN toggle. Diagrams checked by screenshot.
  Not checked: real sound output (headless cannot play audio) — ask the student.

### 2026-12-02 (later): ready for GitHub Pages and iPhone

- **Student request:** study "at any place", including an iPhone. Options compared: cloud folder (no phone),
  private claude.ai page, git. Chosen: a new public GitHub repo with GitHub Pages (a project site,
  `https://<username>.github.io/<repo-name>/`, next to the student's existing io page). "Publish everything."
- **Student rule:** "do not touch my git account, I will do it myself". Claude runs no git commands here; it only
  prepares the files. The student creates the repo, commits, pushes and turns on Pages.
- **Changed for GitHub:** `Korean_VAS_course.md` renamed to `README.md` (it is the repo's front page) with a short
  intro on top; added `.nojekyll` (serve files as they are) and `.gitignore`. `tools/check_course.py` now also
  checks that every local link matches the file name's upper/lower case (Windows ignores case, GitHub Pages does
  not) and that each page's `data-root` matches its folder depth.
- **Changed for phones (≤ 600 px):** word tables become one card per word; other tables keep words whole and
  scroll sideways; diagrams keep a readable size (min 600 px, maps 820 px) in a sideways-scroll box; tapping a
  diagram box shows its English (phones have no hover); the "no Korean voice" warning now appears only when the
  device's voice list has loaded (iPhone may report it late).
- **Checked:** served a copy with a local web server under a `/korean-vas/` sub-path and rendered all 8 pages at
  390 px in headless Edge: scripts ready, no errors, no page wider than the screen; screenshots of cards,
  diagrams and PROGRESS; tap test of the diagram tip. Desktop layout unchanged. Not checked: a real iPhone.

## 3. Key decisions

1. **The student already knows the technology.** English notes explain the language (word choice, nuance, register),
   not the tech. This is different from the VLM course, which is written for a total beginner.
2. **Hán-Việt column.** Most VAS words are Sino-Korean (한자어). Mark false friends (성능, 감시, 관제, 인식, 재난…).
3. **Never remove a hard work word.** Adapt pace (20–30 words/lesson), help, review, and tier (★ say/write, ☆ read).
4. **Generic examples only** (A 시청, B 공항, C 공장, D 물류센터). The student's real work documents were used only to
   choose topics; no names or content were copied. Section 11 names public products, but not the student's company.
5. **Scrolling HTML pages, offline.** No CDN, no web fonts (Malgun Gothic; Segoe UI for Vietnamese diacritics).
   English and Vietnamese can be hidden with the EN / VI buttons.
6. **Build one part at a time** (4–5 lessons). Read the progress data first, then adjust the part.
7. **One shared glossary** (`glossary/glossary.js`) is the single source of words; lesson tables only list ids.
8. **One lesson = 3 sessions of 1 hour**, on any days. Each page is split into 1회차 (new words), 2회차 (use them),
   3회차 (exercises, review, quiz). The last lesson of a part has fewer new words, to leave time for the review quiz.
9. **No deadline.** Count lessons, never dates. After lesson 26, build blocks of about 4 lessons; before each block,
   propose 2–3 topics from syllabus section 13 and let the student pick.
10. **Data in `.js` files, not JSON.** Pages open from `file://`, where browsers block `fetch()`; `<script src>` works.
    `assets/course_data.js` = parts and lessons (home, PLAN, PROGRESS and lesson navigation all read it).
11. **Progress flow:** the quiz prints a line such as `Lesson 3 done, quiz 8/10, missed: 선별관제, 보존기간`.
    The student sends it; Claude updates `StudentNhan/progress_data.js` (status, date, quiz, missed words,
    review queue, part review). PROGRESS.html draws everything from that file.
12. **Sound = browser speech (ko-KR).** Windows already has the Korean voice Heami (checked in the registry),
    so no audio files are shipped. 🐢 slows the speech to rate 0.6.
13. **Quiz = fixed questions + auto questions.** Fixed ones live in each lesson page (`window.QUIZ`); auto ones are
    drawn from the glossary's ★ words (meaning questions and Hán-Việt questions), so "new quiz" gives new questions.
14. **Public GitHub Pages site.** Everything in this folder is public. All links stay relative, so the site works
    from a folder, a sub-path or a custom domain. Every page must also work at phone width (390 px).
15. **The student does all git work.** Claude edits files, runs the checks, and tells the student which files
    changed; the student commits and pushes.

## 4. File map

```
README.md                   syllabus: rules + 13 sections (source of truth for content); the GitHub front page
WORKLOG.md                  this file
.nojekyll                   empty; tells GitHub Pages to serve the files as they are
.gitignore                  system files, Python cache, *.bak
index.html                  course home (lesson list with status)
assets/course.css           shared styles (light + dark)
assets/course.js            shared engine: top bar, EN/VI/🐢 toggles, 🔊, word tables, flashcards, quizzes,
                            drafts, session checkboxes, home / glossary / PLAN / PROGRESS renderers
assets/course_data.js       parts, lessons (topic, key points, file when built), Part 7+ blocks
glossary/glossary.js        all words (100 after Part 1)
glossary/index.html         searchable glossary (filter by lesson and tier)
StudentNhan/PLAN.html       lesson plan, routine, course map, build schedule
StudentNhan/PROGRESS.html   progress cards, 26-lesson map, lesson log, part reviews, review queue, self-check
StudentNhan/progress_data.js  the student's progress data (Claude edits this)
01_orientation/lesson01_hanja_roots.html, lesson02_pronunciation.html
02_introduction/lesson03_names_history.html, lesson04_selective_monitoring.html
tools/check_course.py       static checks (run after every build)
```

## 5. How to build the next part (checklist for Claude)

1. Read `StudentNhan/progress_data.js`: quiz scores, missed words, part review, self-check.
2. Decide the changes (pace, help, review, tier). Write them in `progress_data.js` (`partReviews[n].change`)
   and in this file.
3. Add the part's words to `glossary/glossary.js` with the right `lesson` number. Same word = same meaning.
4. Build the lesson pages in the section folders by copying the shape of an existing lesson (header, 3 sessions,
   8 steps, `data-words` tables, `.flashcards` for words from 2 lessons ago, `.quiz` + `window.QUIZ`).
   The last lesson of a part also gets the part review quiz (`data-kind="review"`, 20 auto questions).
5. In `assets/course_data.js`, set `file` for each new lesson and `built: true` for the part.
6. Run `python tools/check_course.py`, then render each new page in headless Edge (`--dump-dom`) and check for
   `data-ready="1"` and no `kvas-error`. Screenshot the diagrams.
   Phone check: serve a copy over a local web server and load each page in a 390 px iframe (headless Edge has
   a minimum window width, so a 390 px window screenshot is cropped, not a real phone layout).
7. Add a session entry here.
8. Tell the student which files changed, so they can commit and push (Claude does not run git).

## 6. Open items

- Start date is not set. Set `startDate` in `progress_data.js` when the student reports lesson 1.
- Ask the student whether 🔊 works on their PC browser and on the iPhone (Safari uses the iPhone's Korean voice).
- Ask the student how the pages look on the real iPhone (only a 390 px desktop render was checked).
- `README.md` shows the site address as `https://<username>.github.io/<repo-name>/`; put in the real address
  once the student has created the repo.
- Section 5: check the current list of events with a public certification test by web search (Part 4).
- Lessons 16–17 have 6 events each; may be too dense for 3 sessions. Decide at the Part 4 build (split if needed).
- Section 11: find the product list by web search, with criteria, date and sources (Part 6).
- `Korean_VAS_course.md.bak` (the original 33-line spec) was no longer in the folder at the end of the build;
  Claude did not delete it. The folder is not in git. Recreate it only if the student asks.
