
document.addEventListener("DOMContentLoaded", () => {
  const enrollButtons = document.querySelectorAll("[data-enroll]");

  let enrolledSkills = PortalStore.get("enrolledSkills", []);
  let completedSkills = PortalStore.getCompletedSkills();

  enrollButtons.forEach((button) => {
    const skillId = button.dataset.enroll;
    const card = button.closest(".skill-card");
    const skillName =
      card?.querySelector("h3")?.textContent.trim() || skillId;

    if (completedSkills.includes(skillId)) {
      button.textContent = "✓ Completed";
      button.disabled = true;
      button.classList.add("completed");
    } else if (enrolledSkills.includes(skillId)) {
      button.textContent = "Mark Complete";
      button.classList.add("enrolled");
    }

    button.addEventListener("click", () => {
      if (completedSkills.includes(skillId)) return;

      if (!enrolledSkills.includes(skillId)) {
        enrolledSkills.push(skillId);
        PortalStore.save("enrolledSkills", enrolledSkills);
        button.textContent = "Mark Complete";
        button.classList.add("enrolled");
        return;
      }

      PortalStore.completeSkill(skillId, skillName);
      completedSkills = PortalStore.getCompletedSkills();
      button.textContent = "✓ Completed";
      button.disabled = true;
      button.classList.remove("enrolled");
      button.classList.add("completed");
    });
  });
    const filterButtons = document.querySelectorAll(".skill-filter");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });
});
