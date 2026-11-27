const projects = {
  workflow: {
    kicker: "01 · Strategy / Workflow",
    title: "AI Workflow",
    description:
      "围绕 Canva 模板生产场景，把 AI 生图、Magic Layers 图层拆分、素材修复、模板发布与数据复盘串联为一套结构化工作流。项目将生成式视觉从“单次出图”推进到可持续、可衡量的商业生产。",
    role: "Role · Workflow Design / Project Lead / AI Quality Control / Team Delivery",
    tools: "Tools / Methods · Prompt Library · Magic Layers · Quality Guide · CSV Batch Setup",
    stats: [
      { value: 66, prefix: "-", suffix: "%", label: "平均生产时间" },
      { value: 90, prefix: "-", suffix: "%", label: "返工率" },
      { value: 60, prefix: "+", suffix: "%", label: "优质模板占比" },
      { display: "2–3×", label: "整体产能提升" }
    ],
    compare: {
      before: 8,
      after: 9,
      beforeLabel: "AI / Magic Layers",
      afterLabel: "Final / Deliverable"
    },
    slides: [
      { page: 5, caption: "项目概况与阶段策略" },
      { page: 6, caption: "I2D 从图像到设计的完整链路" },
      { page: 7, caption: "从视觉需求到 AI 批量生成" },
      { page: 8, caption: "Magic Layers 智能图层拆分" },
      { page: 9, caption: "从 AI 初稿到可交付模板" },
      { page: 10, caption: "通过 Prompt 优化控制视觉质量" },
      { page: 11, caption: "质量标准、实用指南与有效结果" },
      { page: 12, caption: "流程影响、团队协作与生产数据" }
    ]
  },
  ip: {
    kicker: "02 · IP / Collaboration",
    title: "Characters in Play",
    description:
      "从 IP 属性调研、内容策划、模板制作到上线与数据复盘，全链路参与商业 IP 合作。让角色不只停留在授权画面里，而是进入用户愿意分享、参与和留存的日常场景。",
    role: "Role · IP Research / Creative Concept / Template Design / Cross-team / Data Review",
    tools: "Tools / Methods · IP Research · Content Strategy · Template System · Launch Review",
    slides: [
      { page: 14, caption: "IP 商业合作总览" },
      { page: 15, caption: "IP 模板全链路运营" },
      { page: 16, caption: "央视动漫 × Canva 联名互动体验" },
      { page: 17, caption: "原创 IP 概念开发与视觉设计" },
      { page: 18, caption: "Disney × Canva / Pingu × Canva" },
      { page: 19, caption: "I2D 工作流在 IP 场景中的应用" }
    ]
  },
  expressions: {
    kicker: "03 · Visual / Experiment",
    title: "Visual Expressions",
    description:
      "将用户照片、节庆语境、实验字体与 AI 生成素材结合，探索更具参与感的模板体验。视觉上偏向大胆色彩、超现实质感与带有个人情绪的画面语言。",
    role: "Role · Creative Concept / Visual Direction / AI-assisted Design / Template Design",
    tools: "Tools / Methods · Concept Board · AI Generation · Typography · Template Design",
    slides: [
      { page: 21, caption: "One-Tap Generation 马年 PLOG" },
      { page: 22, caption: "Trendy Visual Exploration 趋势实验" }
    ]
  },
  branding: {
    kicker: "04 · Brand / Commerce",
    title: "Taste, Made Visible",
    description:
      "从东方餐桌的空间、菜品与器皿，到甜品品牌的包装与电商传播，用一致的色彩、材质和排版建立可识别的品牌视觉。项目兼顾品牌气质、商业信息与不同渠道的应用效率。",
    role: "Role · Art Direction / Visual Design / Layout / Campaign Assets",
    tools: "Tools / Methods · Art Direction · Menu System · Packaging · Campaign Visuals",
    slides: [
      { page: 23, caption: "粤菜品牌：空间与东方视觉" },
      { page: 24, caption: "粤菜品牌：菜单与菜品视觉" },
      { page: 25, caption: "粤菜品牌：空间体验细节" },
      { page: 26, caption: "粤菜品牌：餐桌与器皿" },
      { page: 27, caption: "甜品品牌：产品与包装组合" },
      { page: 28, caption: "甜品品牌：社交媒体视觉" },
      { page: 29, caption: "甜品品牌：包装与价格表达" },
      { page: 30, caption: "甜品品牌：电商产品展示" }
    ]
  }
};

const siteNav = document.querySelector("#site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const menuScrim = document.querySelector(".menu-scrim");
const navProgress = document.querySelector("#navProgress");
const chapterRail = document.querySelector(".chapter-rail");
const navLinks = [...document.querySelectorAll(".site-nav a[data-section]")];
const railLinks = [...document.querySelectorAll(".chapter-rail a[data-section]")];
const chapterIds = ["work", "about", "process", "archive", "contact"];
const chapterSections = chapterIds.map((id) => document.getElementById(id));
const projectDialog = document.querySelector("#project-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogDescription = document.querySelector("#dialog-description");
const dialogRole = document.querySelector("#dialog-role");
const dialogTools = document.querySelector("#dialog-tools");
const dialogStats = document.querySelector("#dialog-stats");
const dialogCaption = document.querySelector("#dialog-caption");
const dialogCount = document.querySelector("#dialog-count");
const dialogThumbs = document.querySelector("#dialog-thumbs");
const dialogClose = document.querySelector(".dialog-close");
const slidePrev = document.querySelector(".slide-prev");
const slideNext = document.querySelector(".slide-next");
const dialogStage = document.querySelector(".dialog-stage");
const compareToggle = document.querySelector("#compare-toggle");
const compareBack = document.querySelector("#compare-back");
const compareStage = document.querySelector("#compare-stage");
const compareBefore = document.querySelector("#compare-before");
const compareAfter = document.querySelector("#compare-after");
const compareRange = document.querySelector("#compare-range");
const compareFrame = document.querySelector(".compare-frame");
const compareBeforeLabel = document.querySelector(".compare-label-before");
const compareAfterLabel = document.querySelector(".compare-label-after");
const siteCursor = document.querySelector("#siteCursor");

let currentProject = null;
let currentSlide = 0;
let lastTrigger = null;
let slideSwapTimer = 0;
let dialogCloseTimer = 0;
let dialogClosing = false;
let swipeStartX = null;

function imagePath(page) {
  return `assets/work-hd/page-${String(page).padStart(2, "0")}.webp`;
}

function closeMenu() {
  siteNav.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "Menu";
}

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Close" : "Menu";
});

menuScrim.addEventListener("click", closeMenu);
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

function splitHeadingLines(heading) {
  if (!heading || heading.dataset.linesReady === "true") return;
  const lines = [];
  let current = [];
  [...heading.childNodes].forEach((node) => {
    if (node.nodeName === "BR") {
      if (current.length) lines.push(current);
      current = [];
      return;
    }
    current.push(node);
  });
  if (current.length) lines.push(current);
  if (!lines.length) return;

  heading.textContent = "";
  lines.forEach((nodes) => {
    const line = document.createElement("span");
    const inner = document.createElement("span");
    line.className = "title-line";
    inner.className = "title-line-inner";
    nodes.forEach((node) => inner.appendChild(node));
    line.appendChild(inner);
    heading.appendChild(line);
  });
  heading.dataset.linesReady = "true";
  heading.classList.add("title-lines-ready");
}

document
  .querySelectorAll(".section-heading h2, .about-copy h2, .archive-heading h2, .contact-inner h2")
  .forEach(splitHeadingLines);

function setActiveChapter(activeId) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.section === activeId;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  railLinks.forEach((link) => {
    const isActive = link.dataset.section === activeId;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  const activeIndex = chapterIds.indexOf(activeId);
  navProgress.textContent = activeIndex < 0 ? "00" : String(activeIndex + 1).padStart(2, "0");
}

let chapterTicking = false;
function updateChapterNavigation() {
  const probe = window.scrollY + window.innerHeight * 0.4;
  let activeIndex = -1;
  chapterSections.forEach((section, index) => {
    if (section && section.offsetTop - 90 <= probe) activeIndex = index;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
    activeIndex = chapterIds.length - 1;
  }
  setActiveChapter(activeIndex >= 0 ? chapterIds[activeIndex] : "");
  chapterTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (chapterTicking) return;
    chapterTicking = true;
    requestAnimationFrame(updateChapterNavigation);
  },
  { passive: true }
);
window.addEventListener("resize", updateChapterNavigation, { passive: true });
updateChapterNavigation();

function renderStats(project) {
  dialogStats.innerHTML = "";
  if (!project.stats) return;

  project.stats.forEach((stat) => {
    const item = document.createElement("div");
    const value = document.createElement("strong");
    const label = document.createElement("span");
    item.className = "dialog-stat";
    label.textContent = stat.label;
    item.append(value, label);
    dialogStats.appendChild(item);

    if (stat.display) {
      value.textContent = stat.display;
      return;
    }

    const duration = 850;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      value.textContent = `${stat.prefix || ""}${Math.round(stat.value * eased)}${stat.suffix || ""}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    value.textContent = `${stat.prefix || ""}0${stat.suffix || ""}`;
    requestAnimationFrame(tick);
  });
}

function updateCompare(project) {
  const compare = project.compare;
  compareToggle.hidden = !compare;
  compareToggle.setAttribute("aria-pressed", "false");
  projectDialog.classList.remove("is-compare");
  compareStage.hidden = true;
  if (!compare) return;

  compareBefore.src = imagePath(compare.before);
  compareAfter.src = imagePath(compare.after);
  compareBefore.alt = `${project.title}：${compare.beforeLabel}`;
  compareAfter.alt = `${project.title}：${compare.afterLabel}`;
  compareBeforeLabel.textContent = compare.beforeLabel;
  compareAfterLabel.textContent = compare.afterLabel;
  compareFrame.style.setProperty("--compare-split", `${compareRange.value}%`);
}

function renderSlide({ instant = false } = {}) {
  if (!currentProject) return;
  const project = projects[currentProject];
  const slide = project.slides[currentSlide];
  const total = project.slides.length;
  const nextSource = imagePath(slide.page);

  const applySlide = () => {
    dialogImage.src = nextSource;
    dialogImage.alt = `${project.title}：${slide.caption}`;
    dialogCaption.textContent = slide.caption;
    dialogCount.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    requestAnimationFrame(() => dialogImage.classList.remove("is-changing"));
  };

  clearTimeout(slideSwapTimer);
  if (instant) {
    applySlide();
  } else {
    dialogImage.classList.add("is-changing");
    slideSwapTimer = window.setTimeout(applySlide, 140);
  }

  dialogThumbs.querySelectorAll("button").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentSlide);
    thumb.setAttribute("aria-current", index === currentSlide ? "true" : "false");
  });
}

function openProject(key, page = null, trigger = null) {
  const project = projects[key];
  if (!project) return;

  clearTimeout(dialogCloseTimer);
  dialogClosing = false;
  currentProject = key;
  const requestedSlide = page
    ? project.slides.findIndex((slide) => slide.page === Number(page))
    : 0;
  currentSlide = Math.max(0, requestedSlide);
  lastTrigger = trigger;

  dialogTitle.textContent = project.title;
  dialogKicker.textContent = project.kicker;
  dialogDescription.textContent = project.description;
  dialogRole.textContent = project.role;
  dialogTools.textContent = project.tools || "";
  dialogThumbs.innerHTML = "";

  project.slides.forEach((slide, index) => {
    const thumb = document.createElement("button");
    const thumbImage = document.createElement("img");
    const thumbNumber = document.createElement("span");
    thumb.type = "button";
    thumb.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")}：${slide.caption}`);
    thumbImage.src = imagePath(slide.page);
    thumbImage.alt = "";
    thumbImage.loading = "lazy";
    thumbImage.decoding = "async";
    thumbNumber.className = "thumb-num";
    thumbNumber.textContent = String(index + 1).padStart(2, "0");
    thumb.append(thumbImage, thumbNumber);
    thumb.addEventListener("click", () => {
      currentSlide = index;
      renderSlide();
    });
    dialogThumbs.appendChild(thumb);
  });

  renderStats(project);
  updateCompare(project);
  renderSlide({ instant: true });
  document.body.classList.add("no-scroll");
  projectDialog.showModal();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => projectDialog.classList.add("is-open"));
  });
}

function closeProject() {
  if (!projectDialog.open || dialogClosing) return;
  dialogClosing = true;
  projectDialog.classList.remove("is-open");
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260;
  dialogCloseTimer = window.setTimeout(() => {
    projectDialog.close();
    dialogClosing = false;
  }, duration);
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    const target = event.currentTarget;
    const trigger = target.matches("button")
      ? target
      : target.querySelector(".project-visual, .text-link") || target;
    openProject(target.dataset.project, target.dataset.page, trigger);
  });
});

dialogClose.addEventListener("click", closeProject);

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProject();
});

projectDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProject();
});

projectDialog.addEventListener("close", () => {
  document.body.classList.remove("no-scroll");
  projectDialog.classList.remove("is-open", "is-compare");
  currentProject = null;
  dialogClosing = false;
  if (lastTrigger) lastTrigger.focus();
});

slidePrev.addEventListener("click", () => {
  if (!currentProject) return;
  const total = projects[currentProject].slides.length;
  currentSlide = (currentSlide - 1 + total) % total;
  renderSlide();
});

slideNext.addEventListener("click", () => {
  if (!currentProject) return;
  const total = projects[currentProject].slides.length;
  currentSlide = (currentSlide + 1) % total;
  renderSlide();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) closeMenu();
  if (!projectDialog.open) return;
  if (event.key === "ArrowLeft") slidePrev.click();
  if (event.key === "ArrowRight") slideNext.click();
});

function setCompareMode(isComparing) {
  projectDialog.classList.toggle("is-compare", isComparing);
  compareStage.hidden = !isComparing;
  compareToggle.setAttribute("aria-pressed", String(isComparing));
  compareToggle.textContent = isComparing ? "Back to case pages" : "Compare AI → final";
}

compareToggle.addEventListener("click", () => {
  setCompareMode(!projectDialog.classList.contains("is-compare"));
});

compareBack.addEventListener("click", () => setCompareMode(false));

compareRange.addEventListener("input", () => {
  compareFrame.style.setProperty("--compare-split", `${compareRange.value}%`);
});

dialogStage.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button, input")) return;
  swipeStartX = event.clientX;
});

dialogStage.addEventListener("pointerup", (event) => {
  if (swipeStartX === null || !currentProject) return;
  const delta = event.clientX - swipeStartX;
  swipeStartX = null;
  if (Math.abs(delta) < 45) return;
  if (delta < 0) slideNext.click();
  else slidePrev.click();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
  revealObserver.observe(element);
});

const processObserver = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      document.querySelector("#processTrack")?.classList.add("is-visible");
      processObserver.disconnect();
    }
  },
  { threshold: 0.18 }
);
processObserver.observe(document.querySelector("#processTrack"));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.count);
      const duration = 900;
      const started = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - started) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        entry.target.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.55 }
);
document.querySelectorAll("[data-count]").forEach((element) => counterObserver.observe(element));

const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
let parallaxTicking = false;
function updateParallax() {
  const viewportCenter = window.innerHeight / 2;
  parallaxItems.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const distance = rect.top + rect.height / 2 - viewportCenter;
    const offset = Math.max(-34, Math.min(34, distance * Number(element.dataset.parallax)));
    element.style.setProperty("--parallax-y", `${offset}px`);
  });
  parallaxTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (parallaxTicking) return;
    parallaxTicking = true;
    requestAnimationFrame(updateParallax);
  },
  { passive: true }
);
updateParallax();

if (matchMedia("(pointer: fine)").matches) {
  window.addEventListener(
    "pointermove",
    (event) => {
      siteCursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      const interactive = event.target.closest("a, button, input, [data-project]");
      siteCursor.classList.toggle("is-hover", Boolean(interactive));
      siteCursor.querySelector("span").textContent = interactive?.closest(".project") ? "↗" : "✳";
    },
    { passive: true }
  );
  window.addEventListener("pointerleave", () => siteCursor.classList.remove("is-hover"));
}

const toast = document.querySelector("#toast");
let toastTimer;

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      toast.textContent = "Email copied";
    } catch {
      toast.textContent = text;
    }
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

const projectFromUrl = new URLSearchParams(window.location.search).get("project");
if (projects[projectFromUrl]) {
  const page = new URLSearchParams(window.location.search).get("page");
  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete("project");
  cleanUrl.searchParams.delete("page");
  window.history.replaceState({}, "", cleanUrl.href);
  window.setTimeout(() => openProject(projectFromUrl, page), 480);
}
