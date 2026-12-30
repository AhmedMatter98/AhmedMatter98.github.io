/* ==========================================================================
   Dynamic Projects Renderer, Category Filter & Live Search
   Used on both index.html (featured subset) and projects.html (full library)
   ========================================================================== */
(function () {
    const grid = document.getElementById("projects-grid");
    if (!grid || !window.PROJECTS_DATA) return;

    const isFeaturedOnly = grid.getAttribute("data-featured-only") === "true";
    const filterBtns = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("projects-search");
    const countEl = document.getElementById("projects-count");

    let activeFilter = "all";
    let searchTerm = "";

    function renderProjects() {
        const lang = document.body.getAttribute("lang") || "en";
        let list = isFeaturedOnly
            ? window.PROJECTS_DATA.filter(p => p.featured)
            : window.PROJECTS_DATA.slice();

        if (!isFeaturedOnly) {
            if (activeFilter !== "all") {
                list = list.filter(p => p.categories.includes(activeFilter));
            }
            if (searchTerm.trim()) {
                const q = searchTerm.trim().toLowerCase();
                list = list.filter(p =>
                    p.titleEn.toLowerCase().includes(q) ||
                    p.titleAr.toLowerCase().includes(q) ||
                    p.shortEn.toLowerCase().includes(q) ||
                    p.shortAr.toLowerCase().includes(q) ||
                    p.tags.some(t => t.toLowerCase().includes(q))
                );
            }
        }

        if (countEl) {
            countEl.innerHTML = lang === "ar"
                ? `عرض <strong>${list.length}</strong> من أصل ${window.PROJECTS_DATA.length} مشاريع`
                : `Showing <strong>${list.length}</strong> of ${window.PROJECTS_DATA.length} projects`;
        }

        if (!list.length) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">
                ${lang === "ar" ? "لم يتم العثور على مشاريع مطابقة لبحثك." : "No projects match your current filter or search."}
            </div>`;
            return;
        }

        grid.innerHTML = list.map(p => {
            const actionBtn = p.type === "github"
                ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" class="github-link-btn">
                        <i class="fab fa-github"></i>
                        <span class="lang-en">View Code</span><span class="lang-ar">عرض الكود</span>
                   </a>`
                : `<button class="open-dashboard-btn" data-project-id="${p.id}">
                        <i class="fas ${p.type === "images" ? "fa-images" : "fa-external-link-alt"}"></i>
                        <span class="lang-en">View Case Study</span><span class="lang-ar">دراسة الحالة</span>
                   </button>`;

            const downloadBadge = p.download
                ? `<span class="tag" style="background:rgba(16,185,129,0.14);color:#10b981;border-color:rgba(16,185,129,0.35);">
                       <i class="fas fa-file-excel"></i> ${lang === "ar" ? "ملف قابل للتحميل" : "Downloadable .xlsx"}
                   </span>`
                : "";

            return `
                <article class="project-card">
                    <div class="card-img">
                        <img src="${p.img}" alt="${p.titleEn}" loading="lazy" decoding="async">
                        ${actionBtn}
                    </div>
                    <div class="project-info">
                        <h3>${lang === "ar" ? p.titleAr : p.titleEn}</h3>
                        <p>${lang === "ar" ? p.shortAr : p.shortEn}</p>
                        <div class="tags-wrap">
                            ${downloadBadge}
                            ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll(".open-dashboard-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const proj = window.PROJECTS_DATA.find(x => x.id === btn.getAttribute("data-project-id"));
                if (proj && typeof window.openCaseStudyModal === "function") {
                    window.openCaseStudyModal(proj);
                }
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.getAttribute("data-filter");
            renderProjects();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchTerm = e.target.value;
            renderProjects();
        });
    }

    window.addEventListener("matter:langchange", renderProjects);
    renderProjects();
})();
