/* ==========================================================================
   Ahmed Matter — Core Multi-Page Engine v2.0
   Handles: Theme & Language Memory, Navbar, PWA Install, Offline Banner,
            Typewriter, Counters, Case Study Modal, Services Modal, Forms, Quotes
   ========================================================================== */

(function () {
    const body = document.body;

    // 1. AOS Init
    if (typeof AOS !== "undefined") {
        AOS.init({ duration: 850, once: true, offset: 50 });
    }

    // 2. Unified Theme Management (Single Source of Truth)
    const themeBtn = document.getElementById("theme-toggle");
    function syncDarkMatterThemeExtras(theme) {
        const isLight = theme === "light";
        const pColor = isLight ? "#4F46E5" : "#818CF8";
        const tcMeta = document.querySelector('meta[name="theme-color"]');
        if (tcMeta) tcMeta.setAttribute("content", isLight ? "#FAFAFC" : "#0B0D14");
        if (window.pJSDom && window.pJSDom.length > 0) {
            try {
                const pJS = window.pJSDom[0].pJS;
                pJS.particles.color.value = pColor;
                pJS.particles.line_linked.color = pColor;
                pJS.particles.line_linked.color_rgb_line = null;
                pJS.fn.particlesRefresh();
            } catch (e) {}
        }
    }
    function applyTheme(theme) {
        body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        if (themeBtn) {
            themeBtn.innerHTML = theme === "light"
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';
        }
        syncDarkMatterThemeExtras(theme);
    }
    const savedTheme = localStorage.getItem("theme") || "dark";
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
        });
    }

    // 3. Unified Bilingual Management (Respects Page Default if no saved preference)
    const langBtn = document.getElementById("lang-toggle");
    const navLinks = document.querySelector(".nav-links");
    function applyLang(lang) {
        body.setAttribute("lang", lang);
        document.documentElement.setAttribute("lang", lang);
        document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        localStorage.setItem("lang", lang);
        if (langBtn) {
            langBtn.textContent = lang === "ar" ? "English" : "عربي";
        }
        if (typeof window.renderQuote === "function") window.renderQuote();
        window.dispatchEvent(new CustomEvent("matter:langchange", { detail: { lang } }));
    }

    const pageDefaultLang = body.getAttribute("data-default-lang") || "en";
    const initialLang = localStorage.getItem("lang") || pageDefaultLang;
    applyLang(initialLang);

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            const next = body.getAttribute("lang") === "en" ? "ar" : "en";
            applyLang(next);
            if (navLinks) navLinks.classList.remove("active");
        });
    }

   // 4. Mobile Menu Toggle (With Icon Switch & Outside-Click Close)
    const menuBtn = document.querySelector(".menu-btn");
    if (menuBtn && navLinks) {
        const setMenuState = (open) => {
            navLinks.classList.toggle("active", open);
            menuBtn.innerHTML = open
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
            menuBtn.setAttribute("aria-expanded", String(open));
        };

        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            setMenuState(!navLinks.classList.contains("active"));
        });

        navLinks.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => setMenuState(false));
        });

        document.addEventListener("click", (e) => {
            if (navLinks.classList.contains("active") && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
                setMenuState(false);
            }
        });
    }

    // 5. Typewriter Effect (Home Page)
    const typewriterEl = document.getElementById("typewriter");
    if (typewriterEl) {
        const textsEn = ["Financial Data Analyst", "Power BI Developer", "Practical Excel Instructor"];
        const textsAr = ["محلل بيانات مالية", "مطور Power BI", "مدرب إكسيل عملي"];
        let count = 0, idx = 0;
        (function type() {
            const lang = body.getAttribute("lang") || "en";
            const arr = lang === "ar" ? textsAr : textsEn;
            if (count >= arr.length) count = 0;
            const current = arr[count];
            const slice = current.slice(0, ++idx);
            typewriterEl.textContent = slice;
            if (slice.length === current.length) {
                count++;
                idx = 0;
                setTimeout(type, 1900);
            } else {
                setTimeout(type, 90);
            }
        })();
    }

    // 6. Scroll Progress & Back to Top
    const scrollProgress = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollProgress && height > 0) {
            scrollProgress.style.width = ((scrollTop / height) * 100) + "%";
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("show", scrollTop > 420);
        }
    });
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // 7. Animated Number Counters
    const aboutMetrics = document.querySelector(".about-metrics");
    if (aboutMetrics) {
        const startCounting = (counter) => {
            const target = +counter.getAttribute("data-target");
            let val = 0;
            const steps = 45;
            const inc = Math.max(1, Math.ceil(target / steps));
            const stepMs = Math.max(25, Math.floor(1400 / (target / inc)));
            const tick = () => {
                val += inc;
                if (val < target) {
                    counter.textContent = val;
                    setTimeout(tick, stepMs);
                } else {
                    counter.textContent = target;
                }
            };
            tick();
        };
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll(".counter").forEach(c => {
                        c.textContent = "0";
                        startCounting(c);
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 });
        observer.observe(aboutMetrics);
    }

    // 8. Global Case Study Modal Controller (Exposed for projects.js too)
    const modal = document.getElementById("dashboard-modal");
    const modalContainer = document.getElementById("modal-iframe-container");
    const modalDownloadBtn = document.getElementById("modal-download-btn");
    const closeDashboardBtn = document.getElementById("close-dashboard-btn");

    window.openCaseStudyModal = function (cfg) {
        if (!modal || !modalContainer) return;

        if (cfg.images && cfg.images.length) {
            let html = '<div class="slider-container">';
            cfg.images.forEach((src, i) => {
                html += `<img src="${src.trim()}" class="slider-img ${i === 0 ? "active" : ""}" alt="Case Study Preview">`;
            });
            if (cfg.images.length > 1) {
                html += `
                    <button class="slider-nav slider-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
                    <button class="slider-nav slider-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
                `;
            }
            html += "</div>";
            modalContainer.innerHTML = html;

            if (cfg.images.length > 1) {
                let curr = 0;
                const imgs = modalContainer.querySelectorAll(".slider-img");
                modalContainer.querySelector(".slider-next").addEventListener("click", () => {
                    imgs[curr].classList.remove("active");
                    curr = (curr + 1) % imgs.length;
                    imgs[curr].classList.add("active");
                });
                modalContainer.querySelector(".slider-prev").addEventListener("click", () => {
                    imgs[curr].classList.remove("active");
                    curr = (curr - 1 + imgs.length) % imgs.length;
                    imgs[curr].classList.add("active");
                });
            }
        } else if (cfg.embed) {
            modalContainer.innerHTML = `<iframe title="Interactive Dashboard" src="${cfg.embed}" allowfullscreen="true"></iframe>`;
        }

        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || ""; };
        setTxt("modal-title-en", cfg.titleEn);
        setTxt("modal-title-ar", cfg.titleAr);
        setTxt("modal-prob-en", cfg.probEn);
        setTxt("modal-prob-ar", cfg.probAr);
        setTxt("modal-sol-en", cfg.solEn);
        setTxt("modal-sol-ar", cfg.solAr);
        setTxt("modal-imp-en", cfg.impEn);
        setTxt("modal-imp-ar", cfg.impAr);

        if (modalDownloadBtn) {
            if (cfg.download) {
                modalDownloadBtn.href = cfg.download;
                modalDownloadBtn.setAttribute("download", "");
                modalDownloadBtn.style.display = "inline-flex";
            } else {
                modalDownloadBtn.style.display = "none";
                modalDownloadBtn.href = "#";
            }
        }

        modal.style.display = "block";
        modal.setAttribute("aria-hidden", "false");
        body.style.overflow = "hidden";
    };

    const closeDashboardModal = () => {
        if (!modal) return;
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        if (modalContainer) modalContainer.innerHTML = "";
        body.style.overflow = "auto";
    };

    if (closeDashboardBtn) closeDashboardBtn.addEventListener("click", closeDashboardModal);
    window.addEventListener("click", (e) => { if (e.target === modal) closeDashboardModal(); });
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDashboardModal(); });

    // 9. Services Modal Logic
    const serviceModal = document.getElementById("service-modal");
    const closeServiceBtn = document.getElementById("close-service-btn");
    const requestServiceBtn = document.getElementById("request-service-btn");
    document.querySelectorAll(".clickable-service").forEach(card => {
        card.addEventListener("click", () => {
            if (!serviceModal) return;
            const lang = body.getAttribute("lang") || "en";
            const t = document.getElementById("serv-modal-title");
            const d = document.getElementById("serv-modal-desc");
            if (t) t.textContent = card.getAttribute(`data-title-${lang}`);
            if (d) d.textContent = card.getAttribute(`data-desc-${lang}`);
            serviceModal.style.display = "block";
            body.style.overflow = "hidden";
        });
    });
    const closeServ = () => { if (serviceModal) { serviceModal.style.display = "none"; body.style.overflow = "auto"; } };
    if (closeServiceBtn) closeServiceBtn.addEventListener("click", closeServ);
    if (requestServiceBtn) requestServiceBtn.addEventListener("click", closeServ);
    window.addEventListener("click", (e) => { if (e.target === serviceModal) closeServ(); });

    // 10. Feedback Slider
    const fSlides = document.querySelectorAll(".f-slide");
    const fDots = document.querySelectorAll(".f-dot");
    const fPrev = document.querySelector(".f-prev");
    const fNext = document.querySelector(".f-next");
    if (fSlides.length) {
        let idx = 0;
        const show = (i) => {
            fSlides.forEach(s => s.classList.remove("active"));
            fDots.forEach(d => d.classList.remove("active"));
            fSlides[i].classList.add("active");
            if (fDots[i]) fDots[i].classList.add("active");
        };
        if (fNext) fNext.addEventListener("click", () => { idx = (idx + 1) % fSlides.length; show(idx); });
        if (fPrev) fPrev.addEventListener("click", () => { idx = (idx - 1 + fSlides.length) % fSlides.length; show(idx); });
        fDots.forEach(d => d.addEventListener("click", () => { idx = parseInt(d.getAttribute("data-index"), 10); show(idx); }));
    }

    // 11. Certificates Issuer Filter (About Page)
    const certFilterBtns = document.querySelectorAll(".cert-filter-btn");
    const certCards = document.querySelectorAll(".cert-card[data-issuer]");
    if (certFilterBtns.length && certCards.length) {
        certFilterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                certFilterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const val = btn.getAttribute("data-filter");
                certCards.forEach(card => {
                    const issuer = card.getAttribute("data-issuer");
                    card.style.display = (val === "all" || issuer === val) ? "flex" : "none";
                });
            });
        });
    }

    // 12. Formspree AJAX Submission
    async function handleFormSubmit(event, formId, statusId) {
        event.preventDefault();
        const form = document.getElementById(formId);
        const status = document.getElementById(statusId);
        const lang = body.getAttribute("lang") || "en";
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = lang === "ar" ? "جاري الإرسال..." : "Sending...";
        try {
            const res = await fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });
            if (res.ok) {
                status.style.color = "#22c55e";
                status.textContent = lang === "ar" ? "تم الإرسال بنجاح! شكراً لتواصلك." : "Sent successfully! Thank you.";
                form.reset();
            } else {
                status.style.color = "#f43f5e";
                status.textContent = lang === "ar" ? "حدث خطأ، يرجى المحاولة مرة أخرى." : "Oops! There was a problem submitting.";
            }
        } catch {
            status.style.color = "#f43f5e";
            status.textContent = lang === "ar" ? "تأكد من اتصالك بالإنترنت." : "Network error occurred.";
        }
        status.style.display = "block";
        btn.innerHTML = orig;
        setTimeout(() => { status.style.display = "none"; }, 5000);
    }
    const contactForm = document.getElementById("contact-form");
    if (contactForm) contactForm.addEventListener("submit", e => handleFormSubmit(e, "contact-form", "contact-status"));
    const feedbackForm = document.getElementById("feedback-form");
    if (feedbackForm) feedbackForm.addEventListener("submit", e => handleFormSubmit(e, "feedback-form", "feedback-status"));

    // 13. Floating Data Quotes Widget
    const quotesData = [
        {
            en: { text: "Without data, you're just another person with an opinion.", author: "- W. Edwards Deming", label: "Real-world Value:", example: "Data shows exactly which product caused the decline, replacing guesswork with facts." },
            ar: { text: "بدون بيانات، أنت مجرد شخص آخر لديه رأي.", author: "- إدواردز ديمينج", label: "مثال واقعي:", example: "البيانات توضح بدقة المنتج الذي تسبب في التراجع، مما يستبدل التخمين بالحقائق." }
        },
        {
            en: { text: "Data is the new oil. It’s valuable, but if unrefined it cannot really be used.", author: "- Clive Humby", label: "Real-world Value:", example: "Raw data is meaningless until cleaned (ETL) and turned into an interactive dashboard." },
            ar: { text: "البيانات هي النفط الجديد. قيمة جداً، ولكن إذا لم يتم تكريرها فلا يمكن استخدامها.", author: "- كلايف همبي", label: "مثال واقعي:", example: "البيانات الخام ليس لها معنى حتى يتم تنظيفها (ETL) وتحويلها للوحة تحكم." }
        },
        {
            en: { text: "The greatest value of a picture is when it forces us to notice what we never expected to see.", author: "- John Tukey", label: "Real-world Value:", example: "A well-designed chart reveals hidden trends like sudden churn spikes on weekends." },
            ar: { text: "القيمة العظمى لتصوير البيانات هي عندما يجبرنا على ملاحظة ما لم نتوقع رؤيته.", author: "- جون توكي", label: "مثال واقعي:", example: "الرسم البياني يكشف اتجاهات خفية كزيادة تسرب العملاء فجأة في العطلات." }
        }
    ];
    let qIdx = 0, qTimer = null, qActive = false;
    const quotePopup = document.getElementById("quote-popup");
    const toggleQuoteBtn = document.getElementById("toggle-quote-btn");
    const closeQuoteBtn = document.getElementById("close-quote-btn");

    window.renderQuote = function () {
        if (!quotePopup) return;
        const lang = body.getAttribute("lang") || "en";
        const q = quotesData[qIdx][lang];
        document.getElementById("popup-text").textContent = `"${q.text}"`;
        document.getElementById("popup-author").textContent = q.author;
        document.getElementById("popup-label").textContent = q.label;
        document.getElementById("popup-example-text").textContent = q.example;
    };

    if (toggleQuoteBtn && quotePopup) {
        toggleQuoteBtn.classList.add("muted");
        closeQuoteBtn.addEventListener("click", () => quotePopup.classList.remove("show"));
        toggleQuoteBtn.addEventListener("click", () => {
            qActive = !qActive;
            if (qActive) {
                toggleQuoteBtn.classList.remove("muted");
                window.renderQuote();
                quotePopup.classList.add("show");
                qTimer = setInterval(() => {
                    qIdx = (qIdx + 1) % quotesData.length;
                    window.renderQuote();
                    quotePopup.classList.add("show");
                }, 11000);
            } else {
                toggleQuoteBtn.classList.add("muted");
                quotePopup.classList.remove("show");
                clearInterval(qTimer);
            }
        });
    }

    // 14. Particles.js Subtle Background
    if (document.getElementById("particles-js") && typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: 40, density: { enable: true, value_area: 900 } },
                color: { value: (body.getAttribute("data-theme") === "light" ? "#4F46E5" : "#818CF8") },
                shape: { type: "circle" },
                opacity: { value: 0.28 },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: (body.getAttribute("data-theme") === "light" ? "#4F46E5" : "#818CF8"), opacity: 0.18, width: 1.2 },
                move: { enable: true, speed: 1.3, random: true, out_mode: "out" }
            },
            interactivity: {
                detect_on: "canvas",
                events: { onhover: { enable: true, mode: "grab" }, resize: true },
                modes: { grab: { distance: 160, line_linked: { opacity: 0.45 } } }
            },
            retina_detect: true
        });
    }

    // 15. PWA Service Worker, Install Button & Offline Banner
    if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
            navigator.serviceWorker.register("sw.js").catch(() => {});
        });
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById("pwa-install-btn");
    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installBtn) installBtn.style.display = "inline-flex";
    });
    if (installBtn) {
        installBtn.addEventListener("click", async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBtn.style.display = "none";
        });
    }

    const offlineBanner = document.getElementById("offline-banner");
    function updateOnlineStatus() {
        if (offlineBanner) offlineBanner.classList.toggle("show", !navigator.onLine);
    }
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    updateOnlineStatus();
})();
