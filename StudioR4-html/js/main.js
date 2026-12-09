document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const updateNav = () => {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 35);
  };
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  // Close the mobile menu after selecting a section.
  document.querySelectorAll("#mainNav .nav-link, #mainNav .nav-cta").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("mainNav");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
});
