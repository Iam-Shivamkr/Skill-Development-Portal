document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("mobileToggle");
  const nav = document.getElementById("publicNav");
  if (toggle && nav)
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if (nav) {
    const navLinks = [...nav.querySelectorAll('a[href^="#"]')];

    const setActiveNav = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("nav-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveNav(link.getAttribute("href").slice(1));
        if (nav.classList.contains("open")) nav.classList.remove("open");
      });
    });

    const updateFromScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id;
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });
      setActiveNav(current);
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("hashchange", () => {
      const id = window.location.hash.slice(1);
      if (id) setActiveNav(id);
    });
    if (!window.location.hash) updateFromScroll();
  }
});
