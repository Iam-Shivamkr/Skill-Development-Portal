/* ==========================================================================
   SkillUp Student Portal — Member 6: Learning Progress & Certificate Module
   Pure Vanilla JavaScript (ES6+), Zero External Libraries, LocalStorage Sync
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "skillup_m6_learning_progress_v1";
  const PORTAL_PROFILE_KEY = "studentProfile";
  const DEFAULT_STUDENT_NAME = "Shivam Kumar";
  const HERO_RING_CIRCUMFERENCE = 2 * Math.PI * 56; // 351.858
  const DONUT_CIRCUMFERENCE = 2 * Math.PI * 68; // 427.256
  const CERT_CANVAS_W = 2000;
  const CERT_CANVAS_H = 1414; // Exact A4 landscape aspect ratio (1.414:1)

  /* ------------------------------------------------------------------------
     Default Seed Data (realistic sample dataset — all stats are calculated)
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    const portalName = readPortalStudentName();
    return {
      studentName: portalName || DEFAULT_STUDENT_NAME,
      streakDays: 9,
      weeklyGoalHours: 12,
      skills: [
        {
          id: "java",
          code: "JAVA",
          name: "Java Programming",
          category: "Programming",
          icon: "☕",
          iconBg: "#fff7ed",
          iconColor: "#ea580c",
          completedLessons: 20,
          totalLessons: 20,
          hoursPerLesson: 0.925, // 18.5 hrs total when complete
          hoursCompleted: 18.5,
          lastAccessed: "Dec 18, 2026",
          completedDate: "2026-12-18",
          certificateId: "SKUP-2026-JAVA-4821",
        },
        {
          id: "python",
          code: "PYTH",
          name: "Python Programming",
          category: "Programming",
          icon: "🐍",
          iconBg: "#fefce8",
          iconColor: "#ca8a04",
          completedLessons: 16,
          totalLessons: 16,
          hoursPerLesson: 0.875, // 14.0 hrs total
          hoursCompleted: 14.0,
          lastAccessed: "Dec 21, 2026",
          completedDate: "2026-12-21",
          certificateId: "SKUP-2026-PYTH-7304",
        },
        {
          id: "web-dev",
          code: "WEBD",
          name: "Web Development",
          category: "Frontend",
          icon: "🌐",
          iconBg: "#eff6ff",
          iconColor: "#2563eb",
          completedLessons: 14,
          totalLessons: 20,
          hoursPerLesson: 0.9,
          hoursCompleted: 12.6,
          lastAccessed: "Today, 09:10 AM",
          completedDate: null,
          certificateId: null,
        },
        {
          id: "dbms",
          code: "DBMS",
          name: "Database Management",
          category: "Backend",
          icon: "🗄️",
          iconBg: "#f0fdf4",
          iconColor: "#16a34a",
          completedLessons: 8,
          totalLessons: 14,
          hoursPerLesson: 0.75,
          hoursCompleted: 6.0,
          lastAccessed: "Yesterday, 07:45 PM",
          completedDate: null,
          certificateId: null,
        },
        {
          id: "dsa",
          code: "DSAL",
          name: "Data Structures",
          category: "Computer Science",
          icon: "🧩",
          iconBg: "#f5f3ff",
          iconColor: "#7c3aed",
          completedLessons: 0,
          totalLessons: 18,
          hoursPerLesson: 1.0,
          hoursCompleted: 0,
          lastAccessed: "Not started yet",
          completedDate: null,
          certificateId: null,
        },
        {
          id: "communication",
          code: "COMM",
          name: "Communication Skills",
          category: "Soft Skills",
          icon: "💬",
          iconBg: "#fdf2f8",
          iconColor: "#db2777",
          completedLessons: 10,
          totalLessons: 10,
          hoursPerLesson: 0.65, // 6.5 hrs total
          hoursCompleted: 6.5,
          lastAccessed: "Dec 24, 2026",
          completedDate: "2026-12-24",
          certificateId: "SKUP-2026-COMM-6159",
        },
      ],
      weeklyActivity: [
        { day: "Mon", hours: 1.5 },
        { day: "Tue", hours: 2.0 },
        { day: "Wed", hours: 1.0 },
        { day: "Thu", hours: 2.5 },
        { day: "Fri", hours: 3.0 },
        { day: "Sat", hours: 2.0 },
        { day: "Sun", hours: 1.5, isToday: true },
      ],
      unlockedDates: {
        "first-skill": "2026-12-18",
        "learning-streak": "2026-12-25",
        "consistent-learner": "2026-12-26",
      },
    };
  }

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[ch];
    });
  }

  function readPortalStudentName() {
    try {
      const raw = localStorage.getItem(PORTAL_PROFILE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed.name === "string" && parsed.name.trim()
        ? parsed.name.trim()
        : null;
    } catch {
      return null;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.skills) || !Array.isArray(parsed.weeklyActivity)) {
        return createDefaultState();
      }
      // Keep student name synced if never manually customized
      if (!parsed.studentName) {
        parsed.studentName = readPortalStudentName() || DEFAULT_STUDENT_NAME;
      }
      if (!parsed.unlockedDates || typeof parsed.unlockedDates !== "object") {
        parsed.unlockedDates = {};
      }
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Gracefully ignore storage quota issues in restricted browsers
    }
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "—";
    const parts = String(isoDate).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return String(isoDate);
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    return dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatHours(hours) {
    const rounded = Math.round(Number(hours || 0) * 10) / 10;
    return Number.isInteger(rounded) ? `${rounded}h` : `${rounded.toFixed(1)}h`;
  }

  function getInitials(name) {
    const parts = String(name || "ST")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "ST";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function generateCertificateId(skill) {
    const year = new Date().getFullYear();
    const code = (skill.code || skill.id.slice(0, 4)).toUpperCase().replace(/[^A-Z0-9]/g, "");
    const seed = `${skill.id}-${skill.totalLessons}-${year}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
    }
    const suffix = String(1000 + hash).padStart(4, "0");
    return `SKUP-${year}-${code}-${suffix}`;
  }

  function slugifyFileName(text) {
    return String(text || "certificate")
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  /* ------------------------------------------------------------------------
     Dynamic Calculation Engine (NO hardcoded derived values)
     ------------------------------------------------------------------------ */
  function getSkillStatus(skill) {
    if (skill.totalLessons > 0 && skill.completedLessons >= skill.totalLessons) {
      return "completed";
    }
    if (skill.completedLessons > 0) {
      return "in-progress";
    }
    return "pending";
  }

  function getSkillPercent(skill) {
    if (!skill.totalLessons || skill.totalLessons <= 0) return 0;
    return Math.min(100, Math.round((skill.completedLessons / skill.totalLessons) * 100));
  }

  function computeStats(currentState) {
    const skills = currentState.skills;
    const totalSkills = skills.length;

    let completedSkills = 0;
    let inProgressSkills = 0;
    let pendingSkills = 0;
    let totalLessons = 0;
    let completedLessons = 0;
    let totalHours = 0;
    let estimatedTotalHours = 0;
    let sumPercent = 0;

    skills.forEach((skill) => {
      const status = getSkillStatus(skill);
      const pct = getSkillPercent(skill);
      if (status === "completed") completedSkills += 1;
      else if (status === "in-progress") inProgressSkills += 1;
      else pendingSkills += 1;

      totalLessons += skill.totalLessons;
      completedLessons += skill.completedLessons;
      totalHours += Number(skill.hoursCompleted || 0);
      estimatedTotalHours += skill.totalLessons * Number(skill.hoursPerLesson || 0.75);
      sumPercent += pct;
    });

    const overallPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    const averageSkillPercent = totalSkills > 0 ? Math.round(sumPercent / totalSkills) : 0;
    const remainingLessons = Math.max(0, totalLessons - completedLessons);
    const remainingHours = Math.max(0, estimatedTotalHours - totalHours);

    const weeklyTotalHours = currentState.weeklyActivity.reduce(
      (sum, entry) => sum + Number(entry.hours || 0),
      0
    );
    const activeDaysThisWeek = currentState.weeklyActivity.filter(
      (entry) => Number(entry.hours || 0) > 0
    ).length;

    return {
      totalSkills,
      completedSkills,
      inProgressSkills,
      pendingSkills,
      totalLessons,
      completedLessons,
      remainingLessons,
      overallPercent,
      averageSkillPercent,
      totalHours: Math.round(totalHours * 10) / 10,
      remainingHours: Math.round(remainingHours * 10) / 10,
      weeklyTotalHours: Math.round(weeklyTotalHours * 10) / 10,
      activeDaysThisWeek,
      streakDays: Number(currentState.streakDays || 0),
      weeklyGoalHours: Number(currentState.weeklyGoalHours || 12),
    };
  }

  function computeAchievements(currentState, stats) {
    const definitions = [
      {
        id: "first-skill",
        title: "First Skill Completed",
        description: "Complete your very first enrolled skill course to 100%.",
        unlocked: stats.completedSkills >= 1,
        progressLabel: `${Math.min(stats.completedSkills, 1)} / 1 skill`,
        progressPct: Math.min(100, (stats.completedSkills / 1) * 100),
        bg: "linear-gradient(135deg, #dcfce7, #86efac)",
        color: "#15803d",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
      },
      {
        id: "learning-streak",
        title: "Learning Streak",
        description: "Maintain an active study streak for 7 consecutive days.",
        unlocked: stats.streakDays >= 7,
        progressLabel: `${Math.min(stats.streakDays, 7)} / 7 days`,
        progressPct: Math.min(100, (stats.streakDays / 7) * 100),
        bg: "linear-gradient(135deg, #ffedd5, #fdba74)",
        color: "#c2410c",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
      },
      {
        id: "five-skills",
        title: "Five Skills Completed",
        description: "Finish five complete skill courses and earn five certificates.",
        unlocked: stats.completedSkills >= 5,
        progressLabel: `${Math.min(stats.completedSkills, 5)} / 5 skills`,
        progressPct: Math.min(100, (stats.completedSkills / 5) * 100),
        bg: "linear-gradient(135deg, #ede9fe, #c4b5fd)",
        color: "#6d28d9",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      },
      {
        id: "advanced-learner",
        title: "Advanced Learner",
        description: "Reach at least 80% overall completion across your skill roadmap.",
        unlocked: stats.overallPercent >= 80,
        progressLabel: `${Math.min(stats.overallPercent, 80)}% / 80% overall`,
        progressPct: Math.min(100, (stats.overallPercent / 80) * 100),
        bg: "linear-gradient(135deg, #dbeafe, #93c5fd)",
        color: "#1d4ed8",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M6 10.5v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 10v6"/></svg>`,
      },
      {
        id: "consistent-learner",
        title: "Consistent Learner",
        description: "Study at least 5 active days and log 10+ hours in a single week.",
        unlocked: stats.activeDaysThisWeek >= 5 && stats.weeklyTotalHours >= 10,
        progressLabel: `${stats.weeklyTotalHours}/10h · ${stats.activeDaysThisWeek}/5 days`,
        progressPct: Math.min(
          100,
          Math.round(
            (Math.min(stats.weeklyTotalHours / 10, 1) * 0.5 +
              Math.min(stats.activeDaysThisWeek / 5, 1) * 0.5) *
              100
          )
        ),
        bg: "linear-gradient(135deg, #ccfbf1, #5eead4)",
        color: "#0f766e",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
      },
      {
        id: "course-completion",
        title: "Course Completion",
        description: "Master 100% of all enrolled skills on your learning portal.",
        unlocked: stats.totalSkills > 0 && stats.completedSkills === stats.totalSkills,
        progressLabel: `${stats.completedSkills} / ${stats.totalSkills} skills`,
        progressPct:
          stats.totalSkills > 0
            ? Math.min(100, (stats.completedSkills / stats.totalSkills) * 100)
            : 0,
        bg: "linear-gradient(135deg, #fef3c7, #fcd34d)",
        color: "#b45309",
        svg: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
      },
    ];

    const newlyUnlocked = [];
    definitions.forEach((badge) => {
      if (badge.unlocked) {
        if (!currentState.unlockedDates[badge.id]) {
          currentState.unlockedDates[badge.id] = getTodayISO();
          newlyUnlocked.push(badge.title);
        }
        badge.earnedDate = currentState.unlockedDates[badge.id];
      } else {
        badge.earnedDate = null;
      }
    });

    return { definitions, newlyUnlocked };
  }

  function computeCertificates(currentState) {
    return currentState.skills.map((skill) => {
      const pct = getSkillPercent(skill);
      const earned = pct >= 100;
      return {
        skillId: skill.id,
        title: "Certificate of Completion",
        studentName: currentState.studentName,
        courseName: skill.name,
        category: skill.category,
        totalLessons: skill.totalLessons,
        hoursCompleted: Math.round(Number(skill.hoursCompleted || 0) * 10) / 10,
        progressPercent: pct,
        earned,
        completionDate: earned ? skill.completedDate || getTodayISO() : null,
        certificateId: earned
          ? skill.certificateId || generateCertificateId(skill)
          : "PENDING",
      };
    });
  }

  /* ------------------------------------------------------------------------
     Module UI State
     ------------------------------------------------------------------------ */
  let state = loadState();
  let activeSkillFilter = "all";
  let certSearchTerm = "";
  let certCategoryFilter = "all";
  let certStatusFilter = "earned";
  let certSortOrder = "newest";
  let activePreviewCert = null;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  function showToast(message, variant = "info") {
    const container = document.getElementById("lpToastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "lp-toast";
    if (variant === "success") toast.classList.add("is-success");
    if (variant === "achievement") toast.classList.add("is-achievement");

    const icon = variant === "achievement" ? "🏆" : variant === "success" ? "✓" : "ℹ";
    toast.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderIdentity() {
    const name = state.studentName || DEFAULT_STUDENT_NAME;
    const initials = getInitials(name);

    const headerName = document.getElementById("lpHeaderUserName");
    const avatar = document.getElementById("lpUserAvatar");
    const welcome = document.getElementById("lpWelcomeMessage");

    if (headerName) headerName.textContent = name;
    if (avatar) avatar.textContent = initials;
    if (welcome) {
      welcome.innerHTML = `Welcome back, <strong>${escapeHTML(
        name
      )}</strong>! Here is your real-time skill progress, milestones, and earned certificates.`;
    }
  }

  function renderOverview(stats, unlockedCount, totalBadges, certCount) {
    // Hero Ring
    const ring = document.getElementById("lpHeroRingFill");
    if (ring) {
      const offset = HERO_RING_CIRCUMFERENCE * (1 - stats.overallPercent / 100);
      ring.style.strokeDasharray = `${HERO_RING_CIRCUMFERENCE}`;
      ring.style.strokeDashoffset = `${offset}`;
    }

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("lpHeroPercent", `${stats.overallPercent}%`);
    setText(
      "lpHeroSubtext",
      `You have completed ${stats.completedLessons} of ${stats.totalLessons} lessons across ${stats.totalSkills} enrolled skills.`
    );
    setText("lpHeroStreak", `${stats.streakDays} days`);
    setText("lpHeroCerts", String(certCount));
    setText("lpHeroBadges", `${unlockedCount} / ${totalBadges}`);

    // Dynamic headline & chip
    if (stats.completedSkills === stats.totalSkills && stats.totalSkills > 0) {
      setText("lpHeroStatusChip", "Master Graduate");
      setText("lpHeroHeadline", "Outstanding! All skills completed!");
    } else if (stats.overallPercent >= 75) {
      setText("lpHeroStatusChip", "Advanced Learner");
      setText("lpHeroHeadline", "You are close to full mastery!");
    } else if (stats.overallPercent >= 40) {
      setText("lpHeroStatusChip", "Consistent Learner");
      setText("lpHeroHeadline", "Great progress — keep going!");
    } else {
      setText("lpHeroStatusChip", "Rising Learner");
      setText("lpHeroHeadline", "Every lesson builds momentum!");
    }

    // Weekly Goal Mini Card
    const goalPct = Math.min(100, Math.round((stats.weeklyTotalHours / stats.weeklyGoalHours) * 100));
    setText("lpWeeklyGoalText", `${formatHours(stats.weeklyTotalHours)} / ${stats.weeklyGoalHours}h`);
    const goalFill = document.getElementById("lpWeeklyGoalFill");
    if (goalFill) goalFill.style.width = `${goalPct}%`;
    const goalRemaining = Math.max(0, Math.round((stats.weeklyGoalHours - stats.weeklyTotalHours) * 10) / 10);
    setText(
      "lpWeeklyGoalNote",
      goalRemaining === 0
        ? "Weekly study target achieved! Bonus streak active."
        : `${formatHours(goalRemaining)} remaining to reach your weekly goal.`
    );

    // Sidebar Summary Widget
    setText("lpSidebarPercent", `${stats.overallPercent}%`);
    setText("lpSidebarCertCount", String(certCount));
    setText("lpSidebarMeta", `${stats.completedLessons} of ${stats.totalLessons} lessons completed`);
    const sbFill = document.getElementById("lpSidebarProgressFill");
    const sbBar = document.getElementById("lpSidebarProgressBar");
    if (sbFill) sbFill.style.width = `${stats.overallPercent}%`;
    if (sbBar) sbBar.setAttribute("aria-valuenow", String(stats.overallPercent));

    // 6 KPI Cards
    setText("lpStatOverall", `${stats.overallPercent}%`);
    setText("lpStatOverallSub", `${stats.completedLessons} / ${stats.totalLessons} lessons done`);
    setText("lpStatTotalSkills", String(stats.totalSkills));
    setText("lpStatCompleted", String(stats.completedSkills));
    setText("lpStatInProgress", String(stats.inProgressSkills));
    setText("lpStatPending", String(stats.pendingSkills));
    setText("lpStatHours", formatHours(stats.totalHours));
    setText("lpStatHoursSub", `~${formatHours(stats.remainingHours)} remaining`);
  }

  function renderSkillCards() {
    const grid = document.getElementById("lpSkillsGrid");
    const empty = document.getElementById("lpSkillsEmpty");
    if (!grid) return;

    const filtered = state.skills.filter((skill) => {
      if (activeSkillFilter === "all") return true;
      return getSkillStatus(skill) === activeSkillFilter;
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered
      .map((skill) => {
        const status = getSkillStatus(skill);
        const pct = getSkillPercent(skill);
        const statusText =
          status === "completed"
            ? "Completed"
            : status === "in-progress"
              ? "In Progress"
              : "Pending";
        const statusClass =
          status === "completed"
            ? "lp-status-completed"
            : status === "in-progress"
              ? "lp-status-in-progress"
              : "lp-status-pending";
        const fillClass =
          status === "completed"
            ? "lp-fill-green"
            : status === "in-progress"
              ? "lp-fill-orange"
              : "lp-fill-amber";

        const actionBtn =
          status === "completed"
            ? `<button type="button" class="lp-btn lp-btn-primary lp-btn-sm" data-action="view-cert" data-skill-id="${escapeHTML(
                skill.id
              )}">View Certificate</button>`
            : `<button type="button" class="lp-btn lp-btn-ghost lp-btn-sm" data-action="complete-skill" data-skill-id="${escapeHTML(
                skill.id
              )}">Mark Complete</button>`;

        return `
          <article class="lp-skill-card" data-skill-id="${escapeHTML(skill.id)}">
            <div class="lp-skill-card-head">
              <div class="lp-skill-identity">
                <div class="lp-skill-icon" style="background:${escapeHTML(
                  skill.iconBg
                )};color:${escapeHTML(skill.iconColor)}" aria-hidden="true">${escapeHTML(
                  skill.icon
                )}</div>
                <div class="lp-skill-title-wrap">
                  <h3>${escapeHTML(skill.name)}</h3>
                  <div class="lp-skill-category">${escapeHTML(skill.category)}</div>
                </div>
              </div>
              <span class="lp-status-badge ${statusClass}">${statusText}</span>
            </div>

            <div class="lp-skill-progress-block">
              <div class="lp-skill-progress-meta">
                <span class="lp-skill-lessons">${skill.completedLessons} / ${skill.totalLessons} lessons</span>
                <span class="lp-skill-pct">${pct}%</span>
              </div>
              <div class="lp-progress-track" role="progressbar" aria-label="${escapeHTML(
                skill.name
              )} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
                <div class="lp-progress-fill ${fillClass}" style="width:${pct}%"></div>
              </div>
            </div>

            <div class="lp-skill-meta-row">
              <span>⏱ ${formatHours(skill.hoursCompleted)} logged</span>
              <span>🕒 ${escapeHTML(skill.lastAccessed)}</span>
            </div>

            <div class="lp-skill-actions">
              <div class="lp-lesson-stepper" role="group" aria-label="Adjust lessons for ${escapeHTML(
                skill.name
              )}">
                <button
                  type="button"
                  class="lp-btn lp-btn-ghost lp-btn-icon-only"
                  data-action="dec-lesson"
                  data-skill-id="${escapeHTML(skill.id)}"
                  aria-label="Remove one completed lesson"
                  title="Decrease completed lessons"
                  ${skill.completedLessons <= 0 ? "disabled" : ""}
                >−</button>
                <button
                  type="button"
                  class="lp-btn lp-btn-ghost lp-btn-sm"
                  data-action="inc-lesson"
                  data-skill-id="${escapeHTML(skill.id)}"
                  aria-label="Complete next lesson"
                  ${skill.completedLessons >= skill.totalLessons ? "disabled" : ""}
                >+1 Lesson</button>
              </div>
              ${actionBtn}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCharts(stats) {
    // 1. Horizontal Skill Progress Bars
    const barsEl = document.getElementById("lpHorizontalBars");
    const avgPill = document.getElementById("lpChartAvgPill");
    if (avgPill) avgPill.textContent = `Avg: ${stats.averageSkillPercent}%`;

    if (barsEl) {
      barsEl.innerHTML = state.skills
        .map((skill) => {
          const pct = getSkillPercent(skill);
          const status = getSkillStatus(skill);
          const fillClass =
            status === "completed"
              ? "lp-fill-green"
              : status === "in-progress"
                ? "lp-fill-blue"
                : "lp-fill-amber";

          return `
            <div class="lp-hbar-row">
              <div class="lp-hbar-head">
                <div class="lp-hbar-name">
                  <span aria-hidden="true">${escapeHTML(skill.icon)}</span>
                  <span>${escapeHTML(skill.name)}</span>
                </div>
                <div class="lp-hbar-value">
                  ${pct}%<span class="lp-hbar-sub">(${skill.completedLessons}/${skill.totalLessons})</span>
                </div>
              </div>
              <div class="lp-progress-track">
                <div class="lp-progress-fill ${fillClass}" style="width:${pct}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // 2. Completed vs In Progress vs Pending Donut
    const donutSvg = document.getElementById("lpStatusDonut");
    const donutTotal = document.getElementById("lpDonutTotal");
    const legend = document.getElementById("lpStatusLegend");

    const segments = [
      { label: "Completed", count: stats.completedSkills, color: "#16a34a" },
      { label: "In Progress", count: stats.inProgressSkills, color: "#2563eb" },
      { label: "Pending", count: stats.pendingSkills, color: "#f59e0b" },
    ];

    if (donutTotal) donutTotal.textContent = String(stats.totalSkills);

    if (donutSvg) {
      // Remove previous dynamic segments
      donutSvg.querySelectorAll(".lp-donut-segment").forEach((node) => node.remove());

      let accumulated = 0;
      const total = stats.totalSkills || 1;
      const gap = stats.totalSkills > 1 ? 3 : 0;

      segments.forEach((seg) => {
        if (seg.count <= 0) return;
        const rawLength = (seg.count / total) * DONUT_CIRCUMFERENCE;
        const drawLength = Math.max(0, rawLength - gap);
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("class", "lp-donut-segment");
        circle.setAttribute("cx", "90");
        circle.setAttribute("cy", "90");
        circle.setAttribute("r", "68");
        circle.setAttribute("stroke", seg.color);
        circle.setAttribute("stroke-dasharray", `${drawLength} ${DONUT_CIRCUMFERENCE}`);
        circle.setAttribute("stroke-dashoffset", `${-accumulated}`);
        donutSvg.appendChild(circle);
        accumulated += rawLength;
      });
    }

    if (legend) {
      legend.innerHTML = segments
        .map((seg) => {
          const share = stats.totalSkills > 0 ? Math.round((seg.count / stats.totalSkills) * 100) : 0;
          return `
            <li class="lp-legend-item">
              <span class="lp-legend-left">
                <span class="lp-legend-dot" style="background:${seg.color}"></span>
                ${seg.label}
              </span>
              <span class="lp-legend-val">${seg.count} (${share}%)</span>
            </li>
          `;
        })
        .join("");
    }

    // 3. Weekly Learning Activity Bar Chart
    const weeklyChart = document.getElementById("lpWeeklyChart");
    const weeklyPill = document.getElementById("lpWeeklyTotalPill");
    if (weeklyPill) {
      weeklyPill.textContent = `${formatHours(stats.weeklyTotalHours)} this week`;
    }

    if (weeklyChart) {
      const maxHours = Math.max(
        ...state.weeklyActivity.map((d) => Number(d.hours || 0)),
        3
      );

      weeklyChart.innerHTML = state.weeklyActivity
        .map((item) => {
          const hrs = Math.round(Number(item.hours || 0) * 10) / 10;
          const heightPct = Math.max(4, Math.round((hrs / maxHours) * 100));
          const isPeak = hrs === maxHours && hrs > 0 && !item.isToday;
          const classes = ["lp-day-col"];
          if (item.isToday) classes.push("is-today");
          if (isPeak) classes.push("is-peak");

          return `
            <div class="${classes.join(" ")}" title="${escapeHTML(item.day)}: ${formatHours(hrs)} studied">
              <span class="lp-day-hours">${formatHours(hrs)}</span>
              <div class="lp-day-bar-wrap">
                <div class="lp-day-bar" style="height:${heightPct}%"></div>
              </div>
              <span class="lp-day-label">${item.isToday ? "Today" : escapeHTML(item.day)}</span>
            </div>
          `;
        })
        .join("");
    }

    // 4. Learning Statistics Summary
    const summaryEl = document.getElementById("lpStatsSummary");
    if (summaryEl) {
      const avgDaily =
        state.weeklyActivity.length > 0
          ? Math.round((stats.weeklyTotalHours / state.weeklyActivity.length) * 10) / 10
          : 0;
      const rows = [
        { icon: "🎯", label: "Average Skill Completion", val: `${stats.averageSkillPercent}%` },
        { icon: "📘", label: "Lessons Remaining", val: `${stats.remainingLessons} lessons` },
        { icon: "🔥", label: "Current Study Streak", val: `${stats.streakDays} days` },
        { icon: "📅", label: "Active Days (This Week)", val: `${stats.activeDaysThisWeek} / 7` },
        { icon: "⚡", label: "Daily Average (Week)", val: `${formatHours(avgDaily)} / day` },
        { icon: "🏅", label: "Certificates Ready", val: `${stats.completedSkills} earned` },
      ];

      summaryEl.innerHTML = rows
        .map(
          (row) => `
            <li class="lp-stat-row">
              <span class="lp-stat-row-label"><span aria-hidden="true">${row.icon}</span>${row.label}</span>
              <span class="lp-stat-row-val">${row.val}</span>
            </li>
          `
        )
        .join("");
    }
  }

  function renderAchievements(achievements) {
    const grid = document.getElementById("lpAchievementsGrid");
    const counterText = document.getElementById("lpAchievementsUnlockedText");
    const progressFill = document.getElementById("lpAchievementsProgressFill");

    const unlockedCount = achievements.filter((b) => b.unlocked).length;
    const totalCount = achievements.length;

    if (counterText) counterText.textContent = `${unlockedCount} of ${totalCount} Unlocked`;
    if (progressFill) {
      progressFill.style.width = `${totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0}%`;
    }

    if (!grid) return;

    grid.innerHTML = achievements
      .map((badge) => {
        const stateClass = badge.unlocked ? "is-unlocked" : "is-locked";
        const stateBadge = badge.unlocked
          ? `<span class="lp-badge-state unlocked">Unlocked</span>`
          : `<span class="lp-badge-state locked">Locked</span>`;
        const dotIcon = badge.unlocked ? "✓" : "🔒";
        const bottomMarkup = badge.unlocked
          ? `<div class="lp-badge-date">Earned on ${escapeHTML(
              formatDisplayDate(badge.earnedDate)
            )}</div>`
          : `
            <div class="lp-badge-req">
              <span>${escapeHTML(badge.progressLabel)}</span>
              <div class="lp-progress-track">
                <div class="lp-progress-fill lp-fill-orange" style="width:${Math.round(
                  badge.progressPct
                )}%"></div>
              </div>
            </div>
          `;

        return `
          <article class="lp-badge-card ${stateClass}">
            <div class="lp-badge-medallion" style="background:${badge.bg};color:${badge.color}" aria-hidden="true">
              ${badge.svg}
              <span class="lp-badge-lock-dot">${dotIcon}</span>
            </div>
            <div class="lp-badge-body">
              <div class="lp-badge-top">
                <h3>${escapeHTML(badge.title)}</h3>
                ${stateBadge}
              </div>
              <p>${escapeHTML(badge.description)}</p>
              ${bottomMarkup}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function populateCertificateCategoryFilter() {
    const select = document.getElementById("lpCertCategoryFilter");
    if (!select) return;
    const current = select.value || "all";
    const categories = [...new Set(state.skills.map((s) => s.category))].sort();
    select.innerHTML =
      `<option value="all">All Categories</option>` +
      categories
        .map((cat) => `<option value="${escapeHTML(cat)}">${escapeHTML(cat)}</option>`)
        .join("");
    select.value = categories.includes(current) || current === "all" ? current : "all";
    certCategoryFilter = select.value;
  }

  function renderCertificates(allCertificates) {
    const grid = document.getElementById("lpCertGrid");
    const empty = document.getElementById("lpCertEmpty");
    const emptyTitle = document.getElementById("lpCertEmptyTitle");
    const emptyText = document.getElementById("lpCertEmptyText");
    if (!grid) return;

    const query = certSearchTerm.trim().toLowerCase();

    let filtered = allCertificates.filter((cert) => {
      if (certStatusFilter === "earned" && !cert.earned) return false;
      if (certStatusFilter === "locked" && cert.earned) return false;
      if (certCategoryFilter !== "all" && cert.category !== certCategoryFilter) return false;

      if (query) {
        const haystack = [
          cert.title,
          cert.courseName,
          cert.category,
          cert.certificateId,
          cert.studentName,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (certSortOrder === "name") {
        return a.courseName.localeCompare(b.courseName);
      }
      const dateA = a.completionDate || "0000-00-00";
      const dateB = b.completionDate || "0000-00-00";
      if (certSortOrder === "oldest") {
        return dateA.localeCompare(dateB) || a.courseName.localeCompare(b.courseName);
      }
      // newest first, earned first
      if (a.earned !== b.earned) return a.earned ? -1 : 1;
      return dateB.localeCompare(dateA) || a.courseName.localeCompare(b.courseName);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      if (emptyTitle && emptyText) {
        if (certStatusFilter === "earned" && !query && certCategoryFilter === "all") {
          emptyTitle.textContent = "No certificates earned yet";
          emptyText.textContent =
            "Complete any skill to 100% to unlock your official downloadable certificate.";
        } else {
          emptyTitle.textContent = "No matching certificates";
          emptyText.textContent =
            "Try clearing your search term or switching the category/status filter.";
        }
      }
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered
      .map((cert) => {
        if (cert.earned) {
          return `
            <article class="lp-cert-card">
              <div class="lp-cert-thumb">
                <div class="lp-cert-thumb-frame">
                  <div class="lp-cert-thumb-kicker">Certificate of Completion</div>
                  <div class="lp-cert-thumb-course">${escapeHTML(cert.courseName)}</div>
                  <div class="lp-cert-thumb-student">Awarded to ${escapeHTML(cert.studentName)}</div>
                </div>
              </div>
              <div class="lp-cert-body">
                <div class="lp-cert-title-row">
                  <span class="lp-cert-type">${escapeHTML(cert.category)}</span>
                  <span class="lp-cert-id-badge">${escapeHTML(cert.certificateId)}</span>
                </div>
                <div class="lp-cert-meta-list">
                  <div>
                    <small>Completed</small>
                    <strong>${escapeHTML(formatDisplayDate(cert.completionDate))}</strong>
                  </div>
                  <div>
                    <small>Duration</small>
                    <strong>${formatHours(cert.hoursCompleted)} · ${cert.totalLessons} lessons</strong>
                  </div>
                </div>
                <div class="lp-cert-actions">
                  <button
                    type="button"
                    class="lp-btn lp-btn-ghost lp-btn-sm"
                    data-action="view-cert"
                    data-skill-id="${escapeHTML(cert.skillId)}"
                  >View Certificate</button>
                  <button
                    type="button"
                    class="lp-btn lp-btn-primary lp-btn-sm"
                    data-action="download-cert"
                    data-skill-id="${escapeHTML(cert.skillId)}"
                  >Download PDF</button>
                </div>
              </div>
            </article>
          `;
        }

        return `
          <article class="lp-cert-card is-locked">
            <div class="lp-cert-thumb">
              <div class="lp-cert-thumb-frame">
                <div class="lp-cert-thumb-kicker">Locked · ${cert.progressPercent}% Complete</div>
                <div class="lp-cert-thumb-course">${escapeHTML(cert.courseName)}</div>
                <div class="lp-cert-thumb-student">Complete all ${cert.totalLessons} lessons to unlock</div>
              </div>
            </div>
            <div class="lp-cert-body">
              <div class="lp-cert-title-row">
                <span class="lp-cert-type">${escapeHTML(cert.category)}</span>
                <span class="lp-cert-id-badge">🔒 LOCKED</span>
              </div>
              <div class="lp-progress-track">
                <div class="lp-progress-fill lp-fill-blue" style="width:${cert.progressPercent}%"></div>
              </div>
              <div class="lp-cert-actions">
                <button
                  type="button"
                  class="lp-btn lp-btn-ghost lp-btn-sm"
                  data-action="complete-skill"
                  data-skill-id="${escapeHTML(cert.skillId)}"
                >Complete to Unlock</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll(notifyNewBadges = false) {
    const stats = computeStats(state);
    const { definitions: achievements, newlyUnlocked } = computeAchievements(state, stats);
    const certificates = computeCertificates(state);
    const earnedCertCount = certificates.filter((c) => c.earned).length;
    const unlockedBadgeCount = achievements.filter((b) => b.unlocked).length;

    renderIdentity();
    renderOverview(stats, unlockedBadgeCount, achievements.length, earnedCertCount);
    renderSkillCards();
    renderCharts(stats);
    renderAchievements(achievements);
    populateCertificateCategoryFilter();
    renderCertificates(certificates);
    saveState();

    if (notifyNewBadges && newlyUnlocked.length > 0) {
      newlyUnlocked.forEach((badgeTitle) => {
        showToast(`Achievement Unlocked: ${badgeTitle}!`, "achievement");
      });
    }
  }

  /* ------------------------------------------------------------------------
     State Mutations
     ------------------------------------------------------------------------ */
  function bumpTodayHours(delta) {
    const today = state.weeklyActivity.find((d) => d.isToday);
    if (today) {
      today.hours = Math.max(0, Math.round((Number(today.hours || 0) + delta) * 10) / 10);
    }
  }

  function adjustSkillLessons(skillId, delta) {
    const skill = state.skills.find((s) => s.id === skillId);
    if (!skill) return;

    const prevPct = getSkillPercent(skill);
    const next = Math.max(0, Math.min(skill.totalLessons, skill.completedLessons + delta));
    if (next === skill.completedLessons) return;

    const actualDelta = next - skill.completedLessons;
    skill.completedLessons = next;
    skill.hoursCompleted = Math.max(
      0,
      Math.round(next * Number(skill.hoursPerLesson || 0.75) * 10) / 10
    );
    skill.lastAccessed = next === 0 ? "Not started yet" : "Just now";

    if (actualDelta > 0) {
      bumpTodayHours(Math.max(0.5, Math.round(actualDelta * skill.hoursPerLesson * 0.5 * 2) / 2));
    }

    const newPct = getSkillPercent(skill);
    if (newPct === 100) {
      if (!skill.completedDate) skill.completedDate = getTodayISO();
      if (!skill.certificateId) skill.certificateId = generateCertificateId(skill);
      if (prevPct < 100) {
        showToast(`Congratulations! Certificate unlocked for ${skill.name}.`, "success");
      }
    } else {
      skill.completedDate = null;
      skill.certificateId = null;
      showToast(
        `${skill.name} updated to ${next}/${skill.totalLessons} lessons (${newPct}%).`,
        "info"
      );
    }

    renderAll(true);
  }

  function completeSkill(skillId) {
    const skill = state.skills.find((s) => s.id === skillId);
    if (!skill) return;
    const remaining = skill.totalLessons - skill.completedLessons;
    if (remaining <= 0) return;
    adjustSkillLessons(skillId, remaining);
  }

  function logQuickStudySession() {
    bumpTodayHours(0.5);
    showToast("Logged +0.5 hr of study time for today!", "success");
    renderAll(true);
  }

  function resetDemoData() {
    state = createDefaultState();
    activeSkillFilter = "all";
    certSearchTerm = "";
    certCategoryFilter = "all";
    certStatusFilter = "earned";
    certSortOrder = "newest";

    const searchInput = document.getElementById("lpCertSearch");
    if (searchInput) searchInput.value = "";
    const statusSel = document.getElementById("lpCertStatusFilter");
    if (statusSel) statusSel.value = "earned";
    const sortSel = document.getElementById("lpCertSort");
    if (sortSel) sortSel.value = "newest";

    document.querySelectorAll(".lp-filter-btn").forEach((btn) => {
      const isAll = btn.dataset.skillFilter === "all";
      btn.classList.toggle("active", isAll);
      btn.setAttribute("aria-selected", String(isAll));
    });

    saveState();
    renderAll(false);
    showToast("Demo progress data has been reset.", "info");
  }

  /* ------------------------------------------------------------------------
     Certificate Preview Modal
     ------------------------------------------------------------------------ */
  function openCertificateModal(skillId) {
    const certs = computeCertificates(state);
    const cert = certs.find((c) => c.skillId === skillId && c.earned);
    if (!cert) {
      showToast("Complete this skill to 100% to preview its certificate.", "info");
      return;
    }

    activePreviewCert = cert;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText("lpPreviewStudentName", cert.studentName);
    setText("lpPreviewCourseName", cert.courseName);
    setText(
      "lpPreviewCourseMeta",
      `${cert.category} · ${cert.totalLessons} Lessons · ${formatHours(cert.hoursCompleted)} Learning Hours`
    );
    setText("lpPreviewDate", formatDisplayDate(cert.completionDate));
    setText("lpPreviewCertId", cert.certificateId);
    setText("lpModalMetaNote", `ID: ${cert.certificateId} · A4 Landscape PDF ready`);

    const modal = document.getElementById("lpCertModal");
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("lp-no-scroll");
      document.getElementById("lpCertModalClose")?.focus();
    }
  }

  function closeCertificateModal() {
    const modal = document.getElementById("lpCertModal");
    if (modal) {
      modal.hidden = true;
      document.body.classList.remove("lp-no-scroll");
    }
    activePreviewCert = null;
  }

  /* ------------------------------------------------------------------------
     Student Name Modal
     ------------------------------------------------------------------------ */
  function openNameModal() {
    const modal = document.getElementById("lpNameModal");
    const input = document.getElementById("lpStudentNameInput");
    if (input) input.value = state.studentName || DEFAULT_STUDENT_NAME;
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("lp-no-scroll");
      setTimeout(() => input?.focus(), 40);
    }
  }

  function closeNameModal() {
    const modal = document.getElementById("lpNameModal");
    if (modal) {
      modal.hidden = true;
      document.body.classList.remove("lp-no-scroll");
    }
  }

  /* ------------------------------------------------------------------------
     Pure Vanilla JS High-Resolution Certificate Canvas Renderer & PDF Writer
     No external libraries — generates a REAL downloadable A4 landscape .pdf
     ------------------------------------------------------------------------ */
  function fitCanvasText(ctx, text, maxWidth, fontBuilder, startSize, minSize) {
    let size = startSize;
    while (size > minSize) {
      ctx.font = fontBuilder(size);
      if (ctx.measureText(text).width <= maxWidth) return size;
      size -= 2;
    }
    ctx.font = fontBuilder(minSize);
    return minSize;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawVerificationMatrix(ctx, certId, x, y, size) {
    const cells = 7;
    const step = size / cells;
    let seed = 0;
    for (let i = 0; i < certId.length; i += 1) {
      seed = (seed * 131 + certId.charCodeAt(i)) >>> 0;
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x - 6, y - 6, size + 12, size + 12);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 6, y - 6, size + 12, size + 12);

    ctx.fillStyle = "#172033";
    for (let row = 0; row < cells; row += 1) {
      for (let col = 0; col < cells; col += 1) {
        const isFinder =
          (row < 2 && col < 2) ||
          (row < 2 && col >= cells - 2) ||
          (row >= cells - 2 && col < 2);
        const bit = ((seed >> ((row * cells + col) % 24)) ^ (row * 7 + col * 13)) & 1;
        if (isFinder || bit === 1) {
          ctx.fillRect(x + col * step + 1, y + row * step + 1, step - 2, step - 2);
        }
      }
    }
  }

  function drawGoldSeal(ctx, cx, cy, outerR) {
    ctx.save();
    // Scalloped rosette outer rim
    const points = 28;
    ctx.beginPath();
    for (let i = 0; i < points * 2; i += 1) {
      const r = i % 2 === 0 ? outerR : outerR - 8;
      const angle = (Math.PI * i) / points;
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const grad = ctx.createRadialGradient(cx - 24, cy - 28, 12, cx, cy, outerR);
    grad.addColorStop(0, "#fde68a");
    grad.addColorStop(0.55, "#d97706");
    grad.addColorStop(1, "#92400e");
    ctx.fillStyle = grad;
    ctx.fill();

    // Inner dashed circle
    ctx.beginPath();
    ctx.arc(cx, cy, outerR - 20, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Text inside seal
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 17px "Inter", Arial, sans-serif';
    ctx.fillText("VERIFIED", cx, cy - 24);
    ctx.font = '800 24px "Inter", Arial, sans-serif';
    ctx.fillText("★ 2026 ★", cx, cy + 2);
    ctx.font = '700 16px "Inter", Arial, sans-serif';
    ctx.fillText("SKILLUP", cx, cy + 28);
    ctx.restore();
  }

  function renderCertificateCanvas(cert) {
    const canvas = document.createElement("canvas");
    canvas.width = CERT_CANVAS_W;
    canvas.height = CERT_CANVAS_H;
    const ctx = canvas.getContext("2d");

    // 1. Warm ivory parchment background
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, CERT_CANVAS_W, CERT_CANVAS_H);

    // Subtle decorative radial glows
    const g1 = ctx.createRadialGradient(220, 180, 40, 220, 180, 620);
    g1.addColorStop(0, "rgba(254, 215, 170, 0.34)");
    g1.addColorStop(1, "rgba(255, 253, 248, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, CERT_CANVAS_W, CERT_CANVAS_H);

    const g2 = ctx.createRadialGradient(1760, 1220, 40, 1760, 1220, 660);
    g2.addColorStop(0, "rgba(254, 243, 199, 0.48)");
    g2.addColorStop(1, "rgba(255, 253, 248, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, CERT_CANVAS_W, CERT_CANVAS_H);

    // 2. Outer deep navy frame + inner double gold border
    ctx.strokeStyle = "#172033";
    ctx.lineWidth = 34;
    ctx.strokeRect(17, 17, CERT_CANVAS_W - 34, CERT_CANVAS_H - 34);

    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 6;
    ctx.strokeRect(66, 66, CERT_CANVAS_W - 132, CERT_CANVAS_H - 132);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.strokeRect(86, 86, CERT_CANVAS_W - 172, CERT_CANVAS_H - 172);

    // Ornate corner brackets
    const bLen = 58;
    const bx1 = 112;
    const by1 = 112;
    const bx2 = CERT_CANVAS_W - 112;
    const by2 = CERT_CANVAS_H - 112;
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 6;
    ctx.beginPath();
    // TL
    ctx.moveTo(bx1, by1 + bLen); ctx.lineTo(bx1, by1); ctx.lineTo(bx1 + bLen, by1);
    // TR
    ctx.moveTo(bx2 - bLen, by1); ctx.lineTo(bx2, by1); ctx.lineTo(bx2, by1 + bLen);
    // BL
    ctx.moveTo(bx1, by2 - bLen); ctx.lineTo(bx1, by2); ctx.lineTo(bx1 + bLen, by2);
    // BR
    ctx.moveTo(bx2 - bLen, by2); ctx.lineTo(bx2, by2); ctx.lineTo(bx2, by2 - bLen);
    ctx.stroke();

    // 3. Subtle diagonal watermark
    ctx.save();
    ctx.translate(CERT_CANVAS_W / 2, CERT_CANVAS_H / 2 + 20);
    ctx.rotate((-18 * Math.PI) / 180);
    ctx.font = '800 230px "Inter", Arial, sans-serif';
    ctx.fillStyle = "rgba(249, 115, 22, 0.045)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SKILLUP", 0, 0);
    ctx.restore();

    // 4. Brand Header
    const brandCenterX = CERT_CANVAS_W / 2;
    const logoX = brandCenterX - 285;
    const logoY = 166;
    const logoGrad = ctx.createLinearGradient(logoX, logoY, logoX + 86, logoY + 86);
    logoGrad.addColorStop(0, "#f97316");
    logoGrad.addColorStop(1, "#ea580c");
    drawRoundedRect(ctx, logoX, logoY, 86, 86, 22);
    ctx.fillStyle = logoGrad;
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 50px "Inter", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("S", logoX + 43, logoY + 45);

    ctx.textAlign = "left";
    ctx.fillStyle = "#172033";
    ctx.font = '800 28px "Inter", Arial, sans-serif';
    ctx.fillText("SKILL DEVELOPMENT PORTAL", logoX + 110, logoY + 30);
    ctx.fillStyle = "#66758a";
    ctx.font = '600 21px "Inter", Arial, sans-serif';
    ctx.fillText("SkillUp Learning Excellence Program", logoX + 110, logoY + 62);

    // Decorative gold divider
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(brandCenterX - 240, 304);
    ctx.lineTo(brandCenterX - 28, 304);
    ctx.moveTo(brandCenterX + 28, 304);
    ctx.lineTo(brandCenterX + 240, 304);
    ctx.stroke();
    ctx.fillStyle = "#f97316";
    ctx.font = '700 30px Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText("★", brandCenterX, 305);

    // 5. Title & Recipient
    ctx.fillStyle = "#172033";
    ctx.font = '700 84px Georgia, "Times New Roman", serif';
    ctx.fillText("Certificate of Completion", brandCenterX, 408);

    ctx.fillStyle = "#66758a";
    ctx.font = '600 24px "Inter", Arial, sans-serif';
    ctx.fillText("THIS CERTIFICATE IS PROUDLY PRESENTED TO", brandCenterX, 488);

    fitCanvasText(
      ctx,
      cert.studentName,
      1460,
      (s) => `italic 700 ${s}px Georgia, "Times New Roman", serif`,
      96,
      46
    );
    ctx.fillStyle = "#ea580c";
    ctx.fillText(cert.studentName, brandCenterX, 586);

    // Gradient underline under student name
    const lineGrad = ctx.createLinearGradient(brandCenterX - 420, 0, brandCenterX + 420, 0);
    lineGrad.addColorStop(0, "rgba(23, 32, 51, 0)");
    lineGrad.addColorStop(0.5, "#172033");
    lineGrad.addColorStop(1, "rgba(23, 32, 51, 0)");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(brandCenterX - 420, 636, 840, 4);

    // 6. Body & Course
    ctx.fillStyle = "#253247";
    ctx.font = '400 28px "Inter", Arial, sans-serif';
    ctx.fillText(
      "for successfully completing all required lessons, practical milestones,",
      brandCenterX,
      700
    );
    ctx.fillText("and guided modules in the skill course", brandCenterX, 742);

    fitCanvasText(
      ctx,
      cert.courseName,
      1460,
      (s) => `800 ${s}px "Inter", Arial, sans-serif`,
      60,
      36
    );
    ctx.fillStyle = "#172033";
    ctx.fillText(cert.courseName, brandCenterX, 828);

    ctx.fillStyle = "#b45309";
    ctx.font = '700 26px "Inter", Arial, sans-serif';
    ctx.fillText(
      `${cert.category}  •  ${cert.totalLessons} Lessons Completed  •  ${formatHours(
        cert.hoursCompleted
      )} Learning Hours`,
      brandCenterX,
      884
    );

    // 7. Signatures & Gold Verification Seal
    const sigY = 1044;
    const leftSigX = 430;
    const rightSigX = CERT_CANVAS_W - 430;

    // Left signature
    ctx.fillStyle = "#1e3a5f";
    ctx.font = 'italic 600 50px Georgia, "Times New Roman", serif';
    ctx.fillText("R. Sharma", leftSigX, sigY - 22);
    ctx.strokeStyle = "#172033";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftSigX - 180, sigY + 12);
    ctx.lineTo(leftSigX + 180, sigY + 12);
    ctx.stroke();
    ctx.fillStyle = "#172033";
    ctx.font = '800 24px "Inter", Arial, sans-serif';
    ctx.fillText("Dr. Rajesh Sharma", leftSigX, sigY + 48);
    ctx.fillStyle = "#66758a";
    ctx.font = '500 20px "Inter", Arial, sans-serif';
    ctx.fillText("Program Director, SkillUp", leftSigX, sigY + 80);

    // Center Gold Seal
    drawGoldSeal(ctx, brandCenterX, sigY + 6, 92);

    // Right signature
    ctx.fillStyle = "#2c4c3b";
    ctx.font = 'italic 600 50px Georgia, "Times New Roman", serif';
    ctx.fillText("A. Verma", rightSigX, sigY - 22);
    ctx.strokeStyle = "#172033";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rightSigX - 180, sigY + 12);
    ctx.lineTo(rightSigX + 180, sigY + 12);
    ctx.stroke();
    ctx.fillStyle = "#172033";
    ctx.font = '800 24px "Inter", Arial, sans-serif';
    ctx.fillText("Ananya Verma", rightSigX, sigY + 48);
    ctx.fillStyle = "#66758a";
    ctx.font = '500 20px "Inter", Arial, sans-serif';
    ctx.fillText("Portal Coordinator", rightSigX, sigY + 80);

    // 8. Footer ID Strip & Mini Verification Matrix
    ctx.strokeStyle = "#d6c5ad";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(180, 1170);
    ctx.lineTo(CERT_CANVAS_W - 180, 1170);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = "left";
    ctx.fillStyle = "#66758a";
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillText("DATE OF COMPLETION", 180, 1212);
    ctx.fillStyle = "#172033";
    ctx.font = '700 24px "Inter", Arial, sans-serif';
    ctx.fillText(formatDisplayDate(cert.completionDate), 180, 1246);

    ctx.textAlign = "center";
    ctx.fillStyle = "#66758a";
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillText("CERTIFICATE ID", brandCenterX, 1212);
    ctx.fillStyle = "#172033";
    ctx.font = '700 24px "Courier New", monospace';
    ctx.fillText(cert.certificateId, brandCenterX, 1246);

    // Verification matrix + status on right
    drawVerificationMatrix(ctx, cert.certificateId, CERT_CANVAS_W - 266, 1190, 76);
    ctx.textAlign = "right";
    ctx.fillStyle = "#66758a";
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillText("STATUS", CERT_CANVAS_W - 294, 1212);
    ctx.fillStyle = "#16a34a";
    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillText("● Verified", CERT_CANVAS_W - 294, 1246);

    return canvas;
  }

  function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(",")[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  /**
   * Generates a spec-compliant single-page PDF 1.4 Blob (A4 Landscape 841.89 x 595.28 pt)
   * embedding the high-resolution certificate JPEG stream directly — 100% client-side.
   */
  function buildPdfBlobFromJpeg(jpegBytes, imgWidth, imgHeight) {
    const encoder = new TextEncoder();
    const pageW = 841.89;
    const pageH = 595.28;

    const chunks = [];
    const offsets = [0]; // index 0 unused (object 0 is free head)
    let cursor = 0;

    const pushBytes = (bytes) => {
      chunks.push(bytes);
      cursor += bytes.length;
    };
    const pushStr = (str) => pushBytes(encoder.encode(str));

    // Header (with binary marker per PDF 1.4 spec)
    pushBytes(
      new Uint8Array([
        0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, // %PDF-1.4\n
        0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a, // binary comment line
      ])
    );

    // 1: Catalog
    offsets.push(cursor);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    // 2: Pages
    offsets.push(cursor);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    // 3: Page (A4 Landscape)
    offsets.push(cursor);
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    // 4: Image XObject (DCTDecode JPEG)
    offsets.push(cursor);
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushStr("\nendstream\nendobj\n");

    // 5: Content Stream
    const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);
    offsets.push(cursor);
    pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr("endstream\nendobj\n");

    // XRef table (each entry is exactly 20 bytes)
    const xrefOffset = cursor;
    let xref = `xref\n0 ${offsets.length}\n`;
    xref += "0000000000 65535 f \n";
    for (let i = 1; i < offsets.length; i += 1) {
      xref += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    xref += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    pushStr(xref);

    return new Blob(chunks, { type: "application/pdf" });
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadCertificatePdf(skillId) {
    const certs = computeCertificates(state);
    const cert = certs.find((c) => c.skillId === skillId && c.earned);
    if (!cert) {
      showToast("Certificate is locked until the skill is 100% completed.", "info");
      return;
    }

    try {
      const canvas = renderCertificateCanvas(cert);
      const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.94);
      const jpegBytes = dataUrlToUint8Array(jpegDataUrl);
      const pdfBlob = buildPdfBlobFromJpeg(jpegBytes, canvas.width, canvas.height);
      const filename = `SkillUp_Certificate_${slugifyFileName(cert.courseName)}_${cert.certificateId}.pdf`;
      triggerBlobDownload(pdfBlob, filename);
      showToast(`Downloaded ${filename}`, "success");
    } catch (err) {
      console.error("PDF generation failed:", err);
      showToast("Could not generate PDF in this browser. Try the Print option.", "info");
    }
  }

  function downloadCertificatePng(skillId) {
    const certs = computeCertificates(state);
    const cert = certs.find((c) => c.skillId === skillId && c.earned);
    if (!cert) return;

    const canvas = renderCertificateCanvas(cert);
    const filename = `SkillUp_Certificate_${slugifyFileName(cert.courseName)}_${cert.certificateId}.png`;
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        triggerBlobDownload(blob, filename);
        showToast(`Downloaded ${filename}`, "success");
      }, "image/png");
    } else {
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = filename;
      link.click();
      showToast(`Downloaded ${filename}`, "success");
    }
  }

  /* ------------------------------------------------------------------------
     Responsive Navigation, Sidebar & Scroll-Spy
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const sidebar = document.getElementById("lpSidebar");
    const toggle = document.getElementById("lpSidebarToggle");
    const closeBtn = document.getElementById("lpSidebarClose");
    const backdrop = document.getElementById("lpSidebarBackdrop");

    const setSidebarOpen = (isOpen) => {
      sidebar?.classList.toggle("open", isOpen);
      backdrop?.classList.toggle("open", isOpen);
      document.body.classList.toggle("lp-no-scroll", isOpen);
      toggle?.setAttribute("aria-expanded", String(isOpen));
    };

    toggle?.addEventListener("click", () => setSidebarOpen(!sidebar?.classList.contains("open")));
    closeBtn?.addEventListener("click", () => setSidebarOpen(false));
    backdrop?.addEventListener("click", () => setSidebarOpen(false));

    // Close drawer on nav click
    document.querySelectorAll(".lp-side-link").forEach((link) => {
      link.addEventListener("click", () => setSidebarOpen(false));
    });

    // Resize reset
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) setSidebarOpen(false);
    });

    // Active section highlight (scroll-spy)
    const sectionIds = ["overview", "skills-progress", "visualizations", "achievements", "certificates"];
    const updateActiveNav = (activeId) => {
      document.querySelectorAll("[data-section]").forEach((el) => {
        el.classList.toggle("active", el.dataset.section === activeId);
      });
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            updateActiveNav(visible[0].target.id);
          }
        },
        { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35, 0.6] }
      );
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Event Listeners Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Skill Status Filter Tabs
    document.querySelectorAll(".lp-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillFilter = btn.dataset.skillFilter || "all";
        document.querySelectorAll(".lp-filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderSkillCards();
      });
    });

    // Delegated click handlers for skill & certificate cards
    document.getElementById("lpMain")?.addEventListener("click", (event) => {
      const target = event.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;
      const skillId = target.dataset.skillId;

      if (action === "inc-lesson") adjustSkillLessons(skillId, 1);
      else if (action === "dec-lesson") adjustSkillLessons(skillId, -1);
      else if (action === "complete-skill") completeSkill(skillId);
      else if (action === "view-cert") openCertificateModal(skillId);
      else if (action === "download-cert") downloadCertificatePdf(skillId);
    });

    // Quick study & reset buttons
    document.getElementById("lpLogStudyBtn")?.addEventListener("click", logQuickStudySession);
    document.getElementById("lpHeroLogHourBtn")?.addEventListener("click", logQuickStudySession);
    document.getElementById("lpResetDemoBtn")?.addEventListener("click", resetDemoData);

    // Certificate search / filters / sort
    document.getElementById("lpCertSearch")?.addEventListener("input", (e) => {
      certSearchTerm = e.target.value;
      renderCertificates(computeCertificates(state));
    });

    document.getElementById("lpCertCategoryFilter")?.addEventListener("change", (e) => {
      certCategoryFilter = e.target.value;
      renderCertificates(computeCertificates(state));
    });

    document.getElementById("lpCertStatusFilter")?.addEventListener("change", (e) => {
      certStatusFilter = e.target.value;
      renderCertificates(computeCertificates(state));
    });

    document.getElementById("lpCertSort")?.addEventListener("change", (e) => {
      certSortOrder = e.target.value;
      renderCertificates(computeCertificates(state));
    });

    document.getElementById("lpClearCertFiltersBtn")?.addEventListener("click", () => {
      certSearchTerm = "";
      certCategoryFilter = "all";
      certStatusFilter = "all";
      const sInput = document.getElementById("lpCertSearch");
      const cSel = document.getElementById("lpCertCategoryFilter");
      const stSel = document.getElementById("lpCertStatusFilter");
      if (sInput) sInput.value = "";
      if (cSel) cSel.value = "all";
      if (stSel) stSel.value = "all";
      renderCertificates(computeCertificates(state));
    });

    // Certificate Preview Modal controls
    document.getElementById("lpCertModalClose")?.addEventListener("click", closeCertificateModal);
    document.getElementById("lpCertModal")?.addEventListener("click", (e) => {
      if (e.target.id === "lpCertModal") closeCertificateModal();
    });
    document.getElementById("lpModalPrintBtn")?.addEventListener("click", () => window.print());
    document.getElementById("lpModalPdfBtn")?.addEventListener("click", () => {
      if (activePreviewCert) downloadCertificatePdf(activePreviewCert.skillId);
    });
    document.getElementById("lpModalPngBtn")?.addEventListener("click", () => {
      if (activePreviewCert) downloadCertificatePng(activePreviewCert.skillId);
    });

    // Student Name Editor Modal
    document.getElementById("lpEditNameTrigger")?.addEventListener("click", openNameModal);
    document.getElementById("lpOpenNameModalBtn")?.addEventListener("click", openNameModal);
    document.getElementById("lpNameModalClose")?.addEventListener("click", closeNameModal);
    document.getElementById("lpNameCancelBtn")?.addEventListener("click", closeNameModal);
    document.getElementById("lpNameModal")?.addEventListener("click", (e) => {
      if (e.target.id === "lpNameModal") closeNameModal();
    });

    document.getElementById("lpNameForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("lpStudentNameInput");
      const cleaned = input ? input.value.trim() : "";
      if (!cleaned) return;
      state.studentName = cleaned;
      saveState();
      closeNameModal();
      renderAll(false);
      showToast(`Student name updated to "${cleaned}".`, "success");
    });

    // Global Escape key handler
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const certModal = document.getElementById("lpCertModal");
        const nameModal = document.getElementById("lpNameModal");
        const sidebar = document.getElementById("lpSidebar");
        if (certModal && !certModal.hidden) closeCertificateModal();
        else if (nameModal && !nameModal.hidden) closeNameModal();
        else if (sidebar?.classList.contains("open")) {
          sidebar.classList.remove("open");
          document.getElementById("lpSidebarBackdrop")?.classList.remove("open");
          document.body.classList.remove("lp-no-scroll");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    bindEvents();
    renderAll(false);
  });
})();
