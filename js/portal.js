document.addEventListener("DOMContentLoaded", () => {
  setupPortalSidebar();
  const dashboardName = PortalStore.get("studentProfile")?.name || "Shivam Kumar";
  const firstName = dashboardName.trim().split(/\s+/)[0] || "Shivam";
  const dashboardWelcome = document.getElementById("dashboardWelcome");
  if (dashboardWelcome)
    dashboardWelcome.textContent = `Welcome back, ${firstName} 👋`;

  const userChip = document.querySelector(".user-chip");
  if (userChip)
    userChip.innerHTML =
      '<span class="user-circle">👨‍🎓</span> ' +
      escapeHTML(dashboardName);

  const dashboardEnrolled = PortalStore.get("enrolledSkills", []);
  const dashboardAssessment = PortalStore.get("lastAssessment");
  const enrolledCount = document.getElementById("enrolledCount");
  if (enrolledCount) {
    enrolledCount.textContent = dashboardEnrolled.length;
    document.getElementById("enrolledMeta").textContent =
      dashboardEnrolled.length
        ? `${dashboardEnrolled.length} active learning ${
            dashboardEnrolled.length === 1 ? "course" : "courses"
          }`
        : "Start your first course";
  }

  if (dashboardAssessment) {
    const assessmentStat = document.getElementById("assessmentStat");
    const assessmentMeta = document.getElementById("assessmentMeta");
    if (assessmentStat)
      assessmentStat.textContent =
        dashboardAssessment.percentage !== undefined
          ? dashboardAssessment.percentage + "%"
          : dashboardAssessment.score + "/5";
    if (assessmentMeta)
      assessmentMeta.textContent = dashboardAssessment.level + " level";
  }

  if (document.getElementById("dashboardOverall")) {
    const courseProgress = [72, 45, 20];
    const overall =
      dashboardEnrolled.length || dashboardAssessment
        ? Math.round(
            courseProgress.reduce((sum, value) => sum + value, 0) /
              courseProgress.length,
          )
        : 46;
    document.getElementById("dashboardOverall").textContent = overall + "%";
    document.getElementById("overallProgress").textContent = overall + "%";
    const ring = document.getElementById("dashboardProgressRing");
    if (ring)
      ring.style.strokeDashoffset =
        String(314 - (314 * overall) / 100);
  }

  const streak = 4;
  document.getElementById("learningStreak") &&
    (document.getElementById("learningStreak").textContent = streak + " days");
  document.getElementById("dashboardStreakCopy") &&
    (document.getElementById("dashboardStreakCopy").textContent =
      streak + " learning days");

  const form = document.getElementById("profileForm");
  if (form) {
    const defaults = {
      name: "Shivam Kumar",
      role: "Frontend Developer · Team Lead",
      email: "",
      phone: "",
      location: "India",
      course: "Frontend Development Internship",
      institution: "Team Eklavya · SkillUp Portal",
      github: "https://github.com/Iam-Shivamkr",
      bio: "Frontend developer and Team Eklavya lead, building practical learning experiences with HTML, CSS and JavaScript.",
      goal: "Become job-ready in frontend development and build accessible, responsive web applications.",
      skills: "HTML5, CSS3, JavaScript, Responsive Design, Git",
    };
    const profile = { ...defaults, ...(PortalStore.get("studentProfile") || {}) };
    Object.entries(profile).forEach(([key, value]) => {
      const field = form.elements[key];
      if (field) field.value = value || "";
    });

    const renderProfile = () => {
      const value = (key) => form.elements[key]?.value.trim() || "";
      const name = value("name") || defaults.name;
      const role = value("role") || defaults.role;
      const email = value("email");
      const phone = value("phone");
      const location = value("location");
      const course = value("course");
      const institution = value("institution");
      const bio = value("bio");
      const goal = value("goal");
      const skills = value("skills")
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      document.getElementById("profileName").textContent = name;
      document.getElementById("profileRole").textContent = role;
      document.getElementById("profileLocation").textContent =
        location || defaults.location;
      document.getElementById("profileCourseMeta").textContent =
        course || defaults.course;
      document.getElementById("profileBio").textContent =
        bio || defaults.bio;
      document.getElementById("profileGoalText").textContent =
        goal || defaults.goal;
      document.getElementById("snapshotEmail").textContent =
        email || "Not added";
      document.getElementById("snapshotPhone").textContent =
        phone || "Not added";
      document.getElementById("snapshotInstitution").textContent =
        institution || "Not added";
      document.getElementById("snapshotLocation").textContent =
        location || "Not added";

      const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
      document.getElementById("profileAvatar").textContent = initials || "SK";

      const skillList = document.getElementById("profileSkillList");
      skillList.innerHTML = "";
      (skills.length ? skills : ["HTML5", "CSS3", "JavaScript"]).forEach(
        (skill) => {
          const chip = document.createElement("span");
          chip.className = "profile-skill-chip";
          chip.textContent = skill;
          skillList.append(chip);
        },
      );

      const completenessFields = [
        name,
        role,
        email,
        phone,
        location,
        course,
        institution,
        bio,
        goal,
        skills.join(","),
      ];
      const completeness = Math.round(
        (completenessFields.filter((item) => String(item).trim()).length /
          completenessFields.length) *
          100,
      );
      document.getElementById("profileCompleteness").textContent =
        completeness + "%";
    };

    const enrolled = PortalStore.get("enrolledSkills", []);
    document.getElementById("profileEnrolled").textContent = enrolled.length;
    const assessment = PortalStore.get("lastAssessment");
    document.getElementById("profileAssessment").textContent = assessment
      ? assessment.percentage !== undefined
        ? assessment.percentage + "%"
        : assessment.score + "/5"
      : "—";

    Array.from(form.elements).forEach((field) => {
      if (field.tagName === "INPUT" || field.tagName === "TEXTAREA")
        field.addEventListener("input", renderProfile);
    });
    document.getElementById("aboutEdit")?.addEventListener("click", () => {
      document.getElementById("profileEditor").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      form.elements.bio.focus();
    });
    renderProfile();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {};
      Array.from(form.elements).forEach((field) => {
        if (field.name) data[field.name] = field.value.trim();
      });
      PortalStore.save("studentProfile", data);
      document.querySelector(".user-chip").innerHTML =
        '<span class="user-circle">👨‍🎓</span> ' +
        escapeHTML(data.name || defaults.name);
      document.getElementById("profileMessage").textContent =
        "Profile saved successfully";
      setTimeout(() => {
        document.getElementById("profileMessage").textContent = "";
      }, 3000);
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
      PortalStore.save("lastAssessment", {
        score,
        total: 5,
        percentage: Math.round((score / 5) * 100),
        level,
      });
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
