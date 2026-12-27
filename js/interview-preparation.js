document.addEventListener("DOMContentLoaded", function() {
    const listContainer = document.getElementById("ipQuestionList");
    if (!listContainer) {
        return;
    }

    const STORAGE_KEY = "practicedInterviewQuestions";

    const questions = [
        {
            id: "hr-1",
            category: "hr",
            categoryLabel: "HR & Behavioral",
            question: "Tell me about yourself.",
            approach:
                "Use a short Present -> Past -> Future structure (about 60-90 seconds). Start with your current degree and focus area, highlight one or two relevant projects or internships, and close with why you are excited about this role.",
            tips: [
                "Keep it focused on your skills, projects, and learning journey.",
                "Avoid reading out your entire resume line by line.",
                "Connect your strengths to the job description."
            ]
        },
        {
            id: "hr-2",
            category: "hr",
            categoryLabel: "HR & Behavioral",
            question: "What are your strengths and weaknesses?",
            approach:
                "For strengths, pick 1-2 traits backed by a real example (e.g., consistency, debugging, teamwork). For a weakness, share a genuine area you are actively improving and explain the steps you take to handle it.",
            tips: [
                "Skip cliché answers like 'I work too hard'.",
                "Show self-awareness and measurable improvement.",
                "Keep the weakness non-critical to the core role."
            ]
        },
        {
            id: "hr-3",
            category: "hr",
            categoryLabel: "HR & Behavioral",
            question: "Why should we hire you for this role?",
            approach:
                "Match your technical skills and project experience directly to the role's requirements. Emphasize your willingness to learn quickly, take ownership, and collaborate effectively with the team.",
            tips: [
                "Mention 2-3 specific skills the company needs.",
                "Reference a real project where you applied those skills.",
                "Stay confident without exaggerating."
            ]
        },
        {
            id: "web-1",
            category: "htmlcss",
            categoryLabel: "HTML & CSS",
            question: "What is semantic HTML and why is it important?",
            approach:
                "Semantic HTML uses meaningful tags such as <header>, <nav>, <main>, <section>, <article>, and <footer> instead of generic <div> elements. It improves accessibility for screen readers, helps search engines understand page structure, and makes code easier to maintain.",
            tips: [
                "Give concrete examples of tags you used in your own projects.",
                "Mention accessibility (screen readers, landmarks) and SEO.",
                "Explain how it improves team readability."
            ]
        },
        {
            id: "web-2",
            category: "htmlcss",
            categoryLabel: "HTML & CSS",
            question: "What is the difference between Flexbox and CSS Grid?",
            approach:
                "Flexbox is a one-dimensional layout system designed for arranging items along a single row or column (like navbars or button groups). CSS Grid is two-dimensional and excels at controlling both rows and columns at once (like page layouts, dashboards, or card grids).",
            tips: [
                "Mention that you often combine both in real layouts.",
                "Name useful properties like justify-content, align-items, and grid-template-columns.",
                "Give a quick example from your Resume Builder or Portal layout."
            ]
        },
        {
            id: "web-3",
            category: "htmlcss",
            categoryLabel: "HTML & CSS",
            question: "How do you make a website responsive across devices?",
            approach:
                "Use the viewport meta tag, fluid widths/relative units (%, rem, fr, min()), flexible layouts with Flexbox or CSS Grid, and CSS media queries (@media) to adapt spacing, columns, and typography for tablets and mobile screens.",
            tips: [
                "Mention mobile-first vs desktop-down media queries.",
                "Talk about testing at common breakpoints (mobile, tablet, desktop).",
                "Remember responsive images (max-width: 100%, object-fit)."
            ]
        },
        {
            id: "js-1",
            category: "javascript",
            categoryLabel: "JavaScript",
            question: "What is the difference between var, let, and const?",
            approach:
                "var is function-scoped and can be redeclared/updated, which can cause subtle bugs. let is block-scoped and can be reassigned but not redeclared in the same scope. const is block-scoped and prevents reassignment (though object/array contents can still be mutated).",
            tips: [
                "Explain that modern JS prefers const by default, and let when reassignment is needed.",
                "Briefly mention hoisting and the temporal dead zone for let/const."
            ]
        },
        {
            id: "js-2",
            category: "javascript",
            categoryLabel: "JavaScript",
            question: "How does event delegation work in JavaScript?",
            approach:
                "Because events bubble up the DOM tree, you can attach a single event listener to a parent element instead of adding separate listeners to every child. Inside the handler, inspect event.target (or closest()) to know which child triggered the event.",
            tips: [
                "Highlight benefits: lower memory usage and works for dynamically added elements.",
                "Contrast it with attaching listeners inside a loop."
            ]
        },
        {
            id: "js-3",
            category: "javascript",
            categoryLabel: "JavaScript",
            question: "What is the difference between localStorage and sessionStorage?",
            approach:
                "Both store key-value string data in the browser on the same origin. localStorage persists even after the browser tab or window is closed until cleared explicitly. sessionStorage lasts only for the lifetime of the current browser tab.",
            tips: [
                "Mention JSON.stringify() and JSON.parse() for storing objects/arrays.",
                "Note that neither should be used for sensitive secrets like passwords."
            ]
        },
        {
            id: "proj-1",
            category: "projects",
            categoryLabel: "Projects & Problem Solving",
            question: "Walk me through a project you built and the challenges you solved.",
            approach:
                "Describe the problem, your tech stack, and your exact role (e.g., building the Career Preparation & Resume Builder module with HTML, CSS, and JavaScript). Then share one specific technical challenge you ran into and how you resolved it cleanly.",
            tips: [
                "Focus on YOUR contribution in a team project.",
                "Explain trade-offs (e.g., scoping CSS/JS IDs to avoid conflicts with shared portal code).",
                "End with what you would improve next."
            ]
        },
        {
            id: "proj-2",
            category: "projects",
            categoryLabel: "Projects & Problem Solving",
            question: "How do you debug a frontend issue when something breaks?",
            approach:
                "Reproduce the bug consistently, check the browser DevTools Console for errors, inspect DOM elements and computed CSS rules, verify file paths/network requests, and use breakpoints or targeted logs to trace the root cause before making a minimal fix.",
            tips: [
                "Show a calm, structured process rather than random trial-and-error.",
                "Mention re-testing the fix across mobile and desktop layouts."
            ]
        },
        {
            id: "proj-3",
            category: "projects",
            categoryLabel: "Projects & Problem Solving",
            question: "Do you have any questions for us?",
            approach:
                "Always prepare 2-3 thoughtful questions about the team, day-to-day responsibilities, mentoring, or what success looks like in the first 90 days. This shows genuine curiosity and preparation.",
            tips: [
                "Ask what projects interns or junior developers usually start with.",
                "Ask how the team reviews code and supports learning.",
                "Never answer 'No, I have no questions'."
            ]
        }
    ];

    let activeCategory = "all";
    let practiced = getPracticed();

    const searchInput = document.getElementById("ipSearchInput");
    const filterButtons = document.querySelectorAll(".ip-filter-btn");
    const emptyNotice = document.getElementById("ipEmptyNotice");
    const progressText = document.getElementById("ipProgressText");
    const progressFill = document.getElementById("ipProgressFill");
    const resetButton = document.getElementById("ipResetButton");

    function getPracticed() {
        if (window.PortalStore && typeof window.PortalStore.get === "function") {
            const saved = window.PortalStore.get(STORAGE_KEY, []);
            return Array.isArray(saved) ? saved : [];
        }
        return [];
    }

    function savePracticed() {
        if (window.PortalStore && typeof window.PortalStore.save === "function") {
            window.PortalStore.save(STORAGE_KEY, practiced);
        }
    }

    function updateProgress() {
        const total = questions.length;
        const done = practiced.length;
        const percent = total ? Math.round((done / total) * 100) : 0;
        progressText.textContent = done + " / " + total + " practiced (" + percent + "%)";
        progressFill.style.width = percent + "%";
    }

    function renderQuestions() {
        listContainer.innerHTML = "";

        const query = (searchInput.value || "").trim().toLowerCase();
        let visibleCount = 0;

        questions.forEach(function(item) {
            const matchesCategory = activeCategory === "all" || item.category === activeCategory;
            const searchable = (
                item.question + " " + item.categoryLabel + " " + item.approach
            ).toLowerCase();
            const matchesSearch = query === "" || searchable.includes(query);

            if (!matchesCategory || !matchesSearch) {
                return;
            }

            visibleCount++;
            const isDone = practiced.includes(item.id);

            const article = document.createElement("article");
            article.className = "ip-item" + (isDone ? " practiced" : "");

            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "ip-question";
            toggleBtn.setAttribute("aria-expanded", "false");

            const left = document.createElement("div");
            left.className = "ip-question-left";

            const meta = document.createElement("div");
            meta.className = "ip-meta";

            const catPill = document.createElement("span");
            catPill.className = "pill";
            catPill.textContent = item.categoryLabel;
            meta.appendChild(catPill);

            if (isDone) {
                const doneBadge = document.createElement("span");
                doneBadge.className = "ip-badge-done";
                doneBadge.textContent = "✓ Practiced";
                meta.appendChild(doneBadge);
            }

            const qText = document.createElement("span");
            qText.className = "ip-question-text";
            qText.textContent = item.question;

            left.appendChild(meta);
            left.appendChild(qText);

            const chevron = document.createElement("span");
            chevron.className = "ip-chevron";
            chevron.setAttribute("aria-hidden", "true");
            chevron.textContent = "▾";

            toggleBtn.appendChild(left);
            toggleBtn.appendChild(chevron);

            const answerBox = document.createElement("div");
            answerBox.className = "ip-answer";

            const approachTitle = document.createElement("h4");
            approachTitle.textContent = "Sample Answer Approach";
            const approachText = document.createElement("p");
            approachText.textContent = item.approach;

            const tipsTitle = document.createElement("h4");
            tipsTitle.textContent = "Key Tips";
            const tipsList = document.createElement("ul");
            tipsList.className = "ip-tips";
            item.tips.forEach(function(tip) {
                const li = document.createElement("li");
                li.textContent = tip;
                tipsList.appendChild(li);
            });

            const actions = document.createElement("div");
            actions.className = "ip-answer-actions";

            const practiceBtn = document.createElement("button");
            practiceBtn.type = "button";
            practiceBtn.className = "ip-practice-btn" + (isDone ? " done" : "");
            practiceBtn.textContent = isDone ? "✓ Practiced (Click to undo)" : "Mark as Practiced";

            practiceBtn.addEventListener("click", function() {
                if (practiced.includes(item.id)) {
                    practiced = practiced.filter(function(id) {
                        return id !== item.id;
                    });
                } else {
                    practiced.push(item.id);
                }
                savePracticed();
                updateProgress();
                const updatedDone = practiced.includes(item.id);
                article.classList.toggle("practiced", updatedDone);
                practiceBtn.classList.toggle("done", updatedDone);
                practiceBtn.textContent = updatedDone
                    ? "✓ Practiced (Click to undo)"
                    : "Mark as Practiced";

                const existingBadge = meta.querySelector(".ip-badge-done");
                if (updatedDone && !existingBadge) {
                    const badge = document.createElement("span");
                    badge.className = "ip-badge-done";
                    badge.textContent = "✓ Practiced";
                    meta.appendChild(badge);
                } else if (!updatedDone && existingBadge) {
                    existingBadge.remove();
                }
            });

            actions.appendChild(practiceBtn);

            answerBox.appendChild(approachTitle);
            answerBox.appendChild(approachText);
            answerBox.appendChild(tipsTitle);
            answerBox.appendChild(tipsList);
            answerBox.appendChild(actions);

            toggleBtn.addEventListener("click", function() {
                const isOpen = article.classList.toggle("open");
                toggleBtn.setAttribute("aria-expanded", String(isOpen));
            });

            article.appendChild(toggleBtn);
            article.appendChild(answerBox);
            listContainer.appendChild(article);
        });

        emptyNotice.style.display = visibleCount === 0 ? "block" : "none";
    }

    searchInput.addEventListener("input", renderQuestions);

    filterButtons.forEach(function(btn) {
        btn.addEventListener("click", function() {
            filterButtons.forEach(function(b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            activeCategory = btn.dataset.category;
            renderQuestions();
        });
    });

    resetButton.addEventListener("click", function() {
        practiced = [];
        savePracticed();
        updateProgress();
        renderQuestions();
    });

    updateProgress();
    renderQuestions();
});
