const reports = [
  {
    day: 29,
    image: "forum",
    title: "“我和我的祖国，一刻也不能分割”",
    summary: "近日，中国牙都口腔产业交流活动在江西举行。来自各地的口腔行业代表齐聚一堂，共同见证都昌牙业的发展。",
    detail: "在开幕式上，参会代表共同唱响《我和我的祖国》。活动现场还设置了都昌牙业历史展区，通过老照片和修复工具，讲述几代牙匠的故事。",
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
    title: "我省高校参加全国大学生创新实践成果展",
    summary: "高校师生围绕数字化口腔技术、医疗器械设计等主题展示最新成果，分享从课堂到临床的实践经验。",
    detail: "展览设置了模型演示和现场交流环节。参加活动的学生通过三维模型，介绍了口腔数字化扫描与修复体设计的过程。",
  },
  {
    day: 26,
    image: "dental-care",
    title: "省健康教育中心召开口腔健康科普交流会",
    summary: "口腔医学专家与基层健康教育工作者围绕儿童防龋、老年口腔保健等话题展开交流。",
    detail: "与会人员现场演示了如何借助牙齿模型讲解刷牙方法，并讨论了不同年龄段人群关注的口腔保健问题。",
  },
];

const columns = [
  {
    id: "people",
    name: "人物报道",
    image: "doctor",
    stories: [
      ["做有温度的牙医，守护家乡人的笑容", "从城市医院回到家乡后，年轻牙医将口腔检查带进村镇，为居民讲解日常清洁和定期复诊的重要性。"],
      ["走近都昌牙匠：一双巧手里的匠心", "老牙匠打开工具箱，讲述从手工雕刻牙模到电脑辅助设计的变化。"],
      ["专访口腔医生：儿童护牙从家庭开始", "家长可以和孩子一起刷牙，用镜子观察牙齿各个面是否清洁到位，帮助孩子建立习惯。"],
      ["从学徒到技师，他的二十年从业路", "二十年间，他从打磨第一颗牙模开始，到今天带领年轻技师尝试数字化修复工艺。"],
      ["乡村义诊队，把口腔课堂搬进校园", "志愿者们用模型和小游戏，带学生认识乳牙、恒牙，了解换牙期的日常护理。"],
    ],
  },
  {
    id: "industry",
    name: "行业观察",
    image: "technology",
    stories: [
      ["数字化技术为口腔诊疗带来哪些变化？", "口内扫描可以采集牙齿的三维信息，帮助医生和患者直观地讨论修复方案。"],
      ["都昌口腔产业园举行技术交流活动", "园区企业带来了口腔材料、精密加工设备和数字化设计软件，现场交流实际应用经验。"],
      ["产教融合，探索口腔人才培养新路径", "实训课堂邀请一线技师参与教学，将真实工作中的模型设计、质量检验等环节带入课堂。"],
      ["口腔健康服务走进城乡社区", "社区卫生服务机构开展口腔健康咨询，向居民普及牙周健康与日常清洁知识。"],
      ["探访牙都：传统手艺遇见智能制造", "技师通过屏幕调整牙冠形态，再交给设备进行切削。传统工艺中的审美与经验仍在发挥作用。"],
    ],
  },
  {
    id: "companies",
    name: "企业风采",
    image: "dental-care",
    stories: [
      ["都昌口腔企业亮相国际口腔设备展", "多家企业集中展示数字化加工设备和新型修复材料，并在展台演示产品的使用场景。"],
      ["走进数字化义齿生产车间", "从接收扫描文件到成品检验，技术人员现场介绍了每个工序中的质量控制要点。"],
      ["校企携手建设口腔技术实训基地", "企业向实训基地提供加工设备，专业教师和技师共同设计面向学生的实操课程。"],
      ["本地企业联合开展爱牙公益活动", "志愿团队在社区开展口腔知识问答，并为居民示范如何使用牙线。"],
      ["牙都品牌加快拓展海外市场", "都昌企业通过海外展会了解不同市场需求，拓展口腔材料和设备的合作渠道。"],
    ],
  },
];

const topics = {
  tech: columns[1].stories[0],
  education: columns[1].stories[2],
  expo: columns[2].stories[0],
  health: [
    "这四个口腔问题，千万别忽视",
    "反复牙龈出血、持续牙痛、牙齿松动、超过两周仍未愈合的口腔溃疡，都值得重视。",
    "出现这些情况时，请及时到正规医疗机构就诊，由口腔医生检查原因。",
  ],
  care: ["口腔小妙招", "每天早晚使用含氟牙膏刷牙，每次至少两分钟。用牙线或牙间隙刷清洁牙缝，并按医生建议定期检查口腔。"],
  cooperate: ["合作意向服务", "欢迎口腔机构、行业协会和企业参与资讯投稿、展会交流及品牌合作。请在邮件中注明单位名称、合作方向和联系人。", "示例邮箱：yadu@example.com（演示页面，不接收申请）"],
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
const newsStories = reports.map(({ title, summary, detail }) => [title, summary, detail]);
let currentReport = 0;

function selectReport(index) {
  currentReport = (index + reports.length) % reports.length;
  const report = reports[currentReport];
  document.querySelector("#feature-image").src = `images/${report.image}.webp`;
  document.querySelector("#feature-title").textContent = report.title;
  document.querySelector("#feature-summary").textContent = report.summary;
  newsList.querySelectorAll("button").forEach((button, i) => {
    button.setAttribute("aria-pressed", i === currentReport);
  });
}

reports.forEach(({ day, title, summary }, index) => {
  const item = document.createElement("li");
  const button = addButton(item, "", () => {
    selectReport(index);
    showDetail(...newsStories[index]);
  }, "headline");
  button.innerHTML = `
    <time datetime="2024-01-${day}"><b>${day}</b>2024-1</time>
    <span><strong>${title}</strong><span class="summary">${summary}</span></span>`;
  button.addEventListener("mouseenter", () => selectReport(index));
  newsList.append(item);
});
selectReport(0);
document.querySelector(".feature-story").addEventListener("click", () => showDetail(...newsStories[currentReport]));
document.querySelector(".featured .prev").addEventListener("click", () => selectReport(currentReport - 1));
document.querySelector(".featured .next").addEventListener("click", () => selectReport(currentReport + 1));
document.querySelector(".more-news").addEventListener("click", () => showIndex("新闻报道", newsStories));

for (const { id, name, image, stories } of columns) {
  const section = document.createElement("section");
  section.id = id;
  section.className = "column";
  section.innerHTML = `<img src="images/${image}.webp" alt=""><h3>${name}</h3><ul></ul>`;
  const list = section.querySelector("ul");
  stories.forEach((story, index) => {
    const item = document.createElement("li");
    addButton(item, story[0], () => showDetail(...story));
    const date = document.createElement("time");
    date.textContent = `06-${18 - index}`;
    date.dateTime = `2024-${date.textContent}`;
    item.append(date);
    list.append(item);
  });
  addButton(section, "查看更多 ›", () => showIndex(name, stories), "more-topic");
  document.querySelector(".columns").append(section);
}

const logos = document.querySelector(".partner-logos");
document.querySelector(".partner-carousel .prev").addEventListener("click", () => {
  logos.prepend(logos.lastElementChild);
});
document.querySelector(".partner-carousel .next").addEventListener("click", () => {
  logos.append(logos.firstElementChild);
});
