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
      profileImage: "",
    };
    const profile = { ...defaults, ...(PortalStore.get("studentProfile") || {}) };
    Object.entries(profile).forEach(([key, value]) => {
      const field = form.elements[key];
      if (field) field.value = value || "";
    });
    let pendingProfileImage = profile.profileImage || "";
    const avatar = document.getElementById("profileAvatar");
    const avatarInitials = document.getElementById("profileAvatarInitials");
    const avatarImage = document.getElementById("profileAvatarImage");
    const imageRemove = document.getElementById("profileImageRemove");
    const profileImageInput = document.getElementById("profileImage");
    const headerChip = document.querySelector(".user-chip");
    if (pendingProfileImage && headerChip) {
      headerChip.innerHTML =
        '<span class="user-circle"><img alt="" /></span> ' +
        escapeHTML(profile.name || defaults.name);
      const headerImage = headerChip.querySelector("img");
      if (headerImage) {
        headerImage.src = pendingProfileImage;
        headerImage.style.cssText =
          "width:100%;height:100%;object-fit:cover;border-radius:50%;";
      }
    }
    const initialPhotoStatus = document.getElementById("profilePhotoStatus");
    if (initialPhotoStatus) {
      initialPhotoStatus.textContent = pendingProfileImage
        ? "Profile photo saved · Click to replace"
        : "JPG, PNG or WEBP · Max 2 MB";
    }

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
      avatarInitials.textContent = initials || "SK";
      avatarInitials.hidden = Boolean(pendingProfileImage);
      avatarImage.hidden = !pendingProfileImage;
      if (pendingProfileImage) {
        avatarImage.src = pendingProfileImage;
      } else {
        avatarImage.removeAttribute("src");
      }
      imageRemove.hidden = !pendingProfileImage;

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
        pendingProfileImage,
        value("github"),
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

    const setFieldError = (name, message) => {
      const field = form.elements[name];
      const error = form.querySelector(`[data-error-for="${name}"]`);
      if (field) {
        field.classList.toggle("invalid", Boolean(message));
        field.setAttribute("aria-invalid", message ? "true" : "false");
        if (message) field.setAttribute("aria-describedby", `p${name.charAt(0).toUpperCase()}${name.slice(1)}-error`);
        else field.removeAttribute("aria-describedby");
      }
      if (error) error.textContent = message || "";
    };

    const validateProfile = () => {
      const values = Object.fromEntries(
        Array.from(form.elements)
          .filter((field) => field.name)
          .map((field) => [field.name, field.value.trim()]),
      );
      const errors = {};

      if (values.name.length < 2) errors.name = "Enter at least 2 characters.";
      else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(values.name))
        errors.name = "Use letters, spaces, dots, apostrophes or hyphens.";

      if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
        errors.email = "Enter a valid email address.";

      if (values.phone) {
        const digits = values.phone.replace(/\D/g, "");
        if (!/^[+\d][\d\s().-]*$/.test(values.phone) || digits.length < 7 || digits.length > 15)
          errors.phone = "Enter a valid phone number with 7–15 digits.";
      }

      if (values.github) {
        try {
          const githubUrl = new URL(values.github);
          if (githubUrl.protocol !== "https:" || !/^(.+\.)?github\.com$/i.test(githubUrl.hostname))
            errors.github = "Enter a valid HTTPS GitHub profile URL.";
        } catch {
          errors.github = "Enter a valid URL, including https://.";
        }
      }

      if (values.bio && values.bio.length < 20)
        errors.bio = "About section must be at least 20 characters.";
      if (values.goal && values.goal.length < 20)
        errors.goal = "Learning goal must be at least 20 characters.";

      const skillCount = values.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean).length;
      if (!skillCount) errors.skills = "Add at least one skill.";
      else if (skillCount > 15) errors.skills = "Add no more than 15 skills.";

      [
        "name",
        "role",
        "email",
        "phone",
        "location",
        "course",
        "institution",
        "github",
        "bio",
        "goal",
        "skills",
      ].forEach((name) => setFieldError(name, errors[name]));

      return errors;
    };

    if (profileImageInput) {
      const photoStatus = document.getElementById("profilePhotoStatus");
      const avatarWrap = document.querySelector(".profile-avatar-wrap");

      const showPhotoMessage = (message, isError = false) => {
        const status = document.getElementById("profileMessage");
        status.textContent = message;
        status.className = isError
          ? "profile-save-message error"
          : "profile-save-message";
      };

      const processProfileImage = (file) => {
        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
          showPhotoMessage("Choose a JPG, PNG or WEBP image.", true);
          if (photoStatus) photoStatus.textContent = "Unsupported image format";
          profileImageInput.value = "";
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          showPhotoMessage("Image must be smaller than 2 MB.", true);
          if (photoStatus) photoStatus.textContent = "Image is larger than 2 MB";
          profileImageInput.value = "";
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          const image = new Image();
          image.onload = () => {
            if (image.naturalWidth < 100 || image.naturalHeight < 100) {
              showPhotoMessage("Image must be at least 100 × 100 pixels.", true);
              if (photoStatus) photoStatus.textContent = "Image resolution is too small";
              profileImageInput.value = "";
              return;
            }

            const outputSize = 512;
            const canvas = document.createElement("canvas");
            canvas.width = outputSize;
            canvas.height = outputSize;
            const context = canvas.getContext("2d");
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, outputSize, outputSize);

            const sourceSize = Math.min(image.naturalWidth, image.naturalHeight);
            const sourceX = (image.naturalWidth - sourceSize) / 2;
            const sourceY = (image.naturalHeight - sourceSize) / 2;
            context.drawImage(
              image,
              sourceX,
              sourceY,
              sourceSize,
              sourceSize,
              0,
              0,
              outputSize,
              outputSize,
            );

            pendingProfileImage = canvas.toDataURL("image/jpeg", 0.88);
            showPhotoMessage("Photo ready to save.");
            if (photoStatus) {
              photoStatus.textContent = `${file.name} · Cropped and ready`;
            }
            renderProfile();
          };
          image.onerror = () => {
            showPhotoMessage("This image could not be read.", true);
            if (photoStatus) photoStatus.textContent = "Image could not be read";
            profileImageInput.value = "";
          };
          image.src = String(reader.result);
        };
        reader.readAsDataURL(file);
      };

      profileImageInput.addEventListener("change", () => {
        processProfileImage(profileImageInput.files?.[0]);
      });

      if (avatarWrap) {
        ["dragenter", "dragover"].forEach((eventName) => {
          avatarWrap.addEventListener(eventName, (event) => {
            event.preventDefault();
            avatarWrap.classList.add("drag-over");
          });
        });
        ["dragleave", "drop"].forEach((eventName) => {
          avatarWrap.addEventListener(eventName, (event) => {
            event.preventDefault();
            avatarWrap.classList.remove("drag-over");
          });
        });
        avatarWrap.addEventListener("drop", (event) => {
          const file = event.dataTransfer?.files?.[0];
          processProfileImage(file);
        });
      }
    }

    imageRemove?.addEventListener("click", () => {
      pendingProfileImage = "";
      if (profileImageInput) profileImageInput.value = "";
      renderProfile();
      const photoStatus = document.getElementById("profilePhotoStatus");
      if (photoStatus) photoStatus.textContent = "JPG, PNG or WEBP · Max 2 MB";
      document.getElementById("profileMessage").textContent =
        "Photo removed. Save changes to apply.";
      document.getElementById("profileMessage").className =
        "profile-save-message";
    });

    Array.from(form.elements).forEach((field) => {
      if (field.tagName === "INPUT" || field.tagName === "TEXTAREA")
        field.addEventListener("input", () => {
          renderProfile();
          if (field.classList.contains("invalid")) validateProfile();
        });
    });
    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateProfile());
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
      const errors = validateProfile();
      if (Object.keys(errors).length) {
        const firstInvalid = form.querySelector(".invalid");
        firstInvalid?.focus();
        document.getElementById("profileMessage").textContent =
          "Please correct the highlighted fields.";
        document.getElementById("profileMessage").className =
          "profile-save-message error";
        return;
      }

      const data = {};
      Array.from(form.elements).forEach((field) => {
        if (field.name && field.type !== "file") data[field.name] = field.value.trim();
      });
      data.profileImage = pendingProfileImage;
      try {
        PortalStore.save("studentProfile", data);
      } catch {
        document.getElementById("profileMessage").textContent =
          "Could not save: browser storage is full.";
        document.getElementById("profileMessage").className =
          "profile-save-message error";
        return;
      }

      const userChip = document.querySelector(".user-chip");
      if (userChip) {
        userChip.innerHTML = pendingProfileImage
          ? '<span class="user-circle"><img alt="" /></span> ' +
            escapeHTML(data.name || defaults.name)
          : '<span class="user-circle">👨‍🎓</span> ' +
            escapeHTML(data.name || defaults.name);
        const userImage = userChip.querySelector(".user-circle img");
        if (userImage) {
          userImage.src = pendingProfileImage;
          userImage.style.cssText =
            "width:100%;height:100%;object-fit:cover;border-radius:50%;";
        }
      }
      const message = document.getElementById("profileMessage");
      message.textContent = "Profile saved successfully";
      message.className = "profile-save-message";
      setTimeout(() => {
        message.textContent = "";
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
