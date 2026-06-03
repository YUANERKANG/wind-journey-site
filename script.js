const newsItems = {
  latest: [
    ["资讯", "版本前瞻：「月潮港」区域即将开放", "06/02"],
    ["公告", "服务器维护补偿说明", "06/01"],
    ["活动", "「晶灯巡游」玩法说明", "05/30"],
    ["资讯", "角色档案：洛因，逐风测绘师", "05/28"],
    ["公告", "创作者招募计划开启", "05/26"],
  ],
  notice: [
    ["公告", "6月3日停服维护安排", "06/02"],
    ["公告", "账号安全提醒与登录环境说明", "05/29"],
    ["公告", "已知问题修复进度", "05/27"],
    ["公告", "社区内容发布规范更新", "05/20"],
  ],
  event: [
    ["活动", "秋叶集市签到奖励开放", "06/02"],
    ["活动", "晶灯试炼挑战关卡更新", "06/01"],
    ["活动", "好友协力探索奖励加成", "05/31"],
    ["活动", "旅行手札双倍掉落", "05/25"],
  ],
};

const characterData = {
  洛因: {
    title: "逐风测绘师",
    desc: "以星盘丈量云海的年轻旅人，能听见山谷中未停息的风声。旅途越远，他手中的罗盘便越明亮。",
    meta: ["元素：风", "武器：法器", "地区：云环高地"],
    image: "assets/character.png",
  },
  伊莱娜: {
    title: "潮灯守望者",
    desc: "月潮港灯塔的继任者，擅长在雾夜中引导船队。她的每一次挥手，都像潮汐落在银色石阶上。",
    meta: ["元素：水", "武器：单手剑", "地区：月潮港"],
    image: "assets/ilena.png",
  },
  岚朔: {
    title: "赤枫巡游官",
    desc: "守护秋叶集市的巡游官，行事爽利，热衷把陌生旅人带去城中最热闹的摊位。",
    meta: ["元素：火", "武器：长柄武器", "地区：枫灯谷"],
    image: "assets/lanshuo.png",
  },
  赛蕾娅: {
    title: "雷阶侦测员",
    desc: "她从风暴中读取古代机械的脉冲，坚信断环纪并非天灾，而是一场被掩盖的启动事故。",
    meta: ["元素：雷", "武器：机械弓", "地区：浮雷荒原"],
    image: "assets/sereya.png",
  },
  诺维尔: {
    title: "石环档案官",
    desc: "这位遗迹学者总能把传说拆成证据。越接近星环中枢，他越怀疑历史被刻意改写过。",
    meta: ["元素：岩", "武器：测量杖", "地区：石环档案馆"],
    image: "assets/noviel.png",
  },
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const introGate = document.querySelector("[data-intro-gate]");
const introEnterButton = document.querySelector("[data-enter-site]");
const introParticles = document.querySelector("[data-intro-particles]");
let introHasEntered = false;

function buildIntroParticles() {
  if (!introParticles || reduceMotion) return;

  const particles = [
    [8, 72, 3, -0.8, 6.2, 32, 0.68],
    [15, 38, 4, -2.4, 7.4, -24, 0.76],
    [22, 84, 3, -1.5, 6.8, 42, 0.7],
    [29, 58, 5, -3.2, 8.2, -34, 0.8],
    [37, 76, 3, -0.4, 6.6, 26, 0.68],
    [44, 29, 4, -2.8, 7.8, -28, 0.78],
    [50, 66, 5, -1.2, 7.2, 20, 0.86],
    [57, 42, 3, -3.6, 8.4, -36, 0.72],
    [64, 79, 4, -0.9, 6.9, 34, 0.76],
    [72, 34, 3, -2.1, 7.7, -18, 0.7],
    [80, 70, 5, -3.9, 8.6, 30, 0.82],
    [88, 48, 3, -1.8, 7.1, -32, 0.68],
  ];

  introParticles.innerHTML = particles
    .map(
      ([x, y, size, delay, duration, drift, alpha]) =>
        `<span style="--x:${x}%; --y:${y}%; --size:${size}px; --delay:${delay}s; --dur:${duration}s; --drift:${drift}px; --alpha:${alpha};"></span>`
    )
    .join("");
}

function enterSite() {
  if (!introGate || introHasEntered) return;

  introHasEntered = true;
  introGate.classList.add("is-leaving");
  introGate.setAttribute("aria-hidden", "true");
  document.body.classList.remove("intro-active");

  window.setTimeout(
    () => {
      introGate.hidden = true;
    },
    reduceMotion ? 0 : 820
  );
}

if (introGate) {
  document.body.classList.add("intro-active");
  buildIntroParticles();

  introGate.addEventListener("click", enterSite);

  if (introEnterButton) {
    introEnterButton.addEventListener("click", (event) => {
      event.stopPropagation();
      enterSite();
    });
  }
}

const menuButton = document.querySelector(".menu-button");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
}

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
  });
});

const newsList = document.querySelector("[data-news-list]");
const tabs = document.querySelectorAll("[data-tab]");

function renderNews(type) {
  if (!newsList) return;
  newsList.innerHTML = newsItems[type]
    .map(
      ([tag, title, date]) => `
        <li>
          <span>${tag}</span>
          <a href="news.html">${title}</a>
          <time datetime="2026-${date.replace("/", "-")}">${date}</time>
        </li>
      `
    )
    .join("");
}

if (tabs.length && newsList) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      renderNews(tab.dataset.tab);
    });
  });
  renderNews("latest");
}

const modal = document.querySelector("[data-modal]");
const closeButtons = document.querySelectorAll("[data-close]");

document.querySelectorAll("[data-trailer]").forEach((button) => {
  button.addEventListener("click", () => {
    if (modal) modal.hidden = false;
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (modal) modal.hidden = true;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (introGate && !introGate.hidden) {
      enterSite();
      return;
    }

    if (modal) modal.hidden = true;
    document.body.classList.remove("menu-open");
  }
});

const characterButtons = document.querySelectorAll(".character-switcher button");
const characterSection = document.querySelector(".character-section");
const characterName = document.querySelector(".character-copy h2");
const characterTitle = document.querySelector(".character-title");
const characterDesc = document.querySelector(".character-copy > p:not(.section-kicker):not(.character-title)");
const characterMeta = document.querySelector(".character-meta");
const characterArt = document.querySelector(".character-art");

const revealTargets = document.querySelectorAll("main > section:not(.hero), .site-footer");
let characterSwitchToken = 0;

if (revealTargets.length) {
  revealTargets.forEach((target) => target.classList.add("reveal-ready"));

  const revealTarget = (target) => {
    target.classList.add("is-visible");
  };

  const isTargetInViewport = (target) => {
    const rect = target.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12;
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(revealTarget);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealTarget(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14,
      }
    );

    requestAnimationFrame(() => {
      revealTargets.forEach((target) => {
        if (isTargetInViewport(target)) {
          revealTarget(target);
          return;
        }
        revealObserver.observe(target);
      });
    });
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function preloadCharacterImage(src) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const image = new Image();
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
    image.src = src;
  });
}

function setActiveCharacterButton(activeButton) {
  characterButtons.forEach((item) => {
    const isActive = item === activeButton;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
}

function applyCharacterData(name, data) {
  characterName.textContent = name;
  characterTitle.textContent = data.title;
  characterDesc.textContent = data.desc;
  characterMeta.innerHTML = data.meta.map((item) => `<span>${item}</span>`).join("");
  if (characterArt && data.image) {
    characterArt.src = data.image;
    characterArt.alt = `${name}角色立绘`;
  }
}

if (characterButtons.length && characterSection && characterName && characterTitle && characterDesc && characterMeta) {
  characterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", async () => {
      const name = button.textContent.trim();
      const data = characterData[name];
      if (!data || button.classList.contains("active")) return;

      const token = ++characterSwitchToken;
      setActiveCharacterButton(button);
      characterSection.classList.add("is-switching");

      await Promise.all([preloadCharacterImage(data.image), wait(reduceMotion ? 0 : 220)]);
      if (token !== characterSwitchToken) return;

      applyCharacterData(name, data);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (token === characterSwitchToken) {
            characterSection.classList.remove("is-switching");
          }
        });
      });
    });
  });
}
