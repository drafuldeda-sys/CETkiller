const state = {
  exam: localStorage.getItem("cet_exam") || "cet4",
  apiConfig: JSON.parse(
    localStorage.getItem("cet_api_config") ||
      '{"provider":"OpenAI Compatible","baseUrl":"https://api.openai.com/v1","model":"gpt-4o-mini","apiKey":""}'
  ),
  subscribed: localStorage.getItem("cet_subscribed") === "true",
  trialStartedAt: localStorage.getItem("cet_trial_started_at") || new Date().toISOString(),
  favorites: JSON.parse(localStorage.getItem("cet_favorites") || "[]"),
  records: JSON.parse(localStorage.getItem("cet_records") || "[]"),
  studyCount: Number(localStorage.getItem("cet_study_count") || 0),
  currentModule: "vocabulary",
  selectedOption: "",
  revealedWord: false,
};

if (!localStorage.getItem("cet_trial_started_at")) {
  localStorage.setItem("cet_trial_started_at", state.trialStartedAt);
}

const moduleMeta = {
  vocabulary: { title: "词汇", kicker: "单词卡片" },
  listening: { title: "听力", kicker: "选择题 / 精听" },
  reading: { title: "阅读", kicker: "真题 / AI 生成" },
  writing: { title: "写作", kicker: "作文批改" },
  translation: { title: "翻译", kicker: "中译英" },
  assistant: { title: "AI 助教", kicker: "简洁讲解" },
};

const sample = {
  vocabulary: {
    word: "allocate",
    phonetic: "/ˈæləkeɪt/",
    meaning: "v. 分配；拨出",
    example: "The university allocated more resources to language learning programs.",
  },
  listening: {
    title: "Campus Library Notice",
    transcript:
      "The campus library will extend its opening hours during the exam week. Students can reserve seats through the official app.",
    translation: "考试周期间，校园图书馆将延长开放时间。学生可以通过官方应用预约座位。",
    question: "What will the library do during the exam week?",
    options: ["Close earlier", "Extend opening hours", "Cancel seat reservations", "Move to another building"],
    answer: "Extend opening hours",
  },
  reading: {
    title: "The Value of Deep Reading",
    text:
      "Deep reading trains students to connect ideas, evaluate evidence, and build arguments. In exam preparation, this skill helps learners locate key information instead of translating every sentence mechanically.",
    question: "According to the passage, deep reading helps students primarily by:",
    options: ["Memorizing every sentence", "Avoiding all translation", "Locating key information", "Reading without evidence"],
    answer: "Locating key information",
    location: "this skill helps learners locate key information",
  },
};

const screens = {
  home: document.querySelector("#screen-home"),
  module: document.querySelector("#screen-module"),
  profile: document.querySelector("#screen-profile"),
};

const moduleContent = document.querySelector("#module-content");
const modal = document.querySelector("#modal");
const modalBody = document.querySelector("#modal-body");

function saveState() {
  localStorage.setItem("cet_exam", state.exam);
  localStorage.setItem("cet_api_config", JSON.stringify(state.apiConfig));
  localStorage.setItem("cet_subscribed", String(state.subscribed));
  localStorage.setItem("cet_trial_started_at", state.trialStartedAt);
  localStorage.setItem("cet_favorites", JSON.stringify(state.favorites));
  localStorage.setItem("cet_records", JSON.stringify(state.records));
  localStorage.setItem("cet_study_count", String(state.studyCount));
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("is-active"));
  screens[name].classList.add("is-active");
}

function syncUi() {
  const trialDays = getTrialDaysLeft();
  const serviceLabel = state.subscribed ? "月卡有效" : trialDays > 0 ? `剩余 ${trialDays} 天` : "试用已结束";
  document.querySelectorAll("[data-exam]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.exam === state.exam);
  });
  document.querySelector("#profile-exam").textContent = state.exam === "cet4" ? "四级" : "六级";
  document.querySelector("#api-status").textContent = state.apiConfig.apiKey ? state.apiConfig.model : "未配置";
  document.querySelector("#home-api-status").textContent = state.apiConfig.apiKey ? "已配置" : "未配置";
  document.querySelector("#member-status").textContent = state.subscribed ? "月卡有效" : trialDays > 0 ? "试用中" : "已过期";
  document.querySelector("#trial-label").textContent = state.subscribed ? "订阅状态" : "免费试用";
  document.querySelector("#service-status").textContent = serviceLabel;
  document.querySelector("#trial-end").textContent = state.subscribed ? "已订阅" : serviceLabel;
  document.querySelector("#study-count").textContent = `${state.studyCount} 项`;
  document.querySelector("#home-study-status").textContent = `${state.studyCount} 项`;
  document.querySelector("#favorite-count").textContent = `${state.favorites.length} 个`;
  document.querySelector("#latest-record").textContent = state.records[0]?.title || "暂无";
}

function openModule(moduleName) {
  state.currentModule = moduleName;
  state.selectedOption = "";
  state.revealedWord = false;
  const meta = moduleMeta[moduleName];
  document.querySelector("#module-title").textContent = meta.title;
  document.querySelector("#module-kicker").textContent = meta.kicker;
  renderModule();
  showScreen("module");
}

function getTrialDaysLeft() {
  const started = new Date(state.trialStartedAt).getTime();
  const elapsedDays = Math.floor((Date.now() - started) / 86400000);
  return Math.max(0, 7 - elapsedDays);
}

function hasServiceAccess() {
  return state.subscribed || getTrialDaysLeft() > 0;
}

function markStudied(title = moduleMeta[state.currentModule].title) {
  state.studyCount += 1;
  state.records = [
    {
      title,
      module: moduleMeta[state.currentModule].title,
      exam: state.exam === "cet4" ? "四级" : "六级",
      time: new Date().toLocaleString("zh-CN", { hour12: false }),
    },
    ...state.records,
  ].slice(0, 8);
  saveState();
  syncUi();
}

function requireApiKey(actionName) {
  if (!hasServiceAccess()) {
    openSubscribeModal("免费试用已结束。订阅月卡后可继续使用平台服务，AI 调用仍使用你的 API Key。");
    return false;
  }
  if (state.apiConfig.apiKey) return true;
  openApiModal(`${actionName}需要先配置你的 API Key。`);
  return false;
}

function renderModule() {
  const renderers = {
    vocabulary: renderVocabulary,
    listening: renderListening,
    reading: renderReading,
    writing: renderWriting,
    translation: renderTranslation,
    assistant: renderAssistant,
  };
  moduleContent.innerHTML = renderers[state.currentModule]();
  bindModuleEvents();
}

function renderVocabulary() {
  const isFav = state.favorites.includes(sample.vocabulary.word);
  return `
    <section class="practice-panel">
      <h3>${state.exam === "cet4" ? "四级核心词" : "六级拓展词"}</h3>
      <div class="word-main">${sample.vocabulary.word}</div>
      ${
        state.revealedWord
          ? `<div class="detail-list">
              <p><strong>音标：</strong>${sample.vocabulary.phonetic}</p>
              <p><strong>释义：</strong>${sample.vocabulary.meaning}</p>
              <p><strong>真题例句：</strong>${sample.vocabulary.example}</p>
            </div>`
          : `<p class="result-panel">先看英文单词，点击下方按钮查看释义和例句。</p>`
      }
      <div class="toolbar">
        <button class="primary-button" data-action="reveal-word">${state.revealedWord ? "隐藏释义" : "查看释义"}</button>
        <button class="secondary-button" data-action="favorite-word">${isFav ? "已收藏" : "加入生词本"}</button>
        <button class="secondary-button" data-action="mark-studied">标记已学</button>
      </div>
    </section>
  `;
}

function renderListening() {
  return `
    <section class="practice-panel">
      <h3>${sample.listening.title}</h3>
      <p>音频占位：正式版接入真题音频或 TTS。</p>
      <div class="option-list">
        ${sample.listening.options.map((option) => optionButton(option)).join("")}
      </div>
      <div class="toolbar">
        <button class="primary-button" data-action="check-listening">提交答案</button>
        <button class="secondary-button" data-action="intensive-listening">精听原文</button>
      </div>
    </section>
    <section class="result-panel" id="module-result">选择答案后提交。</section>
  `;
}

function renderReading() {
  return `
    <section class="practice-panel">
      <h3>${sample.reading.title}</h3>
      <p>${sample.reading.text}</p>
      <p><strong>${sample.reading.question}</strong></p>
      <div class="option-list">
        ${sample.reading.options.map((option) => optionButton(option)).join("")}
      </div>
      <div class="toolbar">
        <button class="primary-button" data-action="check-reading">提交答案</button>
        <button class="secondary-button" data-action="generate-reading">AI 生成阅读题</button>
      </div>
    </section>
    <section class="result-panel" id="module-result">提交后展示正确答案、原文定位和解析。</section>
  `;
}

function renderWriting() {
  return `
    <section class="practice-panel">
      <h3>作文题</h3>
      <p>Directions: For this part, write an essay on how students can use AI tools responsibly in exam preparation.</p>
      <textarea class="textarea" id="writing-input" placeholder="在这里输入作文..."></textarea>
      <div class="toolbar">
        <button class="primary-button" data-action="review-writing">提交批改</button>
        <button class="secondary-button" data-action="writing-template">查看模板</button>
      </div>
    </section>
    <section class="result-panel" id="module-result">批改将返回百分制分数、优化建议、结构建议和高分改写。</section>
  `;
}

function renderTranslation() {
  return `
    <section class="practice-panel">
      <h3>中国文化主题</h3>
      <p>近年来，越来越多的大学生开始重视英语学习中的实际表达能力，而不仅仅是考试分数。</p>
      <textarea class="textarea" id="translation-input" placeholder="请输入英文译文..."></textarea>
      <div class="toolbar">
        <button class="primary-button" data-action="review-translation">提交批改</button>
        <button class="secondary-button" data-action="generate-translation">AI 生成新题</button>
      </div>
    </section>
    <section class="result-panel" id="module-result">批改将返回百分制分数、译文问题和高级表达替换。</section>
  `;
}

function renderAssistant() {
  return `
    <section class="practice-panel">
      <h3>AI 助教</h3>
      <textarea class="textarea" id="assistant-input" placeholder="例如：这道阅读题为什么选 C？"></textarea>
      <div class="toolbar">
        <button class="primary-button" data-action="ask-assistant">发送</button>
      </div>
    </section>
    <section class="result-panel" id="module-result">回答风格：简洁直接。</section>
  `;
}

function optionButton(option) {
  const selected = state.selectedOption === option ? " is-selected" : "";
  return `<button class="option${selected}" data-option="${option}">${option}</button>`;
}

function bindModuleEvents() {
  moduleContent.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedOption = button.dataset.option;
      renderModule();
    });
  });

  moduleContent.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });
}

function handleAction(action) {
  const result = document.querySelector("#module-result");

  if (action === "reveal-word") {
    state.revealedWord = !state.revealedWord;
    renderModule();
  }

  if (action === "favorite-word") {
    const word = sample.vocabulary.word;
    state.favorites = state.favorites.includes(word)
      ? state.favorites.filter((item) => item !== word)
      : [...state.favorites, word];
    saveState();
    syncUi();
    renderModule();
  }

  if (action === "mark-studied") {
    markStudied(`已学单词：${sample.vocabulary.word}`);
    openInfoModal("已记录", "当前单词已加入学习记录。");
  }

  if (action === "check-listening") {
    result.innerHTML = `<strong>正确答案：</strong>${sample.listening.answer}<br><strong>原文：</strong>${sample.listening.transcript}`;
    markStudied(`听力练习：${sample.listening.title}`);
  }

  if (action === "intensive-listening") {
    result.innerHTML = `<strong>逐句精听：</strong><br>${sample.listening.transcript}<br><br><strong>中文翻译：</strong>${sample.listening.translation}`;
  }

  if (action === "check-reading") {
    result.innerHTML = `<strong>正确答案：</strong>${sample.reading.answer}<br><strong>原文定位：</strong>${sample.reading.location}<br><strong>解析：</strong>题干问 deep reading 的主要帮助，原文明确指向 locating key information。`;
    markStudied(`阅读练习：${sample.reading.title}`);
  }

  if (action === "generate-reading" && requireApiKey("AI 生成阅读题")) {
    result.innerHTML = `<strong>AI 生成题占位：</strong>正式版将使用你的 API Key 按 ${state.exam === "cet4" ? "四级" : "六级"} 难度生成阅读材料。`;
    markStudied("AI 生成阅读题");
  }

  if (action === "review-writing" && requireApiKey("作文批改")) {
    result.innerHTML = `<strong>评分：</strong>82 / 100<br><strong>优化建议：</strong>观点明确，但例证可以更具体。<br><strong>结构建议：</strong>建议采用“观点-原因-例子-总结”。<br><strong>高分改写：</strong>AI tools can improve exam preparation when students use them to diagnose weaknesses rather than replace independent thinking.`;
    markStudied("作文批改：AI tools responsibly");
  }

  if (action === "writing-template") {
    openInfoModal("作文模板", "观点类作文：开头提出观点，中段给出两个理由和一个例子，结尾回扣主题。");
  }

  if (action === "review-translation" && requireApiKey("翻译批改")) {
    result.innerHTML = `<strong>评分：</strong>86 / 100<br><strong>批改：</strong>表达基本准确，可减少直译。<br><strong>高级表达：</strong>pay increasing attention to practical communicative competence。`;
    markStudied("翻译批改：中国文化主题");
  }

  if (action === "generate-translation" && requireApiKey("AI 生成翻译题")) {
    result.innerHTML = `<strong>AI 生成题占位：</strong>正式版将按主题和考试类型生成新的中译英段落。`;
    markStudied("AI 生成翻译题");
  }

  if (action === "ask-assistant" && requireApiKey("AI 助教")) {
    result.innerHTML = `<strong>AI 助教：</strong>这类题先定位关键词，再看选项是否偷换概念。不要逐句翻译全文，优先找和题干语义一致的句子。`;
    markStudied("AI 助教问答");
  }
}

function openInfoModal(title, message) {
  modalBody.innerHTML = `<h3>${title}</h3><p>${message}</p><button class="primary-button" value="default">知道了</button>`;
  modal.showModal();
}

function openOnboardingModal() {
  modalBody.innerHTML = `
    <h3>选择备考目标</h3>
    <p>首次选择后会作为默认考试类型，之后可在“我的”页面修改。</p>
    <div class="toolbar">
      <button class="primary-button" id="choose-cet4" value="default">四级</button>
      <button class="secondary-button" id="choose-cet6" value="default">六级</button>
    </div>
  `;
  modal.showModal();
  document.querySelector("#choose-cet4").addEventListener("click", (event) => {
    event.preventDefault();
    finishOnboarding("cet4");
  });
  document.querySelector("#choose-cet6").addEventListener("click", (event) => {
    event.preventDefault();
    finishOnboarding("cet6");
  });
}

function finishOnboarding(exam) {
  state.exam = exam;
  localStorage.setItem("cet_onboarded", "true");
  saveState();
  syncUi();
  modal.close();
}

function openHistoryModal() {
  const records = state.records.length
    ? state.records
        .map(
          (record) => `
            <div class="record-item">
              <strong>${record.title}</strong>
              <small>${record.exam} · ${record.module} · ${record.time}</small>
            </div>
          `
        )
        .join("")
    : `<p>还没有学习记录。完成一次练习后会自动记录在这里。</p>`;

  modalBody.innerHTML = `
    <h3>最近学习记录</h3>
    <div class="record-list">${records}</div>
  `;
  modal.showModal();
}

function openApiModal(message = "配置后即可使用 AI 问答、作文批改、翻译批改和 AI 生成题。") {
  modalBody.innerHTML = `
    <h3>配置 API Key</h3>
    <p>${message}</p>
    <input class="input" id="api-provider" value="${state.apiConfig.provider}" placeholder="服务商名称" />
    <input class="input" id="api-base-url" value="${state.apiConfig.baseUrl}" placeholder="Base URL，例如 https://api.openai.com/v1" />
    <input class="input" id="api-model" value="${state.apiConfig.model}" placeholder="模型名称，例如 gpt-4o-mini" />
    <input class="input" id="api-input" type="password" value="${state.apiConfig.apiKey}" placeholder="sk-..." />
    <div class="toolbar">
      <button class="primary-button" id="save-api" value="default">保存</button>
      <button class="secondary-button" id="clear-api" value="default">删除</button>
    </div>
  `;
  modal.showModal();
  document.querySelector("#save-api").addEventListener("click", (event) => {
    event.preventDefault();
    state.apiConfig = {
      provider: document.querySelector("#api-provider").value.trim() || "OpenAI Compatible",
      baseUrl: document.querySelector("#api-base-url").value.trim() || "https://api.openai.com/v1",
      model: document.querySelector("#api-model").value.trim() || "gpt-4o-mini",
      apiKey: document.querySelector("#api-input").value.trim(),
    };
    saveState();
    syncUi();
    modal.close();
  });
  document.querySelector("#clear-api").addEventListener("click", (event) => {
    event.preventDefault();
    state.apiConfig.apiKey = "";
    saveState();
    syncUi();
    modal.close();
  });
}

function openSubscribeModal(message = "约 10 元 / 月，订阅后继续使用平台学习服务。AI 调用仍使用你自己的 API Key。") {
  modalBody.innerHTML = `
    <h3>月卡订阅</h3>
    <p>${message}</p>
    <button class="primary-button" id="activate-sub" value="default">模拟开通月卡</button>
  `;
  modal.showModal();
  document.querySelector("#activate-sub").addEventListener("click", (event) => {
    event.preventDefault();
    state.subscribed = true;
    saveState();
    syncUi();
    modal.close();
  });
}

document.querySelectorAll("[data-exam]").forEach((button) => {
  button.addEventListener("click", () => {
    state.exam = button.dataset.exam;
    saveState();
    syncUi();
  });
});

document.querySelectorAll("[data-module]").forEach((button) => {
  button.addEventListener("click", () => openModule(button.dataset.module));
});

document.querySelector("#back-home").addEventListener("click", () => showScreen("home"));
document.querySelector("#open-profile").addEventListener("click", () => showScreen("profile"));
document.querySelector("#profile-back").addEventListener("click", () => showScreen("home"));
document.querySelector("#open-subscribe").addEventListener("click", openSubscribeModal);
document.querySelector("#setup-api").addEventListener("click", () => openApiModal());
document.querySelector("#setup-history").addEventListener("click", openHistoryModal);
document.querySelector("#setting-api").addEventListener("click", () => openApiModal());
document.querySelector("#setting-member").addEventListener("click", openSubscribeModal);
document.querySelector("#setting-trial").addEventListener("click", openSubscribeModal);
document.querySelector("#setting-history").addEventListener("click", openHistoryModal);
document.querySelector("#setting-exam").addEventListener("click", () => {
  state.exam = state.exam === "cet4" ? "cet6" : "cet4";
  saveState();
  syncUi();
});
document.querySelector("#ask-ai").addEventListener("click", () => openModule("assistant"));

syncUi();

if (!localStorage.getItem("cet_onboarded")) {
  openOnboardingModal();
}
