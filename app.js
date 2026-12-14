/* ==========================================================================
   app.js // 核心状态管理、红笔改稿比对、双引擎听力播控、AI 容错、SM-2 与跨端同步
   ========================================================================== */
(function () {
  var STATE_KEY = "cet_atelier_app_state_v1";
  var SYNC_PREFIX = "CET_FOLIO_V1::";

  /* ---------- 日期工具 ---------- */
  function formatDateKey(dateObj) {
    var y = dateObj.getFullYear();
    var m = String(dateObj.getMonth() + 1).padStart(2, "0");
    var d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function dotDate(dateKey) {
    return String(dateKey || "").replace(/-/g, ".");
  }

  function getTodayKey() {
    return formatDateKey(new Date());
  }

  function nowTimeLabel() {
    var d = new Date();
    return (
      dotDate(formatDateKey(d)) +
      " " +
      String(d.getHours()).padStart(2, "0") +
      ":" +
      String(d.getMinutes()).padStart(2, "0")
    );
  }

  /* ---------- 初始默认生词（我的生词本开箱示例，含双音标、语境释义与助记） ---------- */
  function createInitialVocab() {
    var now = Date.now();
    return [
      {
        id: "v-init-1",
        en: "resilience",
        uk: "/rɪˈzɪliəns/",
        us: "/rɪˈzɪliəns/",
        phonetic: "/rɪˈzɪliəns/",
        pos: "n.",
        zh: "韧性，恢复力，适应力",
        contextMeaning: "语境释义：在竹文化译文中指寒冬中“坚韧不屈”的品格。",
        mnemonic: "助记：re(回) + sili(跳，同弹跳) + ence -> 压弯后能弹回来的力量 -> 韧性",
        example: "Bamboo is admired as a symbol of modesty and resilience.",
        exampleZh: "竹子被赞誉为谦逊与坚韧的象征。",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-2",
        en: "sustainable",
        uk: "/səˈsteɪnəbl/",
        us: "/səˈsteɪnəbl/",
        phonetic: "/səˈsteɪnəbl/",
        pos: "adj.",
        zh: "可持续的，能维持的",
        contextMeaning: "语境释义：指环保低耗、不透支生态资源的长期发展方式。",
        mnemonic: "助记：sus(在下面) + tain(握住/支撑) + able -> 底下一直撑得住 -> 可持续的",
        example: "Green architecture seeks a sustainable balance between comfort and low energy use.",
        exampleZh: "绿色建筑追求居住舒适度与低能耗之间的可持续平衡。",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-3",
        en: "ingenuity",
        uk: "/ˌɪndʒəˈnjuːəti/",
        us: "/ˌɪndʒəˈnuːəti/",
        phonetic: "/ˌɪndʒəˈnuːəti/",
        pos: "n.",
        zh: "独创性，巧思，心灵手巧",
        contextMeaning: "语境释义：指造园工匠在有限空间叠山理水的“独特巧思”。",
        mnemonic: "助记：与 genius(天才) 同源 -> 天才般的精巧构思 -> 巧思，独创性",
        example: "Suzhou gardens showcase the distinctive ingenuity of Eastern aesthetics.",
        exampleZh: "苏州园林展示了东方审美的独特巧思。",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-4",
        en: "biodiversity",
        uk: "/ˌbaɪəʊdaɪˈvɜːsəti/",
        us: "/ˌbaɪoʊdaɪˈvɜːrsəti/",
        phonetic: "/ˌbaɪoʊdaɪˈvɜːrsəti/",
        pos: "n.",
        zh: "生物多样性",
        contextMeaning: "语境释义：指高原湿地或近海生态系统中丰富的动植物种类。",
        mnemonic: "助记：bio(生命/生物) + diversity(多样性) -> 生物多样性",
        example: "Restoring plateau wetlands is vital for protecting regional biodiversity.",
        exampleZh: "修复高原湿地对保护区域生物多样性至关重要。",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      }
    ];
  }

  function getDefaultState() {
    return {
      level: "CET-4",
      activeTab: "translate",
      trMode: "translate", // 'translate' | 'writing'
      selectedTrId: "cet4-tr-01",
      selectedWrId: "cet4-wr-01",
      showTrHints: false,
      selectedLsId: "cet4-ls-01",
      lsMode: "practice", // 'practice' | 'exam'
      ttsAccent: "en-US", // 'en-US' | 'en-GB'
      selectedVocabBook: "core", // 'core' | 'reading_synonym' | 'listening_scene' | 'user_notebook'
      vocabStatusMap: {}, // { [wordLower]: 'known' | 'fuzzy' | 'review' }
      customBookWords: [], // 外部导入的自定义词包词条
      apiConfig: {
        baseUrl: "https://api.siliconflow.cn/v1",
        apiKey: "",
        model: "Qwen/Qwen2.5-7B-Instruct"
      },
      customTranslations: [],
      customWritings: [],
      customListenings: [],
      liveDrafts: {},
      trRecords: {},
      lsRecords: {},
      vocabList: createInitialVocab(),
      mistakes: {
        translations: [],
        listenings: []
      },
      dailyActivity: {}
    };
  }

  var state = loadAppState();

  function loadAppState() {
    var def = getDefaultState();
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return def;
      var loadedApi = Object.assign({}, def.apiConfig, parsed.apiConfig || {});
      if (
        !loadedApi.apiKey &&
        ((loadedApi.baseUrl === "https://api.deepseek.com/v1" && loadedApi.model === "deepseek-chat") ||
          (loadedApi.baseUrl === "https://open.bigmodel.cn/api/paas/v4" && loadedApi.model === "glm-4.7-flash"))
      ) {
        loadedApi.baseUrl = def.apiConfig.baseUrl;
        loadedApi.model = def.apiConfig.model;
      }
      return {
        level: parsed.level === "CET-6" ? "CET-6" : "CET-4",
        activeTab: parsed.activeTab || "translate",
        trMode: parsed.trMode === "writing" ? "writing" : "translate",
        selectedTrId: parsed.selectedTrId || "cet4-tr-01",
        selectedWrId: parsed.selectedWrId || "cet4-wr-01",
        showTrHints: Boolean(parsed.showTrHints),
        selectedLsId: parsed.selectedLsId || "cet4-ls-01",
        lsMode: parsed.lsMode === "exam" ? "exam" : "practice",
        ttsAccent: parsed.ttsAccent === "en-GB" ? "en-GB" : "en-US",
        selectedVocabBook: window.CET_DICT && window.CET_DICT.normalizeBookId
          ? window.CET_DICT.normalizeBookId(parsed.selectedVocabBook || "core")
          : parsed.selectedVocabBook || "core",
        vocabStatusMap:
          parsed.vocabStatusMap && typeof parsed.vocabStatusMap === "object"
            ? parsed.vocabStatusMap
            : {},
        customBookWords: Array.isArray(parsed.customBookWords) ? parsed.customBookWords : [],
        apiConfig: loadedApi,
        customTranslations: Array.isArray(parsed.customTranslations) ? parsed.customTranslations : [],
        customWritings: Array.isArray(parsed.customWritings) ? parsed.customWritings : [],
        customListenings: Array.isArray(parsed.customListenings) ? parsed.customListenings : [],
        liveDrafts: parsed.liveDrafts || {},
        trRecords: parsed.trRecords || {},
        lsRecords: parsed.lsRecords || {},
        vocabList: Array.isArray(parsed.vocabList) ? parsed.vocabList : def.vocabList,
        mistakes: {
          translations:
            parsed.mistakes && Array.isArray(parsed.mistakes.translations)
              ? parsed.mistakes.translations
              : [],
          listenings:
            parsed.mistakes && Array.isArray(parsed.mistakes.listenings)
              ? parsed.mistakes.listenings
              : []
        },
        dailyActivity: parsed.dailyActivity || {}
      };
    } catch (e) {
      return def;
    }
  }

  function saveAppState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function ensureTodayActivity() {
    var key = getTodayKey();
    if (!state.dailyActivity[key]) {
      state.dailyActivity[key] = {
        trCount: 0,
        lsCount: 0,
        vocabReviewed: 0,
        stamped: false,
        note: "",
        stampedAt: ""
      };
    }
    return state.dailyActivity[key];
  }

  /* ---------- 轻提示纸条（支持 3 秒撤销按钮） ---------- */
  var toastTimer = null;
  var pendingUndoFn = null;
  function showToast(msg, undoOpts) {
    var el = document.getElementById("paperToast");
    if (!el) return;
    pendingUndoFn = null;
    if (undoOpts && typeof undoOpts.onUndo === "function") {
      pendingUndoFn = undoOpts.onUndo;
      el.innerHTML =
        "<span>" +
        esc(msg) +
        '</span><button type="button" class="toast-undo-btn" id="btnToastUndo">' +
        esc(undoOpts.label || "撤销") +
        "</button>";
      var undoBtn = document.getElementById("btnToastUndo");
      if (undoBtn) {
        undoBtn.addEventListener("click", function () {
          var fn = pendingUndoFn;
          pendingUndoFn = null;
          el.classList.add("hidden");
          if (toastTimer) window.clearTimeout(toastTimer);
          if (fn) fn();
        });
      }
    } else {
      el.textContent = msg;
    }
    el.classList.remove("hidden");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      function () {
        pendingUndoFn = null;
        el.classList.add("hidden");
      },
      undoOpts && undoOpts.durationMs ? undoOpts.durationMs : undoOpts ? 3000 : 2600
    );
  }

  var esc = window.CET_DICT.escapeHtml;
  var wrapWords = window.CET_DICT.wrapEnglishWords;

  /* ---------- 原生语音朗读工具 (TTSHelper：支持美音/英音切换 + 长对话男女音色智能分配) ---------- */
  var SPEAKER_SVG =
    '<svg class="speaker-svg" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path d="M2 6h3l4-3v10L5 10H2z"></path>' +
    '<path d="M11.3 5.3a4.2 4.2 0 0 1 0 5.4"></path>' +
    '<path d="M13.3 3.5a6.8 6.8 0 0 1 0 9"></path>' +
    "</svg>";

  var TTSHelper = {
    voices: [],

    init: function () {
      var self = this;
      if (!("speechSynthesis" in window)) return;
      function loadVoices() {
        try {
          self.voices = window.speechSynthesis.getVoices() || [];
        } catch (e) {}
      }
      loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    },

    getVoicesList: function () {
      if (!("speechSynthesis" in window)) return [];
      if (!this.voices || !this.voices.length) {
        try {
          this.voices = window.speechSynthesis.getVoices() || [];
        } catch (e) {}
      }
      return this.voices || [];
    },

    // 根据口音 (en-US / en-GB) 与说话人性别 ('female' | 'male' | '') 选择最佳语音与音高
    resolveVoiceAndPitch: function (accent, gender) {
      var targetLang = accent === "en-GB" ? "en-GB" : "en-US";
      var all = this.getVoicesList();
      var enVoices = [];
      var accentVoices = [];

      for (var i = 0; i < all.length; i++) {
        var v = all[i];
        var lang = String(v.lang || "");
        if (/^en(-|_|$)/i.test(lang)) {
          enVoices.push(v);
          if (lang.toLowerCase().replace("_", "-").indexOf(targetLang.toLowerCase()) === 0) {
            accentVoices.push(v);
          }
        }
      }

      var pool = accentVoices.length ? accentVoices : enVoices;
      var femaleRe = /female|zira|aria|jenny|samantha|victoria|karen|moira|hazel|susan|libby|sonia|michelle|ava|emma/i;
      var maleRe = /\bmale\b|david|mark|guy|daniel|alex|fred|george|ryan|james|oliver|christopher|eric|steffan/i;

      var chosen = pool[0] || null;
      var pitch = 1.0;

      if (gender === "female") {
        var fHit = null;
        for (var f = 0; f < pool.length; f++) {
          if (femaleRe.test(pool[f].name)) {
            fHit = pool[f];
            break;
          }
        }
        if (!fHit) {
          for (var f2 = 0; f2 < enVoices.length; f2++) {
            if (femaleRe.test(enVoices[f2].name)) {
              fHit = enVoices[f2];
              break;
            }
          }
        }
        chosen = fHit || pool[0] || null;
        pitch = fHit ? 1.04 : 1.15;
      } else if (gender === "male") {
        var mHit = null;
        for (var m = 0; m < pool.length; m++) {
          if (maleRe.test(pool[m].name) && !/female/i.test(pool[m].name)) {
            mHit = pool[m];
            break;
          }
        }
        if (!mHit) {
          for (var m2 = 0; m2 < enVoices.length; m2++) {
            if (maleRe.test(enVoices[m2].name) && !/female/i.test(enVoices[m2].name)) {
              mHit = enVoices[m2];
              break;
            }
          }
        }
        // 若未按名称匹配到男声且池中有 >= 2 个声音，取第二个以与女声区分
        if (!mHit && pool.length >= 2) {
          mHit = pool[1];
        }
        chosen = mHit || pool[0] || null;
        pitch = mHit ? 0.94 : 0.84;
      }

      return {
        voice: chosen,
        lang: chosen && chosen.lang ? chosen.lang : targetLang,
        pitch: pitch
      };
    },

    speak: function (text, opts) {
      if (!text || !("speechSynthesis" in window)) return;
      opts = opts || {};
      try {
        if (ListenEngine.isPlaying && !opts.fromListening) {
          ListenEngine.pause();
        }
        window.speechSynthesis.cancel();
        var accent = opts.accent || state.ttsAccent || "en-US";
        var picked = this.resolveVoiceAndPitch(accent, opts.gender || "");
        var utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = picked.lang;
        if (picked.voice) utter.voice = picked.voice;
        utter.rate = opts.rate || 0.96;
        utter.pitch = opts.pitch || picked.pitch || 1.0;
        if (typeof opts.onend === "function") utter.onend = opts.onend;
        if (typeof opts.onerror === "function") utter.onerror = opts.onerror;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  };

  function speakEnglishText(text, rate) {
    TTSHelper.speak(text, {
      accent: state.ttsAccent,
      rate: rate || 0.96
    });
  }

  /* ==========================================================================
     全局导航与四六级轨制切换
     ========================================================================== */
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveAppState();

    // 切离听力页时自动暂停播音
    if (tabName !== "listen" && ListenEngine.isPlaying) {
      ListenEngine.pause();
    }

    var panes = document.querySelectorAll(".module-pane");
    for (var i = 0; i < panes.length; i++) {
      panes[i].classList.toggle("active", panes[i].id === "pane-" + tabName);
    }

    var topTabs = document.querySelectorAll("#desktopNav .nav-tab");
    for (var j = 0; j < topTabs.length; j++) {
      topTabs[j].classList.toggle("active", topTabs[j].getAttribute("data-tab") === tabName);
    }

    var mobTabs = document.querySelectorAll("#mobileNav .mob-tab");
    for (var k = 0; k < mobTabs.length; k++) {
      mobTabs[k].classList.toggle("active", mobTabs[k].getAttribute("data-tab") === tabName);
    }

    if (tabName === "vocab") {
      renderVocabModule();
    } else if (tabName === "mistake") {
      renderMistakeModule();
    } else if (tabName === "checkin") {
      renderCheckinModule();
    }
  }

  function switchLevel(newLevel) {
    if (newLevel !== "CET-4" && newLevel !== "CET-6") return;
    if (ListenEngine.isPlaying) {
      ListenEngine.stop();
    }
    state.level = newLevel;

    var trList = getTranslationsForLevel(newLevel);
    if (trList.length && !findTranslationById(state.selectedTrId, newLevel)) {
      state.selectedTrId = trList[0].id;
    }

    var wrList = getWritingsForLevel(newLevel);
    if (wrList.length && !findWritingById(state.selectedWrId, newLevel)) {
      state.selectedWrId = wrList[0].id;
    }

    var lsList = getListeningsForLevel(newLevel);
    if (lsList.length && !findListeningById(state.selectedLsId, newLevel)) {
      state.selectedLsId = lsList[0].id;
    }

    saveAppState();
    syncLevelButtons();
    renderTranslateModule();
    renderListenModule();
    renderVocabModule(false);
    showToast("已切换至 " + newLevel + " 题库与分类词库");
  }

  function syncLevelButtons() {
    var btns = document.querySelectorAll(".level-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-level") === state.level);
    }
  }

  /* ==========================================================================
     OpenAI 兼容接口调用、输入净化、本地代理转发与 JSON 强容错解析器
     ========================================================================== */
  function sanitizeBaseUrl(raw) {
    var s = String(raw || "")
      .trim()
      .replace(/[\s\u200B-\u200D\uFEFF\u3000"']+/g, "");
    if (!s) return "https://api.siliconflow.cn/v1";
    if (!/^https?:\/\//i.test(s)) {
      s = "https://" + s;
    }
    return s.replace(/\/+$/, "");
  }

  function sanitizeApiKey(raw) {
    return String(raw || "")
      .trim()
      .replace(/^Bearer\s+/i, "")
      .replace(/[\s\u200B-\u200D\uFEFF\u3000"']+/g, "");
  }

  function sanitizeModelName(raw) {
    var m = String(raw || "")
      .trim()
      .replace(/[\r\n\t\u200B-\u200D\uFEFF]+/g, "");
    return m || "glm-4.7-flash";
  }

  function hasApiKey() {
    return Boolean(state.apiConfig && sanitizeApiKey(state.apiConfig.apiKey));
  }

  function buildChatEndpoint(baseUrl) {
    var clean = sanitizeBaseUrl(baseUrl)
      .replace(/\/chat\/completions\/?$/i, "")
      .replace(/\/+$/, "");
    return clean + "/chat/completions";
  }

  function formatApiDiagnosticError(err, fallbackEndpoint) {
    var errType = (err && (err.errorType || err.name)) || "FetchError";
    var status =
      err && err.status !== undefined && err.status !== null
        ? String(err.status)
        : "0 (无响应/跨域或网络中断)";
    var ep = (err && err.endpoint) || fallbackEndpoint || "未知地址";
    var channel = err && err.viaProxy ? "本地代理转发" : "浏览器直连";
    var msg = (err && err.detailMessage) || (err && err.message) || "请求失败";

    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      if (window.location.protocol === "file:") {
        msg =
          "Failed to fetch（当前为 file:/// 本地文件直开，浏览器拦截了跨域请求；请部署上线或通过本地服务访问）";
      } else {
        msg =
          "Failed to fetch（目标接口存在浏览器 CORS 跨域限制或网络不可达；建议选用支持直连的智谱/硅基流动/DeepSeek 接口，或配合 server.js/server.py 代理运行）";
      }
    }

    return (
      "[" +
      errType +
      " | 状态码: " +
      status +
      " | " +
      channel +
      "] " +
      msg +
      " (URL: " +
      ep +
      ")"
    );
  }

  async function sendOpenAiChatRequest(options) {
    var endpoint = buildChatEndpoint(options.baseUrl);
    var cleanKey = sanitizeApiKey(options.apiKey);
    var cleanModel = sanitizeModelName(options.model);
    var timeoutMs = options.timeoutMs || 45000;

    if (!cleanKey) {
      var emptyErr = new Error("尚未填写 API Key");
      emptyErr.errorType = "ValidationError";
      emptyErr.status = "LOCAL";
      emptyErr.endpoint = endpoint;
      throw emptyErr;
    }

    if (!/^[\x21-\x7E]+$/.test(cleanKey)) {
      var charErr = new Error("API Key 包含非英文字符或全角符号，请重新复制纯英文密钥");
      charErr.errorType = "InvalidHeaderError";
      charErr.status = "LOCAL";
      charErr.endpoint = endpoint;
      throw charErr;
    }

    var reqPayload = Object.assign({}, options.payload, { model: cleanModel });
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, timeoutMs)
      : null;

    var usedProxy = false;
    var isHttpOrigin =
      window.location.protocol === "http:" || window.location.protocol === "https:";
    var isLocalHost =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

    async function parseResponseOrThrow(resp, viaProxyFlag) {
      var textBody = "";
      try {
        textBody = await resp.text();
      } catch (e) {}

      var jsonBody = null;
      if (textBody) {
        try {
          jsonBody = JSON.parse(textBody);
        } catch (e2) {}
      }

      if (!resp.ok) {
        var detail =
          (jsonBody &&
            ((jsonBody.error && (jsonBody.error.message || jsonBody.error.code)) ||
              jsonBody.proxy_message ||
              jsonBody.msg ||
              jsonBody.message)) ||
          (textBody ? textBody.slice(0, 160) : "无返回内容");
        var httpErr = new Error(detail);
        httpErr.errorType =
          jsonBody && jsonBody.proxy_error_type ? jsonBody.proxy_error_type : "HTTPError";
        httpErr.status = resp.status;
        httpErr.endpoint = endpoint;
        httpErr.viaProxy = viaProxyFlag;
        httpErr.detailMessage = detail;
        throw httpErr;
      }

      if (!jsonBody) {
        var parseErr = new Error("接口返回了非 JSON 响应: " + textBody.slice(0, 100));
        parseErr.errorType = "InvalidJSONResponse";
        parseErr.status = resp.status;
        parseErr.endpoint = endpoint;
        parseErr.viaProxy = viaProxyFlag;
        throw parseErr;
      }
      return jsonBody;
    }

    try {
      // 在 localhost 本地服务下优先走同源 /api/proxy 服务端转发，彻底绕过浏览器 CORS 预检拦截
      if (isHttpOrigin && isLocalHost) {
        try {
          var proxyResp = await fetch("/api/proxy", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              targetUrl: endpoint,
              apiKey: cleanKey,
              payload: reqPayload
            }),
            signal: controller ? controller.signal : undefined
          });

          // 若当前静态服务器支持 /api/proxy（带 X-CET-Proxy 响应头，或状态码非 404/405），直接解析结果
          if (
            proxyResp.headers.get("X-CET-Proxy") === "1" ||
            (proxyResp.status !== 404 && proxyResp.status !== 405)
          ) {
            usedProxy = true;
            return await parseResponseOrThrow(proxyResp, true);
          }
        } catch (proxyErr) {
          if (usedProxy || (proxyErr && proxyErr.status)) {
            throw proxyErr;
          }
          // 若 /api/proxy 自身不可用则降级尝试浏览器直连
        }
      }

      // 浏览器直连模式（适用于线上静态托管及支持 CORS 的接口）
      try {
        var directResp = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + cleanKey
          },
          body: JSON.stringify(reqPayload),
          signal: controller ? controller.signal : undefined
        });
        return await parseResponseOrThrow(directResp, false);
      } catch (directErr) {
        // 若部署在远端自带 server.js / server.py 的域名（非 localhost）且直连受阻，尝试同源 /api/proxy 兜底
        if (isHttpOrigin && !isLocalHost && !(directErr && directErr.status)) {
          try {
            var remoteProxyResp = await fetch("/api/proxy", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                targetUrl: endpoint,
                apiKey: cleanKey,
                payload: reqPayload
              }),
              signal: controller ? controller.signal : undefined
            });
            if (
              remoteProxyResp.headers.get("X-CET-Proxy") === "1" ||
              (remoteProxyResp.status !== 404 && remoteProxyResp.status !== 405)
            ) {
              usedProxy = true;
              return await parseResponseOrThrow(remoteProxyResp, true);
            }
          } catch (ignoreProxyErr) {}
        }
        throw directErr;
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        err.errorType = "TimeoutError";
        err.status = "TIMEOUT";
        err.detailMessage = "请求超时（" + Math.round(timeoutMs / 1000) + "s），请检查网络或接口地址";
      }
      if (err) {
        err.endpoint = err.endpoint || endpoint;
        err.viaProxy = Boolean(err.viaProxy || usedProxy);
      }
      console.error("[CET-ATELIER API 请求异常诊断]", {
        errorType: (err && (err.errorType || err.name)) || "UnknownError",
        statusCode: err && err.status !== undefined ? err.status : 0,
        requestUrl: endpoint,
        viaLocalProxy: Boolean(err && err.viaProxy),
        message: err && err.message,
        rawError: err
      });
      throw err;
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  function extractJsonObject(rawText) {
    if (!rawText) throw new Error("模型返回内容为空");
    var cleaned = String(rawText)
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .trim();

    // 去除 ```json ... ``` 包裹
    var fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch && fenceMatch[1]) {
      cleaned = fenceMatch[1].trim();
    }

    try {
      return JSON.parse(cleaned);
    } catch (e1) {
      var firstBrace = cleaned.indexOf("{");
      var lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        var sub = cleaned.slice(firstBrace, lastBrace + 1);
        return JSON.parse(sub);
      }
      throw new Error("未能从模型输出中解析出标准 JSON");
    }
  }

  async function callOpenAiJson(systemPrompt, userPrompt) {
    if (!hasApiKey()) {
      throw new Error("尚未配置 API Key");
    }
    var endpoint = buildChatEndpoint(state.apiConfig.baseUrl);
    var data;
    try {
      data = await sendOpenAiChatRequest({
        baseUrl: state.apiConfig.baseUrl,
        apiKey: state.apiConfig.apiKey,
        model: state.apiConfig.model,
        timeoutMs: 55000,
        payload: {
          temperature: 0.3,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ]
        }
      });
    } catch (err) {
      throw new Error(formatApiDiagnosticError(err, endpoint));
    }

    var content =
      data &&
      data.choices &&
      data.choices[0] &&
      data.choices[0].message &&
      data.choices[0].message.content
        ? data.choices[0].message.content
        : "";

    return {
      rawText: content,
      parsed: extractJsonObject(content)
    };
  }

  /* ==========================================================================
     模块 01 // 翻译精练 + 编辑红笔改稿风 + AI 出题
     ========================================================================== */
  function isWritingMode() {
    return state.trMode === "writing";
  }

  function getAllTranslations() {
    return window.CET_DATA.translations.concat(state.customTranslations || []);
  }

  function getTranslationsForLevel(lvl) {
    var all = getAllTranslations();
    var res = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].level === lvl) res.push(all[i]);
    }
    return res;
  }

  function findTranslationById(id, lvl) {
    var all = lvl ? getTranslationsForLevel(lvl) : getAllTranslations();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function getAllWritings() {
    return (window.CET_DATA.writings || []).concat(state.customWritings || []);
  }

  function getWritingsForLevel(lvl) {
    var all = getAllWritings();
    var res = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].level === lvl) res.push(all[i]);
    }
    return res;
  }

  function findWritingById(id, lvl) {
    var all = lvl ? getWritingsForLevel(lvl) : getAllWritings();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function getActiveTrList(lvl) {
    return isWritingMode() ? getWritingsForLevel(lvl) : getTranslationsForLevel(lvl);
  }

  function getCurrentTrItem() {
    return isWritingMode()
      ? findWritingById(state.selectedWrId, state.level)
      : findTranslationById(state.selectedTrId, state.level);
  }

  function setCurrentTrId(id) {
    if (isWritingMode()) state.selectedWrId = id;
    else state.selectedTrId = id;
  }

  function updateTrWordCountDisplay(text) {
    var el = document.getElementById("trWordCount");
    if (!el) return;
    var cnt = countEnglishWords(text);
    if (isWritingMode()) {
      var minW = state.level === "CET-6" ? 150 : 120;
      var maxW = state.level === "CET-6" ? 200 : 180;
      el.textContent = cnt + " WORDS · 考纲 " + minW + "-" + maxW;
      el.classList.toggle("word-count-in-range", cnt >= minW && cnt <= maxW);
    } else {
      el.textContent = cnt + " WORDS";
      el.classList.remove("word-count-in-range");
    }
  }

  function countEnglishWords(str) {
    var m = String(str || "").trim().match(/[A-Za-z0-9'-]+/g);
    return m ? m.length : 0;
  }

  /* 核心算法：词级 LCS 红笔改稿比对（直接在用户草稿上画铁锈红 <del> 与行内 <ins>） */
  function tokenizeForDiff(sentence) {
    var tokens = String(sentence || "").trim().match(/[A-Za-z0-9'-]+|[.,!?;:"()]+/g);
    return tokens || [];
  }

  function formatDiffTokens(tokens, wrapLookup) {
    var out = "";
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var isPunct = /^[.,!?;:")]+$/.test(tok);
      if (i > 0 && !isPunct && out.slice(-1) !== "(") {
        out += " ";
      }
      out += wrapLookup && /^[A-Za-z]{2,}/.test(tok) ? wrapWords(tok) : esc(tok);
    }
    return out;
  }

  function buildInlineRedPenHtml(userSent, correctedSent, isGood) {
    var uStr = String(userSent || "").trim();
    var cStr = String(correctedSent || "").trim();

    if (!uStr) {
      return '<ins class="redpen-ins">' + wrapWords(cStr) + "</ins>";
    }
    if (isGood || !cStr || uStr.toLowerCase() === cStr.toLowerCase()) {
      return '<span class="good-under lookup-zone">' + wrapWords(uStr) + "</span>";
    }

    var uToks = tokenizeForDiff(uStr);
    var cToks = tokenizeForDiff(cStr);
    var m = uToks.length;
    var n = cToks.length;

    // 构建 LCS 动态规划矩阵
    var dp = [];
    for (var i = 0; i <= m; i++) {
      dp[i] = new Array(n + 1).fill(0);
    }
    for (var r = m - 1; r >= 0; r--) {
      for (var c = n - 1; c >= 0; c--) {
        if (uToks[r].toLowerCase() === cToks[c].toLowerCase()) {
          dp[r][c] = 1 + dp[r + 1][c + 1];
        } else {
          dp[r][c] = Math.max(dp[r + 1][c], dp[r][c + 1]);
        }
      }
    }

    var commonLen = dp[0][0];
    var ratio = commonLen / Math.max(m, n, 1);

    // 若整句句式彻底重组（重合度 < 28%），整句画删除线后紧跟红笔改写句
    if (ratio < 0.28) {
      return (
        '<del class="redpen-del">' +
        esc(uStr) +
        '</del> <ins class="redpen-ins">' +
        wrapWords(cStr) +
        "</ins>"
      );
    }

    // 词级精细回溯：合并连续删除与连续插入片段
    var ops = [];
    var ui = 0;
    var ci = 0;
    while (ui < m && ci < n) {
      if (uToks[ui].toLowerCase() === cToks[ci].toLowerCase()) {
        ops.push({ type: "eq", tok: cToks[ci] });
        ui++;
        ci++;
      } else if (dp[ui + 1][ci] >= dp[ui][ci + 1]) {
        ops.push({ type: "del", tok: uToks[ui] });
        ui++;
      } else {
        ops.push({ type: "ins", tok: cToks[ci] });
        ci++;
      }
    }
    while (ui < m) {
      ops.push({ type: "del", tok: uToks[ui++] });
    }
    while (ci < n) {
      ops.push({ type: "ins", tok: cToks[ci++] });
    }

    // 聚合相邻同类型 token，渲染成干净的编辑红笔手稿
    var grouped = [];
    for (var k = 0; k < ops.length; k++) {
      var last = grouped[grouped.length - 1];
      if (last && last.type === ops[k].type) {
        last.toks.push(ops[k].tok);
      } else {
        grouped.push({ type: ops[k].type, toks: [ops[k].tok] });
      }
    }

    var htmlParts = [];
    for (var g = 0; g < grouped.length; g++) {
      var seg = grouped[g];
      if (seg.type === "eq") {
        htmlParts.push(formatDiffTokens(seg.toks, true));
      } else if (seg.type === "del") {
        htmlParts.push('<del class="redpen-del">' + formatDiffTokens(seg.toks, false) + "</del>");
      } else if (seg.type === "ins") {
        htmlParts.push('<ins class="redpen-ins">' + formatDiffTokens(seg.toks, true) + "</ins>");
      }
    }
    return htmlParts.join(" ");
  }

  function renderTranslateModule() {
    var writingMode = isWritingMode();
    var btnModeTr = document.getElementById("btnTrModeTranslate");
    var btnModeWr = document.getElementById("btnTrModeWriting");
    var modeSub = document.getElementById("trModeSubtitle");
    if (btnModeTr) btnModeTr.classList.toggle("active", !writingMode);
    if (btnModeWr) btnModeWr.classList.toggle("active", writingMode);
    if (modeSub) {
      modeSub.textContent = writingMode
        ? "ESSAY WRITING // 四六级命题写作（议论文 · 书信 · 图表题） · 考纲字数实时监测"
        : "PARAGRAPH TRANSLATION // 汉译英段落精练 · 支持红笔批改与范文积累";
    }

    var list = getActiveTrList(state.level);
    if (!list.length) return;

    var current = getCurrentTrItem();
    if (!current) {
      current = list[0];
      setCurrentTrId(current.id);
    }

    // 1. 渲染左侧题目目录与状态
    var listEl = document.getElementById("trQuestionList");
    var doneCount = 0;
    var itemsHtml = [];
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      var rec = state.trRecords[q.id];
      var isDone = Boolean(rec && rec.review);
      if (isDone) doneCount++;
      var noLabel = q.no || String(i + 1).padStart(2, "0");
      var statusText = isDone ? "已练 · " + rec.review.score + "分" : q.genre ? q.genre : "未做";
      itemsHtml.push(
        '<button type="button" class="q-index-item ' +
          (q.id === current.id ? "active" : "") +
          '" data-tr-id="' +
          esc(q.id) +
          '">' +
          '<span class="q-idx-left">' +
          '<span class="q-idx-no">' +
          esc(noLabel) +
          "</span>" +
          '<span class="q-idx-title">' +
          esc(q.title) +
          "</span>" +
          "</span>" +
          '<span class="q-idx-status ' +
          (isDone ? "done" : "") +
          '">' +
          esc(statusText) +
          "</span>" +
          "</button>"
      );
    }
    listEl.innerHTML = itemsHtml.join("");
    document.getElementById("trProgressSummary").textContent =
      doneCount + " / " + list.length + " 已练";

    // 2. 渲染右侧破格衬线题号、标题、原文与关键词提示开关
    var idxInLevel = list.indexOf(current);
    var displayNo = current.no || String(idxInLevel + 1).padStart(2, "0");
    document.getElementById("trCurrentNo").textContent = "No. " + displayNo;
    document.getElementById("trCurrentMeta").textContent =
      current.level + " // " + (current.source || (writingMode ? "命题写作" : "自定义练习"));
    document.getElementById("trCurrentTitle").textContent = current.title;
    document.getElementById("trCurrentChinese").textContent = current.chinese;

    var wrDirEl = document.getElementById("trWritingDirections");
    if (wrDirEl) {
      if (writingMode && current.promptEn) {
        wrDirEl.innerHTML = wrapWords(current.promptEn);
        wrDirEl.classList.remove("hidden");
      } else {
        wrDirEl.innerHTML = "";
        wrDirEl.classList.add("hidden");
      }
    }

    var msEyebrow = document.getElementById("trManuscriptEyebrow");
    if (msEyebrow) {
      msEyebrow.textContent = writingMode
        ? "MANUSCRIPT // 英文作文稿（任意英文词双击或点选可秒查）"
        : "MANUSCRIPT // 英文译稿（任意英文词双击或点选可秒查）";
    }

    var delBtn = document.getElementById("btnDeleteCustomTr");
    delBtn.classList.toggle("hidden", !current.custom);

    var hintsToggleBtn = document.getElementById("btnToggleTrHints");
    var hasHints = Boolean(current.hints && current.hints.length);
    if (hintsToggleBtn) {
      hintsToggleBtn.textContent = "关键词提示: " + (state.showTrHints ? "ON" : "OFF");
      hintsToggleBtn.classList.toggle("active", Boolean(state.showTrHints));
      hintsToggleBtn.disabled = !hasHints;
    }

    var hintsEl = document.getElementById("trCurrentHints");
    if (hasHints && state.showTrHints) {
      var hHtml = [];
      for (var h = 0; h < current.hints.length; h++) {
        hHtml.push(
          '<span class="hint-pair">' +
            esc(current.hints[h].zh) +
            " — <strong>" +
            wrapWords(current.hints[h].en) +
            "</strong></span>"
        );
      }
      hintsEl.innerHTML = hHtml.join("");
      hintsEl.classList.remove("hidden");
    } else {
      hintsEl.innerHTML = "";
      hintsEl.classList.add("hidden");
    }

    // 3. 恢复历史译稿或实时草稿
    var record = state.trRecords[current.id];
    var draftVal =
      state.liveDrafts[current.id] !== undefined
        ? state.liveDrafts[current.id]
        : record && record.draft
        ? record.draft
        : "";
    var draftInput = document.getElementById("trDraftInput");
    draftInput.value = draftVal;
    draftInput.placeholder = writingMode
      ? "在此撰写英文作文（建议按三段式展开，电脑端按 Ctrl + Enter 直接提交批改）..."
      : "在此撰写英文译文... 电脑端按 Ctrl + Enter 直接提交批改。";
    updateTrWordCountDisplay(draftVal);

    document.getElementById("trApiStateHint").textContent = hasApiKey()
      ? "API: " + (state.apiConfig.model || "READY")
      : "未填 API Key · 可直接点「预览演示批改效果」";

    // 隐藏上次报错横幅
    document.getElementById("trFaultBanner").classList.add("hidden");

    // 4. 渲染破格衬线分数印记与红笔改稿记录
    renderTranslationReviewView(current, record);
  }

  function renderTranslationReviewView(question, record) {
    var scoreWrap = document.getElementById("trScoreStampWrap");
    var reviewSec = document.getElementById("trReviewSection");

    if (!record || !record.review) {
      scoreWrap.innerHTML = "";
      reviewSec.classList.add("hidden");
      return;
    }

    var rev = record.review;
    var numScore = parseFloat(rev.score) || 0;
    scoreWrap.innerHTML =
      '<div class="score-serif-stamp">' +
      '<span class="score-serif-value ' +
      (numScore >= 12 ? "high" : "") +
      '">' +
      esc(rev.score) +
      " / 15</span>" +
      '<span class="score-serif-caption">' +
      (record.isDemo ? "DEMO EVALUATION" : "CET SCORE") +
      "</span>" +
      "</div>";

    reviewSec.classList.remove("hidden");
    document.getElementById("trReviewTime").textContent =
      (record.isDemo ? "演示批改 // " : "批改存档 // ") + (record.timestamp || "");
    document.getElementById("trOverallComment").textContent = rev.comment || "";

    // 渲染逐句编辑红笔改稿单
    var msEl = document.getElementById("trRedPenManuscript");
    var sents = Array.isArray(rev.sentence_reviews) ? rev.sentence_reviews : [];
    var rowsHtml = [];
    for (var i = 0; i < sents.length; i++) {
      var sr = sents[i];
      var isGood = Boolean(sr.is_good);
      var inlineDiff = buildInlineRedPenHtml(sr.user_translation, sr.corrected, isGood);
      rowsHtml.push(
        '<div class="ms-sentence-row">' +
          '<div class="ms-sent-idx">S' +
          String(i + 1).padStart(2, "0") +
          "</div>" +
          '<div class="ms-draft-flow">' +
          '<div class="ms-zh-origin">' +
          esc(sr.chinese || "") +
          "</div>" +
          '<div class="ms-en-draft">' +
          inlineDiff +
          "</div>" +
          "</div>" +
          '<div class="ms-redpen-margin">' +
          "<div>" +
          '<span class="redpen-tag ' +
          (isGood ? "good" : "") +
          '">' +
          esc(sr.issue_tag || (isGood ? "地道表达" : "建议润色")) +
          "</span>" +
          '<div class="redpen-note-text ' +
          (isGood ? "good" : "") +
          '" style="margin-top:6px;">' +
          esc(sr.explanation || "") +
          "</div>" +
          "</div>" +
          (!isGood && sr.corrected
            ? '<div class="redpen-clean-ref">定稿: ' + wrapWords(sr.corrected) + "</div>"
            : "") +
          '<div><button type="button" class="text-btn btn-add-tr-mistake" data-sidx="' +
          i +
          '">+ 收录错句本</button></div>' +
          "</div>" +
          "</div>"
      );
    }
    msEl.innerHTML = rowsHtml.join("");

    // 高分范文
    document.getElementById("trHighScoreVersion").innerHTML = wrapWords(
      rev.high_score_version || question.reference || ""
    );

    // 核心短语列表
    var kpList = Array.isArray(rev.key_phrases) ? rev.key_phrases : [];
    var kpHtml = [];
    for (var k = 0; k < kpList.length; k++) {
      var kp = kpList[k];
      kpHtml.push(
        '<div class="phrase-item">' +
          "<div>" +
          '<div><span class="phrase-en lookup-zone">' +
          wrapWords(kp.en || "") +
          '</span><span class="phrase-zh">' +
          esc(kp.zh || "") +
          "</span></div>" +
          (kp.example ? '<div class="phrase-ex">' + wrapWords(kp.example) + "</div>" : "") +
          "</div>" +
          '<button type="button" class="ghost-btn small btn-collect-phrase" data-kidx="' +
          k +
          '">+ 收录生词</button>' +
          "</div>"
      );
    }
    document.getElementById("trKeyPhrasesList").innerHTML =
      kpHtml.join("") || '<div class="sidebar-note">暂无提取短语</div>';
  }

  /* 提交 AI 翻译或作文批改（强容错：绝不清空用户稿件） */
  async function handleSubmitTranslation() {
    var current = getCurrentTrItem();
    if (!current) return;
    var writingMode = isWritingMode();

    var draftInput = document.getElementById("trDraftInput");
    var userDraft = draftInput.value.trim();
    if (!userDraft) {
      showToast("请先输入英文译稿，或点击「预览演示批改效果」");
      draftInput.focus();
      return;
    }

    state.liveDrafts[current.id] = userDraft;
    saveAppState();

    var faultBanner = document.getElementById("trFaultBanner");
    var faultMsg = document.getElementById("trFaultMsg");
    var rawFallback = document.getElementById("trRawFallback");
    faultBanner.classList.add("hidden");
    rawFallback.classList.add("hidden");

    if (!hasApiKey()) {
      faultMsg.textContent =
        "当前尚未配置 OpenAI 兼容 API Key（您的译稿已安全保留）。您可以点击右上角「API / 备份」填入接口，或直接点击下方预览红笔演示批改。";
      faultBanner.classList.remove("hidden");
      return;
    }

    var submitBtn = document.getElementById("btnSubmitTr");
    submitBtn.disabled = true;
    submitBtn.textContent = "红笔审阅中...";

    var sysPrompt = writingMode
      ? "你是严谨的中国大学英语" +
        current.level +
        "作文阅卷组组长。请按四六级写作满分 15 分制（审题切题度、结构连贯性、词汇语法丰富度与字数要求）批改考生英文作文，必须且只能返回纯 JSON 对象（不要输出 Markdown 代码块标记），JSON 字段严格如下：\n" +
        "{\n" +
        '  "score": 12.5,\n' +
        '  "comment": "总体评语（评价审题立意、段落衔接与主要扣分项，60字以内）",\n' +
        '  "sentence_reviews": [\n' +
        "    {\n" +
        '      "chinese": "该句所属段落要点（如 首段立论 / 主体论证 / 尾段收束）",\n' +
        '      "user_translation": "考生英文原句（保持原文以便前端画红笔删除线）",\n' +
        '      "is_good": false,\n' +
        '      "issue_tag": "四字诊断标签，如 词汇升级 / 语法修正 / 句式衔接 / 地道表达",\n' +
        '      "explanation": "简明修改原因解析",\n' +
        '      "corrected": "润色后的高分英文句"\n' +
        "    }\n" +
        "  ],\n" +
        '  "high_score_version": "完整连贯的三段式高分参考范文",\n' +
        '  "key_phrases": [\n' +
        '    { "en": "高分写作表达", "zh": "中文释义", "example": "简短英文例句" }\n' +
        "  ]\n" +
        "}"
      : "你是严谨的中国大学英语" +
        current.level +
        "阅卷组组长。请按四六级段落翻译满分 15 分制批改用户译文，必须且只能返回纯 JSON 对象（不要输出 Markdown 代码块标记或额外寒暄），JSON 字段严格如下：\n" +
        "{\n" +
        '  "score": 12.5,\n' +
        '  "comment": "总体评语（指出核心优点与主要扣分项，60字以内）",\n' +
        '  "sentence_reviews": [\n' +
        "    {\n" +
        '      "chinese": "对应中文原句",\n' +
        '      "user_translation": "对应的用户英文原句（保持用户原文以便前端做删除线比对）",\n' +
        '      "is_good": false,\n' +
        '      "issue_tag": "错误类型四字标签，如 主谓一致 / 时态错误 / 搭配不当 / 地道达意",\n' +
        '      "explanation": "简明修改原因解析",\n' +
        '      "corrected": "修改后的地道英文句"\n' +
        "    }\n" +
        "  ],\n" +
        '  "high_score_version": "整段连贯高分参考译文",\n' +
        '  "key_phrases": [\n' +
        '    { "en": "核心英文短语", "zh": "中文释义", "example": "简短英文例句" }\n' +
        "  ]\n" +
        "}";

    var usrPrompt = writingMode
      ? "【考试级别】" +
        current.level +
        " 命题写作\n【作文题目与要求】\n" +
        current.title +
        "\n" +
        current.chinese +
        (current.promptEn ? "\n" + current.promptEn : "") +
        "\n\n【考生英文作文】\n" +
        userDraft
      : "【题目级别】" +
        current.level +
        "\n【中文原文】\n" +
        current.chinese +
        "\n\n【考生英文译稿】\n" +
        userDraft;

    var capturedRaw = "";
    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      capturedRaw = res.rawText;
      var parsed = res.parsed;
      if (!parsed || !Array.isArray(parsed.sentence_reviews)) {
        throw new Error("模型返回的 JSON 缺少 sentence_reviews 数组结构");
      }

      var existedBefore = Boolean(state.trRecords[current.id] && state.trRecords[current.id].review);
      state.trRecords[current.id] = {
        draft: userDraft,
        review: parsed,
        timestamp: nowTimeLabel(),
        isDemo: false
      };
      if (!existedBefore) {
        ensureTodayActivity().trCount += 1;
      }
      saveAppState();
      renderTranslateModule();
      showToast("批改完成 // 得分 " + parsed.score + " / 15");
    } catch (err) {
      // 容错核心：绝不清空用户已写译文，保留现场并提供一键重试与原始文本兜底
      faultMsg.textContent = "批改请求未能完成（已完整保留您的译稿）：" + (err.message || "网络异常");
      if (capturedRaw) {
        rawFallback.textContent = "【模型原始回复兜底渲染】\n" + capturedRaw;
        rawFallback.classList.remove("hidden");
      }
      faultBanner.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "提交批改 [Ctrl+Enter]";
    }
  }

  /* 无 Key 演示批改效果：若用户未写草稿则填入示例草稿演示；若已写草稿则保留并对照参考译文生成红笔演示 */
  function buildCustomDemoReview(question, userDraft) {
    var zhSents = question.chinese
      .split(/(?<=[。！？；])/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    var usrSents = userDraft
      .split(/(?<=[.!?])\s+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    var refText =
      question.reference ||
      "This passage highlights traditional heritage and sustainable modernization in contemporary China.";
    var refSents = refText
      .split(/(?<=[.!?])\s+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);

    var count = Math.max(zhSents.length, 1);
    var reviews = [];
    for (var i = 0; i < count; i++) {
      var u = usrSents[i] || (i === 0 ? userDraft : "");
      var r = refSents[i] || refSents[0] || u;
      var exact = u && r && u.toLowerCase() === r.toLowerCase();
      reviews.push({
        chinese: zhSents[i] || question.chinese,
        user_translation: u || "(此分句未检出独立对应译句)",
        is_good: Boolean(exact),
        issue_tag: exact ? "表达吻合" : "参考范文对照",
        explanation: exact
          ? "与高分参考句完全一致。"
          : "离线演示模式：已将您的译句与内置高分参考句做词级红笔对照（配置 API Key 后可获取针对您语法细节的 AI 深度批注）。",
        corrected: r
      });
    }

    return {
      score: 12.5,
      comment:
        "【离线演示批改】已完整保留您的译稿并按参考范文生成红笔修订对照。填入 API Key 后可获得实时语法诊断与精准判分。",
      sentence_reviews: reviews,
      high_score_version: refText,
      key_phrases: (question.hints || []).map(function (h) {
        return { en: h.en, zh: h.zh, example: "" };
      })
    };
  }

  function handleDemoTranslation() {
    var current = getCurrentTrItem();
    if (!current) return;

    var draftInput = document.getElementById("trDraftInput");
    var typed = draftInput.value.trim();
    var reviewToUse = null;
    var draftToUse = typed;

    if ((!typed || typed === current.demoSampleDraft) && current.demoReview) {
      draftToUse = current.demoSampleDraft;
      draftInput.value = draftToUse;
      state.liveDrafts[current.id] = draftToUse;
      reviewToUse = current.demoReview;
    } else if (typed) {
      reviewToUse = buildCustomDemoReview(current, typed);
    } else {
      draftToUse =
        current.reference ||
        "Traditional craftsmanship and sustainable innovation play a vital role in contemporary society.";
      draftInput.value = draftToUse;
      state.liveDrafts[current.id] = draftToUse;
      reviewToUse = buildCustomDemoReview(current, draftToUse);
    }

    updateTrWordCountDisplay(draftToUse);
    document.getElementById("trFaultBanner").classList.add("hidden");

    var existedBefore = Boolean(state.trRecords[current.id] && state.trRecords[current.id].review);
    state.trRecords[current.id] = {
      draft: draftToUse,
      review: reviewToUse,
      timestamp: nowTimeLabel(),
      isDemo: true
    };
    if (!existedBefore) {
      ensureTodayActivity().trCount += 1;
    }
    saveAppState();
    renderTranslateModule();
    showToast("已生成红笔改稿演示预览");
  }

  /* 离线备用题库（当用户未配置 API Key 点击 AI 出题时可兜底体验） */
  var OFFLINE_GEN_POOL = {
    传统文化: {
      title: "二十四节气与农耕智慧",
      chinese:
        "二十四节气是中国古人通过观察太阳周年运动而形成的时间知识体系。两千多年来，它不仅指导着传统农业的春播秋收，也深刻融入了民间的饮食习俗与节庆仪式。即便在现代都市生活中，人们依然习惯依照节气变化调整起居养生，体会人与自然节律的和谐共鸣。",
      hints: [
        { zh: "二十四节气", en: "the Twenty-Four Solar Terms" },
        { zh: "春播秋收", en: "spring sowing and autumn harvesting" }
      ],
      reference:
        "The Twenty-Four Solar Terms represent a knowledge system of time developed by ancient Chinese through observing the sun's annual motion. For over two millennia, it has not only guided spring sowing and autumn harvesting in conventional agriculture, but also integrated deeply into folk dietary customs and festive ceremonies. Even in contemporary urban life, people still adjust their daily routines according to seasonal shifts, appreciating the harmony between humanity and natural rhythms."
    },
    科技发展: {
      title: "北斗卫星导航系统",
      chinese:
        "中国自主研发的北斗卫星导航系统现已实现全球组网，为世界各地用户提供全天候的高精度定位与导航服务。除了在交通运输和海洋渔业中发挥关键作用，北斗技术还被广泛应用于精准农业与防灾减灾领域，显著提升了应急救援的响应效率。",
      hints: [
        { zh: "高精度定位", en: "high-precision positioning" },
        { zh: "防灾减灾", en: "disaster prevention and mitigation" }
      ],
      reference:
        "Independently developed by China, the BeiDou Navigation Satellite System has completed its global network, providing all-weather, high-precision positioning and navigation services worldwide. Beyond playing a vital role in transportation and marine fisheries, BeiDou technology is extensively utilized in precision agriculture and disaster prevention and mitigation, remarkably enhancing the efficiency of emergency rescue."
    },
    社会民生: {
      title: "社区长者食堂暖心服务",
      chinese:
        "近年来，中国许多城市街道纷纷设立社区长者食堂，旨在解决高龄与独居老人日常做饭不便的难题。这些食堂提供营养均衡、价格实惠的热乎饭菜，并对行动不便的老人提供上门送餐服务。小小的社区餐桌不仅改善了老年人的饮食健康，也成为邻里日常交流的温馨空间。",
      hints: [
        { zh: "社区长者食堂", en: "community canteens for seniors" },
        { zh: "营养均衡", en: "nutritionally balanced" }
      ],
      reference:
        "In recent years, neighborhoods across many Chinese cities have established community canteens for seniors to address the difficulty elderly residents living alone face in daily cooking. Offering nutritionally balanced and affordable hot meals as well as doorstep delivery for those with limited mobility, these modest dining tables not only improve seniors' dietary health, but also serve as welcoming spaces for neighborhood interaction."
    },
    地理生态: {
      title: "塞罕坝荒原变林海",
      chinese:
        "塞罕坝位于河北省北部，历史上曾是水草丰美的森林草原，后因过度开垦退化为风沙肆虐的荒原。自二十世纪六十年代起，三代造林人在极寒恶劣的气候中接力植树，建成了世界上面积最大的人工林场，为京津地区筑起了一道坚实的绿色生态屏障。",
      hints: [
        { zh: "人工林场", en: "man-made forest farm" },
        { zh: "绿色生态屏障", en: "green ecological barrier" }
      ],
      reference:
        "Located in northern Hebei Province, Saihanba was once lush forest-steppe before excessive reclamation degraded it into a wind-swept wasteland. Since the 1960s, three generations of foresters have planted trees in freezing conditions, establishing the world's largest man-made forest farm and building a solid green ecological barrier for the Beijing-Tianjin region."
    }
  };

  async function handleAiGenerateTranslation() {
    var sel = document.getElementById("aiTrTopicSelect").value;
    var customKw = document.getElementById("aiTrCustomTopic").value.trim();
    var topic = sel === "custom" ? customKw || "传统文化" : sel;
    var statusEl = document.getElementById("aiGenStatus");
    var btn = document.getElementById("btnRunAiGenTr");
    var writingMode = isWritingMode();

    var nextIdx = getActiveTrList(state.level).length + 1;
    var nextNo = String(nextIdx).padStart(2, "0");

    if (!hasApiKey()) {
      var poolKeys = Object.keys(OFFLINE_GEN_POOL);
      var pickKey = OFFLINE_GEN_POOL[topic]
        ? topic
        : poolKeys[Math.floor(Math.random() * poolKeys.length)];
      var tpl = OFFLINE_GEN_POOL[pickKey];
      var offlineItem = {
        id: (writingMode ? "custom-wr-" : "custom-tr-") + Date.now(),
        level: state.level,
        no: nextNo,
        genre: writingMode ? "议论文" : "",
        source: state.level + (writingMode ? " 模拟写作 // " : " 模拟新题 // ") + pickKey,
        title: tpl.title,
        chinese: writingMode
          ? "题目要求（议论文 · " + (state.level === "CET-6" ? "150-200" : "120-180") + " 词）：请围绕「" + tpl.title + "」阐述你的观点、社会意义与个人建议。"
          : tpl.chinese,
        promptEn: writingMode
          ? "Directions: Write an essay on the topic of " + tpl.title + " (" + (state.level === "CET-6" ? "150-200" : "120-180") + " words)."
          : "",
        hints: tpl.hints,
        reference: tpl.reference,
        custom: true
      };
      if (writingMode) {
        state.customWritings.push(offlineItem);
        state.selectedWrId = offlineItem.id;
      } else {
        state.customTranslations.push(offlineItem);
        state.selectedTrId = offlineItem.id;
      }
      saveAppState();
      document.getElementById("aiGenTrPanel").classList.add("hidden");
      statusEl.textContent = "";
      renderTranslateModule();
      showToast("未配置 Key · 已载入内置「" + tpl.title + "」模拟新题");
      return;
    }

    btn.disabled = true;
    statusEl.textContent = "正在按 " + state.level + (writingMode ? " 写作" : " 翻译") + "难度命题...";
    var isCet6 = state.level === "CET-6";
    var wordLen = isCet6 ? "180~210字" : "140~165字";
    var difficultyGuide = isCet6
      ? "难度要求（CET-6 六级）：包含高密度长难句、无灵主语或名词化表达、较高比例的抽象书面词汇与地道政策/学术短语。"
      : "难度要求（CET-4 四级）：贴合大学英语四级核心词汇量，句式清晰流畅，重点考察基础时态、被动语态与常见固定搭配。";
    var sysPrompt = writingMode
      ? "你是中国大学英语四六级写作命题专家。请生成一道符合 " +
        state.level +
        " 考纲的命题写作题（" +
        (isCet6 ? "150-200词，议论文/书信/图表题" : "120-180词，议论文/书信/图表题") +
        "）。只返回纯 JSON 对象：\n" +
        '{"title":"简明中文作文标题","genre":"议论文","chinese":"中文审题要求与写作要点","promptEn":"Directions: ...","hints":[{"zh":"核心中文概念","en":"英文高分词组"}],"reference":"完整三段式高分英文范文"}'
      : "你是中国大学英语四六级命题专家。请生成一道符合 " +
        state.level +
        " 考试标准与语体风格的段落汉译英新题（中文长度 " +
        wordLen +
        "）。" +
        difficultyGuide +
        "只返回纯 JSON 对象：\n" +
        '{"title":"题目标题","chinese":"中文段落原文","hints":[{"zh":"难点中文词","en":"英文提示"}],"reference":"地道高分参考英文译文"}';
    var usrPrompt = "命题主题方向：" + topic + "；考试级别：" + state.level;

    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      var p = res.parsed;
      if (!p || !p.chinese) throw new Error("生成结果缺少中文题目字段");
      var newItem = {
        id: (writingMode ? "ai-wr-" : "ai-tr-") + Date.now(),
        level: state.level,
        no: nextNo,
        genre: writingMode ? p.genre || "议论文" : "",
        source: state.level + (writingMode ? " AI 写作 // " : " AI 命题 // ") + topic,
        title: p.title || topic + (writingMode ? "写作专题" : "专题练习"),
        chinese: p.chinese,
        promptEn: writingMode ? p.promptEn || "" : "",
        hints: Array.isArray(p.hints) ? p.hints : [],
        reference: p.reference || "",
        custom: true
      };
      if (writingMode) {
        state.customWritings.push(newItem);
        state.selectedWrId = newItem.id;
      } else {
        state.customTranslations.push(newItem);
        state.selectedTrId = newItem.id;
      }
      saveAppState();
      document.getElementById("aiGenTrPanel").classList.add("hidden");
      statusEl.textContent = "";
      renderTranslateModule();
      showToast("AI 出题完成，已进入作答");
    } catch (err) {
      statusEl.textContent = "出题失败：" + (err.message || "接口异常");
    } finally {
      btn.disabled = false;
    }
  }

  /* ==========================================================================
     模块 02 // 双模听力训练模块（HTML5 Audio 优先 + 男女角色多音色 TTS + AI 实时出题）
     ========================================================================== */
  function getAllListenings() {
    return window.CET_DATA.listenings.concat(state.customListenings || []);
  }

  function getListeningsForLevel(lvl) {
    var all = getAllListenings();
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].level === lvl) out.push(all[i]);
    }
    return out;
  }

  function findListeningById(id, lvl) {
    var list = lvl ? getListeningsForLevel(lvl) : getAllListenings();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function detectSentenceRole(sent) {
    if (!sent) return "";
    var sp = String(sent.speaker || "").toLowerCase();
    if (sp === "female" || sp === "woman") return "female";
    if (sp === "male" || sp === "man") return "male";
    var en = String(sent.en || "").trim();
    if (/^(woman|female|w)\s*[:：]/i.test(en)) return "female";
    if (/^(man|male|m)\s*[:：]/i.test(en)) return "male";
    return "";
  }

  function stripSpeakerPrefix(enText) {
    return String(enText || "")
      .replace(/^(woman|man|female|male|speaker\s*[a-z0-9]+|w|m)\s*[:：]\s*/i, "")
      .trim();
  }

  /* 双模播控引擎：优先真实 audioUrl，无音频或音频缺失时自动使用多音色 Web Speech TTS */
  var ListenEngine = {
    currentSet: null,
    isPlaying: false,
    rate: 1.0,
    loopSentence: false,
    singleShot: false, // 单句点击复读模式（播完当前单句自动停下）
    audioFallbackToTts: false,
    sentIndex: 0,
    virtualTime: 0,
    totalDuration: 45,
    ttsTicker: null,
    ttsSessionId: 0,

    loadSet: function (setObj) {
      this.stop();
      this.currentSet = setObj;
      this.sentIndex = 0;
      this.virtualTime = 0;
      this.singleShot = false;
      this.audioFallbackToTts = false;
      var ts = setObj && setObj.transcript ? setObj.transcript : [];
      this.totalDuration = ts.length ? ts[ts.length - 1].end : 45;

      var audioEl = document.getElementById("lsNativeAudio");
      var badge = document.getElementById("lsEngineBadge");
      if (setObj && setObj.audioUrl && String(setObj.audioUrl).trim()) {
        audioEl.src = String(setObj.audioUrl).trim();
        audioEl.playbackRate = this.rate;
        if (badge) badge.textContent = "ENGINE: HTML5 AUDIO";
      } else {
        audioEl.removeAttribute("src");
        var isConv =
          setObj &&
          (/conversation/i.test(setObj.type || "") ||
            /conversation/i.test(setObj.category || ""));
        if (badge) {
          badge.textContent = isConv
            ? "ENGINE: DUAL-VOICE TTS (M/F)"
            : "ENGINE: WEB SPEECH TTS";
        }
      }
      this.updateCaliperUI();
      this.syncRewindBtnLabel();
    },

    syncRewindBtnLabel: function () {
      var btn = document.getElementById("btnLsRewind");
      if (!btn) return;
      btn.textContent = this.useNativeAudio() ? "-3S [Left]" : "上一句 [Left]";
    },

    useNativeAudio: function () {
      return Boolean(
        this.currentSet &&
          this.currentSet.audioUrl &&
          String(this.currentSet.audioUrl).trim() &&
          !this.audioFallbackToTts
      );
    },

    play: function () {
      var self = this;
      if (!this.currentSet) return;
      checkListeningSpeechEnvironment(true);
      this.isPlaying = true;
      this.syncButtons();
      this.syncRewindBtnLabel();

      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        audioEl.playbackRate = this.rate;
        var p = audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            // 若配置的本地 ./audio/xxx.mp3 未找到，无缝自动降级到语音合成引擎
            self.audioFallbackToTts = true;
            var badge = document.getElementById("lsEngineBadge");
            if (badge) badge.textContent = "ENGINE: TTS AUTO-FALLBACK";
            showToast("未检测到本地音频文件，已自动切换为原生语音朗读");
            self.speakCurrentSentence();
          });
        }
      } else {
        this.speakCurrentSentence();
      }
    },

    pause: function () {
      this.isPlaying = false;
      this.singleShot = false;
      this.ttsSessionId++;
      if (this.ttsTicker) {
        window.clearInterval(this.ttsTicker);
        this.ttsTicker = null;
      }
      if (this.useNativeAudio()) {
        document.getElementById("lsNativeAudio").pause();
      } else if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
      this.syncButtons();
    },

    stop: function () {
      this.pause();
      this.sentIndex = 0;
      this.virtualTime = 0;
      if (this.useNativeAudio()) {
        try {
          document.getElementById("lsNativeAudio").currentTime = 0;
        } catch (e) {}
      }
      this.updateCaliperUI();
      this.highlightPlayingTranscriptRow();
    },

    togglePlay: function () {
      this.singleShot = false;
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
    },

    setRate: function (newRate) {
      if (state.lsMode === "exam") return;
      this.rate = newRate;
      var btns = document.querySelectorAll("#lsSpeedGroup .speed-btn");
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle(
          "active",
          Math.abs(parseFloat(btns[i].getAttribute("data-rate")) - newRate) < 0.01
        );
      }
      if (this.useNativeAudio()) {
        document.getElementById("lsNativeAudio").playbackRate = newRate;
      } else if (this.isPlaying) {
        this.speakCurrentSentence();
      }
    },

    toggleLoopSentence: function (forceVal) {
      if (state.lsMode === "exam" && forceVal !== false) return;
      this.loopSentence = typeof forceVal === "boolean" ? forceVal : !this.loopSentence;
      document.getElementById("btnLsLoopSent").textContent =
        "单句循环: " + (this.loopSentence ? "ON" : "OFF");
      document.getElementById("btnLsLoopSent").classList.toggle("active", this.loopSentence);
    },

    rewind3s: function () {
      if (state.lsMode === "exam" || !this.currentSet) return;
      this.singleShot = false;
      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        audioEl.currentTime = Math.max(0, audioEl.currentTime - 3);
        this.syncSentenceFromTime(audioEl.currentTime);
        this.updateCaliperUI();
      } else {
        // WEB SPEECH TTS 模式下直接跳转并朗读上一句，消除“后退 3 秒”歧义
        var ts = this.currentSet.transcript;
        if (!ts || !ts.length) return;
        this.sentIndex = Math.max(0, this.sentIndex - 1);
        this.virtualTime = ts[this.sentIndex].start;
        this.updateCaliperUI();
        this.highlightPlayingTranscriptRow();
        this.isPlaying = true;
        this.syncButtons();
        this.speakCurrentSentence();
      }
    },

    replayCurrentSentence: function () {
      if (state.lsMode === "exam" || !this.currentSet) return;
      this.singleShot = false;
      this.jumpToSentenceIndex(this.sentIndex, true);
    },

    // 单句点击精听复读：仅单独朗读所点击的那一句（若开启了单句循环则持续复读该句）
    playSingleSentenceById: function (sentId) {
      if (!this.currentSet) return;
      var ts = this.currentSet.transcript;
      for (var i = 0; i < ts.length; i++) {
        if (ts[i].id === sentId) {
          this.singleShot = !this.loopSentence;
          this.jumpToSentenceIndex(i, true);
          return;
        }
      }
    },

    jumpToSentenceById: function (sentId, autoLoopAndPlay) {
      if (!this.currentSet) return;
      var ts = this.currentSet.transcript;
      for (var i = 0; i < ts.length; i++) {
        if (ts[i].id === sentId) {
          this.singleShot = false;
          if (autoLoopAndPlay && state.lsMode !== "exam") {
            this.toggleLoopSentence(true);
          }
          this.jumpToSentenceIndex(i, true);
          return;
        }
      }
    },

    jumpToSentenceIndex: function (idx, autoPlay) {
      if (!this.currentSet) return;
      var ts = this.currentSet.transcript;
      if (!ts.length) return;
      var clamped = Math.max(0, Math.min(ts.length - 1, idx));
      this.sentIndex = clamped;
      this.virtualTime = ts[clamped].start;

      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        audioEl.currentTime = ts[clamped].start;
        if (autoPlay) this.play();
      } else {
        this.updateCaliperUI();
        this.highlightPlayingTranscriptRow();
        if (autoPlay) {
          this.isPlaying = true;
          this.syncButtons();
          this.speakCurrentSentence();
        }
      }
    },

    scrubToRatio: function (ratio) {
      if (state.lsMode === "exam" || !this.currentSet) return;
      this.singleShot = false;
      var r = Math.max(0, Math.min(1, ratio));
      var targetSec = r * this.totalDuration;
      var ts = this.currentSet.transcript;
      var targetIdx = 0;
      for (var i = 0; i < ts.length; i++) {
        if (targetSec >= ts[i].start) targetIdx = i;
      }
      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        var dur = audioEl.duration || this.totalDuration;
        audioEl.currentTime = r * dur;
        this.sentIndex = targetIdx;
        this.updateCaliperUI();
      } else {
        this.jumpToSentenceIndex(targetIdx, this.isPlaying);
      }
    },

    syncSentenceFromTime: function (sec) {
      if (!this.currentSet) return;
      var ts = this.currentSet.transcript;
      for (var i = 0; i < ts.length; i++) {
        if (sec >= ts[i].start && sec < ts[i].end) {
          this.sentIndex = i;
          break;
        }
      }
    },

    speakCurrentSentence: function () {
      var self = this;
      if (!this.currentSet || !this.isPlaying) return;
      var ts = this.currentSet.transcript;
      if (this.sentIndex >= ts.length) {
        this.stop();
        return;
      }

      this.ttsSessionId++;
      var session = this.ttsSessionId;
      if (this.ttsTicker) {
        window.clearInterval(this.ttsTicker);
        this.ttsTicker = null;
      }

      var sent = ts[this.sentIndex];
      var role = detectSentenceRole(sent);
      var spokenEn = stripSpeakerPrefix(sent.en);

      this.virtualTime = sent.start;
      this.updateCaliperUI();
      this.highlightPlayingTranscriptRow();

      var badge = document.getElementById("lsEngineBadge");
      if (badge && !this.useNativeAudio()) {
        if (role === "female") {
          badge.textContent = "ENGINE: TTS // FEMALE VOICE (" + state.ttsAccent + ")";
        } else if (role === "male") {
          badge.textContent = "ENGINE: TTS // MALE VOICE (" + state.ttsAccent + ")";
        } else {
          badge.textContent = "ENGINE: WEB SPEECH TTS (" + state.ttsAccent + ")";
        }
      }

      var segDur = Math.max(2, sent.end - sent.start);
      var startedAt = Date.now();
      var finished = false;

      function advanceNext() {
        if (finished || session !== self.ttsSessionId || !self.isPlaying) return;
        finished = true;
        if (self.ttsTicker) {
          window.clearInterval(self.ttsTicker);
          self.ttsTicker = null;
        }
        if (self.loopSentence) {
          self.speakCurrentSentence();
        } else if (self.singleShot) {
          // 单句点击精听结束：精准停在当前句尾
          self.virtualTime = sent.end;
          self.updateCaliperUI();
          self.pause();
        } else if (self.sentIndex + 1 < ts.length) {
          self.sentIndex += 1;
          self.speakCurrentSentence();
        } else {
          self.virtualTime = self.totalDuration;
          self.updateCaliperUI();
          self.pause();
          self.sentIndex = 0;
          self.virtualTime = 0;
        }
      }

      var hasSpeech = "speechSynthesis" in window;
      this.ttsTicker = window.setInterval(function () {
        if (session !== self.ttsSessionId || !self.isPlaying) return;
        var elapsed = ((Date.now() - startedAt) / 1000) * self.rate;
        self.virtualTime = Math.min(sent.end - 0.05, sent.start + elapsed);
        self.updateCaliperUI();
        if ((!hasSpeech && elapsed >= segDur) || elapsed >= segDur * 2.5 + 4) {
          advanceNext();
        }
      }, 120);

      if (hasSpeech) {
        TTSHelper.speak(spokenEn, {
          fromListening: true,
          accent: state.ttsAccent,
          gender: role,
          rate: this.rate,
          onend: advanceNext,
          onerror: function () {
            if (session === self.ttsSessionId && self.isPlaying && Date.now() - startedAt > 600) {
              advanceNext();
            }
          }
        });
      }
    },

    highlightPlayingTranscriptRow: function () {
      var rows = document.querySelectorAll("#lsTranscriptList .ts-sentence-item");
      if (!this.currentSet || !rows.length) return;
      var curSent = this.currentSet.transcript[this.sentIndex];
      var curId = curSent ? curSent.id : "";
      for (var i = 0; i < rows.length; i++) {
        rows[i].classList.toggle("playing", rows[i].getAttribute("data-sid") === curId && this.isPlaying);
      }
    },

    syncButtons: function () {
      var playBtn = document.getElementById("btnLsPlayPause");
      if (playBtn) {
        playBtn.textContent = this.isPlaying ? "PAUSE [Space]" : "PLAY [Space]";
      }
      this.highlightPlayingTranscriptRow();
    },

    updateCaliperUI: function () {
      var curSec = this.virtualTime;
      var totalSec = this.totalDuration || 45;
      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        curSec = audioEl.currentTime || 0;
        totalSec = audioEl.duration || totalSec;
      }
      var pct = Math.max(0, Math.min(100, (curSec / Math.max(1, totalSec)) * 100));
      var swept = document.getElementById("lsVernierSwept");
      var cursor = document.getElementById("lsVernierCursor");
      var readout = document.getElementById("lsVernierReadout");
      if (swept) swept.style.width = pct.toFixed(2) + "%";
      if (cursor) cursor.style.left = pct.toFixed(2) + "%";
      if (readout) {
        var sLabel = "S" + String(this.sentIndex + 1).padStart(2, "0");
        readout.textContent = sLabel + " // " + formatSec(curSec) + " / " + formatSec(totalSec);
      }
    }
  };

  function bindNativeAudioEvents() {
    var audioEl = document.getElementById("lsNativeAudio");
    if (!audioEl) return;
    audioEl.addEventListener("timeupdate", function () {
      if (!ListenEngine.useNativeAudio() || !ListenEngine.currentSet) return;
      var t = audioEl.currentTime;
      var ts = ListenEngine.currentSet.transcript;
      var curSent = ts[ListenEngine.sentIndex];
      if (ListenEngine.loopSentence && curSent && t >= curSent.end) {
        audioEl.currentTime = curSent.start;
        return;
      }
      if (ListenEngine.singleShot && curSent && t >= curSent.end) {
        ListenEngine.pause();
        return;
      }
      ListenEngine.syncSentenceFromTime(t);
      ListenEngine.updateCaliperUI();
      ListenEngine.highlightPlayingTranscriptRow();
    });
    audioEl.addEventListener("error", function () {
      if (ListenEngine.isPlaying && ListenEngine.currentSet && ListenEngine.currentSet.audioUrl) {
        ListenEngine.audioFallbackToTts = true;
        var badge = document.getElementById("lsEngineBadge");
        if (badge) badge.textContent = "ENGINE: TTS AUTO-FALLBACK";
        ListenEngine.speakCurrentSentence();
      }
    });
    audioEl.addEventListener("ended", function () {
      ListenEngine.isPlaying = false;
      ListenEngine.singleShot = false;
      ListenEngine.syncButtons();
    });
  }

  /* ---------- 移动端 / 微信浏览器 / 无可用英文语音包轻量环境检测 ---------- */
  var lsEnvNoticeDismissed = false;
  function checkListeningSpeechEnvironment(isPlayTrigger) {
    var banner = document.getElementById("lsEnvNoticeBanner");
    var textEl = document.getElementById("lsEnvNoticeText");
    if (!banner || !textEl) return;
    if (lsEnvNoticeDismissed && !isPlayTrigger) return;
    if (ListenEngine.useNativeAudio()) {
      banner.classList.add("hidden");
      return;
    }

    var ua = navigator.userAgent || "";
    var isWeChat = /MicroMessenger/i.test(ua);
    var hasApi = "speechSynthesis" in window;
    var enVoices = [];
    if (hasApi) {
      var allV = TTSHelper.getVoicesList();
      for (var i = 0; i < allV.length; i++) {
        if (/^en(-|_|$)/i.test(String(allV[i].lang || ""))) {
          enVoices.push(allV[i]);
        }
      }
    }

    if (isWeChat) {
      textEl.textContent =
        "环境提示 // 检测到微信内置浏览器，部分机型会限制网页英语朗读（Web Speech TTS）。如遇无声，请点右上角「在系统浏览器 / Edge / Safari 中打开」。";
      banner.classList.remove("hidden");
    } else if (!hasApi) {
      textEl.textContent =
        "环境提示 // 当前浏览器不支持 Web Speech 语音合成接口，建议使用最新版 Edge、Chrome 或系统默认浏览器打开。";
      banner.classList.remove("hidden");
    } else if (isPlayTrigger && !enVoices.length) {
      textEl.textContent =
        "环境提示 // 未检测到本机可用的英文语音包，若朗读无声，请切换系统浏览器 / Edge 打开或在系统设置中启用英文 TTS 语音。";
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderListenModule() {
    var sets = getListeningsForLevel(state.level);
    if (!sets.length) return;
    var current = findListeningById(state.selectedLsId, state.level);
    if (!current) {
      current = sets[0];
      state.selectedLsId = current.id;
    }

    if (!ListenEngine.currentSet || ListenEngine.currentSet.id !== current.id) {
      ListenEngine.loadSet(current);
    }
    ListenEngine.syncRewindBtnLabel();
    checkListeningSpeechEnvironment(false);

    // 1. 左侧套题列表
    var setListEl = document.getElementById("lsSetList");
    var doneCount = 0;
    var listHtml = [];
    for (var i = 0; i < sets.length; i++) {
      var s = sets[i];
      var rec = state.lsRecords[s.id];
      var submitted = Boolean(rec && rec.submitted);
      if (submitted) doneCount++;
      var noLabel = s.no || String(i + 1).padStart(2, "0");
      var status = submitted ? "已交卷 · " + rec.score + "/" + rec.total : "盲听待答";
      listHtml.push(
        '<button type="button" class="q-index-item ' +
          (s.id === current.id ? "active" : "") +
          '" data-ls-id="' +
          esc(s.id) +
          '">' +
          '<span class="q-idx-left">' +
          '<span class="q-idx-no">' +
          esc(noLabel) +
          "</span>" +
          '<span class="q-idx-title">' +
          esc(s.title) +
          "</span>" +
          "</span>" +
          '<span class="q-idx-status ' +
          (submitted ? "done" : "") +
          '">' +
          esc(status) +
          "</span>" +
          "</button>"
      );
    }
    setListEl.innerHTML = listHtml.join("");
    document.getElementById("lsProgressSummary").textContent =
      doneCount + " / " + sets.length + " 已练";

    // 2. 日常练习 vs 模考模式锁定状态
    var isExam = state.lsMode === "exam";
    document.getElementById("btnLsModePractice").classList.toggle("active", !isExam);
    document.getElementById("btnLsModeExam").classList.toggle("active", isExam);
    document.getElementById("lsModeDesc").textContent = isExam
      ? "模考模式：已锁定进度拖动、回退 3 秒、单句循环与倍速切换，模拟真实考场单遍放音。"
      : "日常练习：支持 0.8x / 1.0x / 1.2x 倍速、暂停、回退 3 秒、单句循环及交卷后点击任意原句单独复读。";

    document.getElementById("btnLsRewind").disabled = isExam;
    document.getElementById("btnLsReplaySent").disabled = isExam;
    document.getElementById("btnLsLoopSent").disabled = isExam;
    document.getElementById("lsVernierTrack").classList.toggle("locked", isExam);
    var speedBtns = document.querySelectorAll("#lsSpeedGroup .speed-btn");
    for (var sb = 0; sb < speedBtns.length; sb++) {
      speedBtns[sb].disabled = isExam;
    }
    if (isExam) {
      ListenEngine.toggleLoopSentence(false);
      ListenEngine.rate = 1.0;
    }

    // 3. 右侧标题与破格得分印章
    var curIdx = sets.indexOf(current);
    document.getElementById("lsCurrentNo").textContent =
      "No. " + (current.no || String(curIdx + 1).padStart(2, "0"));
    document.getElementById("lsCurrentMeta").textContent = current.level + " // " + current.type;
    document.getElementById("lsCurrentTitle").textContent = current.title;

    var delLsBtn = document.getElementById("btnDeleteCustomLs");
    if (delLsBtn) {
      delLsBtn.classList.toggle("hidden", !current.custom);
    }

    var recCur = state.lsRecords[current.id] || {
      answers: {},
      submitted: false,
      score: 0,
      total: current.questions.length,
      aiAnalyses: {}
    };

    var scoreWrap = document.getElementById("lsScoreStampWrap");
    if (recCur.submitted) {
      var allRight = recCur.score === recCur.total;
      scoreWrap.innerHTML =
        '<div class="score-serif-stamp">' +
        '<span class="score-serif-value ' +
        (allRight ? "high" : "") +
        '">' +
        String(recCur.score).padStart(2, "0") +
        " / " +
        String(recCur.total).padStart(2, "0") +
        "</span>" +
        '<span class="score-serif-caption">CORRECT ANSWERS</span>' +
        "</div>";
    } else {
      scoreWrap.innerHTML = "";
    }

    // 4. 渲染客观题列表（盲听阶段隐藏原文与解析；交卷后自动批改并解锁原文单句精听）
    var qs = current.questions;
    var answeredNum = 0;
    var qHtml = [];
    var optKeys = ["A", "B", "C", "D"];

    for (var qIdx = 0; qIdx < qs.length; qIdx++) {
      var q = qs[qIdx];
      var picked = recCur.answers[q.id] || "";
      if (picked) answeredNum++;
      var isCorrect = picked === q.answer;

      var badgeHtml = "";
      if (recCur.submitted) {
        badgeHtml = isCorrect
          ? '<span class="mc-q-badge correct">CORRECT // ' + esc(q.answer) + "</span>"
          : '<span class="mc-q-badge wrong">WRONG // 选 ' +
            esc(picked || "未选") +
            " · 正解 " +
            esc(q.answer) +
            "</span>";
      }

      var optsHtml = [];
      for (var ok = 0; ok < optKeys.length; ok++) {
        var key = optKeys[ok];
        var cls = ["mc-opt-btn"];
        if (!recCur.submitted && picked === key) {
          cls.push("selected");
        }
        if (recCur.submitted) {
          if (key === q.answer) {
            cls.push("graded-correct");
          } else if (picked === key && picked !== q.answer) {
            cls.push("graded-wrong");
          }
        }
        optsHtml.push(
          '<button type="button" class="' +
            cls.join(" ") +
            '" data-qid="' +
            esc(q.id) +
            '" data-opt="' +
            key +
            '" ' +
            (recCur.submitted ? "disabled" : "") +
            ">" +
            '<span class="mc-opt-key">' +
            key +
            ".</span>" +
            '<span class="lookup-zone">' +
            (recCur.submitted ? wrapWords(q.options[key]) : esc(q.options[key])) +
            "</span>" +
            "</button>"
        );
      }

      var reviewBar = "";
      if (recCur.submitted) {
        var aiData = recCur.aiAnalyses && recCur.aiAnalyses[q.id];
        var aiBox = aiData
          ? '<div class="ai-err-analysis-box">' +
            "<div><strong>同义替换拆解：</strong>" +
            esc(aiData.synonymMap || "") +
            "</div>" +
            '<div style="margin-top:4px;"><strong>干扰项设陷逻辑：</strong>' +
            esc(aiData.distractorAnalysis || "") +
            "</div>" +
            "</div>"
          : "";

        reviewBar =
          '<div class="mc-review-toolbar">' +
          '<div class="mc-review-explain">中文解析：' +
          esc(q.explanation || "") +
          "</div>" +
          '<div class="mc-review-actions">' +
          (q.evidenceSentenceId
            ? '<button type="button" class="ghost-btn small btn-locate-evidence" data-evid="' +
              esc(q.evidenceSentenceId) +
              '">定位原句并循环播报</button>'
            : "") +
          (!isCorrect
            ? '<button type="button" class="ghost-btn small btn-ai-listen-err" data-qid="' +
              esc(q.id) +
              '">AI 析错</button>' +
              '<button type="button" class="text-btn btn-add-ls-mistake" data-qid="' +
              esc(q.id) +
              '">+ 收录错题本</button>'
            : '<button type="button" class="text-btn btn-ai-listen-err" data-qid="' +
              esc(q.id) +
              '">查看同义替换精析</button>') +
          "</div>" +
          aiBox +
          "</div>";
      }

      qHtml.push(
        '<div class="mc-item">' +
          '<div class="mc-q-head">' +
          '<div class="mc-q-title">Q' +
          (q.no || qIdx + 1) +
          ". " +
          wrapWords(q.prompt) +
          "</div>" +
          badgeHtml +
          "</div>" +
          '<div class="mc-options-grid">' +
          optsHtml.join("") +
          "</div>" +
          reviewBar +
          "</div>"
      );
    }

    document.getElementById("lsQuestionsContainer").innerHTML = qHtml.join("");
    document.getElementById("lsAnsweredCount").textContent =
      "已选 " + answeredNum + " / " + qs.length;
    document.getElementById("lsStageEyebrow").textContent = recCur.submitted
      ? "STAGE 02 // 交卷复盘完成（点击下方任意一句原文可单独复读精听，双击单词可查词并 AI 加入生词本）"
      : "STAGE 01 // 盲听作答（答题阶段默认隐藏听力原文，交卷后自动批改并解锁逐句双语精听）";

    document.getElementById("btnSubmitListen").classList.toggle("hidden", recCur.submitted);
    document.getElementById("btnResetListen").classList.toggle("hidden", !recCur.submitted);

    // 5. 交卷后解锁逐句双语对照原文及单句点击复读 + 核心词挖空听写功能
    var aiLsLbl = document.getElementById("aiLsTypeLabel");
    if (aiLsLbl) {
      aiLsLbl.textContent = state.level === "CET-6" ? "六级听力题型" : "四级听力题型";
    }

    if (lsClozeState.setId !== current.id) {
      lsClozeState.setId = current.id;
      lsClozeState.enabled = false;
    }

    var tsZone = document.getElementById("lsTranscriptZone");
    var tsList = document.getElementById("lsTranscriptList");
    var clozeToggleBtn = document.getElementById("btnToggleLsCloze");
    var clozeCheckBtn = document.getElementById("btnCheckLsCloze");
    var clozeScoreEl = document.getElementById("lsClozeScore");

    if (recCur.submitted) {
      tsZone.classList.remove("hidden");
      if (clozeToggleBtn) {
        clozeToggleBtn.textContent = "核心词挖空听写: " + (lsClozeState.enabled ? "ON" : "OFF");
        clozeToggleBtn.classList.toggle("active", lsClozeState.enabled);
      }
      if (clozeCheckBtn) {
        clozeCheckBtn.classList.toggle("hidden", !lsClozeState.enabled);
      }
      if (clozeScoreEl) {
        clozeScoreEl.classList.add("hidden");
        clozeScoreEl.textContent = "";
      }

      var tsRows = [];
      for (var t = 0; t < current.transcript.length; t++) {
        var sent = current.transcript[t];
        var role = detectSentenceRole(sent);
        var roleBadge =
          role === "female"
            ? '<span class="ts-role-tag female">FEMALE</span>'
            : role === "male"
            ? '<span class="ts-role-tag male">MALE</span>'
            : "";
        var cleanDisplayEn = stripSpeakerPrefix(sent.en);
        var enHtml = lsClozeState.enabled
          ? buildClozeSentenceHtml(cleanDisplayEn, t)
          : wrapWords(cleanDisplayEn);

        tsRows.push(
          '<div class="ts-sentence-item" id="ts-row-' +
            esc(sent.id) +
            '" data-sid="' +
            esc(sent.id) +
            '" title="点击单独复读本句">' +
            '<button type="button" class="ts-sent-play-btn speaker-btn" data-play-sid="' +
            esc(sent.id) +
            '">' +
            SPEAKER_SVG +
            "<span>S" +
            String(t + 1).padStart(2, "0") +
            "</span></button>" +
            "<div>" +
            '<div class="ts-en">' +
            roleBadge +
            enHtml +
            "</div>" +
            '<div class="ts-zh">' +
            esc(sent.zh) +
            "</div>" +
            "</div>" +
            "</div>"
        );
      }
      tsList.innerHTML = tsRows.join("");
    } else {
      tsZone.classList.add("hidden");
      tsList.innerHTML = "";
    }
  }

  /* ---------- 听力 STAGE 02 核心词挖空听写引擎 (Cloze Mode) ---------- */
  var lsClozeState = {
    enabled: false,
    setId: ""
  };

  var CLOZE_STOPWORDS = {
    that: 1, this: 1, with: 1, from: 1, they: 1, them: 1, their: 1, there: 1,
    have: 1, been: 1, were: 1, will: 1, would: 1, could: 1, should: 1, about: 1,
    into: 1, over: 1, also: 1, than: 1, then: 1, when: 1, where: 1, while: 1,
    which: 1, what: 1, your: 1, more: 1, most: 1, some: 1, such: 1, only: 1,
    just: 1, very: 1, much: 1, many: 1, each: 1, both: 1, after: 1, before: 1,
    being: 1, does: 1, doing: 1, done: 1, here: 1, these: 1, those: 1, because: 1,
    through: 1, during: 1, under: 1, since: 1, until: 1, rather: 1, other: 1
  };

  function buildClozeSentenceHtml(sentence, sentIdx) {
    var tokens = String(sentence || "").split(/([A-Za-z]+)/);
    var candidates = [];
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (/^[A-Za-z]{4,}$/.test(tok) && !CLOZE_STOPWORDS[tok.toLowerCase()]) {
        candidates.push({ idx: i, len: tok.length, word: tok });
      }
    }
    var targetCount = Math.min(candidates.length, candidates.length >= 6 ? 3 : 2);
    var chosenMap = {};
    if (targetCount > 0) {
      // 按句内位置均匀抽选 2~3 个实词（偏重较长核心实词），保证每次开启稳定一致
      var step = candidates.length / targetCount;
      for (var k = 0; k < targetCount; k++) {
        var pickPos = Math.min(
          candidates.length - 1,
          Math.floor(k * step + ((sentIdx + k) % Math.max(1, Math.floor(step))))
        );
        chosenMap[candidates[pickPos].idx] = true;
      }
    }

    var out = [];
    for (var j = 0; j < tokens.length; j++) {
      var part = tokens[j];
      if (chosenMap[j]) {
        var chWidth = Math.max(5, Math.min(16, part.length + 2));
        var hint = part.charAt(0) + "_".repeat(Math.min(6, Math.max(2, part.length - 1)));
        out.push(
          '<span class="cloze-slot">' +
            '<input type="text" class="cloze-input" data-cloze-ans="' +
            esc(part) +
            '" placeholder="' +
            esc(hint) +
            '" style="width:' +
            chWidth +
            'ch;" autocomplete="off" spellcheck="false" />' +
            '<span class="cloze-ans-hint hidden"></span>' +
            "</span>"
        );
      } else {
        out.push(esc(part));
      }
    }
    return out.join("");
  }

  function gradeClozeInput(inp) {
    if (!inp) return false;
    var ans = String(inp.getAttribute("data-cloze-ans") || "").trim();
    var val = String(inp.value || "").trim();
    var ok = val.toLowerCase() === ans.toLowerCase();
    inp.classList.toggle("cloze-ok", ok);
    inp.classList.toggle("cloze-bad", !ok);
    var hintEl = inp.parentNode ? inp.parentNode.querySelector(".cloze-ans-hint") : null;
    if (hintEl) {
      if (ok) {
        hintEl.textContent = "";
        hintEl.classList.add("hidden");
      } else {
        hintEl.textContent = "[" + ans + "]";
        hintEl.classList.remove("hidden");
      }
    }
    return ok;
  }

  function checkAllClozeInputs() {
    var inputs = document.querySelectorAll("#lsTranscriptList .cloze-input");
    if (!inputs.length) return;
    var right = 0;
    for (var i = 0; i < inputs.length; i++) {
      if (gradeClozeInput(inputs[i])) right++;
    }
    var scoreEl = document.getElementById("lsClozeScore");
    if (scoreEl) {
      scoreEl.textContent = "听写核对 // " + right + " / " + inputs.length + " 正确";
      scoreEl.classList.remove("hidden");
    }
    showToast("听写拼写核对完成：" + right + " / " + inputs.length);
  }

  function handleSubmitListening() {
    var current = findListeningById(state.selectedLsId, state.level);
    if (!current) return;
    var rec = state.lsRecords[current.id] || { answers: {}, aiAnalyses: {} };
    var qs = current.questions;
    var answered = 0;
    var right = 0;

    for (var i = 0; i < qs.length; i++) {
      var pick = rec.answers[qs[i].id];
      if (pick) answered++;
      if (pick === qs[i].answer) right++;
    }

    if (answered < qs.length) {
      showToast("尚有 " + (qs.length - answered) + " 题未选，请全部作答后再交卷");
      return;
    }

    var firstSubmit = !rec.submitted;
    rec.submitted = true;
    rec.score = right;
    rec.total = qs.length;
    rec.aiAnalyses = rec.aiAnalyses || {};
    rec.timestamp = nowTimeLabel();
    state.lsRecords[current.id] = rec;

    if (state.lsMode === "exam") {
      state.lsMode = "practice";
    }
    if (firstSubmit) {
      ensureTodayActivity().lsCount += 1;
    }
    saveAppState();
    renderListenModule();
    showToast("交卷完成 // 正确 " + right + " / " + qs.length + "，已解锁逐句精听原文");
  }

  /* AI 实时生成全新四级听力套题（支持短篇新闻 / 男女长对话 / 篇章理解） */
  var OFFLINE_LISTEN_RESERVE = {
    "News Report": {
      type: "NEWS REPORT // 短篇新闻",
      title: "高校图书馆推出静音舱预约与共享教材服务",
      transcript: [
        { speaker: "narrator", en: "A public university in eastern China has installed twelve soundproof phone booths inside its central library to accommodate online job interviews.", zh: "中国东部一所公立大学在其中心图书馆内安装了十二间静音电话舱，以满足学生线上求职面试的需求。" },
        { speaker: "narrator", en: "Previously, graduating seniors struggled to find quiet spaces with stable wireless networks between morning lectures.", zh: "此前，应届毕业生很难在上午课程间隙找到安静且无线网络稳定的面试场所。" },
        { speaker: "narrator", en: "Students can reserve a booth free of charge for up to ninety minutes per day using their campus ID cards.", zh: "学生可使用校园卡每天免费预约静音舱，单次最长九十分钟。" },
        { speaker: "narrator", en: "Alongside the booths, the library launched a textbook-recycling counter where seniors donate used reference books to incoming freshmen.", zh: "除静音舱外，图书馆还设立了教材循环台，供高年级学生向大一新生捐赠旧参考书。" },
        { speaker: "narrator", en: "Over three thousand textbooks were collected and redistributed during the first two weeks of the autumn semester.", zh: "在秋季学期的前两周内，已有三千余册教材完成回收与再分发。" }
      ],
      questions: [
        { prompt: "Why did the university install soundproof booths in its central library?", options: { A: "To record music performances for art majors.", B: "To provide quiet spaces for students' online interviews.", C: "To replace traditional group seminar rooms.", D: "To store fragile historical newspapers." }, answer: "B", evidenceSentenceId: "s1", explanation: "首句明确指出安装十二间静音舱是为了满足学生线上求职面试（accommodate online job interviews）。" },
        { prompt: "How long can a student use a soundproof booth each day?", options: { A: "Up to 30 minutes.", B: "Up to 60 minutes.", C: "Up to 90 minutes.", D: "Up to 180 minutes." }, answer: "C", evidenceSentenceId: "s3", explanation: "第 3 句指出学生凭校园卡每天最多可免费预约 90 分钟（up to ninety minutes per day）。" },
        { prompt: "What did the textbook-recycling counter achieve in the first two weeks?", options: { A: "It sold three thousand new dictionaries.", B: "It collected and shared over 3,000 used textbooks.", C: "It raised funds to build a new cafeteria.", D: "It digitized all graduate research papers." }, answer: "B", evidenceSentenceId: "s5", explanation: "末句指出开学前两周内已回收并重新分发了超过三千册旧教材。" }
      ]
    },
    "Long Conversation": {
      type: "LONG CONVERSATION // 长对话",
      title: "校园自行车维修工作坊与周末骑行社团",
      transcript: [
        { speaker: "female", en: "Woman: Excuse me, is this the student volunteer workshop that repairs campus bicycles?", zh: "女：打扰一下，请问这里是修理校园自行车的学生志愿者工作坊吗？" },
        { speaker: "male", en: "Man: Yes, come right in. What seems to be the problem with your bike?", zh: "男：是的，请进。你的自行车出了什么问题？" },
        { speaker: "female", en: "Woman: The front brake feels loose after yesterday's rain, and the chain makes a squeaking noise whenever I pedal uphill.", zh: "女：昨天淋雨后前刹有点松，而且每次上坡踩踏板时链条都会发出吱吱声。" },
        { speaker: "male", en: "Man: Let me check. The brake cable just needs tightening, and a few drops of lubricant oil will fix the chain. It will take about ten minutes.", zh: "男：我来检查一下。刹车线只需调紧一点，链条滴几滴润滑油就能解决，大约需要十分钟。" },
        { speaker: "female", en: "Woman: How much do you charge for the maintenance service?", zh: "女：这项维修保养服务怎么收费呢？" },
        { speaker: "male", en: "Man: Labor is completely free because our club receives funding from the campus green-commute initiative; you only pay at cost if a spare part needs replacing.", zh: "男：人工完全免费，因为我们社团获得了校园绿色出行倡议的经费支持；只有需要更换零件时才按成本价付费。" }
      ],
      questions: [
        { prompt: "Why did the woman bring her bicycle to the workshop?", options: { A: "Its front tire was completely flat.", B: "Its front brake was loose and the chain was noisy.", C: "Its handlebars were bent in a collision.", D: "She wanted to paint the frame dark blue." }, answer: "B", evidenceSentenceId: "s3", explanation: "第 3 句女士说明前刹松动（front brake feels loose）且上坡时链条异响。" },
        { prompt: "How long will it take the man to fix the bicycle?", options: { A: "About ten minutes.", B: "About two hours.", C: "Until tomorrow afternoon.", D: "Three working days." }, answer: "A", evidenceSentenceId: "s4", explanation: "第 4 句男士检查后表示只需调紧刹车线并上润滑油，大约十分钟（about ten minutes）。" },
        { prompt: "Why is labor free at the bicycle repair workshop?", options: { A: "The mechanics are earning course credits.", B: "A local bike manufacturer sponsors the shop.", C: "It is funded by the campus green-commute initiative.", D: "It only serves first-year dormitory residents." }, answer: "C", evidenceSentenceId: "s6", explanation: "末句说明社团由校园绿色出行倡议（campus green-commute initiative）资助，因此免收人工费。" }
      ]
    },
    Passage: {
      type: "PASSAGE // 篇章理解",
      title: "手写课堂笔记与电子键盘输入的记忆差异",
      transcript: [
        { speaker: "narrator", en: "Walk into any university lecture hall today, and you will hear the rapid tapping of laptop keyboards as students transcribe slides word for word.", zh: "如今走进任何一间大学阶梯教室，你都会听到学生逐字敲击笔记本电脑键盘记录幻灯片的急促声响。" },
        { speaker: "narrator", en: "While typing allows students to record far more words per minute, educational psychologists have discovered a surprising drawback in long-term comprehension.", zh: "尽管打字能让学生每分钟记录多得多的字数，教育心理学家却发现了它在长期理解上的一个意外弊端。" },
        { speaker: "narrator", en: "Because handwriting is physically slower, students who use pen and paper cannot copy every sentence verbatim.", zh: "由于手写速度在物理上更慢，使用纸笔的学生无法一字不差地照抄每一句话。" },
        { speaker: "narrator", en: "Instead, their brains must actively listen, summarize key concepts, and rephrase ideas in their own words on the spot.", zh: "相反，他们的大脑必须主动倾听、提炼核心概念，并当场用自己的话重新组织表达。" },
        { speaker: "narrator", en: "In follow-up quizzes held a week later, handwriting note-takers consistently outperformed laptop typists on conceptual questions.", zh: "在一周后进行的跟踪测验中，手写记笔记的学生在概念理解题上的表现始终优于电脑打字者。" }
      ],
      questions: [
        { prompt: "What disadvantage of taking notes on laptops did psychologists find?", options: { A: "Laptop batteries run out before lectures end.", B: "Verbatim typing leads to weaker conceptual comprehension.", C: "Bright screens cause severe headaches within ten minutes.", D: "Students lose typed files due to software crashes." }, answer: "B", evidenceSentenceId: "s2", explanation: "第 1-2 句及末句指出电脑逐字照录虽然字数多，但在深层概念理解与长期保持上弱于手写提炼。" },
        { prompt: "What must handwriting students do because writing by hand is slower?", options: { A: "Borrow slides from the lecturer after class.", B: "Skip complex examples and only copy dates.", C: "Summarize and rephrase key ideas in their own words.", D: "Record the entire lecture on their smartphones." }, answer: "C", evidenceSentenceId: "s4", explanation: "第 4 句指出由于手写慢，大脑必须主动提炼并用自己的话改写要点（summarize key concepts, and rephrase ideas）。" },
        { prompt: "What did the quizzes conducted a week later show?", options: { A: "Both groups forgot ninety percent of the lecture.", B: "Laptop users scored higher on conceptual questions.", C: "Handwriting students performed better on conceptual questions.", D: "Audio listeners outperformed all note-takers." }, answer: "C", evidenceSentenceId: "s5", explanation: "末句指出一周后的测验中，手写记笔记者在概念题上持续优于打字者（outperformed laptop typists）。" }
      ]
    }
  };

  function normalizeGeneratedListeningSet(rawSet, categoryKey, levelStr) {
    var nextIdx = getListeningsForLevel(levelStr).length + 1;
    var setId = "ai-ls-" + Date.now();
    var typeMap = {
      "News Report": "NEWS REPORT // AI 短篇新闻",
      "Long Conversation": "LONG CONVERSATION // AI 长对话",
      Passage: "PASSAGE // AI 篇章理解"
    };

    var rawTs = Array.isArray(rawSet.transcript) ? rawSet.transcript : [];
    var normTs = [];
    var cursorSec = 0;

    for (var i = 0; i < rawTs.length; i++) {
      var item = rawTs[i] || {};
      var sid = "s" + (i + 1);
      var en = String(item.en || "").trim();
      if (!en) continue;
      var spk = String(item.speaker || "").toLowerCase();
      if (categoryKey === "Long Conversation") {
        if (spk !== "female" && spk !== "male") {
          spk = detectSentenceRole({ en: en }) || (i % 2 === 0 ? "female" : "male");
        }
        if (!/^(woman|man)\s*:/i.test(en)) {
          en = (spk === "female" ? "Woman: " : "Man: ") + en;
        }
      } else {
        spk = "narrator";
      }
      var wc = Math.max(6, countEnglishWords(en));
      var dur = Math.max(5, Math.round(wc / 2.2));
      normTs.push({
        id: sid,
        speaker: spk,
        start: cursorSec,
        end: cursorSec + dur,
        en: en,
        zh: String(item.zh || "").trim()
      });
      cursorSec += dur;
    }

    var rawQs = Array.isArray(rawSet.questions) ? rawSet.questions : [];
    var normQs = [];
    for (var q = 0; q < rawQs.length; q++) {
      var rq = rawQs[q] || {};
      var ans = String(rq.answer || "A").trim().toUpperCase();
      if (["A", "B", "C", "D"].indexOf(ans) === -1) ans = "A";
      var evid = String(rq.evidenceSentenceId || "s1").trim();
      var hasEvid = normTs.some(function (s) {
        return s.id === evid;
      });
      if (!hasEvid && normTs.length) {
        evid = normTs[Math.min(q, normTs.length - 1)].id;
      }
      normQs.push({
        id: setId + "-q" + (q + 1),
        no: q + 1,
        prompt: String(rq.prompt || "Question " + (q + 1)).trim(),
        options: {
          A: String((rq.options && rq.options.A) || "Option A"),
          B: String((rq.options && rq.options.B) || "Option B"),
          C: String((rq.options && rq.options.C) || "Option C"),
          D: String((rq.options && rq.options.D) || "Option D")
        },
        answer: ans,
        evidenceSentenceId: evid,
        explanation: String(rq.explanation || "依据原文对应证据句可得出该答案。"),
        demoAiAnalysis: rq.demoAiAnalysis || {
          synonymMap: "正确项对证据句 " + evid.toUpperCase() + " 进行了同义转述。",
          distractorAnalysis: rq.explanation || "其余选项属于未提及或偷换概念干扰。"
        }
      });
    }

    return {
      id: setId,
      level: levelStr,
      no: String(nextIdx).padStart(2, "0"),
      category: categoryKey,
      type: typeMap[categoryKey] || "CET LISTENING // AI 命题",
      title: String(rawSet.title || categoryKey + " 专项训练").trim(),
      audioUrl: "",
      transcript: normTs,
      questions: normQs,
      custom: true
    };
  }

  async function handleAiGenerateListening() {
    var categoryKey = document.getElementById("aiLsTypeSelect").value || "News Report";
    var topicKw = document.getElementById("aiLsTopicInput").value.trim();
    var statusEl = document.getElementById("aiLsGenStatus");
    var btn = document.getElementById("btnRunAiGenLs");

    if (!hasApiKey()) {
      var tpl = OFFLINE_LISTEN_RESERVE[categoryKey] || OFFLINE_LISTEN_RESERVE["News Report"];
      var offlineSet = normalizeGeneratedListeningSet(tpl, categoryKey, state.level);
      state.customListenings.push(offlineSet);
      state.selectedLsId = offlineSet.id;
      saveAppState();
      document.getElementById("aiGenLsPanel").classList.add("hidden");
      statusEl.textContent = "";
      ListenEngine.loadSet(offlineSet);
      renderListenModule();
      showToast("未配置 API Key · 已载入内置「" + offlineSet.title + "」新听力");
      return;
    }

    btn.disabled = true;
    var lvlCn = state.level === "CET-6" ? "六级" : "四级";
    statusEl.textContent = "正在按" + lvlCn + "标准生成双语音频脚本与 3 道选择题...";

    var roleRule =
      categoryKey === "Long Conversation"
        ? '长对话必须由一男一女交替发言 6~8 句，每句 speaker 字段严格交替填 "female" 或 "male"，en 以 "Woman: " 或 "Man: " 开头。'
        : '共 6 句连贯英文脚本，每句 speaker 填 "narrator"。';

    var levelRule =
      state.level === "CET-6"
        ? "难度要求（CET-6 六级）：提升信息密度与复合句比例，大量使用隐性同义替换，并提高四个选项的干扰度。"
        : "难度要求（CET-4 四级）：贴合四级核心词汇与日常/新闻语速节奏，设问清晰明确，聚焦关键事实与主旨细节。";

    var sysPrompt =
      "你是大学英语" +
      state.level +
      "听力命题专家。请按真题标准生成一篇【" +
      categoryKey +
      "】听力材料及 3 道四选一选择题。" +
      roleRule +
      levelRule +
      "必须只返回纯 JSON 对象（严禁包含 Markdown 代码块标记）：\n" +
      "{\n" +
      '  "title": "简明中文标题",\n' +
      '  "transcript": [\n' +
      '    { "id": "s1", "speaker": "narrator", "en": "英文原句", "zh": "精准中文翻译" }\n' +
      "  ],\n" +
      '  "questions": [\n' +
      "    {\n" +
      '      "prompt": "英文提问句",\n' +
      '      "options": { "A": "...", "B": "...", "C": "...", "D": "..." },\n' +
      '      "answer": "B",\n' +
      '      "evidenceSentenceId": "s2",\n' +
      '      "explanation": "简明中文解析（指出对应原句与同义替换点）"\n' +
      "    }\n" +
      "  ]\n" +
      "}";

    var usrPrompt =
      "题型：" +
      categoryKey +
      "；级别：" +
      state.level +
      (topicKw ? "；指定话题方向：" + topicKw : "；话题方向：校园/科技/社会/生态随机真题高频题材");

    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      var parsed = res.parsed;
      if (!parsed || !Array.isArray(parsed.transcript) || !parsed.transcript.length) {
        throw new Error("生成结果缺少有效的 transcript 分句数组");
      }
      var newSet = normalizeGeneratedListeningSet(parsed, categoryKey, state.level);
      state.customListenings.push(newSet);
      state.selectedLsId = newSet.id;
      saveAppState();
      document.getElementById("aiLsTopicInput").value = "";
      document.getElementById("aiGenLsPanel").classList.add("hidden");
      statusEl.textContent = "";
      ListenEngine.loadSet(newSet);
      renderListenModule();
      showToast("AI 新听力已生成，请点击 PLAY 开始盲听作答");
    } catch (err) {
      statusEl.textContent = "生成失败：" + (err.message || "接口异常");
    } finally {
      btn.disabled = false;
    }
  }

  async function handleAiListenAnalysis(qId) {
    var current = findListeningById(state.selectedLsId, state.level);
    if (!current) return;
    var rec = state.lsRecords[current.id];
    if (!rec) return;

    var q = null;
    for (var i = 0; i < current.questions.length; i++) {
      if (current.questions[i].id === qId) {
        q = current.questions[i];
        break;
      }
    }
    if (!q) return;

    var evSent = null;
    for (var s = 0; s < current.transcript.length; s++) {
      if (current.transcript[s].id === q.evidenceSentenceId) {
        evSent = current.transcript[s];
        break;
      }
    }

    rec.aiAnalyses = rec.aiAnalyses || {};

    if (!hasApiKey()) {
      rec.aiAnalyses[q.id] = q.demoAiAnalysis || {
        synonymMap: "正确选项对证据句核心谓语与宾语进行了四六级高频同义改写。",
        distractorAnalysis: "干扰项采用了未提及概念或原文局部词汇拼接设陷。"
      };
      saveAppState();
      renderListenModule();
      showToast("已展示内置同义替换与干扰项析错");
      return;
    }

    showToast("AI 正在拆解同义替换与干扰项...");
    var userPick = rec.answers[q.id] || "未选";
    var sysPrompt =
      "你是四六级听力命题研究专家。请针对考生错题拆解原文证据句与正确项的同义替换对应关系，并点明考生所选干扰项的设陷手法。只返回纯 JSON：\n" +
      '{"synonymMap":"原文词句 <-> 正确选项同义替换对照","distractorAnalysis":"考生误选项及其他干扰项的设陷逻辑"}';
    var usrPrompt =
      "题干：" +
      q.prompt +
      "\n选项：" +
      JSON.stringify(q.options) +
      "\n正确答案：" +
      q.answer +
      "，考生选择：" +
      userPick +
      "\n原文证据句：" +
      (evSent ? evSent.en : "");

    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      rec.aiAnalyses[q.id] = {
        synonymMap: res.parsed.synonymMap || "",
        distractorAnalysis: res.parsed.distractorAnalysis || ""
      };
      saveAppState();
      renderListenModule();
      showToast("AI 析错完成");
    } catch (err) {
      rec.aiAnalyses[q.id] = q.demoAiAnalysis || {
        synonymMap: "接口请求失败（" + err.message + "），已为您加载本地内置精析。",
        distractorAnalysis: q.explanation
      };
      saveAppState();
      renderListenModule();
    }
  }

  /* ==========================================================================
     模块 03 // 多词书词库、原生美/英音朗读、记忆状态筛选 & AI 语境生词本
     ========================================================================== */
  var vocabUi = {
    mode: "list", // 'list' | 'card'
    onlyWeak: false, // 仅看模糊与需复习词
    maskEn: false,
    maskZh: false,
    cardFlipped: false,
    activeCardKey: null,
    reviewAhead: false
  };

  function getWordMemoryStatus(wordStr) {
    var k = String(wordStr || "").toLowerCase().trim();
    return (state.vocabStatusMap && state.vocabStatusMap[k]) || "";
  }

  function setWordMemoryStatus(wordStr, statusVal) {
    var k = String(wordStr || "").toLowerCase().trim();
    if (!k) return;
    if (!state.vocabStatusMap) state.vocabStatusMap = {};
    var prev = state.vocabStatusMap[k] || "";
    if (prev === statusVal) {
      // 再次点击当前已激活状态可取消标记
      delete state.vocabStatusMap[k];
    } else {
      state.vocabStatusMap[k] = statusVal;
      if (prev !== statusVal) {
        ensureTodayActivity().vocabReviewed += 1;
      }
    }
    saveAppState();
    renderVocabModule(false);
  }

  // 调用已配置的 AI 接口自动补全生词的英美音标、当前语境释义与记忆技巧
  async function enrichVocabItemWithAI(vocabId, contextSentence) {
    if (!hasApiKey()) return;
    var target = null;
    for (var i = 0; i < state.vocabList.length; i++) {
      if (state.vocabList[i].id === vocabId) {
        target = state.vocabList[i];
        break;
      }
    }
    if (!target) return;

    showToast("AI 正在补全「" + target.en + "」音标、语境释义与记忆技巧...");

    var sysPrompt =
      "你是大学英语四六级词汇助记专家。请针对给定单词（及可选上下文原句），返回严格纯 JSON 对象（不要输出 Markdown 代码块）：\n" +
      "{\n" +
      '  "uk": "/英式音标/",\n' +
      '  "us": "/美式音标/",\n' +
      '  "pos": "词性，如 v. / n. / adj.",\n' +
      '  "zh": "核心四级中文释义（简练精准）",\n' +
      '  "contextMeaning": "该词在当前语境句中的具体贴切含义（若无语境句则写四级常见考法搭配）",\n' +
      '  "mnemonic": "词根词缀拆解或联想记忆技巧（40字以内）",\n' +
      '  "example": "一句标准四级真题难度英文例句",\n' +
      '  "exampleZh": "该例句的中文翻译"\n' +
      "}";

    var usrPrompt =
      "目标单词/词组：" +
      target.en +
      (contextSentence ? "\n所在阅读/翻译/听力上下文原句：" + contextSentence : "");

    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      var p = res.parsed || {};
      if (p.uk) target.uk = p.uk;
      if (p.us) target.us = p.us;
      if (p.us || p.uk) target.phonetic = p.us || p.uk;
      if (p.pos) target.pos = p.pos;
      if (p.zh) target.zh = p.zh;
      if (p.contextMeaning) target.contextMeaning = "语境释义：" + p.contextMeaning.replace(/^语境释义[:：]\s*/, "");
      if (p.mnemonic) target.mnemonic = "记忆技巧：" + p.mnemonic.replace(/^(记忆技巧|助记)[:：]\s*/, "");
      if (p.example && !target.example) target.example = p.example;
      if (p.exampleZh && !target.exampleZh) target.exampleZh = p.exampleZh;
      target.aiEnriched = true;

      saveAppState();
      if (state.activeTab === "vocab") {
        renderVocabModule(false);
      }
      showToast("AI 已补全「" + target.en + "」语境释义与记忆技巧");
    } catch (err) {
      showToast("已存入生词本（AI 补全未完成：" + (err.message || "接口异常").slice(0, 38) + "）");
    }
  }

  function addWordToVocab(item) {
    var cleanEn = String(item.en || "").trim();
    if (!cleanEn) return;
    var lower = cleanEn.toLowerCase();

    for (var i = 0; i < state.vocabList.length; i++) {
      if (state.vocabList[i].en.toLowerCase() === lower) {
        if (item.triggerAiEnrich && hasApiKey() && !state.vocabList[i].mnemonic) {
          enrichVocabItemWithAI(state.vocabList[i].id, item.contextSentence || "");
        } else {
          showToast("「" + cleanEn + "」已在我的生词本中");
        }
        return;
      }
    }

    var dictHit = window.CET_DICT.lookup(cleanEn);
    var entry = dictHit && dictHit.matched ? dictHit.entry : null;
    var uk = item.uk || (entry && entry.uk) || item.phonetic || (entry && entry.phonetic) || "";
    var us = item.us || (entry && entry.us) || item.phonetic || (entry && entry.phonetic) || "";
    var pos = item.pos || (entry && entry.pos) || "";
    var zh =
      item.zh ||
      (entry ? entry.zh || window.CET_DICT.formatEntryPlainMeaning(entry) : "");
    var example = item.example || (entry && entry.example) || item.contextSentence || "";
    var exampleZh = item.exampleZh || (entry && entry.exampleZh) || "";

    var now = Date.now();
    var newId = "v-" + now + "-" + Math.floor(Math.random() * 999);
    var newEntry = {
      id: newId,
      en: cleanEn,
      uk: uk,
      us: us,
      phonetic: us || uk,
      pos: pos,
      zh: zh || (hasApiKey() ? "正在调用 AI 补全语境释义..." : "待补充中文释义"),
      contextMeaning: item.contextSentence
        ? "来源原句：" + item.contextSentence
        : "",
      mnemonic: "",
      example: example,
      exampleZh: exampleZh,
      addedAt: now,
      repetitions: 0,
      efactor: 2.5,
      interval: 0,
      nextReview: now
    };

    state.vocabList.unshift(newEntry);
    if (!state.vocabStatusMap) state.vocabStatusMap = {};
    if (!state.vocabStatusMap[lower]) {
      state.vocabStatusMap[lower] = "review";
    }
    saveAppState();
    if (state.activeTab === "vocab") renderVocabModule(false);

    if (hasApiKey() && (item.triggerAiEnrich !== false)) {
      enrichVocabItemWithAI(newId, item.contextSentence || "");
    } else {
      showToast("已加入我的生词本 // " + cleanEn);
    }
  }

  // 统一获取当前选中词书的标准化词条列表（按当前 CET-4 / CET-6 动态切换并合并自定义导入词包）
  function getCustomWordsForBook(bookId, level) {
    var arr = Array.isArray(state.customBookWords) ? state.customBookWords : [];
    var normBook = window.CET_DICT.normalizeBookId ? window.CET_DICT.normalizeBookId(bookId) : bookId;
    return arr.filter(function (w) {
      var wLvl = w.level === "CET-6" ? "CET-6" : "CET-4";
      var wBook = window.CET_DICT.normalizeBookId
        ? window.CET_DICT.normalizeBookId(w.book || "core")
        : w.book || "core";
      return wLvl === level && wBook === normBook;
    });
  }

  function getActiveBookNormalizedItems() {
    var bookId = window.CET_DICT.normalizeBookId
      ? window.CET_DICT.normalizeBookId(state.selectedVocabBook || "core")
      : state.selectedVocabBook || "core";
    if (bookId === "user_notebook") {
      return state.vocabList.map(function (v) {
        return {
          key: v.en.toLowerCase(),
          vocabId: v.id,
          isNotebook: true,
          en: v.en,
          uk: v.uk || v.phonetic || "",
          us: v.us || v.phonetic || "",
          pos: v.pos || "",
          zh: v.zh || "",
          contextMeaning: v.contextMeaning || "",
          mnemonic: v.mnemonic || "",
          example: v.example || "",
          exampleZh: v.exampleZh || "",
          extraTag: "我的生词本",
          nextReview: v.nextReview || 0,
          repetitions: v.repetitions || 0,
          efactor: v.efactor || 2.5
        };
      });
    }

    var builtIn = window.CET_DICT.getBookWords(bookId, state.level) || [];
    var extra = getCustomWordsForBook(bookId, state.level);
    var seen = {};
    var combined = [];
    for (var i = 0; i < builtIn.length; i++) {
      var k1 = String(builtIn[i].word || "").toLowerCase();
      if (!k1 || seen[k1]) continue;
      seen[k1] = true;
      combined.push(builtIn[i]);
    }
    for (var j = 0; j < extra.length; j++) {
      var k2 = String(extra[j].word || "").toLowerCase();
      if (!k2 || seen[k2]) continue;
      seen[k2] = true;
      combined.push(extra[j]);
    }

    return combined.map(function (w) {
      return {
        key: w.word.toLowerCase(),
        vocabId: "",
        isNotebook: false,
        en: w.word,
        uk: w.uk || w.phonetic || "",
        us: w.us || w.phonetic || "",
        pos: w.pos || "",
        zh: w.zh || "",
        contextMeaning: "",
        mnemonic: "",
        example: w.example || "",
        exampleZh: w.exampleZh || "",
        extraTag: w.extraTag || "",
        nextReview: 0,
        repetitions: 0,
        efactor: 2.5
      };
    });
  }

  function getDueVocabQueue() {
    var items = getActiveBookNormalizedItems();
    var now = Date.now();

    if (state.selectedVocabBook === "user_notebook") {
      var due = [];
      for (var i = 0; i < items.length; i++) {
        var st = getWordMemoryStatus(items[i].en);
        if (vocabUi.onlyWeak && st !== "fuzzy" && st !== "review") continue;
        if ((items[i].nextReview || 0) <= now) {
          due.push(items[i]);
        }
      }
      if (!due.length && vocabUi.reviewAhead && items.length) {
        return items.slice().sort(function (a, b) {
          return (a.nextReview || 0) - (b.nextReview || 0);
        });
      }
      return due;
    }

    // 内置三大词书闪卡队列：优先复习标记为「需复习 / 模糊」及「未标记认识」的词条
    var bookQueue = [];
    for (var j = 0; j < items.length; j++) {
      var status = getWordMemoryStatus(items[j].en);
      if (vocabUi.onlyWeak) {
        if (status === "fuzzy" || status === "review") bookQueue.push(items[j]);
      } else if (status !== "known" || vocabUi.reviewAhead) {
        bookQueue.push(items[j]);
      }
    }
    // 需复习排最前，其次模糊，再次未学
    var weight = { review: 0, fuzzy: 1, "": 2, known: 3 };
    bookQueue.sort(function (a, b) {
      var wa = weight[getWordMemoryStatus(a.en)];
      var wb = weight[getWordMemoryStatus(b.en)];
      if (wa === undefined) wa = 2;
      if (wb === undefined) wb = 2;
      return wa - wb;
    });
    return bookQueue;
  }

  /* 简化版 SM-2 算法 + 记忆三态联动：grade 1=需复习(忘记), 2=模糊, 3=认识 */
  function applySm2Review(cardKey, grade) {
    var statusMapVal = grade === 1 ? "review" : grade === 2 ? "fuzzy" : "known";
    if (!state.vocabStatusMap) state.vocabStatusMap = {};
    state.vocabStatusMap[String(cardKey).toLowerCase()] = statusMapVal;

    // 若该词在「我的生词本」中，同步更新其 SM-2 下次复习时间戳
    var target = null;
    for (var i = 0; i < state.vocabList.length; i++) {
      if (
        state.vocabList[i].id === cardKey ||
        state.vocabList[i].en.toLowerCase() === String(cardKey).toLowerCase()
      ) {
        target = state.vocabList[i];
        break;
      }
    }

    if (target) {
      var now = Date.now();
      var DAY_MS = 24 * 3600 * 1000;
      var ef = target.efactor || 2.5;
      var reps = target.repetitions || 0;
      var interval = target.interval || 0;

      if (grade === 1) {
        reps = 0;
        interval = 0;
        ef = Math.max(1.3, ef - 0.2);
        target.nextReview = now + 10 * 60 * 1000;
      } else if (grade === 2) {
        reps += 1;
        interval = interval < 1 ? 1 : Math.max(1, Math.round(interval * 1.2));
        ef = Math.max(1.3, ef - 0.08);
        target.nextReview = now + interval * DAY_MS;
      } else {
        reps += 1;
        if (reps === 1) interval = 1;
        else if (reps === 2) interval = 3;
        else interval = Math.round(interval * ef);
        ef = Math.min(3.0, ef + 0.1);
        target.nextReview = now + interval * DAY_MS;
      }

      target.repetitions = reps;
      target.efactor = ef;
      target.interval = interval;
    }

    var act = ensureTodayActivity();
    act.vocabReviewed += 1;
    vocabUi.cardFlipped = false;
    vocabUi.activeCardKey = null;

    saveAppState();
    renderVocabModule(true);
  }

  function formatDueLabel(nextReview) {
    var diff = (nextReview || 0) - Date.now();
    if (diff <= 0) return { text: "待复习 // DUE", due: true };
    var mins = Math.ceil(diff / 60000);
    if (mins < 60) return { text: mins + " 分钟后复习", due: false };
    var hours = Math.ceil(diff / 3600000);
    if (hours < 24) return { text: hours + " 小时后复习", due: false };
    var days = Math.ceil(diff / (24 * 3600000));
    return { text: days + " 天后复习", due: false };
  }

  function renderVocabModule(autoSpeakCard) {
    // 1. 同步顶部英/美音全局开关状态
    var accBtns = document.querySelectorAll("#vocabAccentSwitch .accent-btn");
    for (var a = 0; a < accBtns.length; a++) {
      accBtns[a].classList.toggle(
        "active",
        accBtns[a].getAttribute("data-accent") === state.ttsAccent
      );
    }

    // 2. 更新四六级联动标题与四大词书角标、名称及选中态
    var lvlCn = state.level === "CET-6" ? "六级" : "四级";
    var vocabDatumEl = document.getElementById("vocabDatumTag");
    if (vocabDatumEl) {
      vocabDatumEl.textContent = "LEXICON // " + lvlCn + "分类词库与 AI 语境生词账本";
    }
    if (window.CET_DICT.normalizeBookId) {
      state.selectedVocabBook = window.CET_DICT.normalizeBookId(state.selectedVocabBook || "core");
    }

    var booksMeta = window.CET_DICT.getBooksMeta(state.level);
    for (var b = 0; b < booksMeta.length; b++) {
      var bm = booksMeta[b];
      var nameEl = document.getElementById("bookName-" + bm.id);
      if (nameEl) {
        nameEl.textContent = bm.name;
      }
      var cntEl = document.getElementById("bookCnt-" + bm.id);
      if (cntEl) {
        if (bm.id === "user_notebook") {
          cntEl.textContent = state.vocabList.length;
        } else {
          var customCnt = getCustomWordsForBook(bm.id, state.level).length;
          cntEl.textContent = bm.words.length + customCnt;
        }
      }
    }
    var bookTabBtns = document.querySelectorAll("#vocabBookTabs .book-tab-btn");
    for (var bt = 0; bt < bookTabBtns.length; bt++) {
      bookTabBtns[bt].classList.toggle(
        "active",
        bookTabBtns[bt].getAttribute("data-book") === state.selectedVocabBook
      );
    }

    var allBookItems = getActiveBookNormalizedItems();
    var knownCnt = 0;
    var fuzzyCnt = 0;
    var reviewCnt = 0;
    for (var s = 0; s < allBookItems.length; s++) {
      var st = getWordMemoryStatus(allBookItems[s].en);
      if (st === "known") knownCnt++;
      else if (st === "fuzzy") fuzzyCnt++;
      else if (st === "review") reviewCnt++;
    }
    var unmarkCnt = Math.max(0, allBookItems.length - knownCnt - fuzzyCnt - reviewCnt);

    var filteredItems = vocabUi.onlyWeak
      ? allBookItems.filter(function (it) {
          var st2 = getWordMemoryStatus(it.en);
          return st2 === "fuzzy" || st2 === "review";
        })
      : allBookItems;

    document.getElementById("vocabCountSerif").textContent = String(
      filteredItems.length
    ).padStart(2, "0");

    var curBookMeta = null;
    for (var m = 0; m < booksMeta.length; m++) {
      if (booksMeta[m].id === state.selectedVocabBook) curBookMeta = booksMeta[m];
    }
    document.getElementById("vocabBookMetaStrip").innerHTML =
      "<span>" +
      esc(curBookMeta ? curBookMeta.desc : "") +
      "</span>" +
      '<span style="font-family:var(--font-mono);">认识 ' +
      knownCnt +
      " · 模糊 " +
      fuzzyCnt +
      " · 需复习 " +
      reviewCnt +
      " · 未标记 " +
      unmarkCnt +
      "</span>";

    // 3. 今日复习游标卡尺刻度
    var queueLen = getDueVocabQueue().length;
    var todayRev = ensureTodayActivity().vocabReviewed || 0;
    var pct = Math.min(100, (todayRev / 10) * 100);
    document.getElementById("vocabDailyReadout").textContent =
      "今日已复习 " + todayRev + " / 10 词 · 当前词书待巩固 " + queueLen + " 词";
    document.getElementById("vocabVernierSwept").style.width = pct.toFixed(1) + "%";
    document.getElementById("vocabVernierCursor").style.left = pct.toFixed(1) + "%";
    document.getElementById("vocabVernierTag").textContent =
      String(todayRev).padStart(2, "0") + " / 10";

    document.getElementById("btnVocabListView").classList.toggle("active", vocabUi.mode === "list");
    document.getElementById("btnVocabCardView").classList.toggle("active", vocabUi.mode === "card");
    document.getElementById("vocabListSection").classList.toggle("hidden", vocabUi.mode !== "list");
    document
      .getElementById("vocabFlashcardSection")
      .classList.toggle("hidden", vocabUi.mode !== "card");

    if (vocabUi.mode === "list") {
      var filterBtn = document.getElementById("btnFilterWeakWords");
      filterBtn.textContent =
        "仅看模糊与需复习词: " + (vocabUi.onlyWeak ? "ON (" + filteredItems.length + ")" : "OFF");
      filterBtn.classList.toggle("active", vocabUi.onlyWeak);

      document.getElementById("btnMaskEn").textContent =
        "遮蔽英文: " + (vocabUi.maskEn ? "ON" : "OFF");
      document.getElementById("btnMaskZh").textContent =
        "遮蔽中文: " + (vocabUi.maskZh ? "ON" : "OFF");
      document.getElementById("btnMaskEn").classList.toggle("active", vocabUi.maskEn);
      document.getElementById("btnMaskZh").classList.toggle("active", vocabUi.maskZh);

      var ledgerEl = document.getElementById("vocabLedgerList");
      if (!filteredItems.length) {
        ledgerEl.innerHTML = vocabUi.onlyWeak
          ? '<div class="empty-ledger-note">当前词书中暂无标记为「模糊」或「需复习」的单词。可在列表中点击右侧状态按钮进行标记，或关闭筛选查看全书。</div>'
          : '<div class="empty-ledger-note">我的生词本为空。在翻译、听力或内置词书中点击「+ 加入生词本」，即可调用 AI 自动补全语境释义与记忆技巧。</div>';
        return;
      }

      var isUk = state.ttsAccent === "en-GB";
      var rows = [];
      for (var r = 0; r < filteredItems.length; r++) {
        var v = filteredItems[r];
        var memSt = getWordMemoryStatus(v.en);
        var phonText = "";
        if (!vocabUi.maskEn) {
          if (v.uk && v.us && v.uk !== v.us) {
            phonText = isUk
              ? "UK " + v.uk + " · US " + v.us
              : "US " + v.us + " · UK " + v.uk;
          } else {
            phonText = (isUk ? "UK " : "US ") + (v.us || v.uk || "");
          }
        }

        var inUserNotebook = state.vocabList.some(function (u) {
          return u.en.toLowerCase() === v.en.toLowerCase();
        });

        var aiNoteHtml = "";
        if ((v.contextMeaning || v.mnemonic) && !vocabUi.maskZh) {
          aiNoteHtml =
            '<div class="vocab-ai-note">' +
            (v.contextMeaning ? "<div>" + esc(v.contextMeaning) + "</div>" : "") +
            (v.mnemonic ? "<div>" + esc(v.mnemonic) + "</div>" : "") +
            "</div>";
        }

        var exHtml = "";
        if (v.example) {
          exHtml =
            '<div class="vocab-ex-block">' +
            '<div class="vocab-ex-en">' +
            '<button type="button" class="speaker-btn" data-speak-word="' +
            esc(v.example) +
            '" title="朗读真题例句" style="margin-right:6px;">' +
            SPEAKER_SVG +
            "<span>例句</span></button>" +
            '<span class="' +
            (vocabUi.maskEn ? "masked-text" : "") +
            '" data-peek="1">' +
            (vocabUi.maskEn ? esc(v.example) : wrapWords(v.example)) +
            "</span>" +
            "</div>" +
            (v.exampleZh
              ? '<div class="vocab-ex-zh"><span class="' +
                (vocabUi.maskZh ? "masked-text" : "") +
                '" data-peek="1">' +
                esc(v.exampleZh) +
                "</span></div>"
              : "") +
            "</div>";
        }

        var opsHtml = "";
        if (v.isNotebook) {
          var dueInfo = formatDueLabel(v.nextReview);
          opsHtml =
            '<div class="vocab-due-cell ' +
            (dueInfo.due ? "due-now" : "") +
            '">' +
            esc(dueInfo.text) +
            "</div>" +
            '<div class="vocab-ops-cell">' +
            '<button type="button" class="text-btn" data-ai-enrich-id="' +
            esc(v.vocabId) +
            '">AI 补全助记</button>' +
            '<button type="button" class="text-btn" data-del-vocab="' +
            esc(v.vocabId) +
            '">移除</button>' +
            "</div>";
        } else {
          opsHtml =
            '<div class="vocab-ops-cell">' +
            (inUserNotebook
              ? '<span class="eyebrow-meta">已入生词本</span>'
              : '<button type="button" class="text-btn" data-collect-book-word="' +
                esc(v.en) +
                '">+ 加入生词本 (AI)</button>') +
            "</div>";
        }

        rows.push(
          '<div class="vocab-row">' +
            '<div class="vocab-en-cell">' +
            '<div class="vocab-word-head">' +
            '<span class="' +
            (vocabUi.maskEn ? "masked-text" : "") +
            '" data-peek="1">' +
            esc(v.en) +
            "</span>" +
            '<button type="button" class="speaker-btn" data-speak-word="' +
            esc(v.en) +
            '" title="朗读单词">' +
            SPEAKER_SVG +
            "</button>" +
            "</div>" +
            (phonText ? '<div class="vocab-phonetic-sub">' + esc(phonText) + "</div>" : "") +
            (v.extraTag ? '<span class="vocab-tag-chip">' + esc(v.extraTag) + "</span>" : "") +
            "</div>" +
            '<div class="vocab-zh-cell">' +
            "<div>" +
            (v.pos ? '<span class="vocab-pos-badge">' + esc(v.pos) + "</span>" : "") +
            '<span class="' +
            (vocabUi.maskZh ? "masked-text" : "") +
            '" data-peek="1">' +
            esc(v.zh) +
            "</span>" +
            "</div>" +
            aiNoteHtml +
            exHtml +
            "</div>" +
            '<div class="vocab-right-col">' +
            '<div class="mem-status-group" role="group" aria-label="记忆状态标记">' +
            '<button type="button" class="mem-status-btn ' +
            (memSt === "known" ? "active-known" : "") +
            '" data-mem-word="' +
            esc(v.en) +
            '" data-mem-val="known">认识</button>' +
            '<button type="button" class="mem-status-btn ' +
            (memSt === "fuzzy" ? "active-fuzzy" : "") +
            '" data-mem-word="' +
            esc(v.en) +
            '" data-mem-val="fuzzy">模糊</button>' +
            '<button type="button" class="mem-status-btn ' +
            (memSt === "review" ? "active-review" : "") +
            '" data-mem-word="' +
            esc(v.en) +
            '" data-mem-val="review">需复习</button>' +
            "</div>" +
            opsHtml +
            "</div>" +
            "</div>"
        );
      }
      ledgerEl.innerHTML = rows.join("");
    } else {
      renderFlashcardStage(autoSpeakCard);
    }
  }

  function renderFlashcardStage(autoSpeak) {
    var stage = document.getElementById("flashcardStage");
    var allItems = getActiveBookNormalizedItems();
    if (!allItems.length) {
      stage.innerHTML =
        '<div class="empty-ledger-note">当前词书暂无词条，请切换至内置四级词书或在阅读中划词加入生词本。</div>';
      return;
    }

    var queue = getDueVocabQueue();
    if (!queue.length) {
      stage.innerHTML =
        '<div class="fc-meta-top"><span>SM-2 SCHEDULER</span><span>ALL CLEAR</span></div>' +
        '<h2 class="fc-word-hero" style="font-size:1.6rem;">当前筛选条件下的待复习词已全部完成</h2>' +
        '<p class="sidebar-note" style="margin-bottom:20px;">今日已复习 ' +
        (ensureTodayActivity().vocabReviewed || 0) +
        " 词。如需通刷当前词书全部词条，可开启提前巩固轮次。</p>" +
        '<button type="button" class="ink-btn small" id="btnReviewAhead">通刷巩固本册全部词条</button>';
      return;
    }

    var card = queue[0];
    var cardIdKey = card.vocabId || card.en;
    var changedCard = vocabUi.activeCardKey !== cardIdKey;
    vocabUi.activeCardKey = cardIdKey;
    var dispPhon = state.ttsAccent === "en-GB" ? card.uk || card.us : card.us || card.uk;

    stage.innerHTML =
      '<div class="fc-meta-top">' +
      "<span>QUEUE REMAINING: " +
      queue.length +
      " (" +
      esc(state.ttsAccent) +
      ")</span>" +
      "<span>STATUS: " +
      esc((getWordMemoryStatus(card.en) || "UNMARKED").toUpperCase()) +
      "</span>" +
      "</div>" +
      '<h2 class="fc-word-hero">' +
      esc(card.en) +
      "</h2>" +
      '<div class="fc-phonetic">' +
      esc(dispPhon || "") +
      ' <button type="button" class="speaker-btn" id="btnFcSpeak" style="margin-left:8px;">' +
      SPEAKER_SVG +
      "<span>朗读 [R]</span></button></div>" +
      '<div class="fc-back-area">' +
      (vocabUi.cardFlipped
        ? '<div class="fc-meaning-text">' +
          (card.pos ? '<span class="vocab-pos-badge">' + esc(card.pos) + "</span>" : "") +
          esc(card.zh) +
          "</div>" +
          (card.contextMeaning || card.mnemonic
            ? '<div class="vocab-ai-note" style="margin-bottom:10px;">' +
              (card.contextMeaning ? "<div>" + esc(card.contextMeaning) + "</div>" : "") +
              (card.mnemonic ? "<div>" + esc(card.mnemonic) + "</div>" : "") +
              "</div>"
            : "") +
          (card.example
            ? '<div class="fc-example-text">' +
              '<button type="button" class="speaker-btn" data-speak-word="' +
              esc(card.example) +
              '" style="margin-right:6px;">' +
              SPEAKER_SVG +
              "<span>例句</span></button>" +
              wrapWords(card.example) +
              (card.exampleZh
                ? '<div style="font-family:var(--font-sans);font-size:12.5px;margin-top:4px;">' +
                  esc(card.exampleZh) +
                  "</div>"
                : "") +
              "</div>"
            : "")
        : '<button type="button" class="ghost-btn" id="btnFcFlip">点击翻面查看释义与真题例句 [Space]</button>') +
      "</div>" +
      (vocabUi.cardFlipped
        ? '<div class="fc-controls-grid">' +
          '<button type="button" class="fc-rate-btn forget" data-sm2-grade="1">' +
          '<span class="fc-rate-title">1 / 需复习</span>' +
          '<span class="fc-rate-sub">标记需复习 · 10 分钟后重现</span>' +
          "</button>" +
          '<button type="button" class="fc-rate-btn" data-sm2-grade="2">' +
          '<span class="fc-rate-title">2 / 模糊</span>' +
          '<span class="fc-rate-sub">标记模糊 · 1 天后短距复习</span>' +
          "</button>" +
          '<button type="button" class="fc-rate-btn know" data-sm2-grade="3">' +
          '<span class="fc-rate-title">3 / 认识</span>' +
          '<span class="fc-rate-sub">标记已认识 · SM-2 延长间隔</span>' +
          "</button>" +
          "</div>"
        : "");

    if (autoSpeak || changedCard) {
      speakEnglishText(card.en, 0.95);
    }
  }

  /* ==========================================================================
     模块 04 // 错题本（翻译错句原地重练对比 + 听力错题归档）
     ========================================================================== */
  var mistakeUi = {
    subTab: "tr", // 'tr' | 'ls'
    repracticeOpenId: null,
    lsRepracticeOpenId: null,
    lsRepracticePicked: {}
  };

  function buildErrataMarkdown() {
    var today = getTodayKey();
    var lines = [];
    lines.push("# CET ATELIER 错题归档 (" + today + ")");
    lines.push("");
    lines.push("## 一、翻译错句 (" + state.mistakes.translations.length + ")");
    lines.push("");
    if (!state.mistakes.translations.length) {
      lines.push("> 暂无翻译错句记录。");
      lines.push("");
    } else {
      for (var i = 0; i < state.mistakes.translations.length; i++) {
        var m = state.mistakes.translations[i];
        lines.push(
          "### " +
            (i + 1) +
            ". [" +
            (m.level || "CET-4") +
            "] " +
            (m.qTitle || "翻译练习") +
            (m.issueTag ? " · " + m.issueTag : "")
        );
        lines.push("- **中文原句**：" + (m.chinese || ""));
        lines.push("- **当时错译**：~~" + (m.userTranslation || "") + "~~");
        lines.push("- **标准改法**：" + (m.corrected || ""));
        if (m.lastRewrite) {
          lines.push("- **二次重译**：" + m.lastRewrite);
        }
        if (m.explanation) {
          lines.push("- **红笔解析**：" + m.explanation);
        }
        lines.push("");
      }
    }

    lines.push("## 二、听力错题 (" + state.mistakes.listenings.length + ")");
    lines.push("");
    if (!state.mistakes.listenings.length) {
      lines.push("> 暂无听力错题记录。");
      lines.push("");
    } else {
      for (var j = 0; j < state.mistakes.listenings.length; j++) {
        var lm = state.mistakes.listenings[j];
        lines.push("### " + (j + 1) + ". [" + (lm.level || "CET-4") + "] " + (lm.setTitle || "听力练习"));
        lines.push("- **题干**：" + (lm.prompt || ""));
        if (lm.options) {
          ["A", "B", "C", "D"].forEach(function (k) {
            if (lm.options[k]) lines.push("  - " + k + ". " + lm.options[k]);
          });
        }
        lines.push("- **误选 / 正解**：误选 `" + (lm.userChoice || "未选") + "` -> 正解 `" + (lm.answer || "") + "`");
        if (lm.evidenceEn) {
          lines.push("- **证据原句**：" + lm.evidenceEn + (lm.evidenceZh ? "（" + lm.evidenceZh + "）" : ""));
        }
        if (lm.explanation) {
          lines.push("- **中文解析**：" + lm.explanation);
        }
        lines.push("");
      }
    }
    return lines.join("\n");
  }

  function renderMistakeModule() {
    var trArr = state.mistakes.translations;
    var lsArr = state.mistakes.listenings;
    var total = trArr.length + lsArr.length;

    document.getElementById("mistakeCountSerif").textContent = String(total).padStart(2, "0");
    document
      .getElementById("btnMistakeTabTr")
      .classList.toggle("active", mistakeUi.subTab === "tr");
    document
      .getElementById("btnMistakeTabLs")
      .classList.toggle("active", mistakeUi.subTab === "ls");
    document.getElementById("btnMistakeTabTr").textContent = "翻译错句 (" + trArr.length + ")";
    document.getElementById("btnMistakeTabLs").textContent = "听力错题 (" + lsArr.length + ")";

    var trEl = document.getElementById("mistakeTrList");
    var lsEl = document.getElementById("mistakeLsList");
    trEl.classList.toggle("hidden", mistakeUi.subTab !== "tr");
    lsEl.classList.toggle("hidden", mistakeUi.subTab !== "ls");

    if (mistakeUi.subTab === "tr") {
      if (!trArr.length) {
        trEl.innerHTML =
          '<div class="empty-ledger-note">暂无翻译错句。在「01 / 翻译」红笔批改结果旁点击「+ 收录错句本」即可归档。</div>';
        return;
      }
      var tHtml = [];
      for (var i = 0; i < trArr.length; i++) {
        var m = trArr[i];
        var isOpen = mistakeUi.repracticeOpenId === m.id;
        tHtml.push(
          '<div class="errata-item">' +
            '<div class="errata-head">' +
            '<span class="errata-source-tag">' +
            esc(m.level + " // " + m.qTitle + " // " + (m.issueTag || "错句归档")) +
            "</span>" +
            "<div>" +
            '<button type="button" class="ghost-btn small" data-toggle-repractice="' +
            esc(m.id) +
            '">' +
            (isOpen ? "收起重练" : "隐去解析重练") +
            "</button> " +
            '<button type="button" class="text-btn" data-del-tr-mistake="' +
            esc(m.id) +
            '">已攻克 (移出)</button>' +
            "</div>" +
            "</div>" +
            '<div class="errata-zh">' +
            esc(m.chinese) +
            "</div>" +
            (!isOpen
              ? '<div class="errata-diff-line">' +
                buildInlineRedPenHtml(m.userTranslation, m.corrected, false) +
                "</div>" +
                '<div class="sidebar-note">' +
                esc(m.explanation || "") +
                "</div>"
              : '<div class="repractice-box">' +
                '<div class="eyebrow" style="margin-bottom:6px;">RE-TRANSLATE // 已隐去参考译文与红笔批注，请独立重写</div>' +
                '<textarea class="paper-textarea compact" rows="2" id="repracticeInput-' +
                esc(m.id) +
                '" placeholder="在此重新翻译上方中文句...">' +
                esc(m.lastRewrite || "") +
                "</textarea>" +
                '<div class="panel-btn-row">' +
                '<button type="button" class="ink-btn small" data-submit-repractice="' +
                esc(m.id) +
                '">核对并对比新旧译文</button>' +
                "</div>" +
                (m.lastRewrite
                  ? '<div class="compare-result-grid">' +
                    '<div><div class="compare-col-label">01 / 当时错译</div><div style="color:var(--rust);text-decoration:line-through;font-family:var(--font-serif);">' +
                    esc(m.userTranslation) +
                    "</div></div>" +
                    '<div><div class="compare-col-label">02 / 本次重译</div><div style="font-family:var(--font-serif);font-weight:600;">' +
                    wrapWords(m.lastRewrite) +
                    "</div></div>" +
                    '<div><div class="compare-col-label">03 / 标准参考改法</div><div style="color:var(--pine);font-family:var(--font-serif);">' +
                    wrapWords(m.corrected) +
                    "</div></div>" +
                    "</div>"
                  : "") +
                "</div>") +
            "</div>"
        );
      }
      trEl.innerHTML = tHtml.join("");
    } else {
      if (!lsArr.length) {
        lsEl.innerHTML =
          '<div class="empty-ledger-note">暂无听力错题。在「02 / 听力」交卷复盘后点击错题旁的「+ 收录错题本」即可归档。</div>';
        return;
      }
      var lHtml = [];
      for (var j = 0; j < lsArr.length; j++) {
        var lm = lsArr[j];
        var lsOpen = mistakeUi.lsRepracticeOpenId === lm.id;
        var rePicked = mistakeUi.lsRepracticePicked[lm.id] || "";
        var optKeys = ["A", "B", "C", "D"];
        var reOptsHtml = "";
        if (lsOpen && lm.options) {
          var ro = [];
          for (var ok = 0; ok < optKeys.length; ok++) {
            var key = optKeys[ok];
            var optText = lm.options[key] || "";
            if (!optText) continue;
            var btnCls = "errata-reopt-btn";
            if (rePicked) {
              if (key === lm.answer) btnCls += " is-right";
              else if (key === rePicked && rePicked !== lm.answer) btnCls += " is-wrong";
            }
            ro.push(
              '<button type="button" class="' +
                btnCls +
                '" data-ls-reopt-id="' +
                esc(lm.id) +
                '" data-ls-reopt-key="' +
                key +
                '"><strong>' +
                key +
                ".</strong> " +
                esc(optText) +
                "</button>"
            );
          }
          reOptsHtml =
            '<div class="repractice-box">' +
            '<div class="eyebrow" style="margin-bottom:6px;">RE-LISTEN // 已隐去答案与解析，请重听证据句并重新作答' +
            (lm.evidenceEn
              ? ' <button type="button" class="text-btn" data-speak-word="' +
                esc(lm.evidenceEn) +
                '">[播报证据句]</button>'
              : "") +
            "</div>" +
            '<div class="errata-repractice-options">' +
            ro.join("") +
            "</div>" +
            (rePicked
              ? '<div class="sidebar-note" style="margin-top:10px;color:' +
                (rePicked === lm.answer ? "var(--pine)" : "var(--rust)") +
                ';font-weight:600;">' +
                (rePicked === lm.answer
                  ? "重练正确 // 正解 " + esc(lm.answer) + "（可点击右上角「已攻克」移出错题本）"
                  : "重练仍有误 // 你选了 " + esc(rePicked) + "，正解为 " + esc(lm.answer)) +
                "</div>" +
                (lm.explanation
                  ? '<div class="sidebar-note">解析：' + esc(lm.explanation) + "</div>"
                  : "")
              : "") +
            "</div>";
        }

        lHtml.push(
          '<div class="errata-item">' +
            '<div class="errata-head">' +
            '<span class="errata-source-tag">' +
            esc(lm.level + " // " + lm.setTitle) +
            "</span>" +
            "<div>" +
            '<button type="button" class="ghost-btn small" data-toggle-ls-repractice="' +
            esc(lm.id) +
            '">' +
            (lsOpen ? "收起重练" : "隐去解析重练") +
            "</button> " +
            '<button type="button" class="text-btn" data-del-ls-mistake="' +
            esc(lm.id) +
            '">已攻克 (移出)</button>' +
            "</div>" +
            "</div>" +
            '<div class="mc-q-title" style="margin-bottom:8px;">' +
            wrapWords(lm.prompt) +
            "</div>" +
            (!lsOpen
              ? '<div style="font-size:13.5px;color:var(--rust);text-decoration:line-through;margin-bottom:4px;">误选 ' +
                esc(lm.userChoice) +
                ": " +
                esc((lm.options && lm.options[lm.userChoice]) || "") +
                "</div>" +
                '<div style="font-size:13.5px;color:var(--pine);font-weight:600;margin-bottom:8px;">正解 ' +
                esc(lm.answer) +
                ": " +
                wrapWords((lm.options && lm.options[lm.answer]) || "") +
                "</div>" +
                (lm.evidenceEn
                  ? '<div class="ai-err-analysis-box">' +
                    '<div><strong>证据原句：</strong><span class="lookup-zone">' +
                    wrapWords(lm.evidenceEn) +
                    '</span> <button type="button" class="text-btn" data-speak-word="' +
                    esc(lm.evidenceEn) +
                    '">播报此句</button></div>' +
                    '<div class="sidebar-note">' +
                    esc(lm.evidenceZh || "") +
                    "</div>" +
                    '<div class="sidebar-note" style="margin-top:4px;">解析：' +
                    esc(lm.explanation || "") +
                    "</div>" +
                    "</div>"
                  : "")
              : reOptsHtml) +
            "</div>"
        );
      }
      lsEl.innerHTML = lHtml.join("");
    }
  }

  /* ==========================================================================
     模块 05 // 极简打卡热力图 & 气象站实体墨印
     ========================================================================== */
  var selectedHeatmapDate = getTodayKey();

  function getActivityLevel(act) {
    if (!act) return 0;
    var score =
      (act.trCount || 0) * 2 +
      (act.lsCount || 0) * 2 +
      Math.floor((act.vocabReviewed || 0) / 5) +
      (act.stamped ? 1 : 0);
    if (score <= 0) return 0;
    if (score <= 2) return 1;
    if (score <= 4) return 2;
    return 3;
  }

  function isTodayGoalMet(act) {
    if (!act) return false;
    return (act.trCount || 0) >= 1 || (act.lsCount || 0) >= 1 || (act.vocabReviewed || 0) >= 10;
  }

  function renderCheckinModule() {
    var todayKey = getTodayKey();
    var todayAct = ensureTodayActivity();

    // 统计总打卡天数
    var keys = Object.keys(state.dailyActivity);
    var totalStamped = 0;
    for (var i = 0; i < keys.length; i++) {
      if (state.dailyActivity[keys[i]] && state.dailyActivity[keys[i]].stamped) {
        totalStamped++;
      }
    }
    document.getElementById("checkinDaysSerif").textContent = String(totalStamped).padStart(2, "0");
    document.getElementById("checkinTodayDateLabel").textContent = "TODAY // " + dotDate(todayKey);

    // 三项达标列表
    var c1 = (todayAct.trCount || 0) >= 1;
    var c2 = (todayAct.lsCount || 0) >= 1;
    var c3 = (todayAct.vocabReviewed || 0) >= 10;
    document.getElementById("checkinCriteriaList").innerHTML =
      '<li class="criterion-item ' +
      (c1 ? "met" : "") +
      '"><span>完成 1 篇翻译批改</span><span class="criterion-val">' +
      (todayAct.trCount || 0) +
      " / 1 " +
      (c1 ? "[达标]" : "") +
      "</span></li>" +
      '<li class="criterion-item ' +
      (c2 ? "met" : "") +
      '"><span>完成 1 篇听力交卷</span><span class="criterion-val">' +
      (todayAct.lsCount || 0) +
      " / 1 " +
      (c2 ? "[达标]" : "") +
      "</span></li>" +
      '<li class="criterion-item ' +
      (c3 ? "met" : "") +
      '"><span>闪卡复习 10 个生词</span><span class="criterion-val">' +
      (todayAct.vocabReviewed || 0) +
      " / 10 " +
      (c3 ? "[达标]" : "") +
      "</span></li>";

    var noteInput = document.getElementById("checkinNoteInput");
    if (document.activeElement !== noteInput) {
      noteInput.value = todayAct.note || "";
    }

    var met = isTodayGoalMet(todayAct);
    var stampBtn = document.getElementById("btnStampCheckin");
    var hintEl = document.getElementById("checkinHintText");
    if (todayAct.stamped) {
      stampBtn.disabled = false;
      stampBtn.textContent = "更新今日复盘笔记";
      hintEl.textContent = "今日已盖章 // " + (todayAct.stampedAt || dotDate(todayKey));
    } else if (met) {
      stampBtn.disabled = false;
      stampBtn.textContent = "达标盖章打卡";
      hintEl.textContent = "已满足今日微目标，可点击盖章";
    } else {
      stampBtn.disabled = true;
      stampBtn.textContent = "未达标（完成任一微目标后解锁）";
      hintEl.textContent = "完成 1 篇翻译 / 1 篇听力 / 复习 10 词即可打卡";
    }

    // 气象站实体矩形墨印展示
    var inkStamp = document.getElementById("checkinInkStamp");
    if (todayAct.stamped) {
      document.getElementById("stampDateText").textContent = "LOGGED // " + dotDate(todayKey);
      inkStamp.classList.remove("hidden");
    } else {
      inkStamp.classList.add("hidden");
    }

    // 构建近 12 周（84 天，按周一至周日对齐）冰蓝矿物热力矩阵
    var now = new Date();
    var dayOfWeek = (now.getDay() + 6) % 7; // 周一=0 ... 周日=6
    var endOfThisWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (6 - dayOfWeek));
    var start84 = new Date(
      endOfThisWeek.getFullYear(),
      endOfThisWeek.getMonth(),
      endOfThisWeek.getDate() - 83
    );

    var cellsHtml = [];
    for (var d = 0; d < 84; d++) {
      var curDate = new Date(start84.getFullYear(), start84.getMonth(), start84.getDate() + d);
      var dKey = formatDateKey(curDate);
      var isFuture = dKey > todayKey;
      var act = state.dailyActivity[dKey];
      var lv = isFuture ? 0 : getActivityLevel(act);
      var cls = ["hm-cell", "lv-" + lv];
      if (dKey === todayKey) cls.push("today");
      if (dKey === selectedHeatmapDate) cls.push("selected");
      cellsHtml.push(
        '<button type="button" class="' +
          cls.join(" ") +
          '" data-hm-date="' +
          dKey +
          '" title="' +
          dotDate(dKey) +
          '" ' +
          (isFuture ? "disabled" : "") +
          "></button>"
      );
    }
    document.getElementById("heatmapMatrix").innerHTML = cellsHtml.join("");
    renderHeatmapInspector(selectedHeatmapDate);
  }

  function renderHeatmapInspector(dateKey) {
    var box = document.getElementById("heatmapDayDetail");
    var act = state.dailyActivity[dateKey];
    if (!act || ((act.trCount || 0) === 0 && (act.lsCount || 0) === 0 && (act.vocabReviewed || 0) === 0 && !act.stamped)) {
      box.innerHTML =
        "<strong>" + dotDate(dateKey) + "</strong> // 当日暂无练习或打卡记录。";
      return;
    }
    box.innerHTML =
      "<div><strong>" +
      dotDate(dateKey) +
      "</strong> // " +
      (act.stamped ? "已盖章打卡" : "已练习未盖章") +
      " · 翻译 " +
      (act.trCount || 0) +
      " 篇 · 听力 " +
      (act.lsCount || 0) +
      " 篇 · 复习生词 " +
      (act.vocabReviewed || 0) +
      " 个</div>" +
      (act.note
        ? '<div class="sidebar-note" style="margin-top:6px;">复盘笔记：' + esc(act.note) + "</div>"
        : "");
  }

  /* ==========================================================================
     API 配置、JSON 备份导出与微信双端文本同步码（UTF-8 Base64）
     ========================================================================== */
  function encodeUtf8Base64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return window.btoa(bin);
  }

  function decodeUtf8Base64(b64) {
    var bin = window.atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function buildExportPayload() {
    // 同步码默认不含私密 apiKey，确保通过微信转发安全无泄露风险
    var cloned = JSON.parse(JSON.stringify(state));
    if (cloned.apiConfig) {
      cloned.apiConfig.apiKey = "";
    }
    return {
      version: 2,
      exportedAt: nowTimeLabel(),
      snowEnabled: window.CET_SNOW ? window.CET_SNOW.isEnabled() : true,
      appState: cloned
    };
  }

  function applyImportedPayload(payload) {
    var incoming = payload && payload.appState ? payload.appState : payload;
    if (!incoming || typeof incoming !== "object" || (!incoming.trRecords && !incoming.vocabList)) {
      throw new Error("无效的备份数据结构");
    }
    var keepApi = Object.assign({}, state.apiConfig);
    var defs = getDefaultState();
    state = Object.assign(defs, incoming);
    // 兼容旧版本同步码：补齐新增的词库状态、自定义词包、生词本与 AI 听力字段
    if (!state.vocabStatusMap || typeof state.vocabStatusMap !== "object") state.vocabStatusMap = {};
    if (!Array.isArray(state.customBookWords)) state.customBookWords = [];
    if (!Array.isArray(state.customListenings)) state.customListenings = [];
    if (!Array.isArray(state.customTranslations)) state.customTranslations = [];
    if (!Array.isArray(state.customWritings)) state.customWritings = [];
    if (!Array.isArray(state.vocabList)) state.vocabList = [];
    if (state.trMode !== "writing") state.trMode = "translate";
    if (!state.selectedWrId) state.selectedWrId = "cet4-wr-01";
    state.showTrHints = Boolean(state.showTrHints);
    if (state.ttsAccent !== "en-GB") state.ttsAccent = "en-US";
    state.selectedVocabBook = window.CET_DICT && window.CET_DICT.normalizeBookId
      ? window.CET_DICT.normalizeBookId(state.selectedVocabBook || "core")
      : state.selectedVocabBook || "core";
    if (!state.mistakes) state.mistakes = { translations: [], listenings: [] };
    if (window.CET_DICT && window.CET_DICT.registerCustomWords) {
      window.CET_DICT.registerCustomWords(state.customBookWords);
    }
    state.apiConfig = Object.assign({}, defs.apiConfig, incoming.apiConfig || {});
    // 保留本机已配置的 API Key，除非备份中明确含有非空 Key
    if (!incoming.apiConfig || !incoming.apiConfig.apiKey) {
      state.apiConfig.apiKey = keepApi.apiKey;
    }
    saveAppState();
    syncLevelButtons();
    ListenEngine.loadSet(findListeningById(state.selectedLsId, state.level) || getListeningsForLevel(state.level)[0]);
    renderTranslateModule();
    renderListenModule();
    renderVocabModule();
    renderMistakeModule();
    renderCheckinModule();
  }

  function openSettingsModal() {
    var keyInput = document.getElementById("cfgApiKey");
    var visBtn = document.getElementById("btnToggleApiKeyVis");
    var testFb = document.getElementById("cfgTestFeedback");
    document.getElementById("cfgBaseUrl").value =
      state.apiConfig.baseUrl || "https://api.siliconflow.cn/v1";
    keyInput.value = state.apiConfig.apiKey || "";
    keyInput.type = "password";
    if (visBtn) visBtn.textContent = "显示";
    document.getElementById("cfgModelName").value =
      state.apiConfig.model || "Qwen/Qwen2.5-7B-Instruct";
    if (testFb) {
      testFb.textContent = "";
      testFb.classList.add("hidden");
    }
    document.getElementById("syncFeedback").textContent = "";
    document.getElementById("settingsModal").classList.remove("hidden");
  }

  async function handleTestApiConnection() {
    var baseUrlInput = document.getElementById("cfgBaseUrl");
    var apiKeyInput = document.getElementById("cfgApiKey");
    var modelInput = document.getElementById("cfgModelName");

    var cleanBase = sanitizeBaseUrl(baseUrlInput.value);
    var cleanKey = sanitizeApiKey(apiKeyInput.value);
    var cleanModel = sanitizeModelName(modelInput.value);

    // 自动回写净化后的去除首尾空格/多余斜杠的值
    baseUrlInput.value = cleanBase;
    apiKeyInput.value = cleanKey;
    modelInput.value = cleanModel;

    var endpoint = buildChatEndpoint(cleanBase);
    var testBtn = document.getElementById("btnTestApiConfig");
    var testFb = document.getElementById("cfgTestFeedback");

    function showTestResult(isOk, text) {
      if (!testFb) return;
      testFb.style.color = isOk ? "var(--pine)" : "var(--rust)";
      testFb.style.fontWeight = "600";
      testFb.style.wordBreak = "break-all";
      testFb.textContent = text;
      testFb.classList.remove("hidden");
    }

    if (!cleanKey) {
      showTestResult(false, "连接失败 // 请先输入或粘贴 API Key");
      apiKeyInput.focus();
      return;
    }

    testBtn.disabled = true;
    testBtn.textContent = "测试中...";
    showTestResult(true, "正在请求 " + endpoint + " ...");
    testFb.style.color = "var(--ink-muted)";

    try {
      await sendOpenAiChatRequest({
        baseUrl: cleanBase,
        apiKey: cleanKey,
        model: cleanModel,
        timeoutMs: 18000,
        payload: {
          messages: [{ role: "user", content: "hi" }],
          max_tokens: 12
        }
      });
      showTestResult(true, "连接成功 // " + cleanModel + " 响应正常 (" + endpoint + ")");
    } catch (err) {
      showTestResult(false, "连接失败 // " + formatApiDiagnosticError(err, endpoint));
    } finally {
      testBtn.disabled = false;
      testBtn.textContent = "测试连接";
    }
  }

  function closeSettingsModal() {
    document.getElementById("settingsModal").classList.add("hidden");
  }

  /* ==========================================================================
     翻译 25 分钟考场倒计时器 (TrTimer)
     ========================================================================== */
  var TrTimer = {
    totalSec: 25 * 60,
    remainSec: 25 * 60,
    running: false,
    timerId: null,

    format: function (sec) {
      var s = Math.max(0, sec);
      var mm = String(Math.floor(s / 60)).padStart(2, "0");
      var ss = String(s % 60).padStart(2, "0");
      return mm + ":" + ss;
    },

    render: function () {
      var btn = document.getElementById("btnTrTimerToggle");
      var resetBtn = document.getElementById("btnTrTimerReset");
      if (!btn) return;
      var label = this.running
        ? "暂停计时 [" + this.format(this.remainSec) + "]"
        : this.remainSec < this.totalSec && this.remainSec > 0
        ? "继续计时 [" + this.format(this.remainSec) + "]"
        : "考场计时 [" + this.format(this.remainSec) + "]";
      btn.textContent = label;
      btn.classList.toggle("timer-running", this.running && this.remainSec > 180);
      btn.classList.toggle("timer-urgent", this.remainSec <= 180);
      if (resetBtn) {
        resetBtn.classList.toggle("hidden", !this.running && this.remainSec === this.totalSec);
      }
    },

    toggle: function () {
      var self = this;
      if (this.running) {
        this.pause();
        return;
      }
      if (this.remainSec <= 0) {
        this.remainSec = this.totalSec;
      }
      var alertEl = document.getElementById("trTimerAlertBanner");
      if (alertEl) alertEl.classList.add("hidden");
      this.running = true;
      this.render();
      this.timerId = window.setInterval(function () {
        self.remainSec -= 1;
        if (self.remainSec <= 0) {
          self.remainSec = 0;
          self.pause();
          if (alertEl) alertEl.classList.remove("hidden");
          showToast("25 分钟考场计时已结束，仍可继续作答或提交批改");
        } else {
          self.render();
        }
      }, 1000);
    },

    pause: function () {
      this.running = false;
      if (this.timerId) {
        window.clearInterval(this.timerId);
        this.timerId = null;
      }
      this.render();
    },

    reset: function () {
      this.pause();
      this.remainSec = this.totalSec;
      var alertEl = document.getElementById("trTimerAlertBanner");
      if (alertEl) alertEl.classList.add("hidden");
      this.render();
    }
  };

  /* ==========================================================================
     外部自定义 JSON 词包 / 题包导入与模板下载（合并写入 localStorage，不覆盖内置题库）
     ========================================================================== */
  function downloadTextFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadPackTemplateJson() {
    var template = {
      packName: "CET-ATELIER 自定义词包与题包示例",
      level: state.level,
      vocab: [
        {
          word: "perseverance",
          level: state.level,
          book: "core",
          uk: "/ˌpɜːsəˈvɪərəns/",
          us: "/ˌpɜːrsəˈvɪrəns/",
          pos: "n.",
          zh: "毅力，坚持不懈",
          example: "Success in language learning requires steady perseverance.",
          exampleZh: "语言学习的成功需要持之以恒的毅力。"
        }
      ],
      translations: [
        {
          level: state.level,
          title: "示例自定义翻译题：二十四节气与生活",
          chinese: "二十四节气不仅指导着中国古代农耕，也悄然融入了当代人的四季饮食与起居习惯之中。",
          hints: [{ zh: "融入", en: "blend into" }],
          reference: "The 24 Solar Terms not only guided ancient Chinese farming, but also quietly blend into modern people's seasonal diet and daily routines."
        }
      ],
      listenings: [
        {
          level: state.level,
          category: "News Report // 自定义听力",
          title: "示例自定义听力：城市社区花园",
          transcript: [
            { id: "s1", speaker: "narrator", en: "Several neighborhoods have turned vacant lots into shared vegetable gardens for local families.", zh: "多个社区将闲置空地改造成供当地家庭共享的菜园。" },
            { id: "s2", speaker: "narrator", en: "Residents say gardening together has strengthened neighborhood trust and lowered grocery bills.", zh: "居民们表示，共同种菜增强了邻里信任并降低了日常买菜开支。" }
          ],
          questions: [
            {
              prompt: "What benefit did residents mention about the shared gardens?",
              options: {
                A: "Free parking spaces.",
                B: "Stronger neighborhood trust and lower grocery bills.",
                C: "Longer subway operating hours.",
                D: "Higher housing prices."
              },
              answer: "B",
              evidenceSentenceId: "s2",
              explanation: "第 2 句指出共同种菜增强了邻里信任并降低了买菜开支。"
            }
          ]
        }
      ]
    };
    downloadTextFile(
      "cet-atelier-pack-template.json",
      JSON.stringify(template, null, 2),
      "application/json;charset=utf-8"
    );
    showToast("已下载模板示例 cet-atelier-pack-template.json");
  }

  function handleImportCustomPackFile(file) {
    if (!file) return;
    var fbEl = document.getElementById("packImportFeedback");
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var raw = JSON.parse(String(ev.target.result || ""));
        var defaultLevel = raw && raw.level === "CET-6" ? "CET-6" : state.level;
        var addedVocab = 0;
        var addedTr = 0;
        var addedLs = 0;

        // 1. 支持直接导入词汇数组，或对象中的 vocab / words 字段
        var vocabArr = Array.isArray(raw)
          ? raw
          : Array.isArray(raw && raw.vocab)
          ? raw.vocab
          : Array.isArray(raw && raw.words)
          ? raw.words
          : [];

        if (!Array.isArray(state.customBookWords)) state.customBookWords = [];
        var existingWordKeys = {};
        for (var eIdx = 0; eIdx < state.customBookWords.length; eIdx++) {
          var ew = state.customBookWords[eIdx];
          existingWordKeys[(ew.level || "CET-4") + "::" + (ew.book || "core") + "::" + String(ew.word || "").toLowerCase()] = true;
        }

        for (var vi = 0; vi < vocabArr.length; vi++) {
          var item = vocabArr[vi];
          var wStr = String((item && (item.word || item.en || item.name)) || "").trim();
          if (!wStr) continue;
          var wLvl = item.level === "CET-6" ? "CET-6" : item.level === "CET-4" ? "CET-4" : defaultLevel;
          var wBook = window.CET_DICT && window.CET_DICT.normalizeBookId
            ? window.CET_DICT.normalizeBookId(item.book || "core")
            : item.book || "core";
          if (wBook === "user_notebook") wBook = "core";
          var k = wLvl + "::" + wBook + "::" + wStr.toLowerCase();
          if (existingWordKeys[k]) continue;
          existingWordKeys[k] = true;
          var zhText = item.zh || item.meaning || "";
          if (!zhText && Array.isArray(item.trans)) {
            zhText = item.trans.map(function (t) { return (t.pos ? t.pos + " " : "") + (t.cn || t.zh || ""); }).join("；");
          }
          state.customBookWords.push({
            word: wStr,
            level: wLvl,
            book: wBook,
            uk: item.uk || item.ukphone || item.phonetic || "",
            us: item.us || item.usphone || item.phonetic || "",
            pos: item.pos || "",
            zh: zhText || "自定义导入词条",
            example: item.example || "",
            exampleZh: item.exampleZh || "",
            extraTag: "自定义词包"
          });
          addedVocab++;
        }

        // 2. 导入自定义翻译题
        var trArr = raw && Array.isArray(raw.translations) ? raw.translations : [];
        for (var ti = 0; ti < trArr.length; ti++) {
          var tItem = trArr[ti];
          if (!tItem || !tItem.chinese) continue;
          var tLvl = tItem.level === "CET-6" ? "CET-6" : tItem.level === "CET-4" ? "CET-4" : defaultLevel;
          var nextTrNo = String(getTranslationsForLevel(tLvl).length + 1).padStart(2, "0");
          state.customTranslations.push({
            id: "pack-tr-" + Date.now() + "-" + ti,
            level: tLvl,
            no: nextTrNo,
            source: tItem.source || tLvl + " 自定义题包",
            title: tItem.title || "导入翻译题 " + nextTrNo,
            chinese: String(tItem.chinese).trim(),
            hints: Array.isArray(tItem.hints) ? tItem.hints : [],
            reference: String(tItem.reference || "").trim(),
            custom: true
          });
          addedTr++;
        }

        // 3. 导入自定义听力套题
        var lsArr = raw && Array.isArray(raw.listenings) ? raw.listenings : [];
        for (var li = 0; li < lsArr.length; li++) {
          var lItem = lsArr[li];
          if (!lItem || !Array.isArray(lItem.transcript) || !lItem.transcript.length) continue;
          var lLvl = lItem.level === "CET-6" ? "CET-6" : lItem.level === "CET-4" ? "CET-4" : defaultLevel;
          var normSet = normalizeGeneratedListeningSet(lItem, lItem.category || "Custom Pack", lLvl);
          normSet.id = "pack-ls-" + Date.now() + "-" + li;
          state.customListenings.push(normSet);
          addedLs++;
        }

        if (addedVocab + addedTr + addedLs === 0) {
          throw new Error("未检测到可导入的新词汇或题目（可能为空或已全部存在）");
        }

        if (window.CET_DICT && window.CET_DICT.registerCustomWords) {
          window.CET_DICT.registerCustomWords(state.customBookWords);
        }
        saveAppState();
        renderTranslateModule();
        renderListenModule();
        renderVocabModule(false);
        var summary =
          "导入成功 // 新增词条 " +
          addedVocab +
          " · 翻译题 " +
          addedTr +
          " · 听力套题 " +
          addedLs;
        if (fbEl) fbEl.textContent = summary;
        showToast(summary);
      } catch (err) {
        var msg = "词包/题包导入失败：" + (err.message || "JSON 格式有误");
        if (fbEl) fbEl.textContent = msg;
        showToast(msg);
      }
    };
    reader.readAsText(file);
  }

  /* ==========================================================================
     打卡小票 PNG 图片导出（HTML5 Canvas 黑白极简冬季刊物排印风）
     ========================================================================== */
  function exportCheckinReceiptPng() {
    var todayKey = getTodayKey();
    var todayAct = ensureTodayActivity();
    var noteInputEl = document.getElementById("checkinNoteInput");
    var noteVal = (noteInputEl && noteInputEl.value.trim()) || todayAct.note || "今日保持克制而持续的输入与输出。";

    var keys = Object.keys(state.dailyActivity || {});
    var totalStamped = 0;
    for (var i = 0; i < keys.length; i++) {
      if (state.dailyActivity[keys[i]] && state.dailyActivity[keys[i]].stamped) {
        totalStamped++;
      }
    }

    var W = 720;
    var H = 1040;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    // 纸面底色（极淡冷白矿物纸）
    ctx.fillStyle = "#F4F7FA";
    ctx.fillRect(0, 0, W, H);

    // 外围建筑细框线
    ctx.strokeStyle = "#171F26";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(23, 31, 38, 0.25)";
    ctx.strokeRect(46, 46, W - 92, H - 92);

    var padL = 76;
    var padR = W - 76;
    var y = 106;

    // 刊头标题
    ctx.fillStyle = "#171F26";
    ctx.font = '600 16px "SFMono-Regular", Consolas, monospace';
    ctx.fillText("CET ATELIER // WINTER FOLIO", padL, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#52606D";
    ctx.fillText("NO. " + todayKey.replace(/-/g, ""), padR, y);
    ctx.textAlign = "left";

    y += 56;
    ctx.fillStyle = "#171F26";
    ctx.font = '300 44px Georgia, "Times New Roman", serif';
    ctx.fillText("Daily Study Receipt", padL, y);

    y += 28;
    ctx.fillStyle = "#52606D";
    ctx.font = '15px "SFMono-Regular", Consolas, monospace';
    ctx.fillText(
      "DATE: " + dotDate(todayKey) + "   |   TRACK: " + state.level + "   |   STREAK ARCHIVE: " + String(totalStamped).padStart(2, "0") + " DAYS",
      padL,
      y
    );

    // 虚线分割
    function drawDashedRule(posY) {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(23, 31, 38, 0.35)";
      ctx.lineWidth = 1;
      ctx.moveTo(padL, posY);
      ctx.lineTo(padR, posY);
      ctx.stroke();
      ctx.restore();
    }

    y += 26;
    drawDashedRule(y);

    // 统计条目表
    y += 42;
    ctx.fillStyle = "#52606D";
    ctx.font = '600 13px "SFMono-Regular", Consolas, monospace';
    ctx.fillText("SECTION // 今日练习计量", padL, y);

    var stats = [
      ["01 / 翻译与命题写作", (todayAct.trCount || 0) + " 篇"],
      ["02 / 听力精练交卷", (todayAct.lsCount || 0) + " 套"],
      ["03 / 词库与闪卡复习", (todayAct.vocabReviewed || 0) + " 词"],
      ["04 / 生词本累计收录", (state.vocabList ? state.vocabList.length : 0) + " 词"],
      ["05 / 累计达标打卡", totalStamped + " 天"]
    ];

    y += 38;
    for (var s = 0; s < stats.length; s++) {
      ctx.fillStyle = "#171F26";
      ctx.font = '19px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(stats[s][0], padL, y);
      ctx.textAlign = "right";
      ctx.font = '600 20px "SFMono-Regular", Consolas, monospace';
      ctx.fillText(stats[s][1], padR, y);
      ctx.textAlign = "left";
      y += 46;
    }

    drawDashedRule(y - 8);

    // 一行复盘手记（自动换行）
    y += 36;
    ctx.fillStyle = "#52606D";
    ctx.font = '600 13px "SFMono-Regular", Consolas, monospace';
    ctx.fillText("FIELD NOTE // 今日复盘手记", padL, y);

    y += 34;
    ctx.fillStyle = "#171F26";
    ctx.font = '19px "PingFang SC", "Microsoft YaHei", Georgia, serif';
    var maxLineW = padR - padL;
    var chars = noteVal.split("");
    var curLine = "";
    var lineCount = 0;
    for (var c = 0; c < chars.length; c++) {
      var testLine = curLine + chars[c];
      if (ctx.measureText(testLine).width > maxLineW && curLine) {
        ctx.fillText(curLine, padL, y);
        curLine = chars[c];
        y += 32;
        lineCount++;
        if (lineCount >= 4) break;
      } else {
        curLine = testLine;
      }
    }
    if (curLine && lineCount < 4) {
      ctx.fillText(curLine, padL, y);
      y += 32;
    }

    // 气象站实体矩形印戳
    var stampY = Math.max(y + 28, 760);
    var stampW = 290;
    var stampH = 82;
    var stampX = padR - stampW;
    ctx.save();
    ctx.translate(stampX + stampW / 2, stampY + stampH / 2);
    ctx.rotate(-0.04);
    ctx.strokeStyle = "#171F26";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-stampW / 2, -stampH / 2, stampW, stampH);
    ctx.lineWidth = 1;
    ctx.strokeRect(-stampW / 2 + 5, -stampH / 2 + 5, stampW - 10, stampH - 10);
    ctx.fillStyle = "#171F26";
    ctx.textAlign = "center";
    ctx.font = '600 12px "SFMono-Regular", Consolas, monospace';
    ctx.fillText(todayAct.stamped ? "WINTER ATELIER // VERIFIED" : "WINTER ATELIER // IN PROGRESS", 0, -10);
    ctx.font = '700 20px "SFMono-Regular", Consolas, monospace';
    ctx.fillText((todayAct.stamped ? "LOGGED // " : "DRAFT // ") + dotDate(todayKey), 0, 20);
    ctx.restore();

    // 底部游标刻度装饰与站点网址
    var footY = H - 110;
    ctx.strokeStyle = "#171F26";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, footY);
    ctx.lineTo(padR, footY);
    ctx.stroke();
    for (var tx = padL; tx <= padR; tx += 12) {
      var tickH = (tx - padL) % 60 === 0 ? 10 : 5;
      ctx.beginPath();
      ctx.moveTo(tx, footY);
      ctx.lineTo(tx, footY + tickH);
      ctx.stroke();
    }

    var siteUrl =
      window.location && /^https?:/.test(window.location.protocol)
        ? window.location.origin + window.location.pathname
        : "CET ATELIER // WINTER FOLIO (OFFLINE)";
    ctx.fillStyle = "#52606D";
    ctx.font = '13px "SFMono-Regular", Consolas, monospace';
    ctx.fillText(siteUrl, padL, H - 72);
    ctx.textAlign = "right";
    ctx.fillText("PRINTED " + dotDate(todayKey), padR, H - 72);

    var a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "cet-atelier-receipt-" + todayKey + ".png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("已生成并下载今日学习小票 (.png)");
  }

  /* ==========================================================================
     事件绑定与电脑端全局键盘快捷键
     ========================================================================== */
  function bindEvents() {
    // 顶部与底部模块导航
    document.addEventListener("click", function (e) {
      var tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) {
        switchTab(tabBtn.getAttribute("data-tab"));
        return;
      }

      var lvlBtn = e.target.closest(".level-btn");
      if (lvlBtn) {
        switchLevel(lvlBtn.getAttribute("data-level"));
        return;
      }

      // 翻译 / 命题写作 双模式切换
      var modeBtn = e.target.closest("[data-tr-mode]");
      if (modeBtn) {
        var nextMode = modeBtn.getAttribute("data-tr-mode") === "writing" ? "writing" : "translate";
        if (state.trMode !== nextMode) {
          state.trMode = nextMode;
          saveAppState();
          renderTranslateModule();
          showToast(nextMode === "writing" ? "已切换至命题写作模式" : "已切换至段落翻译模式");
        }
        return;
      }

      // 翻译/写作题目切换
      var trItem = e.target.closest("[data-tr-id]");
      if (trItem) {
        setCurrentTrId(trItem.getAttribute("data-tr-id"));
        saveAppState();
        renderTranslateModule();
        return;
      }

      // 收录翻译/写作核心短语至生词本
      var kpBtn = e.target.closest(".btn-collect-phrase");
      if (kpBtn) {
        var curForKp = getCurrentTrItem();
        var rec = curForKp ? state.trRecords[curForKp.id] : null;
        var idx = parseInt(kpBtn.getAttribute("data-kidx"), 10);
        var kp = rec && rec.review && rec.review.key_phrases && rec.review.key_phrases[idx];
        if (kp) {
          addWordToVocab({ en: kp.en, zh: kp.zh, example: kp.example || "" });
        }
        return;
      }

      // 收录翻译/写作错句至错题本
      var trErrBtn = e.target.closest(".btn-add-tr-mistake");
      if (trErrBtn) {
        var curQ = getCurrentTrItem();
        var recTr = curQ ? state.trRecords[curQ.id] : null;
        var sIdx = parseInt(trErrBtn.getAttribute("data-sidx"), 10);
        var sr =
          recTr &&
          recTr.review &&
          recTr.review.sentence_reviews &&
          recTr.review.sentence_reviews[sIdx];
        if (curQ && sr) {
          var dup = state.mistakes.translations.some(function (x) {
            return x.chinese === sr.chinese && x.userTranslation === sr.user_translation;
          });
          if (dup) {
            showToast("该句已在错题本中");
            return;
          }
          state.mistakes.translations.unshift({
            id: "mtr-" + Date.now() + "-" + sIdx,
            qTitle: curQ.title,
            level: curQ.level,
            chinese: sr.chinese,
            userTranslation: sr.user_translation,
            corrected: sr.corrected || "",
            issueTag: sr.issue_tag || "改稿归档",
            explanation: sr.explanation || "",
            addedAt: Date.now(),
            lastRewrite: ""
          });
          saveAppState();
          showToast("已加入翻译错句本");
        }
        return;
      }

      // 听力套题切换
      var lsItem = e.target.closest("[data-ls-id]");
      if (lsItem) {
        state.selectedLsId = lsItem.getAttribute("data-ls-id");
        saveAppState();
        renderListenModule();
        return;
      }

      // 听力选项点击
      var optBtn = e.target.closest(".mc-opt-btn");
      if (optBtn && !optBtn.disabled) {
        var qId = optBtn.getAttribute("data-qid");
        var opt = optBtn.getAttribute("data-opt");
        if (!state.lsRecords[state.selectedLsId]) {
          state.lsRecords[state.selectedLsId] = {
            answers: {},
            submitted: false,
            score: 0,
            total: 0,
            aiAnalyses: {}
          };
        }
        if (!state.lsRecords[state.selectedLsId].submitted) {
          state.lsRecords[state.selectedLsId].answers[qId] = opt;
          saveAppState();
          renderListenModule();
        }
        return;
      }

      // 听力定位原句并循环播报
      var locBtn = e.target.closest(".btn-locate-evidence");
      if (locBtn) {
        var evid = locBtn.getAttribute("data-evid");
        var oldHl = document.querySelectorAll(".ts-sentence-item.evidence-highlight");
        for (var h = 0; h < oldHl.length; h++) {
          oldHl[h].classList.remove("evidence-highlight");
        }
        var row = document.getElementById("ts-row-" + evid);
        if (row) {
          row.classList.add("evidence-highlight");
          row.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        ListenEngine.jumpToSentenceById(evid, true);
        return;
      }

      // 听力点击原文单句精听复读（喇叭按钮或整行点击；点击英文单词时交给查词引擎）
      var playSidBtn = e.target.closest("[data-play-sid]");
      if (playSidBtn) {
        ListenEngine.playSingleSentenceById(playSidBtn.getAttribute("data-play-sid"));
        return;
      }
      var tsRow = e.target.closest("#lsTranscriptList .ts-sentence-item");
      if (tsRow && !e.target.classList.contains("en-word") && !e.target.closest(".cloze-slot")) {
        var selTxt = window.getSelection ? String(window.getSelection()).trim() : "";
        if (!selTxt) {
          ListenEngine.playSingleSentenceById(tsRow.getAttribute("data-sid"));
        }
        return;
      }

      // 词书分类切换
      var bookBtn = e.target.closest("[data-book]");
      if (bookBtn) {
        state.selectedVocabBook = bookBtn.getAttribute("data-book");
        vocabUi.cardFlipped = false;
        vocabUi.activeCardKey = null;
        vocabUi.reviewAhead = false;
        saveAppState();
        renderVocabModule(vocabUi.mode === "card");
        return;
      }

      // 美音 / 英音全局切换
      var accentBtn = e.target.closest("[data-accent]");
      if (accentBtn) {
        state.ttsAccent = accentBtn.getAttribute("data-accent") === "en-GB" ? "en-GB" : "en-US";
        saveAppState();
        renderVocabModule(false);
        speakEnglishText(state.ttsAccent === "en-GB" ? "British accent" : "American accent");
        showToast("朗读口音已切换为 " + (state.ttsAccent === "en-GB" ? "英音 en-GB" : "美音 en-US"));
        return;
      }

      // 记忆状态标记：认识 / 模糊 / 需复习
      var memBtn = e.target.closest("[data-mem-word]");
      if (memBtn) {
        setWordMemoryStatus(memBtn.getAttribute("data-mem-word"), memBtn.getAttribute("data-mem-val"));
        return;
      }

      // 内置词书单词加入生词本（AI 补全）
      var collectBookBtn = e.target.closest("[data-collect-book-word]");
      if (collectBookBtn) {
        var bw = collectBookBtn.getAttribute("data-collect-book-word");
        var hit = window.CET_DICT.lookup(bw);
        var en0 = hit && hit.matched ? hit.entry : null;
        addWordToVocab({
          en: bw,
          uk: en0 ? en0.uk : "",
          us: en0 ? en0.us : "",
          pos: en0 ? en0.pos : "",
          zh: en0 ? en0.zh : "",
          example: en0 ? en0.example : "",
          exampleZh: en0 ? en0.exampleZh : "",
          contextSentence: en0 ? en0.example : "",
          triggerAiEnrich: true
        });
        renderVocabModule(false);
        return;
      }

      // 生词本单条手动触发 AI 补全
      var enrichBtn = e.target.closest("[data-ai-enrich-id]");
      if (enrichBtn) {
        if (!hasApiKey()) {
          showToast("请先在右上角「API / 备份」配置接口后再使用 AI 补全");
          return;
        }
        var eid = enrichBtn.getAttribute("data-ai-enrich-id");
        var tgt = state.vocabList.filter(function (x) {
          return x.id === eid;
        })[0];
        enrichVocabItemWithAI(eid, tgt && tgt.example ? tgt.example : "");
        return;
      }

      // 听力 AI 析错
      var aiLsBtn = e.target.closest(".btn-ai-listen-err");
      if (aiLsBtn) {
        handleAiListenAnalysis(aiLsBtn.getAttribute("data-qid"));
        return;
      }

      // 听力错题收录
      var addLsErrBtn = e.target.closest(".btn-add-ls-mistake");
      if (addLsErrBtn) {
        var qidToSave = addLsErrBtn.getAttribute("data-qid");
        var setObj = findListeningById(state.selectedLsId, state.level);
        var recLs = state.lsRecords[state.selectedLsId];
        if (setObj && recLs) {
          var qFound = null;
          for (var qi = 0; qi < setObj.questions.length; qi++) {
            if (setObj.questions[qi].id === qidToSave) qFound = setObj.questions[qi];
          }
          if (qFound) {
            var exists = state.mistakes.listenings.some(function (x) {
              return x.id === qFound.id;
            });
            if (exists) {
              showToast("该听力题已在错题本中");
              return;
            }
            var evS = null;
            for (var si = 0; si < setObj.transcript.length; si++) {
              if (setObj.transcript[si].id === qFound.evidenceSentenceId) {
                evS = setObj.transcript[si];
              }
            }
            state.mistakes.listenings.unshift({
              id: qFound.id,
              setId: setObj.id,
              setTitle: setObj.title,
              level: setObj.level,
              prompt: qFound.prompt,
              options: qFound.options,
              userChoice: recLs.answers[qFound.id] || "未选",
              answer: qFound.answer,
              evidenceEn: evS ? evS.en : "",
              evidenceZh: evS ? evS.zh : "",
              explanation: qFound.explanation,
              addedAt: Date.now()
            });
            saveAppState();
            showToast("已收录至听力错题本");
          }
        }
        return;
      }

      // 生词本：遮蔽词点击窥视、朗读、删除、闪卡翻面与评分
      if (e.target.hasAttribute("data-peek") && e.target.classList.contains("masked-text")) {
        e.target.classList.toggle("peeked");
        return;
      }

      var spkBtn = e.target.closest("[data-speak-word]");
      if (spkBtn) {
        speakEnglishText(spkBtn.getAttribute("data-speak-word"));
        return;
      }

      var delVocBtn = e.target.closest("[data-del-vocab]");
      if (delVocBtn) {
        var vid = delVocBtn.getAttribute("data-del-vocab");
        state.vocabList = state.vocabList.filter(function (v) {
          return v.id !== vid;
        });
        saveAppState();
        renderVocabModule(false);
        return;
      }

      if (e.target.closest("#btnFcFlip")) {
        vocabUi.cardFlipped = true;
        renderFlashcardStage(false);
        return;
      }

      if (e.target.closest("#btnFcSpeak")) {
        var qCards = getDueVocabQueue();
        if (qCards.length) speakEnglishText(qCards[0].en);
        return;
      }

      if (e.target.closest("#btnReviewAhead")) {
        vocabUi.reviewAhead = true;
        vocabUi.cardFlipped = false;
        renderFlashcardStage(true);
        return;
      }

      var sm2Btn = e.target.closest("[data-sm2-grade]");
      if (sm2Btn) {
        var g = parseInt(sm2Btn.getAttribute("data-sm2-grade"), 10);
        if (vocabUi.activeCardKey) applySm2Review(vocabUi.activeCardKey, g);
        return;
      }

      // 错题本：原地重练与移除
      var togRep = e.target.closest("[data-toggle-repractice]");
      if (togRep) {
        var mid = togRep.getAttribute("data-toggle-repractice");
        mistakeUi.repracticeOpenId = mistakeUi.repracticeOpenId === mid ? null : mid;
        renderMistakeModule();
        return;
      }

      var subRep = e.target.closest("[data-submit-repractice]");
      if (subRep) {
        var rId = subRep.getAttribute("data-submit-repractice");
        var inp = document.getElementById("repracticeInput-" + rId);
        var val = inp ? inp.value.trim() : "";
        if (!val) {
          showToast("请先输入重译英文句");
          return;
        }
        for (var mi = 0; mi < state.mistakes.translations.length; mi++) {
          if (state.mistakes.translations[mi].id === rId) {
            state.mistakes.translations[mi].lastRewrite = val;
          }
        }
        saveAppState();
        renderMistakeModule();
        return;
      }

      var delTrM = e.target.closest("[data-del-tr-mistake]");
      if (delTrM) {
        var dId = delTrM.getAttribute("data-del-tr-mistake");
        var rmIdx = -1;
        var rmItem = null;
        for (var ri = 0; ri < state.mistakes.translations.length; ri++) {
          if (state.mistakes.translations[ri].id === dId) {
            rmIdx = ri;
            rmItem = state.mistakes.translations[ri];
            break;
          }
        }
        if (rmItem) {
          state.mistakes.translations.splice(rmIdx, 1);
          if (mistakeUi.repracticeOpenId === dId) mistakeUi.repracticeOpenId = null;
          saveAppState();
          renderMistakeModule();
          showToast("已攻克并移出翻译错句", {
            label: "撤销",
            durationMs: 3000,
            onUndo: function () {
              state.mistakes.translations.splice(Math.min(rmIdx, state.mistakes.translations.length), 0, rmItem);
              saveAppState();
              renderMistakeModule();
              showToast("已撤销移出");
            }
          });
        }
        return;
      }

      // 听力错题：隐去解析重练、交互选答案、已攻克移出(带 3 秒撤销)
      var togLsRep = e.target.closest("[data-toggle-ls-repractice]");
      if (togLsRep) {
        var lmid = togLsRep.getAttribute("data-toggle-ls-repractice");
        if (mistakeUi.lsRepracticeOpenId === lmid) {
          mistakeUi.lsRepracticeOpenId = null;
        } else {
          mistakeUi.lsRepracticeOpenId = lmid;
          delete mistakeUi.lsRepracticePicked[lmid];
        }
        renderMistakeModule();
        return;
      }

      var lsReopt = e.target.closest("[data-ls-reopt-id]");
      if (lsReopt) {
        var roId = lsReopt.getAttribute("data-ls-reopt-id");
        var roKey = lsReopt.getAttribute("data-ls-reopt-key");
        mistakeUi.lsRepracticePicked[roId] = roKey;
        renderMistakeModule();
        return;
      }

      var delLsM = e.target.closest("[data-del-ls-mistake]");
      if (delLsM) {
        var dlId = delLsM.getAttribute("data-del-ls-mistake");
        var dlIdx = -1;
        var dlItem = null;
        for (var lri = 0; lri < state.mistakes.listenings.length; lri++) {
          if (state.mistakes.listenings[lri].id === dlId) {
            dlIdx = lri;
            dlItem = state.mistakes.listenings[lri];
            break;
          }
        }
        if (dlItem) {
          state.mistakes.listenings.splice(dlIdx, 1);
          if (mistakeUi.lsRepracticeOpenId === dlId) mistakeUi.lsRepracticeOpenId = null;
          saveAppState();
          renderMistakeModule();
          showToast("已攻克并移出听力错题", {
            label: "撤销",
            durationMs: 3000,
            onUndo: function () {
              state.mistakes.listenings.splice(Math.min(dlIdx, state.mistakes.listenings.length), 0, dlItem);
              saveAppState();
              renderMistakeModule();
              showToast("已撤销移出");
            }
          });
        }
        return;
      }

      // 热力图历史格子点击回看
      var hmCell = e.target.closest("[data-hm-date]");
      if (hmCell) {
        selectedHeatmapDate = hmCell.getAttribute("data-hm-date");
        renderCheckinModule();
        return;
      }

      // API 预设填充
      var presetBtn = e.target.closest(".preset-api-btn");
      if (presetBtn) {
        document.getElementById("cfgBaseUrl").value = presetBtn.getAttribute("data-url");
        document.getElementById("cfgModelName").value = presetBtn.getAttribute("data-model");
        var tfb = document.getElementById("cfgTestFeedback");
        if (tfb) {
          tfb.style.color = "var(--ink-muted)";
          tfb.style.fontWeight = "400";
          tfb.textContent = "已填入预设 // " + presetBtn.textContent;
          tfb.classList.remove("hidden");
        }
        return;
      }
    });

    // 翻译/写作输入字数统计与实时自动防丢草稿
    var draftInput = document.getElementById("trDraftInput");
    draftInput.addEventListener("input", function () {
      var val = draftInput.value;
      var curItem = getCurrentTrItem();
      if (curItem) state.liveDrafts[curItem.id] = val;
      updateTrWordCountDisplay(val);
      saveAppState();
    });

    document.getElementById("btnToggleTrHints").addEventListener("click", function () {
      state.showTrHints = !state.showTrHints;
      saveAppState();
      renderTranslateModule();
    });

    document.getElementById("btnDismissLsEnvNotice").addEventListener("click", function () {
      lsEnvNoticeDismissed = true;
      document.getElementById("lsEnvNoticeBanner").classList.add("hidden");
    });

    document.getElementById("btnExportReceiptPng").addEventListener("click", exportCheckinReceiptPng);

    document.getElementById("btnSubmitTr").addEventListener("click", handleSubmitTranslation);
    document.getElementById("btnRetryTr").addEventListener("click", handleSubmitTranslation);
    document.getElementById("btnDemoTr").addEventListener("click", handleDemoTranslation);
    document.getElementById("btnUseDemoInstead").addEventListener("click", handleDemoTranslation);

    // 粘贴新题与 AI 出题面板
    document.getElementById("btnTogglePasteTr").addEventListener("click", function () {
      document.getElementById("aiGenTrPanel").classList.add("hidden");
      document.getElementById("pasteTrPanel").classList.toggle("hidden");
    });
    document.getElementById("btnCancelPasteTr").addEventListener("click", function () {
      document.getElementById("pasteTrPanel").classList.add("hidden");
    });
    document.getElementById("btnSaveCustomTr").addEventListener("click", function () {
      var writingMode = isWritingMode();
      var title =
        document.getElementById("customTrTitle").value.trim() ||
        (writingMode ? "自定义命题写作" : "自定义翻译练习");
      var zh = document.getElementById("customTrChinese").value.trim();
      var ref = document.getElementById("customTrRef").value.trim();
      if (!zh) {
        showToast(writingMode ? "请输入作文审题要求或题目" : "请粘贴中文题目原文");
        return;
      }
      var nextNo = String(getActiveTrList(state.level).length + 1).padStart(2, "0");
      var item = {
        id: (writingMode ? "user-wr-" : "user-tr-") + Date.now(),
        level: state.level,
        no: nextNo,
        genre: writingMode ? "自定义" : "",
        source: state.level + (writingMode ? " 自定义作文" : " 自定义题源"),
        title: title,
        chinese: zh,
        promptEn: "",
        hints: [],
        reference: ref,
        custom: true
      };
      if (writingMode) {
        state.customWritings.push(item);
        state.selectedWrId = item.id;
      } else {
        state.customTranslations.push(item);
        state.selectedTrId = item.id;
      }
      saveAppState();
      document.getElementById("customTrTitle").value = "";
      document.getElementById("customTrChinese").value = "";
      document.getElementById("customTrRef").value = "";
      document.getElementById("pasteTrPanel").classList.add("hidden");
      renderTranslateModule();
      showToast("新题已存入题库");
    });

    document.getElementById("btnDeleteCustomTr").addEventListener("click", function () {
      var writingMode = isWritingMode();
      var cur = getCurrentTrItem();
      if (!cur || !cur.custom) return;
      if (writingMode) {
        state.customWritings = state.customWritings.filter(function (x) {
          return x.id !== cur.id;
        });
      } else {
        state.customTranslations = state.customTranslations.filter(function (x) {
          return x.id !== cur.id;
        });
      }
      var list = getActiveTrList(state.level);
      setCurrentTrId(list.length ? list[0].id : "");
      saveAppState();
      renderTranslateModule();
      showToast("已移除自定义题");
    });

    document.getElementById("btnToggleAiGenTr").addEventListener("click", function () {
      document.getElementById("pasteTrPanel").classList.add("hidden");
      document.getElementById("aiGenTrPanel").classList.toggle("hidden");
    });
    document.getElementById("btnCancelAiGenTr").addEventListener("click", function () {
      document.getElementById("aiGenTrPanel").classList.add("hidden");
    });
    document.getElementById("aiTrTopicSelect").addEventListener("change", function (e) {
      document
        .getElementById("aiTrCustomTopic")
        .classList.toggle("hidden", e.target.value !== "custom");
    });
    document.getElementById("btnRunAiGenTr").addEventListener("click", handleAiGenerateTranslation);

    // 听力播控与游标卡尺拖动
    document.getElementById("btnLsPlayPause").addEventListener("click", function () {
      ListenEngine.togglePlay();
    });
    document.getElementById("btnLsRewind").addEventListener("click", function () {
      ListenEngine.rewind3s();
    });
    document.getElementById("btnLsReplaySent").addEventListener("click", function () {
      ListenEngine.replayCurrentSentence();
    });
    document.getElementById("btnLsLoopSent").addEventListener("click", function () {
      ListenEngine.toggleLoopSentence();
    });
    document.getElementById("lsSpeedGroup").addEventListener("click", function (e) {
      var btn = e.target.closest(".speed-btn");
      if (btn && !btn.disabled) {
        ListenEngine.setRate(parseFloat(btn.getAttribute("data-rate")));
      }
    });

    document.getElementById("btnLsModePractice").addEventListener("click", function () {
      state.lsMode = "practice";
      saveAppState();
      renderListenModule();
    });
    document.getElementById("btnLsModeExam").addEventListener("click", function () {
      state.lsMode = "exam";
      saveAppState();
      renderListenModule();
    });

    var vernierTrack = document.getElementById("lsVernierTrack");
    var isDraggingVernier = false;
    function scrubByEvent(ev) {
      if (state.lsMode === "exam") return;
      var rect = vernierTrack.getBoundingClientRect();
      var clientX = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      var ratio = (clientX - rect.left) / Math.max(1, rect.width);
      ListenEngine.scrubToRatio(ratio);
    }
    vernierTrack.addEventListener("mousedown", function (e) {
      if (state.lsMode === "exam") return;
      isDraggingVernier = true;
      scrubByEvent(e);
    });
    window.addEventListener("mousemove", function (e) {
      if (isDraggingVernier) scrubByEvent(e);
    });
    window.addEventListener("mouseup", function () {
      isDraggingVernier = false;
    });
    vernierTrack.addEventListener("click", scrubByEvent);

    // AI 生成新听力面板
    document.getElementById("btnToggleAiGenLs").addEventListener("click", function () {
      document.getElementById("aiGenLsPanel").classList.toggle("hidden");
    });
    document.getElementById("btnCancelAiGenLs").addEventListener("click", function () {
      document.getElementById("aiGenLsPanel").classList.add("hidden");
    });
    document.getElementById("btnRunAiGenLs").addEventListener("click", handleAiGenerateListening);
    document.getElementById("btnDeleteCustomLs").addEventListener("click", function () {
      var cur = findListeningById(state.selectedLsId, state.level);
      if (!cur || !cur.custom) return;
      ListenEngine.stop();
      state.customListenings = state.customListenings.filter(function (x) {
        return x.id !== cur.id;
      });
      delete state.lsRecords[cur.id];
      var rest = getListeningsForLevel(state.level);
      state.selectedLsId = rest.length ? rest[0].id : "";
      saveAppState();
      ListenEngine.currentSet = null;
      renderListenModule();
      showToast("已删除该 AI 听力套题");
    });

    document.getElementById("btnSubmitListen").addEventListener("click", handleSubmitListening);
    document.getElementById("btnResetListen").addEventListener("click", function () {
      ListenEngine.stop();
      state.lsRecords[state.selectedLsId] = {
        answers: {},
        submitted: false,
        score: 0,
        total: 0,
        aiAnalyses: {}
      };
      saveAppState();
      renderListenModule();
      showToast("已重置本篇，可重新盲听作答");
    });

    // 生词本子视图与手动添加
    document.getElementById("btnVocabListView").addEventListener("click", function () {
      vocabUi.mode = "list";
      renderVocabModule();
    });
    document.getElementById("btnFilterWeakWords").addEventListener("click", function () {
      vocabUi.onlyWeak = !vocabUi.onlyWeak;
      vocabUi.activeCardKey = null;
      vocabUi.cardFlipped = false;
      renderVocabModule(false);
    });
    document.getElementById("btnVocabCardView").addEventListener("click", function () {
      vocabUi.mode = "card";
      vocabUi.cardFlipped = false;
      vocabUi.reviewAhead = false;
      renderVocabModule(true);
    });
    document.getElementById("btnMaskEn").addEventListener("click", function () {
      vocabUi.maskEn = !vocabUi.maskEn;
      renderVocabModule();
    });
    document.getElementById("btnMaskZh").addEventListener("click", function () {
      vocabUi.maskZh = !vocabUi.maskZh;
      renderVocabModule();
    });
    document.getElementById("btnAddManualWord").addEventListener("click", function () {
      var en = document.getElementById("manualWordEn").value.trim();
      var zh = document.getElementById("manualWordZh").value.trim();
      if (!en) {
        showToast("请输入英文单词或词组");
        return;
      }
      addWordToVocab({ en: en, zh: zh, triggerAiEnrich: true });
      document.getElementById("manualWordEn").value = "";
      document.getElementById("manualWordZh").value = "";
    });

    // 错题本分栏切换
    document.getElementById("btnMistakeTabTr").addEventListener("click", function () {
      mistakeUi.subTab = "tr";
      renderMistakeModule();
    });
    document.getElementById("btnMistakeTabLs").addEventListener("click", function () {
      mistakeUi.subTab = "ls";
      renderMistakeModule();
    });

    // 每日达标盖章打卡
    document.getElementById("btnStampCheckin").addEventListener("click", function () {
      var act = ensureTodayActivity();
      if (!isTodayGoalMet(act) && !act.stamped) {
        showToast("尚未满足今日任一微目标");
        return;
      }
      act.note = document.getElementById("checkinNoteInput").value.trim();
      act.stamped = true;
      if (!act.stampedAt) act.stampedAt = nowTimeLabel();
      selectedHeatmapDate = getTodayKey();
      saveAppState();
      renderCheckinModule();
      showToast("已盖下今日打卡印章 // LOGGED");
    });

    // API 设置与跨端同步弹窗
    document.getElementById("openSettingsBtn").addEventListener("click", openSettingsModal);
    document.getElementById("btnCloseSettings").addEventListener("click", closeSettingsModal);
    document.getElementById("settingsModal").addEventListener("click", function (e) {
      if (e.target.id === "settingsModal") closeSettingsModal();
    });

    document.getElementById("btnToggleApiKeyVis").addEventListener("click", function () {
      var keyInp = document.getElementById("cfgApiKey");
      var btn = document.getElementById("btnToggleApiKeyVis");
      var isPwd = keyInp.type === "password";
      keyInp.type = isPwd ? "text" : "password";
      btn.textContent = isPwd ? "隐藏" : "显示";
    });

    document.getElementById("btnTestApiConfig").addEventListener("click", handleTestApiConnection);

    document.getElementById("btnSaveApiConfig").addEventListener("click", function () {
      var cleanBase = sanitizeBaseUrl(document.getElementById("cfgBaseUrl").value);
      var cleanKey = sanitizeApiKey(document.getElementById("cfgApiKey").value);
      var cleanModel = sanitizeModelName(document.getElementById("cfgModelName").value);

      document.getElementById("cfgBaseUrl").value = cleanBase;
      document.getElementById("cfgApiKey").value = cleanKey;
      document.getElementById("cfgModelName").value = cleanModel;

      state.apiConfig.baseUrl = cleanBase;
      state.apiConfig.apiKey = cleanKey;
      state.apiConfig.model = cleanModel;
      saveAppState();
      document.getElementById("cfgSaveFeedback").textContent =
        "已保存至本地浏览器 // 当前模型: " +
        state.apiConfig.model +
        " (" +
        buildChatEndpoint(cleanBase) +
        ")";
      renderTranslateModule();
      showToast("API 配置已保存");
    });

    document.getElementById("btnClearApiConfig").addEventListener("click", function () {
      state.apiConfig.apiKey = "";
      var keyInp = document.getElementById("cfgApiKey");
      keyInp.value = "";
      keyInp.type = "password";
      document.getElementById("btnToggleApiKeyVis").textContent = "显示";
      var tfb = document.getElementById("cfgTestFeedback");
      if (tfb) tfb.classList.add("hidden");
      saveAppState();
      renderTranslateModule();
      showToast("已清空本地 API Key");
    });

    // 导出 .json 文件
    document.getElementById("btnExportJson").addEventListener("click", function () {
      var payload = buildExportPayload();
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "cet-winter-folio-" + getTodayKey() + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("已导出 JSON 备份文件");
    });

    // 导入 .json 文件
    document.getElementById("inputImportJson").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ""));
          applyImportedPayload(parsed);
          document.getElementById("syncFeedback").textContent = "JSON 备份恢复成功。";
          showToast("已恢复学习进度");
        } catch (err) {
          document.getElementById("syncFeedback").textContent = "JSON 解析失败：" + err.message;
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // 一键复制同步码 & 粘贴恢复
    document.getElementById("btnCopySyncCode").addEventListener("click", function () {
      var jsonStr = JSON.stringify(buildExportPayload());
      var code = SYNC_PREFIX + encodeUtf8Base64(jsonStr);
      var box = document.getElementById("syncCodeTextarea");
      box.value = code;
      box.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(
          function () {
            document.getElementById("syncFeedback").textContent =
              "同步码已复制至剪贴板（不含私密 API Key），可直接通过微信发送到手机/电脑粘贴恢复。";
            showToast("同步码已复制");
          },
          function () {
            document.execCommand("copy");
            showToast("同步码已生成并选中");
          }
        );
      } else {
        document.execCommand("copy");
        showToast("同步码已复制");
      }
    });

    document.getElementById("btnRestoreSyncCode").addEventListener("click", function () {
      var raw = document.getElementById("syncCodeTextarea").value.trim();
      if (!raw) {
        document.getElementById("syncFeedback").textContent = "请先在文本框内粘贴另一台设备的同步码。";
        return;
      }
      try {
        var b64 = raw.indexOf(SYNC_PREFIX) === 0 ? raw.slice(SYNC_PREFIX.length) : raw;
        var jsonStr = decodeUtf8Base64(b64.trim());
        var payload = JSON.parse(jsonStr);
        applyImportedPayload(payload);
        document.getElementById("syncFeedback").textContent = "同步码恢复成功，所有练习与生词记录已更新。";
        showToast("同步码进度已恢复");
      } catch (err) {
        document.getElementById("syncFeedback").textContent =
          "同步码格式有误或已截断，请确认完整复制。";
      }
    });

      // 同步码恢复按钮下方补充：翻译 25 分钟考场计时、听力挖空听写、词包导入与错题 Markdown 导出
    document.getElementById("btnTrTimerToggle").addEventListener("click", function () {
      TrTimer.toggle();
    });
    document.getElementById("btnTrTimerReset").addEventListener("click", function () {
      TrTimer.reset();
    });
    document.getElementById("btnDismissTrTimerAlert").addEventListener("click", function () {
      document.getElementById("trTimerAlertBanner").classList.add("hidden");
    });

    document.getElementById("btnToggleLsCloze").addEventListener("click", function () {
      lsClozeState.enabled = !lsClozeState.enabled;
      renderListenModule();
      showToast(lsClozeState.enabled ? "已开启核心词挖空听写（按 Enter 或点核对拼写）" : "已切回完整双语原文");
    });
    document.getElementById("btnCheckLsCloze").addEventListener("click", function () {
      checkAllClozeInputs();
    });
    document.getElementById("lsTranscriptList").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target && e.target.classList.contains("cloze-input")) {
        e.preventDefault();
        gradeClozeInput(e.target);
        var allInputs = Array.prototype.slice.call(
          document.querySelectorAll("#lsTranscriptList .cloze-input")
        );
        var pos = allInputs.indexOf(e.target);
        if (pos >= 0 && pos < allInputs.length - 1) {
          allInputs[pos + 1].focus();
        } else {
          checkAllClozeInputs();
        }
      }
    });

    function bindPackImportPair(inputId, tplBtnId) {
      var inp = document.getElementById(inputId);
      var btn = document.getElementById(tplBtnId);
      if (inp) {
        inp.addEventListener("change", function (e) {
          var f = e.target.files && e.target.files[0];
          if (f) handleImportCustomPackFile(f);
          e.target.value = "";
        });
      }
      if (btn) {
        btn.addEventListener("click", downloadPackTemplateJson);
      }
    }
    bindPackImportPair("inputImportPackVocab", "btnDownloadPackTemplateVocab");
    bindPackImportPair("inputImportPackSettings", "btnDownloadPackTemplateSettings");

    document.getElementById("btnCopyErrataMd").addEventListener("click", function () {
      var md = buildErrataMarkdown();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(
          function () {
            showToast("已复制错题本 Markdown 至剪贴板");
          },
          function () {
            showToast("剪贴板权限受限，请改用「导出 .md 文件」");
          }
        );
      } else {
        showToast("当前环境不支持一键剪贴板，请使用「导出 .md 文件」");
      }
    });

    document.getElementById("btnExportErrataMd").addEventListener("click", function () {
      var md = buildErrataMarkdown();
      var fname = "cet-errata-" + getTodayKey() + ".md";
      downloadTextFile(fname, md, "text/markdown;charset=utf-8");
      showToast("已导出错题本 " + fname);
    });

    // 电脑端键盘优先快捷键
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeSettingsModal();
        document.getElementById("dictPopover").classList.add("hidden");
        document.getElementById("dictDrawer").classList.add("hidden");
        document.getElementById("dictDrawerBackdrop").classList.add("hidden");
        return;
      }

      // 翻译页：Ctrl + Enter (或 Cmd + Enter) 提交批改
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && state.activeTab === "translate") {
        e.preventDefault();
        handleSubmitTranslation();
        return;
      }

      // 若焦点在输入框或弹窗打开中，不拦截普通单键快捷键
      var tag = e.target && e.target.tagName ? e.target.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!document.getElementById("settingsModal").classList.contains("hidden")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // 听力页：Space 播停 / LeftArrow 后退 3 秒 / R 重播当前句
      if (state.activeTab === "listen") {
        if (e.code === "Space") {
          e.preventDefault();
          ListenEngine.togglePlay();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          ListenEngine.rewind3s();
        } else if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          ListenEngine.replayCurrentSentence();
        }
        return;
      }

      // 背词闪卡页：Space 翻面 / 1 忘记 / 2 模糊 / 3 认识 / R 重听发音
      if (state.activeTab === "vocab" && vocabUi.mode === "card") {
        if (e.code === "Space") {
          e.preventDefault();
          if (!vocabUi.cardFlipped) {
            vocabUi.cardFlipped = true;
            renderFlashcardStage(false);
          }
        } else if (e.key === "1" || e.key === "2" || e.key === "3") {
          if (vocabUi.cardFlipped && vocabUi.activeCardKey) {
            e.preventDefault();
            applySm2Review(vocabUi.activeCardKey, parseInt(e.key, 10));
          }
        } else if (e.key === "r" || e.key === "R") {
          var q = getDueVocabQueue();
          if (q.length) {
            e.preventDefault();
            speakEnglishText(q[0].en);
          }
        }
      }
    });
  }

  /* ---------- 启动初始化（开屏直达做题界面，零欢迎页） ---------- */
  function initApp() {
    if (window.CET_SNOW) {
      window.CET_SNOW.init();
    }
    TTSHelper.init();
    if (window.CET_DICT) {
      if (window.CET_DICT.registerCustomWords && Array.isArray(state.customBookWords)) {
        window.CET_DICT.registerCustomWords(state.customBookWords);
      }
      window.CET_DICT.initLookupUI({
        onAddVocab: addWordToVocab,
        onSpeak: function (w) {
          speakEnglishText(w);
        },
        getAccent: function () {
          return state.ttsAccent;
        }
      });
    }

    bindNativeAudioEvents();
    bindEvents();
    TrTimer.render();
    syncLevelButtons();
    renderTranslateModule();
    renderListenModule();
    switchTab(state.activeTab || "translate");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
