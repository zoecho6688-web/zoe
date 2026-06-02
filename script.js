const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
const navLinks = [...document.querySelectorAll(".desktop-nav a, .mobile-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter((section, index, all) => section && all.indexOf(section) === index);

menuButton?.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");

      if (entry.target.classList.contains("metric")) {
        animateCounter(entry.target.querySelector("strong"));
      }

      entry.target.querySelectorAll?.(".skill-row").forEach((row) => {
        row.classList.add("is-visible");
      });
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".animate-on-scroll, .metric, .skill-row").forEach((item) => {
  revealObserver.observe(item);
});

document.querySelectorAll(".timeline-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".timeline-item");
    const shouldOpen = !item.classList.contains("is-open");
    item.classList.toggle("is-open", shouldOpen);
    trigger.setAttribute("aria-expanded", String(shouldOpen));
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-20% 0px -55% 0px", threshold: [0.2, 0.4, 0.6] }
);

sections.forEach((section) => sectionObserver.observe(section));

function animateCounter(element) {
  if (!element || element.dataset.done) return;

  const target = Number(element.dataset.count || 0);
  const duration = 900;
  const start = performance.now();
  element.dataset.done = "true";

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function createCharts() {
  if (!window.Chart) {
    document.querySelectorAll(".chart-card").forEach((card) => {
      card.insertAdjacentHTML("beforeend", "<p class='chart-fallback'>Chart.js 未加载，请检查网络连接。</p>");
    });
    return;
  }

  const commonGrid = {
    color: "rgba(100, 112, 134, 0.2)"
  };

  new Chart(document.getElementById("impactChart"), {
    type: "bar",
    data: {
      labels: ["用户活跃", "日均互动", "原创产出", "播放量", "留存率", "日活", "满意度"],
      datasets: [
        {
          label: "提升或达成比例",
          data: [25, 25, 35, 50, 18, 22, 85],
          backgroundColor: [
            "#3478f6",
            "#2fb875",
            "#f4b63f",
            "#ff7161",
            "#7c83ff",
            "#2aa7d7",
            "#21314d"
          ],
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => `${context.raw}%`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: { callback: (value) => `${value}%` },
          grid: commonGrid
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });

  new Chart(document.getElementById("skillRadar"), {
    type: "radar",
    data: {
      labels: ["内容运营", "数据分析", "用户增长", "商业协作", "视觉工具", "语言能力"],
      datasets: [
        {
          label: "掌握程度",
          data: [90, 86, 84, 82, 80, 86],
          fill: true,
          backgroundColor: "rgba(52, 120, 246, 0.14)",
          borderColor: "#3478f6",
          pointBackgroundColor: "#ff7161",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#3478f6"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        r: {
          angleLines: commonGrid,
          grid: commonGrid,
          pointLabels: {
            color: "#1e293b",
            font: { size: 12, weight: "700" }
          },
          suggestedMin: 0,
          suggestedMax: 100,
          ticks: {
            display: false,
            stepSize: 20
          }
        }
      }
    }
  });
}

window.addEventListener("load", createCharts);
