// Shared browser storage utility. Data is persisted in this browser only.
window.PortalStore = {
  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  },
  getCompletedSkills() {
    const saved = this.get("completedSkills", []);
    return Array.isArray(saved) ? saved : [];
  },
  completeSkill(skillId, skillName) {
    const completed = this.getCompletedSkills();
    if (!completed.includes(skillId)) {
      completed.push(skillId);
      this.save("completedSkills", completed);
    }

    const progress = this.get("skillProgress", {});
    progress[skillId] = {
      status: "completed",
      name: skillName,
      completedAt: new Date().toISOString(),
    };
    this.save("skillProgress", progress);

    this.generateCertificate({
      type: "skill",
      courseId: skillId,
      courseName: skillName,
      title: `${skillName} Skill Completion`,
      score: 100,
      source: "Skill assignment completed",
    });
  },
  generateCertificate(record) {
    const certificates = this.get("certificates", []);
    const existing = certificates.find(
      (item) => item.type === record.type && item.courseId === record.courseId,
    );
    if (existing) return existing;

    const profile = this.get("studentProfile", {});
    const issued = new Date();
    const token = String(issued.getTime()).slice(-7);
    const certificate = {
      id: `SU-${issued.getFullYear()}-${issued.getMonth() + 1}${String(issued.getDate()).padStart(2, "0")}-${token}`,
      recipient: profile.name || "Shivam Kumar",
      courseId: record.courseId,
      courseName: record.courseName,
      title: record.title,
      type: record.type,
      score: record.score,
      source: record.source,
      issuedAt: issued.toISOString(),
    };
    certificates.unshift(certificate);
    this.save("certificates", certificates);
    this.save("latestCertificate", certificate);
    return certificate;
  },
};
