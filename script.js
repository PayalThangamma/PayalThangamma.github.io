const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    mobileNav.classList.toggle("open");

    const icon = menuButton.querySelector("i");

    if (mobileNav.classList.contains("open")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");

    const icon = menuButton.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});


const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


const navLinks = document.querySelectorAll(
  ".desktop-nav a, .mobile-nav a"
);

const sections = document.querySelectorAll(
  "main section[id]"
);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeId = entry.target.id;

      navLinks.forEach((link) => {
        const target = link
          .getAttribute("href")
          .replace("#", "");

        if (target === activeId) {
          link.style.color = "#f5f5fa";
        } else {
          link.style.color = "";
        }
      });
    });
  },
  {
    rootMargin: "-40% 0px -50% 0px",
  }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});