document.addEventListener("DOMContentLoaded", () => {
  setupPortalSidebar();
  const form = document.getElementById("profileForm");
  if (form) {
    const saved = PortalStore.get("studentProfile");
    if (saved) {
      for (const [id, key] of [
        ["pName", "name"],
        ["pEmail", "email"],
        ["pCourse", "course"],
        ["pGoal", "goal"],
      ])
        if (saved[key]) document.getElementById(id).value = saved[key];
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      PortalStore.save("studentProfile", {
        name: pName.value,
        email: pEmail.value,
        course: pCourse.value,
        goal: pGoal.value,
      });
      profileMessage.textContent = "Profile saved in this browser ✓";
    });
  }
  const search = document.getElementById("skillSearch");
  let category = "all";
  function filterSkills() {
    document.querySelectorAll("#skillCards .resource-card").forEach((card) => {
      const matchText = card.dataset.name
        .toLowerCase()
        .includes((search?.value || "").toLowerCase());
      const matchCat = category === "all" || card.dataset.category === category;
      card.style.display = matchText && matchCat ? "" : "none";
    });
    const visible = [
      ...document.querySelectorAll("#skillCards .resource-card"),
    ].some((c) => c.style.display !== "none");
    const empty = document.getElementById("skillEmpty");
    if (empty) empty.style.display = visible ? "none" : "block";
  }
  if (search) search.addEventListener("input", filterSkills);
  document.querySelectorAll(".skill-filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      category = btn.dataset.filter;
      filterSkills();
    }),
  );
  const quiz = document.getElementById("quizForm");
  if (quiz)
    quiz.addEventListener("submit", (e) => {
      e.preventDefault();
      const answers = { q1: "a", q2: "b", q3: "c", q4: "a", q5: "b" };
      let score = 0;
      for (const [q, a] of Object.entries(answers)) {
        if (quiz.querySelector(`input[name="${q}"]:checked`)?.value === a)
          score++;
      }
      const level =
        score <= 2 ? "Beginner" : score <= 4 ? "Intermediate" : "Advanced";
      document.getElementById("quizPanel").hidden = true;
      document.getElementById("quizResult").hidden = false;
      document.getElementById("scoreNumber").textContent = score + "/5";
      document.getElementById("scoreLevel").textContent = level;
      document.getElementById("scoreMessage").textContent =
        score >= 4
          ? "Excellent work! Keep practicing and exploring new topics."
          : "Good start! Review the basics and try again.";
      PortalStore.save("lastAssessment", { score, level });
    });
  const retry = document.getElementById("retryQuiz");
  if (retry)
    retry.addEventListener("click", () => {
      quiz.reset();
      document.getElementById("quizPanel").hidden = false;
      document.getElementById("quizResult").hidden = true;
    });
  const resumeForm = document.getElementById("resumeForm");
  if (resumeForm) {
    const fields = [
      "rName",
      "rEmail",
      "rPhone",
      "rObjective",
      "rSkills",
      "rEducation",
      "rExperience",
    ];
    function updateResume() {
      const v = (id) => document.getElementById(id).value;
      document.getElementById("resumePreview").innerHTML =
        `<h2>${escapeHTML(v("rName"))}</h2><p>${escapeHTML(v("rEmail"))} · ${escapeHTML(v("rPhone"))}</p><hr style="margin:15px 0"><h3>CAREER OBJECTIVE</h3><p>${escapeHTML(v("rObjective"))}</p><h3>SKILLS</h3><p>${escapeHTML(v("rSkills"))}</p><h3>EDUCATION</h3><p>${escapeHTML(v("rEducation"))}</p><h3>PROJECTS / EXPERIENCE</h3><p>${escapeHTML(v("rExperience"))}</p>`;
    }
    fields.forEach((id) =>
      document.getElementById(id).addEventListener("input", updateResume),
    );
    document
      .getElementById("printResume")
      .addEventListener("click", () => window.print());
  }
  const enrolled = PortalStore.get("enrolledSkills", []);
  document.querySelectorAll("[data-enroll]").forEach((btn) => {
    if (enrolled.includes(btn.dataset.enroll)) {
      btn.textContent = "✓ Enrolled";
    }
  });
  const count = document.getElementById("enrolledCount");
  if (count && enrolled.length) count.textContent = enrolled.length;
});
function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

function setupPortalSidebar() {
  const header = document.querySelector(".portal-header");
  const sidebar = document.querySelector(".sidebar");
  if (!header || !sidebar) return;

  const inPagesFolder = window.location.pathname
    .replace(/\\/g, "/")
    .includes("/pages/");
  let sidebarBottom = sidebar.querySelector(".sidebar-bottom");
  if (!sidebarBottom) {
    sidebarBottom = document.createElement("div");
    sidebarBottom.className = "sidebar-bottom";
    sidebar.append(sidebarBottom);
  }

  let settingsLink = [...sidebar.querySelectorAll("a")].find((link) =>
    /setting/i.test(link.textContent),
  );
  if (!settingsLink) {
    settingsLink = document.createElement("a");
    settingsLink.className = "side-link";
    settingsLink.innerHTML =
      '<span class="side-emoji">⚙️</span> Settings';
    sidebarBottom.prepend(settingsLink);
  }
  settingsLink.href = inPagesFolder ? "setting.html" : "pages/setting.html";
  if (/setting/i.test(window.location.pathname)) {
    settingsLink.classList.add("active");
  }

  const left = header.querySelector(".portal-header-left");
  let toggle = header.querySelector(".sidebar-toggle");
  if (!toggle && left) {
    toggle = document.createElement("button");
    toggle.className = "sidebar-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open navigation menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = "&#9776;";
    left.prepend(toggle);
  }

  let close = sidebar.querySelector(".sidebar-close");
  if (!close) {
    close = document.createElement("button");
    close.className = "sidebar-close";
    close.type = "button";
    close.setAttribute("aria-label", "Close navigation menu");
    close.innerHTML = "&times;";
    sidebar.prepend(close);
  }

  let backdrop = document.querySelector(".sidebar-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("button");
    backdrop.className = "sidebar-backdrop";
    backdrop.type = "button";
    backdrop.setAttribute("aria-label", "Close navigation menu");
    document.body.append(backdrop);
  }

  const setOpen = (open) => {
    sidebar.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    document.body.classList.toggle("sidebar-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
  };

  toggle?.addEventListener("click", () => setOpen(!sidebar.classList.contains("open")));
  close.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));
  sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setOpen(false);
  });
}
