/* ==========================================================================
   Matter Retail Practical Excel Diploma — Interactive Engine
   1. Interactive KPI & Profit Chart (2026 / H1 / H2 / Jan 2027 Refresh)
   2. 8-Lecture 4-Pillar Accordion with Track Filters, Search & Expand All
   3. 5-Question Interactive Skill Assessment Quiz
   4. Lightbox for Real Project Deliverables
   ========================================================================== */
(function () {
    const data = window.DIPLOMA_DATA;
    if (!data) return;

    const getLang = () => document.body.getAttribute("lang") || "ar";

    // Update all dynamic WhatsApp inquiry links with language-matched message
    function syncWhatsAppLinks() {
        const lang = getLang();
        const msg = encodeURIComponent(lang === "ar" ? data.whatsappMsgAr : data.whatsappMsgEn);
        const url = `https://wa.me/${data.whatsappNumber}?text=${msg}`;
        document.querySelectorAll(".js-diploma-wa").forEach(a => { a.href = url; });
    }

    // =========================================================================
    // 1. INTERACTIVE MATTER RETAIL CHART WIDGET
    // =========================================================================
    let activeChartKey = "all2026";
    const chartTabsWrap = document.getElementById("mr-chart-tabs");
    const barsArea = document.getElementById("mr-bars-area");

    function renderChart() {
        if (!chartTabsWrap || !barsArea) return;
        const lang = getLang();
        const view = data.chartViews[activeChartKey];

        chartTabsWrap.innerHTML = Object.keys(data.chartViews).map(key => {
            const v = data.chartViews[key];
            return `<button class="mr-tab-btn ${key === activeChartKey ? "active" : ""}" data-view="${key}">
                ${lang === "ar" ? v.labelAr : v.labelEn}
            </button>`;
        }).join("");

        chartTabsWrap.querySelectorAll(".mr-tab-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeChartKey = btn.getAttribute("data-view");
                renderChart();
            });
        });

        document.getElementById("kpi-rev").textContent = view.kpis.rev;
        document.getElementById("kpi-margin").textContent = view.kpis.margin;
        document.getElementById("kpi-profit").textContent = view.kpis.profit;
        document.getElementById("kpi-orders").textContent = view.kpis.orders;

        barsArea.innerHTML = view.bars.map((b, i) => {
            const isHighlight = activeChartKey === "jan2027" && i === view.bars.length - 1;
            return `
                <div class="mr-bar-col ${isHighlight ? "highlight-bar" : ""}" title="${lang === "ar" ? b.labelAr : b.labelEn}: ${b.amt}">
                    <span class="mr-bar-amt">${b.amt}</span>
                    <div class="mr-bar-fill" style="height: ${b.val}%;"></div>
                    <span class="mr-bar-lbl">${lang === "ar" ? b.labelAr : b.labelEn}</span>
                </div>
            `;
        }).join("");
    }

    // =========================================================================
    // 2. 8-LECTURE 4-PILLAR ACCORDION + PHASE FILTER + SEARCH
    // =========================================================================
    const lecturesList = document.getElementById("lectures-list");
    const phaseBtns = document.querySelectorAll(".phase-filter-btn");
    const searchInput = document.getElementById("lecture-search");
    const toggleAllBtn = document.getElementById("toggle-all-lectures");
    let activePhase = "all";
    let lectureQuery = "";
    let openSet = new Set([1]); // Open Lecture 1 by default for immediate value

    function renderLectures() {
        if (!lecturesList) return;
        const lang = getLang();
        let list = data.lectures.slice();

        if (activePhase !== "all") {
            list = list.filter(l => l.phase === activePhase);
        }
        if (lectureQuery.trim()) {
            const q = lectureQuery.trim().toLowerCase();
            list = list.filter(l =>
                l.titleAr.toLowerCase().includes(q) ||
                l.titleEn.toLowerCase().includes(q) ||
                l.problemAr.toLowerCase().includes(q) ||
                l.problemEn.toLowerCase().includes(q) ||
                l.functions.some(fn => fn.toLowerCase().includes(q)) ||
                l.tricksAr.some(tr => tr.toLowerCase().includes(q)) ||
                l.evolutionAr.some(ev => ev.toLowerCase().includes(q))
            );
        }

        if (!list.length) {
            lecturesList.innerHTML = `<div style="padding:36px;text-align:center;background:var(--second-bg-color);border-radius:16px;border:1px solid var(--card-border);color:var(--text-muted);">
                ${lang === "ar" ? "لا توجد محاضرة تطابق كلمة البحث. جرّب البحث عن XLOOKUP أو P&L أو Power Query." : "No lecture matches your search. Try searching for XLOOKUP, P&L, or Power Query."}
            </div>`;
            return;
        }

        lecturesList.innerHTML = list.map(l => {
            const isOpen = openSet.has(l.num);
            const title = lang === "ar" ? `المحاضرة ${l.num} — ${l.titleAr}` : `Lecture ${l.num} — ${l.titleEn}`;
            const prob = lang === "ar" ? l.problemAr : l.problemEn;
            const evo = lang === "ar" ? l.evolutionAr : l.evolutionEn;
            const tricks = lang === "ar" ? l.tricksAr : l.tricksEn;

            return `
                <article class="lecture-card ${isOpen ? "open" : ""}" data-num="${l.num}">
                    <button class="lecture-header" type="button" aria-expanded="${isOpen}">
                        <div class="lecture-head-main">
                            <div class="lecture-num">${l.num}</div>
                            <div class="lecture-titles">
                                <h3>${title}</h3>
                                <p>${prob}</p>
                            </div>
                        </div>
                        <span class="lecture-chevron"><i class="fas fa-chevron-down"></i></span>
                    </button>
                    <div class="lecture-body">
                        <div class="pillars-grid">
                            <div class="pillar-box pillar-problem">
                                <h4><i class="fas fa-bullseye"></i> ${lang === "ar" ? "مشكلة الأعمال" : "Business Problem"}</h4>
                                <p>${prob}</p>
                            </div>
                            <div class="pillar-box pillar-evolution">
                                <h4><i class="fas fa-layer-group"></i> ${lang === "ar" ? "تطور مشروع Matter Retail" : "Matter Retail Project Evolution"}</h4>
                                <ul>${evo.map(item => `<li>${item}</li>`).join("")}</ul>
                            </div>
                            <div class="pillar-box pillar-functions">
                                <h4><i class="fas fa-code"></i> ${lang === "ar" ? "المعادلات والدوال (Functions)" : "Formulas & Functions"}</h4>
                                <div class="fn-chips">
                                    ${l.functions.map(fn => `<span class="fn-chip">${fn}</span>`).join("")}
                                </div>
                            </div>
                            <div class="pillar-box pillar-tricks">
                                <h4><i class="fas fa-bolt"></i> ${lang === "ar" ? "التريكات والاختصارات (Tricks)" : "Pro Tricks & Shortcuts"}</h4>
                                <ul>${tricks.map(tr => `<li>${tr}</li>`).join("")}</ul>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        lecturesList.querySelectorAll(".lecture-header").forEach(btn => {
            btn.addEventListener("click", () => {
                const card = btn.closest(".lecture-card");
                const num = parseInt(card.getAttribute("data-num"), 10);
                if (openSet.has(num)) {
                    openSet.delete(num);
                    card.classList.remove("open");
                    btn.setAttribute("aria-expanded", "false");
                } else {
                    openSet.add(num);
                    card.classList.add("open");
                    btn.setAttribute("aria-expanded", "true");
                }
            });
        });
    }

    phaseBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            phaseBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activePhase = btn.getAttribute("data-phase");
            renderLectures();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            lectureQuery = e.target.value;
            if (lectureQuery.trim()) {
                data.lectures.forEach(l => openSet.add(l.num));
            }
            renderLectures();
        });
    }

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", () => {
            if (openSet.size >= data.lectures.length) {
                openSet.clear();
            } else {
                data.lectures.forEach(l => openSet.add(l.num));
            }
            renderLectures();
        });
    }

    // =========================================================================
    // 3. INTERACTIVE 5-QUESTION SKILL QUIZ
    // =========================================================================
    const quizWrap = document.getElementById("diploma-quiz");
    const scoreTitle = document.getElementById("quiz-score-title");
    const scoreMsg = document.getElementById("quiz-score-msg");
    const answers = {}; // { qIdx: { chosenIdx, isCorrect } }
    let openQuizIdx = 0;

    function updateScoreUI() {
        if (!scoreTitle || !scoreMsg) return;
        const lang = getLang();
        const total = data.quiz.length;
        const answeredCount = Object.keys(answers).length;
        const correctCount = Object.values(answers).filter(a => a.isCorrect).length;

        if (answeredCount === 0) {
            scoreTitle.textContent = lang === "ar" ? "النتيجة: 0 / 5" : "Score: 0 / 5";
            scoreMsg.textContent = lang === "ar"
                ? "اضغط على أي سؤال وجاوب لتعرف مستواك العملي في Excel."
                : "Click any question and answer to evaluate your practical Excel level.";
        } else if (answeredCount < total) {
            scoreTitle.textContent = lang === "ar"
                ? `إجابات صحيحة حتى الآن: ${correctCount} من ${answeredCount}`
                : `Correct so far: ${correctCount} of ${answeredCount}`;
            scoreMsg.textContent = lang === "ar"
                ? `أكمل باقي الأسئلة (${total - answeredCount} متبقية) لترى التقييم الكامل.`
                : `Answer the remaining ${total - answeredCount} question(s) for your full assessment.`;
        } else {
            scoreTitle.textContent = lang === "ar"
                ? `نتيجتك النهائية: ${correctCount} / ${total}`
                : `Your Final Score: ${correctCount} / ${total}`;
            if (correctCount >= 4) {
                scoreMsg.textContent = lang === "ar"
                    ? "مستوى ممتاز! الدبلومة ستنقلك لمرحلة بناء نظام P&L متكامل وداشبورد تنفيذي مع Power Query."
                    : "Excellent foundation! This diploma will elevate you to full P&L automation, executive dashboards & Power Query.";
            } else {
                scoreMsg.textContent = lang === "ar"
                    ? "بداية رائعة! كل المهارات دي بالظبط هي اللي هنبنيها خطوة بخطوة داخل مشروع Matter Retail."
                    : "Great starting point! Every single one of these practical skills is built step-by-step inside the Matter Retail project.";
            }
        }
    }

    function renderQuiz() {
        if (!quizWrap) return;
        const lang = getLang();

        quizWrap.innerHTML = data.quiz.map((item, qIdx) => {
            const state = answers[qIdx];
            const isOpen = openQuizIdx === qIdx || !!state;
            return `
                <div class="quiz-item ${isOpen ? "open" : ""}" data-q="${qIdx}">
                    <button type="button" class="quiz-q-btn">
                        <span>${lang === "ar" ? item.qAr : item.qEn}</span>
                        <i class="fas fa-chevron-down" style="color:var(--main-color);"></i>
                    </button>
                    <div class="quiz-q-body">
                        <div class="quiz-options">
                            ${item.options.map((opt, oIdx) => {
                                let cls = "";
                                if (state) {
                                    if (opt.correct) cls = "correct";
                                    else if (state.chosenIdx === oIdx && !opt.correct) cls = "wrong";
                                }
                                return `<button type="button" class="quiz-opt-btn ${cls}" data-q="${qIdx}" data-o="${oIdx}" ${state ? "disabled" : ""}>
                                    ${lang === "ar" ? opt.ar : opt.en}
                                </button>`;
                            }).join("")}
                        </div>
                        <div class="quiz-explain ${state ? "show" : ""}">
                            <i class="fas fa-lightbulb" style="color:var(--main-color);margin-inline-end:6px;"></i>
                            ${lang === "ar" ? item.explainAr : item.explainEn}
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        quizWrap.querySelectorAll(".quiz-q-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const parent = btn.closest(".quiz-item");
                const qIdx = parseInt(parent.getAttribute("data-q"), 10);
                openQuizIdx = openQuizIdx === qIdx ? -1 : qIdx;
                parent.classList.toggle("open");
            });
        });

        quizWrap.querySelectorAll(".quiz-opt-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const qIdx = parseInt(btn.getAttribute("data-q"), 10);
                const oIdx = parseInt(btn.getAttribute("data-o"), 10);
                if (answers[qIdx]) return;
                answers[qIdx] = { chosenIdx: oIdx, isCorrect: data.quiz[qIdx].options[oIdx].correct };
                openQuizIdx = Math.min(data.quiz.length - 1, qIdx + 1);
                renderQuiz();
                updateScoreUI();
            });
        });

        updateScoreUI();
    }

    // =========================================================================
    // 4. LIGHTBOX FOR DELIVERABLES PREVIEW
    // =========================================================================
    const lightbox = document.getElementById("deliverable-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");
    document.querySelectorAll(".deliverable-card[data-full-img]").forEach(card => {
        card.addEventListener("click", () => {
            if (!lightbox || !lightboxImg) return;
            lightboxImg.src = card.getAttribute("data-full-img");
            lightbox.classList.add("open");
        });
    });
    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
        lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });
    }

    window.addEventListener("matter:langchange", () => {
        syncWhatsAppLinks();
        renderChart();
        renderLectures();
        renderQuiz();
    });

    syncWhatsAppLinks();
    renderChart();
    renderLectures();
    renderQuiz();
})();
