// Small enhancements: mobile menu, copy e-mail, appear-on-scroll.
document.documentElement.classList.remove("no-js");

// Mobile menu
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
if (header && toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
}

// Copy e-mail to clipboard (falls back to mailto)
const copyBtn = document.querySelector(".copy-email");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add("copied");
      setTimeout(() => copyBtn.classList.remove("copied"), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Appear effect
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  // Wait for the intro preloader before revealing the first screen
  const startDelay = document.documentElement.classList.contains("is-loading") ? 2000 : 0;
  setTimeout(() => {
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 80}ms`;
      io.observe(el);
    });
  }, startDelay);
} else {
  items.forEach((el) => el.classList.add("is-visible"));
}

// Logo spins while scrolling
const logo = document.querySelector(".brand img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (logo && !reduceMotion) {
  let ticking = false;
  const spin = () => {
    logo.style.setProperty("--logo-spin", `${window.scrollY * 0.25}deg`);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(spin);
    }
  }, { passive: true });
  spin();
}
