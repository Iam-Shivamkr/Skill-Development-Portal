
document.addEventListener("DOMContentLoaded", () => {
  const enrollButtons = document.querySelectorAll("[data-enroll]");

  let enrolledSkills = PortalStore.get("enrolledSkills", []);

  enrollButtons.forEach((button) => {
    const skillId = button.dataset.enroll;

    // Check previously enrolled skills
    if (enrolledSkills.includes(skillId)) {
      button.textContent = "✓ Enrolled";
      button.disabled = true;
      button.classList.add("enrolled");
    }

    // Handle enrollment
    button.addEventListener("click", () => {
      if (enrolledSkills.includes(skillId)) return;

      enrolledSkills.push(skillId);

      // Save enrollment in localStorage
      PortalStore.save("enrolledSkills", enrolledSkills);

      // Update button appearance
      button.textContent = "✓ Enrolled";
      button.disabled = true;
      button.classList.add("enrolled");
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
