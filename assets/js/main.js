// 사이드바 모바일 토글, 라이트/다크 테마 전환(저장), 텔레메트리 Pause, 스크롤 Reveal
document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Persistence (Light / Dark)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("btq-theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  const updateThemeLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.textContent = isDark ? "☀ Light" : "☾ Dark";
      btn.setAttribute("aria-pressed", String(isDark));
    });
  };
  updateThemeLabel();

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDark = root.getAttribute("data-theme") !== "dark";
      if (nextDark) {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("btq-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
        localStorage.setItem("btq-theme", "light");
      }
      updateThemeLabel();
    });
  });

  // 2. Mobile Sidebar Drawer
  const sidebar = document.querySelector(".sidebar");
  const backdrop = document.querySelector(".sidebar-backdrop");
  const menuBtn = document.querySelector("[data-menu-open]");

  const closeDrawer = () => {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("show");
  };

  menuBtn?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
    backdrop?.classList.toggle("show");
  });

  backdrop?.addEventListener("click", closeDrawer);

  // 3. Telemetry Motion Pause Toggle
  const pauseBtn = document.querySelector("[data-telemetry-toggle]");
  const consoleEl = document.querySelector(".mini-console");

  if (pauseBtn && consoleEl) {
    pauseBtn.addEventListener("click", () => {
      const paused = consoleEl.classList.toggle("is-paused");
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "Resume" : "Pause";
    });
  }

  // 4. Subtle Scroll Reveal
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".reveal");

  if (!prefersReduced && "IntersectionObserver" in window && targets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("visible"));
  }
});
