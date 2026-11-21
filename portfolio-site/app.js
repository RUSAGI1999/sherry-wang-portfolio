const projects = {
  workflow: {
    kicker: "01 · Strategy / Workflow",
    title: "AI Workflow",
    description:
      "围绕 Canva 模板生产场景，把 AI 生图、Magic Layers 图层拆分、素材修复、模板发布与数据复盘串联为一套结构化工作流。项目将生成式视觉从“单次出图”推进到可持续、可衡量的商业生产。",
    role: "Role · Workflow Design / Project Lead / AI Quality Control / Team Delivery",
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
const projectDialog = document.querySelector("#project-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogDescription = document.querySelector("#dialog-description");
const dialogRole = document.querySelector("#dialog-role");
const dialogCaption = document.querySelector("#dialog-caption");
const dialogCount = document.querySelector("#dialog-count");
const dialogThumbs = document.querySelector("#dialog-thumbs");
const dialogClose = document.querySelector(".dialog-close");
const slidePrev = document.querySelector(".slide-prev");
const slideNext = document.querySelector(".slide-next");
let currentProject = null;
let currentSlide = 0;
let lastTrigger = null;

function imagePath(page) {
  return `assets/work-hd/page-${String(page).padStart(2, "0")}.webp`;
}

function closeMenu() {
  siteNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

function renderSlide() {
  const project = projects[currentProject];
  const slide = project.slides[currentSlide];
  const total = project.slides.length;

  dialogImage.src = imagePath(slide.page);
  dialogImage.alt = `${project.title}：${slide.caption}`;
  dialogCaption.textContent = slide.caption;
  dialogCount.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  dialogThumbs.querySelectorAll("button").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentSlide);
    thumb.setAttribute("aria-current", index === currentSlide ? "true" : "false");
  });
}

function openProject(key, page = null, trigger = null) {
  currentProject = key;
  const project = projects[key];
  const requestedSlide = page
    ? project.slides.findIndex((slide) => slide.page === Number(page))
    : 0;
  currentSlide = Math.max(0, requestedSlide);
  lastTrigger = trigger;

  dialogTitle.textContent = project.title;
  dialogKicker.textContent = project.kicker;
  dialogDescription.textContent = project.description;
  dialogRole.textContent = project.role;
  dialogThumbs.innerHTML = "";

  project.slides.forEach((slide, index) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.setAttribute("aria-label", `查看：${slide.caption}`);
    thumb.innerHTML = `<img src="${imagePath(slide.page)}" alt="">`;
    thumb.addEventListener("click", () => {
      currentSlide = index;
      renderSlide();
    });
    dialogThumbs.appendChild(thumb);
  });

  renderSlide();
  document.body.classList.add("no-scroll");
  projectDialog.showModal();
}

function closeProject() {
  projectDialog.close();
}

document.querySelectorAll("[data-project]").forEach((card) => {
  const open = (event) => {
    const target = event.currentTarget;
    const trigger = target.matches("button")
      ? target
      : target.querySelector(".project-visual, .text-link") || target;
    openProject(target.dataset.project, target.dataset.page, trigger);
  };
  card.addEventListener("click", open);
});

dialogClose.addEventListener("click", closeProject);

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProject();
});

projectDialog.addEventListener("close", () => {
  document.body.classList.remove("no-scroll");
  currentProject = null;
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
  if (!projectDialog.open) return;
  if (event.key === "ArrowLeft") slidePrev.click();
  if (event.key === "ArrowRight") slideNext.click();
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
