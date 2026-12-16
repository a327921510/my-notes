// The mockup repeats the same teaser across the four front-page headlines.
const REPORT_TEASER = "近日，中国对外贸易中心干部职工深情演唱《我和我的祖国》，用激昂歌声礼赞伟大祖国，用辛勤汗水践行商务为民，用青春笑脸喜迎新中国75周年......";
const reports = [
  {
    day: 29,
    image: "forum",
    title: "“我和我的祖国，一刻也不能分割”",
    summary: REPORT_TEASER,
    caption: "近日，中国对外贸易中心干部职工深情演唱《我和我的祖国》，用激昂......",
  },
  {
    day: 28,
    image: "doctor",
    title: "全国第七届大学生艺术展演活动闭幕",
    summary: "本届展演汇集了来自全国高校的优秀作品，医学院校学生也带来了以生命与健康为主题的原创节目。",
    detail: "学生们将门诊见习中的故事改编成短剧，用舞台表演展现医患沟通的细节。部分作品将在高校巡演中与更多观众见面。",
  },
  {
    day: 27,
    image: "technology",
    title: "我省高校参加全国第七届大学生艺术展演活动现场展演",
    summary: "我省高校师生参加现场展演，通过音乐、舞蹈、戏剧等多种艺术形式展现校园生活。",
  },
  {
    day: 26,
    image: "dental-care",
    title: "省委教育工委召开高校党纪学习教育第三次半月交流会",
    summary: "与会代表交流高校党纪学习教育的开展情况，分享经验做法。",
  },
];

const columns = [
  { id: "people", name: "人物报道", image: "doctor" },
  { id: "industry", name: "行业观察", image: "technology" },
  { id: "companies", name: "企业风采", image: "dental-care" },
];
const columnStories = [
  ["教育部提醒考生及家长警惕 “高价辅导”", "考生和家长应通过官方渠道了解招生政策，谨慎辨别各类辅导信息。"],
  [reports[2].title, reports[2].summary],
  [reports[3].title, reports[3].summary],
  ["孙洪山检查指导高考阅卷工作:确保高考公平公正", "检查组了解阅卷工作流程和各环节的质量控制情况。"],
  ["调研检查高考准备工作:严谨细致周密做好各项工作", "调研组走访考点，了解考场安排和考生服务保障情况。"],
];

const topics = {
  tech: ["数字化技术为口腔诊疗带来哪些变化？", "口内扫描可以采集牙齿的三维信息，帮助医生和患者直观地讨论修复方案。"],
  education: ["产教融合，探索口腔人才培养新路径", "实训课堂邀请一线技师参与教学，将真实工作中的模型设计、质量检验等环节带入课堂。"],
  expo: ["都昌口腔企业亮相国际口腔设备展", "多家企业集中展示数字化加工设备和新型修复材料，并在展台演示产品的使用场景。"],
  report: ["产业白皮书", "本栏目关注口腔产业发展、数字化技术应用和人才培养。演示页面暂未提供白皮书下载。"],
  health: [
    "这四个口腔问题，千万别忽视",
    "反复牙龈出血、持续牙痛、牙齿松动、超过两周仍未愈合的口腔溃疡，都值得重视。",
    "出现这些情况时，请及时到正规医疗机构就诊，由口腔医生检查原因。",
  ],
  care: ["口腔小妙招", "每天早晚使用含氟牙膏刷牙，每次至少两分钟。用牙线或牙间隙刷清洁牙缝，并按医生建议定期检查口腔。"],
  cooperate: ["合作意向服务", "欢迎口腔机构、行业协会和企业参与资讯投稿、展会交流及品牌合作。", "本页面为设计演示，联系方式仅供展示，不接收申请。"],
  consult: ["在线咨询", "本站提供口腔健康科普、行业资讯与合作指引。请选择想了解的内容。", "当前为静态演示，未接入人工客服。"],
};

const nav = document.querySelector("nav");
const menuToggle = document.querySelector(".menu-toggle");
const groups = [...nav.querySelectorAll(".nav-group > button")];
const mobile = window.matchMedia("(max-width: 760px)");

function showMenus(active) {
  for (const group of groups) {
    group.setAttribute("aria-expanded", Boolean(active && (!mobile.matches || active === group)));
  }
}

function closeMenus() {
  showMenus(null);
  menuToggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  if (nav.classList.contains("open")) return closeMenus();
  menuToggle.setAttribute("aria-expanded", "true");
  nav.classList.add("open");
});
for (const group of groups) {
  group.addEventListener("pointerenter", (event) => {
    if (!mobile.matches && event.pointerType === "mouse") showMenus(group);
  });
  group.addEventListener("click", (event) => {
    const expanded = group.getAttribute("aria-expanded") === "true";
    const hovering = !mobile.matches && event.pointerType === "mouse";
    showMenus(expanded && !hovering ? null : group);
  });
}
nav.addEventListener("mouseleave", () => {
  if (!mobile.matches) closeMenus();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-group > button, .menu-toggle")) closeMenus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const group = document.activeElement.closest(".nav-group");
    if (nav.classList.contains("open")) menuToggle.focus();
    else group?.querySelector("button").focus();
    closeMenus();
  }
});
mobile.addEventListener("change", () => {
  if (mobile.matches || nav.classList.contains("open")) closeMenus();
});
// The desktop design shows the three-column menu on first view.
if (!mobile.matches) showMenus(groups[0]);

const dialog = document.querySelector("dialog");
const detailBody = document.querySelector("#detail-body");

function addButton(parent, label, action, className = "") {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = className;
  button.addEventListener("click", action);
  parent.append(button);
  return button;
}

function showDetail(title, ...paragraphs) {
  document.querySelector("#detail-title").textContent = title;
  detailBody.replaceChildren();
  for (const text of paragraphs) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    detailBody.append(paragraph);
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function showIndex(title, stories) {
  showDetail(title);
  for (const story of stories) {
    addButton(detailBody, story[0], () => showDetail(...story));
  }
}

for (const button of document.querySelectorAll("[data-topic]")) {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    showDetail(...topics[topic]);
    if (topic === "consult") {
      for (const option of [topics.health, topics.care, topics.cooperate]) {
        addButton(detailBody, option[0], () => showDetail(...option));
      }
    }
  });
}
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const newsList = document.querySelector("#news-list");
const newsStories = reports.map(({ title, summary, detail }) => [title, summary, detail].filter(Boolean));
let currentReport = 0;

function selectReport(index) {
  currentReport = (index + reports.length) % reports.length;
  const report = reports[currentReport];
  document.querySelector("#feature-image").src = `images/${report.image}.webp`;
  document.querySelector("#feature-title").textContent = report.title;
  document.querySelector("#feature-summary").textContent = report.caption ?? report.summary;
  newsList.querySelectorAll("button").forEach((button, i) => {
    button.setAttribute("aria-pressed", i === currentReport);
  });
}

reports.forEach(({ day, title }, index) => {
  const item = document.createElement("li");
  const button = addButton(item, "", () => {
    selectReport(index);
    showDetail(...newsStories[index]);
  }, "headline");
  button.innerHTML = `
    <time datetime="2024-11-${day}"><b>${day}</b>2024.11</time>
    <span><strong>${title}</strong><span class="summary">${REPORT_TEASER}</span></span>`;
  button.addEventListener("mouseenter", () => selectReport(index));
  newsList.append(item);
});
selectReport(0);
document.querySelector(".feature-story").addEventListener("click", () => showDetail(...newsStories[currentReport]));
document.querySelector(".featured .prev").addEventListener("click", () => selectReport(currentReport - 1));
document.querySelector(".featured .next").addEventListener("click", () => selectReport(currentReport + 1));
document.querySelector(".more-news").addEventListener("click", () => showIndex("新闻报道", newsStories));

for (const { id, name, image } of columns) {
  const section = document.createElement("section");
  section.id = id;
  section.className = "column";
  section.innerHTML = `<img src="images/${image}.webp" alt=""><h3>${name}</h3><ul></ul>`;
  const list = section.querySelector("ul");
  columnStories.forEach((story) => {
    const item = document.createElement("li");
    addButton(item, story[0], () => showDetail(...story));
    const date = document.createElement("time");
    date.textContent = "06-18";
    date.dateTime = `2024-${date.textContent}`;
    item.append(date);
    list.append(item);
  });
  addButton(section, "查看更多 >", () => showIndex(name, columnStories), "more-topic");
  document.querySelector(".columns").append(section);
}

const logos = document.querySelector(".partner-logos");
document.querySelector(".partner-carousel .prev").addEventListener("click", () => {
  logos.prepend(logos.lastElementChild);
});
document.querySelector(".partner-carousel .next").addEventListener("click", () => {
  logos.append(logos.firstElementChild);
});
