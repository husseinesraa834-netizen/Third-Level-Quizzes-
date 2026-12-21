// Nursing Quiz
// Every section opens as one scrollable page that lists all of its questions.
// There is no Next / Previous stepping: you answer the whole section, then press
// Submit Exam to hand it in and see the result.

let currentQuestions = [];
let currentIndex = 0;          // kept for saved-progress compatibility (always 0 now)
let score = 0;

let selectedDepartment = "";
let selectedSubject = "";
let selectedSubjectName = "";
let selectedSection = "all";
let selectedMode = "";

let userAnswers = [];
let answeredQuestions = [];

let examSubmitted = false;

const SAVE_KEY = "nursingQuizProgress_v2";

const departments = {
    pediatric: {
        title: "Pediatric Department",
        subjects: [
            { key: "pediatricNursing", name: "Pediatric Nursing" },
            { key: "pediatricMedicine", name: "Pediatric Medicine" },
            { key: "pediatricSurgery", name: "Pediatric Surgery" },
            { key: "evidenceBasedPractice", name: "Evidence-Based Practice" },
            { key: "pediatricSpecialNeeds", name: "Pediatric with Special Needs" },
            { key: "stressAndCoping", name: "Stress and Coping" },
            { key: "sportsCulture", name: "Sports Culture" },
            { key: "englishForNursing", name: "English for Nursing" }
        ]
    }
};

/* ------------------------------------------------------------------ */
/* Styles for the one-page question list                               */
/* Colours are inherited (currentColor / the panel colours from         */
/* style.css) so the page keeps working with any colour theme.          */
/* ------------------------------------------------------------------ */

function injectStyles() {
    if (document.getElementById("one-page-styles")) return;

    const style = document.createElement("style");
    style.id = "one-page-styles";
    style.textContent = `
        /* The bar stays pinned to the top while the section is scrolled. */
        .quiz-header {
            position: sticky;
            top: 0;
            z-index: 20;
            text-align: center;
            padding: 10px 0 6px;
            border-bottom: 1px solid rgba(150, 150, 150, 0.25);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.18);
        }

        .quiz-header-row {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .quiz-header-text {
            flex: 1 1 auto;
            min-width: 0;
            text-align: center;
        }

        #question-counter,
        #score-display {
            display: block;
        }

        .quiz-header-text #question-counter {
            margin-bottom: 2px;
        }

        .quiz-header-text #score-display {
            margin-bottom: 0;
        }

        .quiz-header .progress-container {
            height: 6px;
            margin: 8px 0 0;
        }

        /* Leave the exam from anywhere: the section list is one tap away. */
        .quiz-exit-btn {
            flex: 0 0 auto;
            width: auto;
            margin: 0;
            padding: 9px 14px;
            font-size: 13px;
            font-weight: bold;
            letter-spacing: 0.5px;
            white-space: nowrap;
            border-radius: 10px;
            background: #dc2626;
            color: #ffffff;
        }

        .quiz-exit-btn:hover {
            background: #ef4444;
            box-shadow: none;
            transform: none;
        }

        #exam-list {
            margin-top: 8px;
        }

        .exam-q {
            padding: 18px 0;
            border-bottom: 1px solid rgba(150, 150, 150, 0.25);
        }

        .exam-q:first-child {
            padding-top: 4px;
        }

        .exam-q:last-child {
            border-bottom: none;
            padding-bottom: 4px;
        }

        .exam-q-text {
            text-align: left;
            font-size: 17px;
            line-height: 1.6;
            font-weight: bold;
            margin: 0 0 8px;
        }

        .exam-q-repeat-hint {
            text-align: left;
            font-size: 12px;
            line-height: 1.5;
            color: #f59e0b;
            margin: 0 0 4px;
        }

        .exam-q-options {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 10px;
        }

        #exam-list .option-btn {
            text-align: left;
        }

        .exam-q.answered .option-btn {
            cursor: default;
            pointer-events: none;
        }

        .exam-q.answered .option-btn:hover {
            transform: none;
            box-shadow: none;
        }

        .exam-q.answered .option-btn:not(.correct):not(.wrong) {
            opacity: 0.45;
        }

        .exam-q-feedback {
            text-align: center;
            font-size: 15px;
            line-height: 1.6;
            margin: 10px 0 0;
        }

        .exam-q-feedback:empty {
            display: none;
        }

        #exam-actions {
            margin-top: 26px;
        }

        #exam-actions button {
            width: 100%;
        }
    `;

    document.head.appendChild(style);
}

injectStyles();

/* ------------------------------------------------------------------ */
/* Saved progress                                                      */
/* ------------------------------------------------------------------ */

function saveProgress(screen = "quiz") {
    const progress = {
        department: selectedDepartment,
        subject: selectedSubject,
        subjectName: selectedSubjectName,
        section: selectedSection,
        mode: selectedMode,
        index: currentIndex,
        score: score,
        userAnswers: userAnswers,
        answeredQuestions: answeredQuestions,
        screen: screen,
        examSubmitted: examSubmitted
    };

    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error("Could not save quiz progress:", error);
    }
}

function clearProgress() {
    try {
        localStorage.removeItem(SAVE_KEY);
    } catch (error) {
        console.error("Could not clear quiz progress:", error);
    }
}

function hideAllScreens() {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.add("hidden");
    });
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

function showDepartments() {
    hideAllScreens();
    document.getElementById("department-screen").classList.remove("hidden");
    saveProgress("department-screen");
}

function showSubjects(departmentKey) {
    selectedDepartment = departmentKey;

    hideAllScreens();

    const department = departments[departmentKey];

    document.getElementById("department-title").textContent = department.title;

    const container = document.getElementById("subjects-container");
    container.innerHTML = "";

    department.subjects.forEach(subject => {
        const button = document.createElement("button");
        button.textContent = subject.name;
        button.onclick = () => selectSubject(subject.key, subject.name);
        container.appendChild(button);
    });

    document.getElementById("subject-screen").classList.remove("hidden");

    saveProgress("subject-screen");
}

function selectSubject(subjectKey, subjectName) {
    selectedSubject = subjectKey;
    selectedSubjectName = subjectName;
    selectedSection = "all";

    showSections(subjectKey, subjectName);

    saveProgress("section");
}

function subjectSections(subjectKey) {
    if (typeof questionSections === "undefined") return [];
    return questionSections[subjectKey] || [];
}

function sectionLabel(section) {
    const mcqCount = section.mcq[1] - section.mcq[0];
    const tfCount = section.tf[1] - section.tf[0];
    const parts = [];
    if (mcqCount) parts.push(mcqCount + " MCQ");
    if (tfCount) parts.push(tfCount + " True/False");
    return parts.join(" · ");
}

function showSections(subjectKey, subjectName) {
    selectedSubject = subjectKey;
    if (subjectName) selectedSubjectName = subjectName;

    const title = document.getElementById("section-subject-title");
    if (title) title.textContent = selectedSubjectName || "Select Section";

    const container = document.getElementById("sections-container");
    if (!container) return;

    container.innerHTML = "";

    const bank = questionBank[subjectKey] || {};
    const sections = subjectSections(subjectKey);

    const entries = [{
        key: "all",
        name: "All sections",
        mcq: [0, (bank.mcq || []).length],
        tf: [0, (bank.tf || []).length]
    }].concat(sections);

    entries.forEach(section => {
        const button = document.createElement("button");
        const counts = sectionLabel(section);

        const nameSpan = document.createElement("span");
        nameSpan.style.display = "block";
        nameSpan.textContent = section.name;
        button.appendChild(nameSpan);

        if (counts) {
            const countSpan = document.createElement("span");
            countSpan.style.display = "block";
            countSpan.dir = "ltr";
            countSpan.style.whiteSpace = "nowrap";
            countSpan.textContent = counts;
            button.appendChild(countSpan);
        }

        button.onclick = () => selectSection(section.key, section.name);
        container.appendChild(button);
    });

    hideAllScreens();
    document.getElementById("section-screen").classList.remove("hidden");
}

function selectSection(sectionKey, sectionName) {
    selectedSection = sectionKey;

    document.getElementById("subject-selected-title").textContent =
        sectionKey === "all" ? selectedSubjectName : selectedSubjectName + " · " + sectionName;

    startQuiz("all");
}

/* ------------------------------------------------------------------ */
/* Building the question list                                          */
/* ------------------------------------------------------------------ */

function currentSection() {
    if (selectedSection === "all") return null;
    const sections = subjectSections(selectedSubject);
    return sections.find(section => section.key === selectedSection) || null;
}

function sliceSection(list, range) {
    if (!range) return [...list];
    return list.slice(range[0], range[1]);
}

function buildQuestionList() {
    let subjectBank = questionBank[selectedSubject];

    if (!subjectBank && questionBank.mcq && questionBank.tf) {
        subjectBank = questionBank;
    }

    if (!subjectBank) return [];

    const section = currentSection();

    const mcqQuestions = sliceSection(subjectBank.mcq || [], section && section.mcq);
    const tfQuestions = sliceSection(subjectBank.tf || [], section && section.tf);

    if (selectedMode === "mcq") return [...mcqQuestions];
    if (selectedMode === "tf") return [...tfQuestions];

    return [...mcqQuestions, ...tfQuestions];
}

function examTitle() {
    const section = currentSection();
    return shortSectionTitle(section ? section.name : "All sections");
}

function shortSectionTitle(name) {
    const text = String(name || "");

    if (/\bmid[\s-]?terms?\b/i.test(text)) return "Mid";
    if (/\bfinals?\b/i.test(text)) return "Final";

    return text;
}

/* ------------------------------------------------------------------ */
/* Drawing the one-page exam                                           */
/* ------------------------------------------------------------------ */

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function sectionYear(name) {
    const text = String(name || "");

    const full = text.match(/\b(?:19|20)\d{2}\b/);

    if (full) return Number(full[0]);

    const short = text.match(/\b(?:midterm|mid-term|final|exam|quiz|retake)\b[^0-9]{0,24}(\d{2})\b/i);

    return short ? 2000 + Number(short[1]) : 0;
}

function repeatLabels(question) {
    const entries = (question.repeatedIn || []).map((name, index) => ({
        label: shortSectionTitle(name),
        year: sectionYear(name),
        order: index
    }));

    entries.sort((a, b) => (b.year - a.year) || (a.order - b.order));

    const labels = [];

    entries.forEach(entry => {
        if (entry.label !== "Final" && entry.label !== "Mid") return;
        if (!labels.includes(entry.label)) labels.push(entry.label);
    });

    return labels;
}

function repeatHintHtml(question) {
    if (!question || !question.repeatCount || question.repeatCount < 2) return "";

    const labels = repeatLabels(question);
    if (!labels.length) return "";

    return '<p class="exam-q-repeat-hint" dir="auto">' +
        escapeHtml(labels.join(" · ")) + "</p>";
}

function feedbackParts(isCorrect) {
    return {
        classes: isCorrect ? "correct-feedback" : "wrong-feedback",
        html: escapeHtml(isCorrect ? "Correct Answer! ✓" : "Wrong Answer!")
    };
}

function feedbackHtml(answered, correctIndex, chosen) {
    if (!answered) return '<p class="exam-q-feedback"></p>';

    const parts = feedbackParts(chosen === correctIndex);

    return '<p class="exam-q-feedback ' + parts.classes + '">' + parts.html + "</p>";
}

function questionCardHtml(question, index) {
    const chosen = userAnswers[index];
    const answered = answeredQuestions[index] && chosen !== null && chosen !== undefined;

    const correctIndex = (question.options || []).indexOf(question.answer);

    let html = '<div class="exam-q' + (answered ? " answered" : "") + '" data-index="' + index + '">';

    html += repeatHintHtml(question);

    html += '<p class="exam-q-text">' + (index + 1) + ". " +
        escapeHtml(question.question) + "</p>";

    html += '<div class="exam-q-options">';

    (question.options || []).forEach((option, optionIndex) => {
        let classes = "option-btn";

        if (answered) {
            if (optionIndex === correctIndex) {
                classes += " correct";
            } else if (optionIndex === chosen) {
                classes += " wrong";
            }
        }

        html += '<button type="button" class="' + classes +
            '" data-question="' + index + '" data-option="' + optionIndex + '">' +
            escapeHtml(option) + "</button>";
    });

    html += "</div>";

    html += feedbackHtml(answered, correctIndex, chosen);

    html += "</div>";

    return html;
}

function renderExamPage() {
    const screen = document.getElementById("quiz-screen");
    if (!screen) return;

    screen.innerHTML = [
        '<div class="quiz-header">',
        '<div class="quiz-header-row">',
        '<div class="quiz-header-text">',
        '<span id="question-counter"></span>',
        '<span id="score-display"></span>',
        "</div>",
        '<button id="exam-exit-btn" class="quiz-exit-btn" type="button" ' +
            'onclick="exitQuiz()">EXIT</button>',
        "</div>",
        '<div class="progress-container"><div id="progress-bar"></div></div>',
        "</div>",
        '<div id="exam-list"></div>',
        '<div id="exam-actions">',
        '<button id="submit-btn" type="button" onclick="submitExam()">Submit Exam</button>',
        '<button id="exit-btn" class="back-btn" type="button" onclick="exitQuiz()">Exit Quiz</button>',
        "</div>"
    ].join("\n");

    const list = document.getElementById("exam-list");

    const cards = new Array(currentQuestions.length);
    for (let index = 0; index < currentQuestions.length; index++) {
        cards[index] = questionCardHtml(currentQuestions[index], index);
    }
    list.innerHTML = cards.join("");

    list.addEventListener("click", handleListClick);

    paintStickyHeader();
    updateExamStatus();

    window.scrollTo(0, 0);
}

// The bar sits over the questions while scrolling, so it needs the same
// solid background as the panel it lives in (whatever style.css sets).
function paintStickyHeader() {
    const header = document.querySelector("#quiz-screen .quiz-header");
    if (!header) return;

    const panel = document.querySelector(".container");
    let colour = panel ? window.getComputedStyle(panel).backgroundColor : "";

    if (!colour || colour === "transparent" || colour === "rgba(0, 0, 0, 0)") {
        colour = "#122238";
    }

    header.style.backgroundColor = colour;
}

function updateExamStatus() {
    const total = currentQuestions.length;
    const answered = answeredQuestions.filter(Boolean).length;

    calculateScore();

    const counter = document.getElementById("question-counter");
    if (counter) {
        counter.textContent = examTitle();
    }

    const status = document.getElementById("score-display");
    if (status) {
        status.textContent = "Answered: " + answered + " / " + total +
            " | Score: " + score + " / " + total;
    }

    const bar = document.getElementById("progress-bar");
    if (bar) {
        bar.style.width = (total ? (answered / total) * 100 : 0) + "%";
    }
}

function handleListClick(event) {
    const button = event.target.closest ? event.target.closest(".option-btn") : null;
    if (!button) return;
    if (examSubmitted) return;

    const questionIndex = Number(button.getAttribute("data-question"));
    const optionIndex = Number(button.getAttribute("data-option"));

    if (!Number.isInteger(questionIndex) || !Number.isInteger(optionIndex)) return;

    const question = currentQuestions[questionIndex];
    if (!question) return;

    // an answered question is locked: the correction stays as it is
    if (answeredQuestions[questionIndex]) return;

    userAnswers[questionIndex] = optionIndex;
    answeredQuestions[questionIndex] = true;

    const correctIndex = question.options.indexOf(question.answer);
    const isCorrect = optionIndex === correctIndex;

    const card = button.closest(".exam-q");
    if (card) {
        card.classList.add("answered");

        card.querySelectorAll(".option-btn").forEach((other, index) => {
            other.classList.remove("correct", "wrong");

            if (index === correctIndex) {
                other.classList.add("correct");
            } else if (index === optionIndex) {
                other.classList.add("wrong");
            }
        });

        const feedback = card.querySelector(".exam-q-feedback");
        if (feedback) {
            const parts = feedbackParts(isCorrect);

            feedback.className = "exam-q-feedback " + parts.classes;
            feedback.innerHTML = parts.html;
        }
    }

    updateExamStatus();
    saveProgress("quiz");
}

/* ------------------------------------------------------------------ */
/* Starting, submitting, scoring                                       */
/* ------------------------------------------------------------------ */

function startQuiz(mode) {
    selectedMode = mode;
    currentQuestions = buildQuestionList();

    if (currentQuestions.length === 0) {
        alert("No questions available for this quiz yet.");
        return;
    }

    currentIndex = 0;
    score = 0;

    userAnswers = new Array(currentQuestions.length).fill(null);
    answeredQuestions = new Array(currentQuestions.length).fill(false);

    examSubmitted = false;

    saveProgress("quiz");

    hideAllScreens();
    document.getElementById("quiz-screen").classList.remove("hidden");

    renderExamPage();
}

function submitExam() {
    if (examSubmitted) return;
    if (currentQuestions.length === 0) return;

    const unansweredCount = answeredQuestions.filter(answer => !answer).length;

    const message = unansweredCount > 0
        ? `You have ${unansweredCount} unanswered question(s). Do you want to submit anyway?`
        : "Are you sure you want to submit your exam?";

    if (!confirm(message)) return;

    calculateScore();

    examSubmitted = true;

    saveProgress("result");

    showResults();
}

function calculateScore() {
    score = 0;

    currentQuestions.forEach((question, index) => {
        if (!answeredQuestions[index]) return;

        const correctIndex = question.options.findIndex(
            option => option === question.answer
        );

        if (userAnswers[index] === correctIndex) {
            score++;
        }
    });
}

function showResults() {
    calculateScore();

    hideAllScreens();

    const resultScreen = document.getElementById("result-screen");
    resultScreen.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `${score} / ${currentQuestions.length}`;

    const percentage = currentQuestions.length
        ? (score / currentQuestions.length) * 100
        : 0;

    document.getElementById("result-message").textContent =
        `Your score: ${percentage.toFixed(1)}%`;

    showReview();

    window.scrollTo(0, 0);
}

let reviewFilter = "all";

/* Small style block for the review filters. Injected once. */
function ensureReviewStyles() {
    if (document.getElementById("review-filter-styles")) return;

    const style = document.createElement("style");
    style.id = "review-filter-styles";
    style.textContent = `
        .review-filter-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            justify-content: center;
            margin: 14px 0 10px;
        }

        .review-filter-btn {
            width: auto;
            margin: 0;
            padding: 9px 14px;
            font-size: 14px;
            font-weight: bold;
            border-radius: 10px;
            border: 2px solid rgba(150, 150, 150, 0.45);
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        .review-filter-btn:hover {
            box-shadow: none;
            transform: none;
            border-color: #E58E6D;
        }

        .review-filter-btn.active {
            background: #E58E6D;
            border-color: #E58E6D;
            color: #ffffff;
        }

        .review-summary {
            text-align: center;
            font-size: 14px;
            margin: 6px 0 10px;
            opacity: 0.85;
        }

        .review-item {
            padding: 15px;
            margin: 12px 0;
            border-radius: 10px;
            border: 1px solid rgba(150, 150, 150, 0.35);
            border-left: 6px solid #9ca3af;
        }

        .review-item.correct { border-left-color: #16a34a; }
        .review-item.incorrect { border-left-color: #dc2626; }
        .review-item.unanswered { border-left-color: #f59e0b; }

        .review-item h3 {
            margin: 0 0 8px;
            font-size: 16px;
            line-height: 1.55;
        }

        .review-item p {
            margin: 4px 0;
            font-size: 14px;
            line-height: 1.6;
        }

        .review-badge {
            display: inline-block;
            padding: 2px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: bold;
            color: #ffffff;
        }

        .review-badge.correct { background: #16a34a; }
        .review-badge.incorrect { background: #dc2626; }
        .review-badge.unanswered { background: #f59e0b; }

        .review-empty {
            text-align: center;
            padding: 26px 12px;
            font-size: 15px;
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
}

function getReviewStats() {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    currentQuestions.forEach((question, index) => {
        const correctIndex = question.options.findIndex(
            option => option === question.answer
        );
        const selectedIndex = userAnswers[index];
        const answered =
            answeredQuestions[index] &&
            selectedIndex !== null &&
            selectedIndex !== undefined;

        if (!answered) {
            unanswered++;
        } else if (selectedIndex === correctIndex) {
            correct++;
        } else {
            wrong++;
        }
    });

    return {
        correct: correct,
        wrong: wrong,
        unanswered: unanswered,
        answered: correct + wrong,
        total: currentQuestions.length
    };
}

function setReviewFilter(filter) {
    reviewFilter = filter;
    renderReview();
}

function showReview() {
    const resultScreen = document.getElementById("result-screen");

    let reviewContainer = document.getElementById("review-container");

    if (!reviewContainer) {
        reviewContainer = document.createElement("div");
        reviewContainer.id = "review-container";
        resultScreen.appendChild(reviewContainer);
    }

    ensureReviewStyles();
    renderReview();
}

function renderReview() {
    const reviewContainer = document.getElementById("review-container");
    if (!reviewContainer) return;

    const stats = getReviewStats();

    reviewContainer.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Exam Review";
    reviewContainer.appendChild(heading);

    /* Filter buttons: everything, what was answered, or only the wrong ones. */
    const bar = document.createElement("div");
    bar.className = "review-filter-bar";

    const filters = [
        { key: "all", label: "All (" + stats.total + ")" },
        { key: "answered", label: "Answered (" + stats.answered + ")" },
        { key: "wrong", label: "Wrong only (" + stats.wrong + ")" },
        { key: "unanswered", label: "Unanswered (" + stats.unanswered + ")" }
    ];

    filters.forEach(function (f) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = f.label;
        btn.className =
            "review-filter-btn" + (reviewFilter === f.key ? " active" : "");
        btn.onclick = function () {
            setReviewFilter(f.key);
        };
        bar.appendChild(btn);
    });

    reviewContainer.appendChild(bar);

    const summary = document.createElement("p");
    summary.className = "review-summary";
    summary.textContent =
        "Correct: " + stats.correct +
        "  ·  Wrong: " + stats.wrong +
        "  ·  Unanswered: " + stats.unanswered;
    reviewContainer.appendChild(summary);

    let shown = 0;

    currentQuestions.forEach((question, index) => {
        const correctIndex = question.options.findIndex(
            option => option === question.answer
        );

        const selectedIndex = userAnswers[index];

        const answered =
            answeredQuestions[index] &&
            selectedIndex !== null &&
            selectedIndex !== undefined;

        const isCorrect = answered && selectedIndex === correctIndex;

        if (reviewFilter === "answered" && !answered) return;
        if (reviewFilter === "wrong" && (!answered || isCorrect)) return;
        if (reviewFilter === "unanswered" && answered) return;

        shown++;

        const statusClass = !answered
            ? "unanswered"
            : isCorrect
                ? "correct"
                : "incorrect";

        const reviewItem = document.createElement("div");
        reviewItem.className = "review-item " + statusClass;

        const questionTitle = document.createElement("h3");
        questionTitle.setAttribute("dir", "auto");
        questionTitle.textContent =
            "Question " + (index + 1) + ": " + question.question;

        const yourAnswer = document.createElement("p");
        yourAnswer.setAttribute("dir", "auto");
        yourAnswer.textContent = answered
            ? "Your answer: " + question.options[selectedIndex]
            : "Your answer: Not answered";

        const correctAnswer = document.createElement("p");
        correctAnswer.setAttribute("dir", "auto");
        correctAnswer.textContent = "Correct answer: " + question.answer;

        const badge = document.createElement("span");
        badge.className = "review-badge " + statusClass;
        badge.textContent = !answered
            ? "Not answered"
            : isCorrect
                ? "Correct"
                : "Wrong";

        reviewItem.appendChild(questionTitle);
        reviewItem.appendChild(yourAnswer);
        reviewItem.appendChild(correctAnswer);
        reviewItem.appendChild(badge);

        reviewContainer.appendChild(reviewItem);
    });

    if (shown === 0) {
        const empty = document.createElement("p");
        empty.className = "review-empty";

        if (reviewFilter === "wrong") {
            empty.textContent = "No wrong answers in this section. Well done!";
        } else if (reviewFilter === "unanswered") {
            empty.textContent = "Nothing left unanswered in this section.";
        } else {
            empty.textContent = "No questions to show here.";
        }

        reviewContainer.appendChild(empty);
    }
}

function restartQuiz() {
    startQuiz(selectedMode);
}

function goBack(screenId) {
    hideAllScreens();
    document.getElementById(screenId).classList.remove("hidden");

    saveProgress(screenId);
}

function goHome() {
    clearProgress();

    hideAllScreens();

    document.getElementById("welcome-screen").classList.remove("hidden");
}

function exitQuiz() {
    showSections(selectedSubject, selectedSubjectName);

    // land at the top of the lecture list, not wherever the questions were scrolled to
    window.scrollTo(0, 0);
}

/* ------------------------------------------------------------------ */
/* Restoring a previous visit                                          */
/* ------------------------------------------------------------------ */

function restoreProgress() {
    let saved;

    try {
        saved = localStorage.getItem(SAVE_KEY);
    } catch (error) {
        console.error("Could not read saved progress:", error);
        return;
    }

    if (!saved) return;

    try {
        const progress = JSON.parse(saved);

        selectedDepartment = progress.department;
        selectedSubject = progress.subject;
        selectedSubjectName = progress.subjectName || selectedSubject;
        selectedSection = progress.section || "all";
        selectedMode = progress.mode;
        currentIndex = progress.index || 0;
        score = progress.score || 0;

        // Restore the departments screen
        if (progress.screen === "department-screen") {
            hideAllScreens();
            document.getElementById("department-screen").classList.remove("hidden");
            return;
        }

        // Restore the subjects screen
        if (progress.screen === "subject-screen") {
            if (!departments[selectedDepartment]) {
                clearProgress();
                return;
            }

            showSubjects(selectedDepartment);
            return;
        }

        // Restore the section screen
        if (progress.screen === "section") {
            if (!departments[selectedDepartment]) {
                clearProgress();
                return;
            }

            showSections(selectedSubject, selectedSubjectName);
            return;
        }

        // The mode screen is no longer used: go back to the section list
        if (progress.screen === "mode") {
            const department = departments[selectedDepartment];

            const subject = department?.subjects?.find(
                subject => subject.key === selectedSubject
            );

            if (!subject) {
                clearProgress();
                return;
            }

            showSections(selectedSubject, selectedSubjectName);
            return;
        }

        // Restore the open section page or the results
        if (progress.screen === "quiz" || progress.screen === "result") {
            currentQuestions = buildQuestionList();

            if (currentQuestions.length === 0) {
                clearProgress();
                return;
            }

            if (currentIndex < 0 || currentIndex >= currentQuestions.length) {
                clearProgress();
                return;
            }

            userAnswers = progress.userAnswers ||
                new Array(currentQuestions.length).fill(null);

            answeredQuestions = progress.answeredQuestions ||
                new Array(currentQuestions.length).fill(false);

            if (!progress.userAnswers && progress.answered) {
                userAnswers[currentIndex] = progress.selectedAnswerIndex;
                answeredQuestions[currentIndex] = true;
            }

            if (userAnswers.length !== currentQuestions.length) {
                userAnswers = new Array(currentQuestions.length).fill(null);
            }

            if (answeredQuestions.length !== currentQuestions.length) {
                answeredQuestions = new Array(currentQuestions.length).fill(false);
            }

            examSubmitted =
                progress.examSubmitted || progress.screen === "result";

            calculateScore();

            if (examSubmitted) {
                showResults();
                return;
            }

            hideAllScreens();
            document.getElementById("quiz-screen").classList.remove("hidden");
            renderExamPage();
            return;
        }

    } catch (error) {
        console.error("Could not restore progress:", error);
        clearProgress();
    }
}

window.addEventListener("load", restoreProgress);
