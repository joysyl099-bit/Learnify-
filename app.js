/* Learnify - Live Exam Chapter Selector + Strict Subject Isolation + Option Shuffle + Balanced Watermark + Dark Mode */

const APP_STORAGE_KEY = "learnify_hsc_state_v8";
const THEME_STORAGE_KEY = "learnify_theme_mode_v1";
const EXAM_WATERMARK_IMG = "learnify-watermark.png";

const DEFAULT_CHAPTERS = {
  ICT: [
    {
      num: 1,
      title: "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত",
      keywords: ["বিশ্ব ও বাংলাদেশ", "ict-1", "ict 1", "প্রথম অধ্যায়", "১ম অধ্যায়", "অধ্যায় ১", "অধ্যায় ১"]
    },
    {
      num: 2,
      title: "কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং",
      keywords: ["কমিউনিকেশন", "নেটওয়ার্কিং", "নেটওয়ার্কিং", "ict-2", "ict 2", "দ্বিতীয় অধ্যায়", "২য় অধ্যায়", "অধ্যায় ২", "অধ্যায় ২"]
    },
    {
      num: 3,
      title: "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
      keywords: ["সংখ্যা পদ্ধতি", "ডিজিটাল ডিভাইস", "ict-3", "ict 3", "তৃতীয় অধ্যায়", "৩য় অধ্যায়", "অধ্যায় ৩", "অধ্যায় ৩"]
    },
    {
      num: 4,
      title: "ওয়েব ডিজাইন পরিচিতি এবং HTML",
      keywords: ["ওয়েব ডিজাইন", "ওয়েব ডিজাইন", "html", "ict-4", "ict 4", "চতুর্থ অধ্যায়", "৪র্থ অধ্যায়", "অধ্যায় ৪", "অধ্যায় ৪"]
    },
    {
      num: 5,
      title: "প্রোগ্রামিং ভাষা",
      keywords: ["প্রোগ্রামিং", "ict-5", "ict 5", "পঞ্চম অধ্যায়", "৫ম অধ্যায়", "অধ্যায় ৫", "অধ্যায় ৫"]
    },
    {
      num: 6,
      title: "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম",
      keywords: ["ডেটাবেজ", "ডাটাবেজ", "ict-6", "ict 6", "ষষ্ঠ অধ্যায়", "৬ষ্ঠ অধ্যায়", "অধ্যায় ৬", "অধ্যায় ৬"]
    }
  ],
  Physics: [
    {
      num: 1,
      title: "ভৌত জগৎ ও পরিমাপ",
      keywords: ["ভৌত জগৎ", "ভৌতজগৎ", "পরিমাপ", "physics-1", "phy-1", "প্রথম অধ্যায়", "১ম অধ্যায়", "অধ্যায় ১", "অধ্যায় ১"]
    },
    {
      num: 2,
      title: "ভেক্টর",
      keywords: ["ভেক্টর", "vector", "physics-2", "phy-2", "দ্বিতীয় অধ্যায়", "২য় অধ্যায়", "অধ্যায় ২", "অধ্যায় ২"]
    },
    {
      num: 3,
      title: "গতিবিদ্যা",
      keywords: ["গতিবিদ্যা", "physics-3", "phy-3", "তৃতীয় অধ্যায়", "৩য় অধ্যায়", "অধ্যায় ৩", "অধ্যায় ৩"]
    },
    {
      num: 4,
      title: "নিউটনীয় বলবিদ্যা",
      keywords: ["নিউটনীয়", "নিউটনীয়", "বলবিদ্যা", "physics-4", "phy-4", "চতুর্থ অধ্যায়", "৪র্থ অধ্যায়", "অধ্যায় ৪", "অধ্যায় ৪"]
    },
    {
      num: 5,
      title: "কাজ, শক্তি ও ক্ষমতা",
      keywords: ["কাজ", "শক্তি", "ক্ষমতা", "physics-5", "phy-5", "পঞ্চম অধ্যায়", "৫ম অধ্যায়", "অধ্যায় ৫", "অধ্যায় ৫"]
    },
    {
      num: 6,
      title: "মহাকর্ষ ও অভিকর্ষ",
      keywords: ["মহাকর্ষ", "অভিকর্ষ", "physics-6", "phy-6", "ষষ্ঠ অধ্যায়", "৬ষ্ঠ অধ্যায়", "অধ্যায় ৬", "অধ্যায় ৬"]
    },
    {
      num: 7,
      title: "পদার্থের গাঠনিক ধর্ম",
      keywords: ["গাঠনিক ধর্ম", "পদার্থের", "physics-7", "phy-7", "সপ্তম অধ্যায়", "৭ম অধ্যায়", "অধ্যায় ৭", "অধ্যায় ৭"]
    },
    {
      num: 8,
      title: "পর্যাবৃত্ত গতি",
      keywords: ["পর্যাবৃত্ত", "physics-8", "phy-8", "অষ্টম অধ্যায়", "৮ম অধ্যায়", "অধ্যায় ৮", "অধ্যায় ৮"]
    },
    {
      num: 9,
      title: "তরঙ্গ",
      keywords: ["তরঙ্গ", "physics-9", "phy-9", "নবম অধ্যায়", "৯ম অধ্যায়", "অধ্যায় ৯", "অধ্যায় ৯"]
    },
    {
      num: 10,
      title: "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব",
      keywords: ["আদর্শ গ্যাস", "গতিতত্ত্ব", "physics-10", "phy-10", "দশম অধ্যায়", "১০ম অধ্যায়", "অধ্যায় ১০", "অধ্যায় ১০"]
    }
  ]
};

let appState = loadAppState();

let mcqShuffleNonce = 1;
const shuffledMCQCache = new Map();
let activeChapterSessionList = [];
let activeBoardMCQSessionList = [];

let examQuestions = [];
let examIndex = 0;
let examAnswers = {};
let examRemainingSec = 0;
let examTotalSec = 0;
let examTimerId = null;
let examConfig = {
  subject: "ICT",
  chapter: "All",
  count: 10,
  minutes: 10,
  negative: false
};
let lastExamResult = null;

let currentChapterSubject = "ICT";
let currentSelectedChapter = null;

let boardQuestionType = "mcq";
let selectedBoardSubject = "ICT";
let selectedBoardExam = "All";

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildSelectOptions(items, selectedVal) {
  return items
    .map(opt => {
      const valStr = String(opt.value);
      const isSel = valStr === String(selectedVal) ? " selected" : "";
      return `<option value="${escapeHtml(valStr)}"${isSel}>${escapeHtml(opt.label)}</option>`;
    })
    .join("");
}

/* ==================== DARK MODE TOGGLE ==================== */

function applyThemeMode(isDark) {
  document.body.classList.toggle("dark-mode", Boolean(isDark));
  const iconWrap = document.getElementById("themeIconWrap");
  if (iconWrap) {
    iconWrap.textContent = isDark ? "☀️" : "🌙";
  }
}

function toggleDarkMode() {
  const nextDark = !document.body.classList.contains("dark-mode");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
  } catch (e) {}
  applyThemeMode(nextDark);
}

function initSavedThemeMode() {
  let saved = "light";
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  } catch (e) {}
  applyThemeMode(saved === "dark");
}

/* ==================== BALANCED WATERMARK (LIVE EXAM & RESULT ONLY) ==================== */

function getExamWatermarkHTML() {
  const fallbackSvg = `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="3" />
      <polygon points="60,26 94,42 60,58 26,42" fill="currentColor" />
      <path d="M36,50 V72 C36,80 84,80 84,72 V50 L60,62 Z" fill="currentColor" opacity="0.65" />
    </svg>
  `;

  const logoVisual = EXAM_WATERMARK_IMG
    ? `<img src="${escapeHtml(EXAM_WATERMARK_IMG)}" alt="" onerror="this.outerHTML = \`${fallbackSvg.replace(/`/g, "\\`")}\`">`
    : fallbackSvg;

  return `
    <div class="exam-balanced-watermark" aria-hidden="true">
      <div class="wm-bg-logo">${logoVisual}</div>
    </div>
  `;
}

function syncExamScreenWatermark(viewEl, mode = "setup") {
  document.querySelectorAll(".exam-balanced-watermark").forEach(el => el.remove());
  const targetView = viewEl || document.querySelector("#view-exam.active, #view-result.active");
  if (!targetView) return;

  targetView.classList.remove("wm-mode-setup", "wm-mode-question", "wm-mode-result");
  targetView.classList.add(
    mode === "question"
      ? "wm-mode-question"
      : mode === "result"
        ? "wm-mode-result"
        : "wm-mode-setup"
  );

  targetView.insertAdjacentHTML("beforeend", getExamWatermarkHTML());
}

function getResultMotivationMessage(pct) {
  const scorePct = Number(pct) || 0;
  if (scorePct >= 80) {
    return "দারুণ পারফর্ম করেছ! এই ধারাবাহিকতা ধরে রাখলে পরীক্ষায় অনেক ভালো করবে।";
  }
  if (scorePct >= 50) {
    return "ভালো চেষ্টা করেছ! ভুল প্রশ্নগুলো রিভিউ করে নিলেই স্কোর আরও বাড়বে।";
  }
  return "কোনো চিন্তা নেই, ভুলগুলো থেকেই শেখা শুরু হয়। অধ্যায়টি আরেকটু ঝালিয়ে নিয়ে আবার চেষ্টা করো!";
}

/* ==================== STATE & SHUFFLE ==================== */

function loadAppState() {
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        doneIds: Array.isArray(parsed.doneIds) ? parsed.doneIds : [],
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    }
  } catch (e) {}
  return { doneIds: [], history: [] };
}

function saveAppState() {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {}
}

function getDoneSet() {
  return new Set(appState.doneIds || []);
}

function markQuestionDone(id) {
  if (!id) return;
  const set = getDoneSet();
  set.add(String(id));
  appState.doneIds = Array.from(set);
  saveAppState();
  updateHomeStats();
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getShuffledMCQ(q, nonce = mcqShuffleNonce) {
  const qKey = `${String(q.id || "")}__${nonce}`;
  if (shuffledMCQCache.has(qKey)) {
    return shuffledMCQCache.get(qKey);
  }

  const origOptions = Array.isArray(q.options) ? [...q.options] : [];
  const origAnswerIdx = Number(q.answer);
  const hasOptExp = Array.isArray(q.optionExplanations) && q.optionExplanations.length === origOptions.length;

  const indexed = origOptions.map((optText, idx) => ({
    optText,
    isCorrect: idx === origAnswerIdx,
    optExp: hasOptExp ? q.optionExplanations[idx] : null
  }));

  const shuffled = shuffleArray(indexed);
  const newOptions = shuffled.map(x => x.optText);
  const newAnswerIdx = shuffled.findIndex(x => x.isCorrect);
  const newOptExplanations = hasOptExp ? shuffled.map(x => x.optExp) : q.optionExplanations;

  const result = {
    ...q,
    options: newOptions,
    answer: newAnswerIdx >= 0 ? newAnswerIdx : origAnswerIdx,
    optionExplanations: newOptExplanations
  };

  shuffledMCQCache.set(qKey, result);
  return result;
}

function triggerReshuffle(scope) {
  mcqShuffleNonce++;
  if (scope === "chapter-qs" && currentSelectedChapter) {
    buildFreshChapterSession(currentChapterSubject, currentSelectedChapter);
    renderChapterQuestionsView(currentChapterSubject, currentSelectedChapter);
  } else if (scope === "board") {
    activeBoardMCQSessionList = [];
    renderBoardView();
  }
}

function normalizeBnText(str) {
  if (!str) return "";
  return String(str)
    .normalize("NFC")
    .replace(/\u09DF/g, "\u09AF\u09BC")
    .replace(/\u09DC/g, "\u09A1\u09BC")
    .replace(/\u09DD/g, "\u09A2\u09BC")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function bnDigitsToEn(str) {
  if (!str) return "";
  const map = { "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4", "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9" };
  return String(str).replace(/[০-৯]/g, d => map[d] || d);
}

function detectStrictSubject(sub) {
  if (!sub) return null;
  const s = normalizeBnText(sub);
  if (
    s === "ict" ||
    s.startsWith("ict") ||
    s.includes("তথ্য ও যোগাযোগ") ||
    s.includes("আইসিটি")
  ) {
    return "ICT";
  }
  if (
    s === "physics" ||
    s.startsWith("phy") ||
    s.includes("পদার্থ") ||
    s.includes("ফিজিক্স")
  ) {
    return "Physics";
  }
  return null;
}

function getAllBankQuestions() {
  const combined = [];
  const seenIds = new Set();

  const pushList = (arr, fallbackSub) => {
    if (!Array.isArray(arr)) return;
    arr.forEach((item, idx) => {
      if (!item || typeof item !== "object") return;
      const cloned = { ...item };
      if (!cloned.subject && fallbackSub) cloned.subject = fallbackSub;
      const uid = cloned.id
        ? String(cloned.id)
        : `${cloned.subject || "q"}-${idx}-${(cloned.question || cloned.uddipok || "").slice(0, 28)}`;
      if (!seenIds.has(uid)) {
        seenIds.add(uid);
        cloned.id = uid;
        combined.push(cloned);
      }
    });
  };

  if (typeof questionBank !== "undefined") pushList(questionBank);
  if (typeof questions !== "undefined") pushList(questions);
  if (typeof ictQuestions !== "undefined") pushList(ictQuestions, "ICT");
  if (typeof physicsQuestions !== "undefined") pushList(physicsQuestions, "Physics");

  return combined;
}

function getStrictMCQsBySubject(subjectName) {
  const targetSub = detectStrictSubject(subjectName);
  if (!targetSub) return [];

  return getAllBankQuestions().filter(item => {
    const t = item.type || (item.parts || item.questions ? "cq" : "mcq");
    if (t !== "mcq" || !Array.isArray(item.options) || item.options.length === 0) {
      return false;
    }
    return detectStrictSubject(item.subject) === targetSub;
  });
}

function getStrictCQsBySubject(subjectName) {
  const targetSub = detectStrictSubject(subjectName);
  if (!targetSub) return [];

  return getAllBankQuestions().filter(item => {
    const t = item.type || (item.parts || item.questions ? "cq" : "mcq");
    if (t !== "cq") return false;
    return detectStrictSubject(item.subject) === targetSub;
  });
}

function updateHomeStats() {
  const history = appState.history || [];
  const testsDoneEl = document.getElementById("statTestsDone") || document.querySelector(".stat-card.gold h3");
  const avgScoreEl = document.getElementById("statAvgScore") || document.querySelector(".stat-card.green h3");

  if (testsDoneEl) {
    testsDoneEl.textContent = String(history.length);
  }
  if (avgScoreEl) {
    if (!history.length) {
      avgScoreEl.textContent = "0%";
    } else {
      const sum = history.reduce((acc, item) => acc + (Number(item.pct) || 0), 0);
      avgScoreEl.textContent = `${Math.round(sum / history.length)}%`;
    }
  }
}

function ensureViewElement(tabName) {
  const id = "view-" + tabName;
  let el = document.getElementById(id);
  if (!el) {
    const main = document.querySelector(".main-content") || document.body;
    el = document.createElement("section");
    el.id = id;
    el.className = "view";
    main.appendChild(el);
  }
  return el;
}

function switchTab(tabName) {
  const normalized = tabName === "live-exam" ? "exam" : tabName;
  ensureViewElement(normalized);

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById("view-" + normalized);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    const btnTab = btn.dataset.tab === "live-exam" ? "exam" : btn.dataset.tab;
    btn.classList.toggle("active", btnTab === normalized);
  });

  if (normalized === "home") {
    document.querySelectorAll(".exam-balanced-watermark").forEach(el => el.remove());
    updateHomeStats();
  } else if (normalized === "exam") {
    if (examQuestions.length > 0 && examRemainingSec > 0) {
      renderLiveExamQuestion();
    } else {
      renderExamSetupView();
    }
  } else if (normalized === "chapters") {
    document.querySelectorAll(".exam-balanced-watermark").forEach(el => el.remove());
    if (currentSelectedChapter) {
      buildFreshChapterSession(currentChapterSubject, currentSelectedChapter);
      renderChapterQuestionsView(currentChapterSubject, currentSelectedChapter);
    } else {
      renderChaptersListView(currentChapterSubject);
    }
  } else if (normalized === "board") {
    document.querySelectorAll(".exam-balanced-watermark").forEach(el => el.remove());
    activeBoardMCQSessionList = [];
    renderBoardView();
  } else if (normalized === "result") {
    renderResultView();
  }
}

/* ==================== SEPARATE ICT & PHYSICS CHAPTERS ==================== */

function openChapterView(subjectName = "ICT") {
  const strictSub = detectStrictSubject(subjectName) || "ICT";
  currentChapterSubject = strictSub;
  currentSelectedChapter = null;
  activeChapterSessionList = [];
  switchTab("chapters");
  renderChaptersListView(strictSub);
}

function getChaptersForSubject(subjectName) {
  const group = detectStrictSubject(subjectName) || "ICT";
  return DEFAULT_CHAPTERS[group] ? [...DEFAULT_CHAPTERS[group]] : [];
}

function getQuestionsForChapter(subjectName, chapterObj) {
  const group = detectStrictSubject(subjectName);
  if (!group || !chapterObj) return [];

  const subjectMcqs = getStrictMCQsBySubject(group);
  const targetNum = String(chapterObj.num || "").trim();
  const targetTitle = normalizeBnText(chapterObj.title || "");
  const targetNoSpace = targetTitle.replace(/\s+/g, "");
  const keywords = (chapterObj.keywords || []).map(k => normalizeBnText(k));

  return subjectMcqs.filter(q => {
    if (detectStrictSubject(q.subject) !== group) return false;

    const subNorm = bnDigitsToEn(normalizeBnText(q.subject || ""));
    const chNorm = bnDigitsToEn(normalizeBnText(q.chapter || ""));
    const chNoSpace = chNorm.replace(/\s+/g, "");

    const subMatch = subNorm.match(/(?:ict|physics|phy)\s*[-_:]?\s*(\d+)/);
    if (subMatch && subMatch[1] === targetNum) return true;

    if (targetTitle && chNorm.includes(targetTitle)) return true;
    if (targetNoSpace && chNoSpace.includes(targetNoSpace)) return true;

    for (const kw of keywords) {
      const kwEn = bnDigitsToEn(kw);
      if (kwEn && (chNorm.includes(kwEn) || subNorm.includes(kwEn))) return true;
    }

    if (chNorm) {
      const cleanedCh = chNorm.replace(/\b20\d{2}\b/g, "");
      const numMatches = cleanedCh.match(/\d+/g) || [];
      if (numMatches.includes(targetNum)) return true;
    }

    return false;
  });
}

function buildFreshChapterSession(subjectName, chapterObj) {
  mcqShuffleNonce++;
  const rawItems = getQuestionsForChapter(subjectName, chapterObj);
  activeChapterSessionList = shuffleArray(rawItems).map(q => getShuffledMCQ(q, mcqShuffleNonce));
}

function renderChaptersListView(subjectName = "ICT") {
  const view = ensureViewElement("chapters");
  const group = detectStrictSubject(subjectName) || "ICT";
  currentChapterSubject = group;
  currentSelectedChapter = null;
  activeChapterSessionList = [];

  const chapters = getChaptersForSubject(group);
  const doneSet = getDoneSet();
  const totalSubjectMcqs = getStrictMCQsBySubject(group).length;

  view.innerHTML = `
    <div class="top-bar-row">
      <button type="button" class="back-pill-btn" onclick="switchTab('home')">← Back</button>
      <div class="top-bar-right">
        <span class="sub-pill-badge">${escapeHtml(group)} (${totalSubjectMcqs} MCQ)</span>
        <button type="button" class="reset-mini-btn" onclick="resetAllDoneProgress('chapters')">↺ Reset</button>
      </div>
    </div>

    <div class="breadcrumb-text">Home › ${escapeHtml(group)} Chapters</div>

    <div class="ch-banner-card">
      <svg class="ch-banner-waves" viewBox="0 0 400 170" preserveAspectRatio="none">
        <path d="M0,30 C110,5 180,65 290,35 C345,20 380,35 400,45 L400,170 L0,170 Z" fill="rgba(255,255,255,0.14)" />
        <path d="M0,75 C130,50 220,110 400,70 L400,170 L0,170 Z" fill="rgba(255,255,255,0.10)" />
      </svg>
      <div class="ch-banner-left">
        <div class="ch-banner-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
        </div>
        <div>
          <h3>${escapeHtml(group)} Chapter Wise</h3>
          <p>অপশন সিলেক্ট করলে গ্রিন হবে • নতুন ঢুকলে ফ্রেশ সেট আসবে</p>
        </div>
      </div>
      <div class="ch-banner-art">
        <svg width="78" height="72" viewBox="0 0 90 80" fill="none">
          <polygon points="45,10 82,26 45,42 8,26" fill="#ffffff" />
          <path d="M22,34 V52 C22,58 68,58 68,52 V34 L45,44 Z" fill="#93c5fd" />
        </svg>
      </div>
    </div>

    <div id="chaptersCardsList">
      ${chapters.map((ch, idx) => {
        const qs = getQuestionsForChapter(group, ch);
        const doneInCh = qs.filter(q => doneSet.has(String(q.id))).length;
        return `
          <div class="chapter-list-card" onclick="openSingleChapter(${idx})">
            <div class="chapter-left">
              <span class="chapter-badge-num">${escapeHtml(ch.num)}</span>
              <div>
                <span class="chapter-title-small">${escapeHtml(group)} • অধ্যায় ${escapeHtml(ch.num)}</span>
                <span class="chapter-title-main">${escapeHtml(ch.title)}</span>
                <span class="chapter-meta-sub">${qs.length} MCQ • ${doneInCh} Done</span>
              </div>
            </div>
            <div class="arrow-circle">›</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function openSingleChapter(chIdx) {
  const chapters = getChaptersForSubject(currentChapterSubject);
  const chosen = chapters[chIdx];
  if (!chosen) return;
  currentSelectedChapter = chosen;
  buildFreshChapterSession(currentChapterSubject, chosen);
  renderChapterQuestionsView(currentChapterSubject, chosen);
}

function renderChapterQuestionsView(subjectName, chapterObj) {
  const view = ensureViewElement("chapters");
  const group = detectStrictSubject(subjectName) || "ICT";
  if (!activeChapterSessionList.length) {
    buildFreshChapterSession(group, chapterObj);
  }
  const items = activeChapterSessionList;
  const doneSet = getDoneSet();
  const banglaKeys = ["ক", "খ", "গ", "ঘ"];

  view.innerHTML = `
    <div class="top-bar-row">
      <button type="button" class="back-pill-btn" onclick="renderChaptersListView('${group}')">← ${escapeHtml(group)} Chapters</button>
      <div class="top-bar-right">
        <span class="sub-pill-badge">${escapeHtml(group)} • ${items.length} Qs</span>
        ${items.length > 0 ? `<button type="button" class="reset-mini-btn" onclick="triggerReshuffle('chapter-qs')">🔀 Shuffle</button>` : ""}
      </div>
    </div>

    <div class="breadcrumb-text">Home › ${escapeHtml(group)} › অধ্যায় ${escapeHtml(chapterObj.num)}</div>

    <div class="setup-card-box" style="margin-bottom: 12px;">
      <div style="font-size:12px;font-weight:800;color:#2563eb;">${escapeHtml(group)} • অধ্যায় ${escapeHtml(chapterObj.num)}</div>
      <div style="font-size:15px;font-weight:800;color:var(--text-main);margin-top:2px;">${escapeHtml(chapterObj.title)}</div>
    </div>

    ${items.length === 0 ? `
      <div class="empty-state">
        <h3>${escapeHtml(group)} অধ্যায় ${escapeHtml(chapterObj.num)}-এর কোনো প্রশ্ন পাওয়া যায়নি</h3>
        <p>অন্য অধ্যায় নির্বাচন করুন অথবা ${escapeHtml(group)}-এর Board Bank দেখুন।</p>
        <button type="button" class="start-exam-gradient-btn cta-premium" onclick="openBoardForSubject('${group}')">${escapeHtml(group)} Board Bank</button>
      </div>
    ` : items.map((q, idx) => {
      const qId = String(q.id);
      const ansId = `ch-ans-${idx}`;
      const isDone = doneSet.has(qId);
      const rightIdx = Number(q.answer);
      const expText = q.explanation || (Array.isArray(q.optionExplanations) ? q.optionExplanations[rightIdx] : "ব্যাখ্যা সংযুক্ত নেই।");
      const metaLabel = [group, q.board].filter(Boolean).join(" • ");

      return `
        <div class="q-card ${isDone ? "is-done" : ""}" id="ch-qcard-${idx}">
          <div class="q-top-row">
            <div class="q-num-circle">${idx + 1}</div>
            <div class="q-text">${escapeHtml(q.question || "").replace(/\n/g, "<br>")}</div>
          </div>
          <div class="q-options-list">
            ${(q.options || []).map((opt, oIdx) => `
              <button type="button" class="q-opt-btn" onclick="checkChapterMCQ(this, '${escapeHtml(qId)}', ${oIdx}, ${rightIdx}, '${ansId}', ${idx})">
                <span class="opt-circle">${banglaKeys[oIdx] || oIdx + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `).join("")}
          </div>
          <div class="q-footer-row">
            <div class="q-footer-meta">
              <span class="q-tag-pill">${escapeHtml(metaLabel)}</span>
              <span class="q-done-pill" id="ch-done-${idx}" style="${isDone ? "" : "display:none;"}">Done</span>
            </div>
            <button type="button" class="show-ans-pill" onclick="revealChapterAnswer('${escapeHtml(qId)}', '${ansId}', ${idx})">Show Answer</button>
          </div>
          <div class="q-ans-panel" id="${ansId}">
            <strong>সঠিক উত্তর (${escapeHtml(banglaKeys[rightIdx] || "")}):</strong> ${escapeHtml((q.options && q.options[rightIdx]) || "")}<br>
            <span>${escapeHtml(expText)}</span>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function checkChapterMCQ(btnEl, qId, chosenIdx, correctIdx, ansId, cardIdx) {
  const card = btnEl.closest(".q-card");
  if (!card) return;
  card.querySelectorAll(".q-opt-btn").forEach((b, i) => {
    b.classList.remove("correct", "wrong");
    if (i === correctIdx) b.classList.add("correct");
    else if (i === chosenIdx && chosenIdx !== correctIdx) b.classList.add("wrong");
  });
  markQuestionDone(qId);
  card.classList.add("is-done");
  const doneBadge = document.getElementById(`ch-done-${cardIdx}`);
  if (doneBadge) doneBadge.style.display = "inline-block";
  const panel = document.getElementById(ansId);
  if (panel) panel.style.display = "block";
}

function revealChapterAnswer(qId, ansId, cardIdx) {
  markQuestionDone(qId);
  const card = document.getElementById(`ch-qcard-${cardIdx}`);
  if (card) {
    card.classList.add("is-done");
    const opts = card.querySelectorAll(".q-opt-btn");
    const currentItem = activeChapterSessionList[cardIdx];
    const rightIdx = currentItem ? Number(currentItem.answer) : -1;
    if (rightIdx >= 0 && opts[rightIdx]) {
      opts.forEach((b, i) => {
        b.classList.remove("wrong");
        if (i === rightIdx) b.classList.add("correct");
      });
    }
  }
  const doneBadge = document.getElementById(`ch-done-${cardIdx}`);
  if (doneBadge) doneBadge.style.display = "inline-block";
  togglePanel(ansId);
}

function resetAllDoneProgress(scope) {
  appState.doneIds = [];
  saveAppState();
  updateHomeStats();
  if (scope === "chapter-qs" && currentSelectedChapter) {
    buildFreshChapterSession(currentChapterSubject, currentSelectedChapter);
    renderChapterQuestionsView(currentChapterSubject, currentSelectedChapter);
  } else if (scope === "chapters") {
    renderChaptersListView(currentChapterSubject);
  } else {
    activeBoardMCQSessionList = [];
    renderBoardView();
  }
}

/* ==================== LIVE EXAM (WITH CHAPTER DROPDOWN PER SUBJECT) ==================== */

function startQuickLiveExam(subjectName) {
  examConfig.subject = detectStrictSubject(subjectName) || detectStrictSubject(examConfig.subject) || "ICT";
  examConfig.chapter = "All";
  switchTab("exam");
  renderExamSetupView();
}

function startChapterExam(subjectName, chapterNum) {
  examConfig.subject = detectStrictSubject(subjectName) || "ICT";
  examConfig.chapter = String(chapterNum);
  switchTab("exam");
  beginLiveExamSession();
}

function renderExamSetupView() {
  clearExamTimer();
  const view = ensureViewElement("exam");
  const activeSub = detectStrictSubject(examConfig.subject) || "ICT";
  examConfig.subject = activeSub;

  const ictCount = getStrictMCQsBySubject("ICT").length;
  const phyCount = getStrictMCQsBySubject("Physics").length;
  const subChapters = getChaptersForSubject(activeSub);

  const validChapterVals = ["All", ...subChapters.map(c => String(c.num))];
  if (!validChapterVals.includes(String(examConfig.chapter))) {
    examConfig.chapter = "All";
  }

  const subjectSelectOpts = buildSelectOptions(
    [
      { value: "ICT", label: `ICT (${ictCount} MCQ)` },
      { value: "Physics", label: `Physics (${phyCount} MCQ)` }
    ],
    activeSub
  );

  const chapterSelectOpts = buildSelectOptions(
    [
      { value: "All", label: `All Chapters (${activeSub === "ICT" ? ictCount : phyCount} MCQ)` },
      ...subChapters.map(ch => ({
        value: ch.num,
        label: `অধ্যায় ${ch.num}: ${ch.title} (${getQuestionsForChapter(activeSub, ch).length})`
      }))
    ],
    examConfig.chapter
  );

  const countSelectOpts = buildSelectOptions(
    [5, 10, 15, 20].map(n => ({ value: n, label: `${n} Questions` })),
    examConfig.count
  );

  const timeSelectOpts = buildSelectOptions(
    [5, 10, 15, 20].map(m => ({ value: m, label: `${m} Minutes` })),
    examConfig.minutes
  );

  view.innerHTML = `
    <div class="top-bar-row">
      <button type="button" class="back-pill-btn" onclick="switchTab('home')">← Back</button>
      <div class="top-bar-right">
        <span class="sub-pill-badge">${escapeHtml(activeSub)} Exam</span>
      </div>
    </div>

    <div class="breadcrumb-text">Home › Live Exam Setup › ${escapeHtml(activeSub)}</div>

    <div class="ch-banner-card">
      <svg class="ch-banner-waves" viewBox="0 0 400 170" preserveAspectRatio="none">
        <path d="M0,30 C110,5 180,65 290,35 C345,20 380,35 400,45 L400,170 L0,170 Z" fill="rgba(255,255,255,0.14)" />
        <path d="M0,75 C130,50 220,110 400,70 L400,170 L0,170 Z" fill="rgba(255,255,255,0.10)" />
      </svg>
      <div class="ch-banner-left">
        <div class="ch-banner-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <div>
          <h3>${escapeHtml(activeSub)} Live Exam</h3>
          <p>Subject ও Chapter সিলেক্ট করে Shuffle পরীক্ষা দিন</p>
        </div>
      </div>
      <div class="ch-banner-art">
        <svg width="72" height="72" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="42" r="26" fill="rgba(255,255,255,0.2)" stroke="#ffffff" stroke-width="2.5" />
          <path d="M40 28V42L50 48" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
        </svg>
      </div>
    </div>

    <div class="setup-card-box">
      <div class="field-block">
        <label for="examSubSelect" class="field-label">Subject (Strictly Isolated)</label>
        <div class="select-pill-wrap">
          <span class="select-pill-icon">📘</span>
          <select id="examSubSelect" class="custom-select" onchange="selectExamSubjectPill(this.value)">
            ${subjectSelectOpts}
          </select>
        </div>
      </div>

      <div class="field-block">
        <label for="examChapterSelect" class="field-label">Chapter (${escapeHtml(activeSub)})</label>
        <div class="select-pill-wrap">
          <span class="select-pill-icon">📑</span>
          <select id="examChapterSelect" class="custom-select" onchange="examConfig.chapter = this.value; updateExamSummaryBar();">
            ${chapterSelectOpts}
          </select>
        </div>
      </div>

      <div class="field-row-2 field-block">
        <div>
          <label for="examCountSelect" class="field-label">Questions</label>
          <div class="select-pill-wrap">
            <select id="examCountSelect" class="custom-select" onchange="examConfig.count = Number(this.value); updateExamSummaryBar();">
              ${countSelectOpts}
            </select>
          </div>
        </div>
        <div>
          <label for="examTimeSelect" class="field-label">Time (Minutes)</label>
          <div class="select-pill-wrap">
            <select id="examTimeSelect" class="custom-select" onchange="examConfig.minutes = Number(this.value); updateExamSummaryBar();">
              ${timeSelectOpts}
            </select>
          </div>
        </div>
      </div>

      <div class="field-block">
        <div class="neg-top-line">
          <label for="examNegToggle" class="field-label" style="margin-bottom:0;">Negative Marking (-0.25 per wrong)</label>
          <label class="toggle-switch">
            <input type="checkbox" id="examNegToggle" ${examConfig.negative ? "checked" : ""} onchange="examConfig.negative = this.checked; updateExamSummaryBar();">
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>

      <div class="summary-pill-bar" id="examSummaryPill"></div>

      <button type="button" class="start-exam-gradient-btn cta-premium" onclick="beginLiveExamSession()">
        Start ${escapeHtml(activeSub)} Exam →
      </button>
    </div>
  `;

  syncExamScreenWatermark(view, "setup");
  updateExamSummaryBar();
}

function selectExamSubjectPill(sub) {
  examConfig.subject = detectStrictSubject(sub) || "ICT";
  examConfig.chapter = "All";
  renderExamSetupView();
}

function updateExamSummaryBar() {
  const bar = document.getElementById("examSummaryPill");
  if (!bar) return;
  const sub = detectStrictSubject(examConfig.subject) || "ICT";
  const chLabel = examConfig.chapter && examConfig.chapter !== "All"
    ? `Ch ${examConfig.chapter}`
    : "All Chapters";
  bar.textContent = `${sub} • ${chLabel} • ${examConfig.count} Qs • ${examConfig.minutes} Min • ${examConfig.negative ? "Negative (-0.25)" : "No Negative"}`;
}

function beginLiveExamSession() {
  const activeSub = detectStrictSubject(examConfig.subject) || "ICT";
  examConfig.subject = activeSub;

  let pool = getStrictMCQsBySubject(activeSub);

  if (examConfig.chapter && examConfig.chapter !== "All") {
    const chapters = getChaptersForSubject(activeSub);
    const chObj = chapters.find(c => String(c.num) === String(examConfig.chapter));
    if (chObj) {
      pool = getQuestionsForChapter(activeSub, chObj);
    }
  }

  if (!pool.length) {
    const view = ensureViewElement("exam");
    const chNote = examConfig.chapter && examConfig.chapter !== "All"
      ? `${activeSub} অধ্যায় ${examConfig.chapter}-এর`
      : `${activeSub}-এর`;
    view.innerHTML = `
      <div class="top-bar-row">
        <button type="button" class="back-pill-btn" onclick="renderExamSetupView()">← Setup</button>
      </div>
      <div class="empty-state">
        <h3>${escapeHtml(chNote)} কোনো MCQ পাওয়া যায়নি</h3>
        <p>অন্য Chapter বা All Chapters সিলেক্ট করে পরীক্ষা দিন।</p>
      </div>
    `;
    syncExamScreenWatermark(view, "setup");
    return;
  }

  mcqShuffleNonce++;
  const takeCount = Math.min(Number(examConfig.count) || 10, pool.length);
  examQuestions = shuffleArray(pool)
    .slice(0, takeCount)
    .map(q => getShuffledMCQ(q, mcqShuffleNonce));

  examIndex = 0;
  examAnswers = {};
  examTotalSec = Math.max(30, (Number(examConfig.minutes) || 10) * 60);
  examRemainingSec = examTotalSec;

  startExamTimer();
  renderLiveExamQuestion();
}

function startExamTimer() {
  clearExamTimer();
  examTimerId = setInterval(() => {
    examRemainingSec--;
    const badge = document.getElementById("liveExamTimerBadge");
    if (badge) {
      badge.textContent = formatExamTime(examRemainingSec);
    }
    if (examRemainingSec <= 0) {
      clearExamTimer();
      finishLiveExamSession();
    }
  }, 1000);
}

function clearExamTimer() {
  if (examTimerId) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

function formatExamTime(totalSec) {
  const safe = Math.max(0, Number(totalSec) || 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderLiveExamQuestion() {
  const view = ensureViewElement("exam");
  if (!examQuestions.length) {
    renderExamSetupView();
    return;
  }

  const q = examQuestions[examIndex];
  const selectedOpt = examAnswers[examIndex];
  const pctProgress = Math.round(((examIndex + 1) / examQuestions.length) * 100);
  const alphaKeys = ["A", "B", "C", "D"];
  const isLast = examIndex === examQuestions.length - 1;

  view.innerHTML = `
    <div class="exam-header-card">
      <div class="exam-meta-top">
        <span class="q-counter-label">${escapeHtml(examConfig.subject)} • Q ${examIndex + 1}/${examQuestions.length}</span>
        <span class="exam-timer-badge" id="liveExamTimerBadge">${formatExamTime(examRemainingSec)}</span>
      </div>
      <div class="exam-progress-track">
        <div class="exam-progress-fill" style="width:${pctProgress}%;"></div>
      </div>
    </div>

    <div class="live-q-card">
      <div class="live-q-head">
        <span class="q-code-badge">Q${examIndex + 1}</span>
        <div class="live-q-title">${escapeHtml(q.question || "").replace(/\n/g, "<br>")}</div>
      </div>

      <div id="liveExamOptionsWrap">
        ${(q.options || []).map((opt, oIdx) => {
          const isSel = selectedOpt === oIdx;
          return `
            <button type="button" class="live-opt-btn ${isSel ? "selected" : ""}" onclick="selectExamOption(${oIdx})">
              <span class="live-opt-left">
                <span class="alpha-circle">${alphaKeys[oIdx] || oIdx + 1}</span>
                <span class="opt-label-text">${escapeHtml(opt)}</span>
              </span>
              ${isSel ? `<span class="check-circle-badge">✓</span>` : ""}
            </button>
          `;
        }).join("")}
      </div>

      <div class="live-nav-btns">
        <button type="button" class="prev-pill-btn" ${examIndex === 0 ? "disabled" : ""} onclick="prevExamQuestion()">← Previous</button>
        ${isLast
          ? `<button type="button" class="next-pill-btn cta-premium" onclick="finishLiveExamSession()">Submit Exam ✓</button>`
          : `<button type="button" class="next-pill-btn" onclick="nextExamQuestion()">Next →</button>`
        }
      </div>
    </div>

    <div style="margin-top:10px;text-align:center;">
      <button type="button" class="reset-mini-btn" onclick="confirmQuitExam()">Quit Exam</button>
    </div>
  `;

  syncExamScreenWatermark(view, "question");
}

function selectExamOption(optIdx) {
  examAnswers[examIndex] = optIdx;
  const q = examQuestions[examIndex];
  if (q && q.id) markQuestionDone(q.id);

  const wrap = document.getElementById("liveExamOptionsWrap");
  if (!wrap) {
    renderLiveExamQuestion();
    return;
  }

  const btns = wrap.querySelectorAll(".live-opt-btn");
  btns.forEach((btn, idx) => {
    const isSel = idx === optIdx;
    btn.classList.toggle("selected", isSel);
    const badge = btn.querySelector(".check-circle-badge");
    if (isSel && !badge) {
      btn.insertAdjacentHTML("beforeend", `<span class="check-circle-badge">✓</span>`);
    } else if (!isSel && badge) {
      badge.remove();
    }
  });
}

function prevExamQuestion() {
  if (examIndex > 0) {
    examIndex--;
    renderLiveExamQuestion();
  }
}

function nextExamQuestion() {
  if (examIndex < examQuestions.length - 1) {
    examIndex++;
    renderLiveExamQuestion();
  }
}

function confirmQuitExam() {
  clearExamTimer();
  examQuestions = [];
  examAnswers = {};
  renderExamSetupView();
}

function finishLiveExamSession() {
  clearExamTimer();
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const reviewItems = examQuestions.map((q, idx) => {
    const userChoice = examAnswers[idx];
    const rightIdx = Number(q.answer);
    let status = "skipped";
    if (userChoice === undefined || userChoice === null) {
      skipped++;
      status = "skipped";
    } else if (userChoice === rightIdx) {
      correct++;
      status = "correct";
    } else {
      wrong++;
      status = "wrong";
    }

    return {
      index: idx + 1,
      question: q.question || "",
      options: q.options || [],
      userChoice,
      rightIdx,
      status,
      explanation: q.explanation || (Array.isArray(q.optionExplanations) ? q.optionExplanations[rightIdx] : "")
    };
  });

  const penalty = examConfig.negative ? wrong * 0.25 : 0;
  const rawScore = Math.max(0, correct - penalty);
  const total = examQuestions.length || 1;
  const pct = Math.max(0, Math.min(100, Math.round((rawScore / total) * 100)));
  const timeSpentSec = Math.max(1, examTotalSec - examRemainingSec);

  lastExamResult = {
    subject: examConfig.subject,
    total,
    correct,
    wrong,
    skipped,
    penalty,
    score: Number(rawScore.toFixed(2)),
    pct,
    timeSpentSec,
    reviewItems,
    dateStr: new Date().toLocaleDateString("bn-BD")
  };

  appState.history = [
    {
      subject: lastExamResult.subject,
      score: lastExamResult.score,
      total: lastExamResult.total,
      pct: lastExamResult.pct,
      dateStr: lastExamResult.dateStr
    },
    ...(appState.history || [])
  ].slice(0, 30);

  saveAppState();
  updateHomeStats();

  examQuestions = [];
  examAnswers = {};
  switchTab("result");
}

function renderResultView() {
  const view = ensureViewElement("result");

  if (!lastExamResult) {
    const hist = appState.history || [];
    view.innerHTML = `
      <div class="top-bar-row">
        <button type="button" class="back-pill-btn" onclick="switchTab('home')">← Back</button>
        <div class="top-bar-right">
          <span class="sub-pill-badge">Exam History</span>
        </div>
      </div>
      <div class="breadcrumb-text">Home › Results</div>
      ${hist.length === 0 ? `
        <div class="empty-state">
          <h3>এখনো কোনো পরীক্ষার রেজাল্ট নেই</h3>
          <p>Live Exam সম্পন্ন করলে বিস্তারিত রেজাল্ট ও রিভিউ এখানে দেখা যাবে।</p>
          <button type="button" class="start-exam-gradient-btn cta-premium" onclick="startQuickLiveExam('ICT')">Start Live Exam</button>
        </div>
      ` : hist.map((h, i) => `
        <div class="history-item-card">
          <div>
            <strong>${i + 1}. ${escapeHtml(h.subject)} Exam</strong>
            <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(h.dateStr || "")} • Score: ${escapeHtml(h.score)}/${escapeHtml(h.total)}</div>
          </div>
          <span class="sub-pill-badge">${escapeHtml(h.pct)}%</span>
        </div>
      `).join("")}
    `;
    syncExamScreenWatermark(view, "result");
    return;
  }

  const r = lastExamResult;
  const ringDeg = Math.round((r.pct / 100) * 360);
  const alphaKeys = ["A", "B", "C", "D"];
  const motivateText = getResultMotivationMessage(r.pct);

  view.innerHTML = `
    <div class="result-hero-banner">
      <div class="result-trophy-wrap">🏆</div>
      <div class="result-hero-title">Exam Completed!</div>
      <div class="result-hero-sub">${escapeHtml(r.dateStr)}</div>
    </div>

    <div class="result-sheet-card">
      <div class="score-ring-box" style="background: conic-gradient(#16a34a ${ringDeg}deg, var(--border-soft) ${ringDeg}deg);">
        <div class="score-ring-inner">
          <div class="score-ring-pct">${escapeHtml(r.pct)}%</div>
          <div class="score-ring-label">Accuracy</div>
        </div>
      </div>

      <div class="result-motivate-box">${escapeHtml(motivateText)}</div>

      <div class="result-breakdown-3">
        <div class="rb-card ok">
          <div class="rb-icon">✓</div>
          <span class="rb-num">${escapeHtml(r.correct)}</span>
          <span class="rb-txt">Correct</span>
        </div>
        <div class="rb-card bad">
          <div class="rb-icon">✕</div>
          <span class="rb-num">${escapeHtml(r.wrong)}</span>
          <span class="rb-txt">Wrong</span>
        </div>
        <div class="rb-card skip">
          <div class="rb-icon">–</div>
          <span class="rb-num">${escapeHtml(r.skipped)}</span>
          <span class="rb-txt">Skipped</span>
        </div>
      </div>

      <div class="summary-box-card">
        <div class="summary-box-heading">Performance Summary</div>
        <div class="summary-kv-row"><span>Net Score</span><strong>${escapeHtml(r.score)} / ${escapeHtml(r.total)}</strong></div>
        <div class="summary-kv-row"><span>Negative Deduction</span><strong>-${escapeHtml(r.penalty)}</strong></div>
        <div class="summary-kv-row"><span>Time Taken</span><strong>${formatExamTime(r.timeSpentSec)}</strong></div>
      </div>

      <button type="button" class="dash-blue-btn cta-premium" onclick="switchTab('home')">Back to Home</button>
      <button type="button" class="retake-outline-btn" onclick="startQuickLiveExam('${r.subject}')">Take Another ${escapeHtml(r.subject)} Exam</button>
    </div>

    <div class="review-section-wrap">
      <div class="review-header-bar">
        <h4>Answer Review (${escapeHtml(r.subject)})</h4>
        <span class="review-filter-mini">${r.total} Questions</span>
      </div>
      ${r.reviewItems.map(item => {
        const rightOptText = item.options[item.rightIdx] || "";
        const userOptText = item.userChoice !== undefined && item.userChoice !== null
          ? (item.options[item.userChoice] || "")
          : "";

        return `
          <div class="review-q-card status-${item.status}">
            <div class="review-top-meta">
              <span class="review-q-num">Question ${item.index}</span>
              <span class="review-status-pill ${item.status === "correct" ? "ok" : item.status === "wrong" ? "bad" : "skip"}">
                ${escapeHtml(item.status.toUpperCase())}
              </span>
            </div>
            <div class="review-q-prompt">${escapeHtml(item.question)}</div>
            ${item.status === "skipped"
              ? `<div class="review-ans-line user-skip"><strong>Your Answer:</strong> Skipped</div>`
              : item.status === "correct"
                ? `<div class="review-ans-line user-ok"><strong>Your Answer:</strong> (${escapeHtml(alphaKeys[item.userChoice] || "")}) ${escapeHtml(userOptText)}</div>`
                : `<div class="review-ans-line user-wrong"><strong>Your Answer:</strong> (${escapeHtml(alphaKeys[item.userChoice] || "")}) ${escapeHtml(userOptText)}</div>`
            }
            <div class="review-ans-line right-key"><strong>Correct Answer:</strong> (${escapeHtml(alphaKeys[item.rightIdx] || "")}) ${escapeHtml(rightOptText)}</div>
            ${item.explanation ? `<div class="review-explain-box"><strong>ব্যাখ্যা:</strong> ${escapeHtml(item.explanation)}</div>` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;

  syncExamScreenWatermark(view, "result");
}

/* ==================== BOARD QUESTION BANK ==================== */

function openBoardForSubject(subjectName) {
  selectedBoardSubject = detectStrictSubject(subjectName) || "ICT";
  selectedBoardExam = "All";
  activeBoardMCQSessionList = [];
  switchTab("board");
}

function getAllBoardQuestionsByTypeAndSubject(type, subjectName) {
  const strictSub = detectStrictSubject(subjectName) || "ICT";
  if (type === "cq") {
    return getStrictCQsBySubject(strictSub);
  }
  return getStrictMCQsBySubject(strictSub);
}

function getFilteredBoardItems() {
  const strictSub = detectStrictSubject(selectedBoardSubject) || "ICT";
  selectedBoardSubject = strictSub;
  const source = getAllBoardQuestionsByTypeAndSubject(boardQuestionType, strictSub);

  return source.filter(item => {
    if (detectStrictSubject(item.subject) !== strictSub) return false;
    const boardName = item.board || "General";
    return selectedBoardExam === "All" || boardName === selectedBoardExam;
  });
}

function getBoardOptionsList(source) {
  const boards = new Set(source.map(i => i.board).filter(Boolean));
  return ["All", ...Array.from(boards)];
}

function renderBoardView() {
  const container = ensureViewElement("board");
  const strictSub = detectStrictSubject(selectedBoardSubject) || "ICT";
  selectedBoardSubject = strictSub;

  const currentSource = getAllBoardQuestionsByTypeAndSubject(boardQuestionType, strictSub);
  const boardOptions = getBoardOptionsList(currentSource);
  if (!boardOptions.includes(selectedBoardExam)) {
    selectedBoardExam = "All";
  }

  const filtered = getFilteredBoardItems();
  const doneSet = getDoneSet();
  const doneCount = filtered.filter(i => doneSet.has(String(i.id))).length;

  const boardSubOpts = buildSelectOptions(
    [
      { value: "ICT", label: "ICT" },
      { value: "Physics", label: "Physics" }
    ],
    strictSub
  );

  const boardExamOpts = buildSelectOptions(
    boardOptions.map(b => ({
      value: b,
      label: b === "All" ? `All Boards (${currentSource.length})` : b
    })),
    selectedBoardExam
  );

  container.innerHTML = `
    <div class="top-bar-row">
      <button type="button" class="back-pill-btn" onclick="switchTab('home')">← Back</button>
      <div class="top-bar-right">
        <span class="sub-pill-badge">${escapeHtml(strictSub)} • ${filtered.length} (${doneCount} Done)</span>
        ${boardQuestionType === "mcq" && filtered.length > 0
          ? `<button type="button" class="reset-mini-btn" onclick="triggerReshuffle('board')">🔀 Shuffle</button>`
          : `<button type="button" class="reset-mini-btn" onclick="resetAllDoneProgress('board')">↺ Reset</button>`
        }
      </div>
    </div>

    <div class="breadcrumb-text">Home › Board Bank › ${escapeHtml(strictSub)} › ${escapeHtml(boardQuestionType.toUpperCase())}</div>

    <div class="ch-banner-card">
      <svg class="ch-banner-waves" viewBox="0 0 400 170" preserveAspectRatio="none">
        <path d="M0,30 C110,5 180,65 290,35 C345,20 380,35 400,45 L400,170 L0,170 Z" fill="rgba(255,255,255,0.14)" />
        <path d="M0,75 C130,50 220,110 400,70 L400,170 L0,170 Z" fill="rgba(255,255,255,0.10)" />
      </svg>
      <div class="ch-banner-left">
        <div class="ch-banner-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
        </div>
        <div>
          <h3>${escapeHtml(strictSub)} Board Bank</h3>
          <p>অপশন সিলেক্ট করলে গ্রিন হবে • নতুন ঢুকলে ফ্রেশ সেট আসবে</p>
        </div>
      </div>
      <div class="ch-banner-art">
        <svg width="78" height="72" viewBox="0 0 90 80" fill="none">
          <polygon points="45,10 82,26 45,42 8,26" fill="#ffffff" />
          <path d="M22,34 V52 C22,58 68,58 68,52 V34 L45,44 Z" fill="#93c5fd" />
        </svg>
      </div>
    </div>

    <div class="board-mode-switch">
      <button type="button" class="board-mode-btn ${boardQuestionType === "mcq" ? "active" : ""}" onclick="setBoardType('mcq')">
        MCQ প্রশ্ন
      </button>
      <button type="button" class="board-mode-btn ${boardQuestionType === "cq" ? "active" : ""}" onclick="setBoardType('cq')">
        CQ (সৃজনশীল)
      </button>
    </div>

    <div class="setup-card-box" style="margin-bottom: 12px;">
      <div class="field-row-2" style="margin-bottom: 0;">
        <div>
          <label for="boardSubjectSelect" class="field-label">Subject</label>
          <div class="select-pill-wrap">
            <select id="boardSubjectSelect" class="custom-select" onchange="onBoardSubjectChange(this.value)">
              ${boardSubOpts}
            </select>
          </div>
        </div>
        <div>
          <label for="boardExamSelect" class="field-label">Board / Year</label>
          <div class="select-pill-wrap">
            <select id="boardExamSelect" class="custom-select" onchange="onBoardExamChange(this.value)">
              ${boardExamOpts}
            </select>
          </div>
        </div>
      </div>
    </div>

    <div id="boardQuestionsContainer"></div>
  `;

  const listEl = document.getElementById("boardQuestionsContainer");
  if (boardQuestionType === "cq") {
    renderBoardCQCards(listEl, filtered);
  } else {
    renderBoardMCQCards(listEl, filtered);
  }
}

function setBoardType(type) {
  boardQuestionType = type;
  activeBoardMCQSessionList = [];
  renderBoardView();
}

function onBoardSubjectChange(val) {
  selectedBoardSubject = detectStrictSubject(val) || "ICT";
  selectedBoardExam = "All";
  activeBoardMCQSessionList = [];
  renderBoardView();
}

function onBoardExamChange(val) {
  selectedBoardExam = val;
  activeBoardMCQSessionList = [];
  renderBoardView();
}

function renderBoardMCQCards(container, items) {
  if (!container) return;
  if (!items.length) {
    container.innerHTML = `<div class="empty-state"><h3>${escapeHtml(selectedBoardSubject)}-এর কোনো MCQ পাওয়া যায়নি</h3><p>এই Subject-এ MCQ যুক্ত হলে এখানে দেখা যাবে।</p></div>`;
    return;
  }

  if (!activeBoardMCQSessionList.length) {
    mcqShuffleNonce++;
    activeBoardMCQSessionList = shuffleArray(items).map(q => getShuffledMCQ(q, mcqShuffleNonce));
  }

  const ordered = activeBoardMCQSessionList;
  const doneSet = getDoneSet();
  const banglaKeys = ["ক", "খ", "গ", "ঘ"];

  container.innerHTML = ordered.map((q, idx) => {
    const qId = String(q.id);
    const ansId = `mcq-ans-${idx}`;
    const isDone = doneSet.has(qId);
    const rightIdx = Number(q.answer);
    const metaLabel = [selectedBoardSubject, q.chapter, q.board].filter(Boolean).join(" • ");
    const expText = q.explanation || (Array.isArray(q.optionExplanations) ? q.optionExplanations[rightIdx] : "");

    return `
      <div class="q-card ${isDone ? "is-done" : ""}">
        <div class="q-top-row">
          <div class="q-num-circle">${idx + 1}</div>
          <div class="q-text">${escapeHtml(q.question || "").replace(/\n/g, "<br>")}</div>
        </div>
        <div class="q-options-list">
          ${(q.options || []).map((opt, oIdx) => `
            <button type="button" class="q-opt-btn" onclick="checkBoardMCQ(this, '${escapeHtml(qId)}', ${oIdx}, ${rightIdx}, '${ansId}', ${idx})">
              <span class="opt-circle">${banglaKeys[oIdx] || oIdx + 1}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `).join("")}
        </div>
        <div class="q-footer-row">
          <div class="q-footer-meta">
            <span class="q-tag-pill">${escapeHtml(metaLabel)}</span>
            <span class="q-done-pill" id="bmcq-done-${idx}" style="${isDone ? "" : "display:none;"}">Done</span>
          </div>
          <button type="button" class="show-ans-pill" onclick="markMcqDoneAndToggle('${escapeHtml(qId)}', '${ansId}', ${idx})">Show Answer</button>
        </div>
        <div class="q-ans-panel" id="${ansId}">
          <strong>সঠিক উত্তর (${escapeHtml(banglaKeys[rightIdx] || "")}):</strong> ${escapeHtml((q.options && q.options[rightIdx]) || "")}<br>
          <span>${escapeHtml(expText)}</span>
        </div>
      </div>
    `;
  }).join("");
}

function checkBoardMCQ(btnEl, qId, chosenIdx, correctIdx, ansId, cardIdx) {
  const card = btnEl.closest(".q-card");
  if (!card) return;
  card.querySelectorAll(".q-opt-btn").forEach((b, i) => {
    b.classList.remove("correct", "wrong");
    if (i === correctIdx) b.classList.add("correct");
    else if (i === chosenIdx && chosenIdx !== correctIdx) b.classList.add("wrong");
  });
  markQuestionDone(qId);
  card.classList.add("is-done");
  const doneBadge = document.getElementById(`bmcq-done-${cardIdx}`);
  if (doneBadge) doneBadge.style.display = "inline-block";
  const panel = document.getElementById(ansId);
  if (panel) panel.style.display = "block";
}

function markMcqDoneAndToggle(qId, ansId, cardIdx) {
  markQuestionDone(qId);
  const doneBadge = document.getElementById(`bmcq-done-${cardIdx}`);
  if (doneBadge) doneBadge.style.display = "inline-block";
  togglePanel(ansId);
}

function renderBoardCQCards(container, items) {
  if (!container) return;
  if (!items.length) {
    container.innerHTML = `<div class="empty-state"><h3>${escapeHtml(selectedBoardSubject)}-এর কোনো CQ পাওয়া যায়নি</h3><p>এই Subject-এ CQ যুক্ত হলে এখানে দেখা যাবে।</p></div>`;
    return;
  }

  const doneSet = getDoneSet();

  container.innerHTML = items.map((item, idx) => {
    const qId = String(item.id || `bcq-${selectedBoardSubject}-${idx}`);
    const ansId = `cq-ans-${idx}`;
    const isDone = doneSet.has(qId);
    const stemText = item.uddipok || item.stem || "";
    const p = item.parts || item.questions || {};
    const a = item.answers || {};
    const subLabel = [selectedBoardSubject, item.chapter].filter(Boolean).join(" • ");

    return `
      <div class="cq-card ${isDone ? "is-done" : ""}">
        <div class="cq-meta-top">
          <span class="cq-badge">${idx + 1}. ${escapeHtml(subLabel)} • CQ</span>
          <span class="cq-board-tag">${escapeHtml(item.board || "")}</span>
        </div>
        ${item.title ? `<div class="cq-title-text">${escapeHtml(item.title)}</div>` : ""}
        <div class="cq-stem">${escapeHtml(stemText)}</div>
        <div class="cq-subq-list">
          <div class="cq-subq-item"><strong>ক.</strong> ${escapeHtml(p.ka || "")}</div>
          <div class="cq-subq-item"><strong>খ.</strong> ${escapeHtml(p.kha || "")}</div>
          <div class="cq-subq-item"><strong>গ.</strong> ${escapeHtml(p.ga || "")}</div>
          <div class="cq-subq-item"><strong>ঘ.</strong> ${escapeHtml(p.gha || "")}</div>
        </div>
        <div class="q-footer-row">
          <div class="q-footer-meta">
            <span class="q-tag-pill">${escapeHtml(item.chapter || selectedBoardSubject)}</span>
            <span class="q-done-pill" id="bcq-done-${idx}" style="${isDone ? "" : "display:none;"}">Done</span>
          </div>
          <button type="button" class="show-ans-pill" onclick="markCqDoneAndToggle('${escapeHtml(qId)}', '${ansId}', ${idx})">Show Answer</button>
        </div>
        <div class="cq-ans-panel" id="${ansId}">
          <div><strong>ক:</strong> ${escapeHtml(a.ka || "").replace(/\n/g, "<br>")}</div>
          <div style="margin-top:6px;"><strong>খ:</strong> ${escapeHtml(a.kha || "").replace(/\n/g, "<br>")}</div>
          <div style="margin-top:6px;"><strong>গ:</strong> ${escapeHtml(a.ga || "").replace(/\n/g, "<br>")}</div>
          <div style="margin-top:6px;"><strong>ঘ:</strong> ${escapeHtml(a.gha || "").replace(/\n/g, "<br>")}</div>
        </div>
      </div>
    `;
  }).join("");
}

function markCqDoneAndToggle(qId, ansId, cardIdx) {
  markQuestionDone(qId);
  const doneBadge = document.getElementById(`bcq-done-${cardIdx}`);
  if (doneBadge) doneBadge.style.display = "inline-block";
  togglePanel(ansId);
}

function togglePanel(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = el.style.display === "block" ? "none" : "block";
}

/* ==================== AUTO NAV BINDING ==================== */

document.addEventListener("DOMContentLoaded", () => {
  initSavedThemeMode();
  updateHomeStats();

  document.querySelectorAll(".nav-btn").forEach(btn => {
    const tab = btn.dataset.tab;
    if (tab && !btn.getAttribute("onclick")) {
      btn.addEventListener("click", () => switchTab(tab));
    }
  });

  const startBtn = document.querySelector(".btn-start");
  if (startBtn && !startBtn.getAttribute("onclick")) {
    startBtn.addEventListener("click", () => startQuickLiveExam("ICT"));
  }
});
