// Nhan's study progress. Claude updates this file when Nhan reports a lesson or a quiz result.
// PROGRESS.html and PLAN.html read it. You can also edit it by hand.
// Lesson status: "todo" -> "1/3" -> "2/3" -> "done". A lesson that is not listed is "todo".
window.PROGRESS = {
  startDate: "",
  studyTime: "주 3회 × 1시간, 요일 자유 (3 sessions × 1 hour per week, any days)",
  lastUpdated: "2026-12-02",

  // Example: 1: { status: "done", date: "2026-12-07", quiz: "8/10", missed: ["검수", "관제"], note: "" }
  lessons: {
  },

  // Example: 1: { score: "16/20", weak: "false friends", change: "more Hán-Việt hints in Part 2" }
  partReviews: {
  },

  // Missed quiz words. A word leaves the list after 3 right answers in a row.
  // Example: { ko: "검수", missed: 1, last: "2026-12-07", right: 0 }
  reviewQueue: [
  ],

  // Self-rating 1-5 (1 = cannot do it, 5 = easy). In Part 7+, add a column every 2 blocks.
  selfCheck: {
    columns: ["시작 (start)", "Part 3 후", "Part 6 후"],
    items: [
      { can: "한국어 VAS 사양서·요구사항 읽기 (read a spec or requirement)", scores: [] },
      { can: "개조식 주간보고 쓰기 (write a weekly report)", scores: [] },
      { can: "업무 이메일 쓰기 (write a work email)", scores: [] },
      { can: "회의에서 VAS 기능 하나 설명하기 (explain one feature in a meeting)", scores: [] },
      { can: "5분 발표하기 (give a 5-minute presentation)", scores: [] }
    ]
  }
};
