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

  /* ---------- 初始默认生词（首次打开开箱可测闪卡与遮蔽列表） ---------- */
  function createInitialVocab() {
    var now = Date.now();
    return [
      {
        id: "v-init-1",
        en: "resilience",
        phonetic: "/rɪˈzɪliəns/",
        zh: "n. 韧性，恢复力，适应力",
        example: "Bamboo is admired as a symbol of modesty and resilience.",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-2",
        en: "sustainable",
        phonetic: "/səˈsteɪnəbl/",
        zh: "adj. 可持续的，能维持的",
        example: "Early airflow planning proves far more sustainable.",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-3",
        en: "ingenuity",
        phonetic: "/ˌɪndʒəˈnjuːəti/",
        zh: "n. 独创性，巧思，心灵手巧",
        example: "Suzhou gardens showcase the distinctive ingenuity of Eastern aesthetics.",
        addedAt: now,
        repetitions: 0,
        efactor: 2.5,
        interval: 0,
        nextReview: now
      },
      {
        id: "v-init-4",
        en: "biodiversity",
        phonetic: "/ˌbaɪəʊdaɪˈvɜːsəti/",
        zh: "n. 生物多样性",
        example: "Wetlands shrank and regional biodiversity faced severe threats.",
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
      selectedTrId: "cet4-tr-01",
      selectedLsId: "cet4-ls-01",
      lsMode: "practice", // 'practice' | 'exam'
      apiConfig: {
        baseUrl: "https://open.bigmodel.cn/api/paas/v4",
        apiKey: "",
        model: "glm-4.7-flash"
      },
      customTranslations: [],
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
        loadedApi.baseUrl === "https://api.deepseek.com/v1" &&
        loadedApi.model === "deepseek-chat"
      ) {
        loadedApi.baseUrl = def.apiConfig.baseUrl;
        loadedApi.model = def.apiConfig.model;
      }
      return {
        level: parsed.level === "CET-6" ? "CET-6" : "CET-4",
        activeTab: parsed.activeTab || "translate",
        selectedTrId: parsed.selectedTrId || "cet4-tr-01",
        selectedLsId: parsed.selectedLsId || "cet4-ls-01",
        lsMode: parsed.lsMode === "exam" ? "exam" : "practice",
        apiConfig: loadedApi,
        customTranslations: Array.isArray(parsed.customTranslations) ? parsed.customTranslations : [],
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

  /* ---------- 轻提示纸条 ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("paperToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.add("hidden");
    }, 2600);
  }

  var esc = window.CET_DICT.escapeHtml;
  var wrapWords = window.CET_DICT.wrapEnglishWords;

  /* ---------- 英语朗读辅助 (供查词与生词闪卡共用) ---------- */
  function speakEnglishText(text, rate) {
    if (!text || !("speechSynthesis" in window)) return;
    try {
      // 若听力未在播放，可直接播报单词
      if (!ListenEngine.isPlaying) {
        window.speechSynthesis.cancel();
      }
      var utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = "en-US";
      utter.rate = rate || 0.96;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (/^en(-|_)/i.test(voices[i].lang)) {
          utter.voice = voices[i];
          break;
        }
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {}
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

    var lsList = getListeningsForLevel(newLevel);
    if (lsList.length && !findListeningById(state.selectedLsId, newLevel)) {
      state.selectedLsId = lsList[0].id;
    }

    saveAppState();
    syncLevelButtons();
    renderTranslateModule();
    renderListenModule();
    showToast("已切换至 " + newLevel + " 题库");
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
    if (!s) return "https://open.bigmodel.cn/api/paas/v4";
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
    var list = getTranslationsForLevel(state.level);
    if (!list.length) return;

    var current = findTranslationById(state.selectedTrId, state.level);
    if (!current) {
      current = list[0];
      state.selectedTrId = current.id;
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
      var statusText = isDone ? "已练 · " + rec.review.score + "分" : "未做";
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

    // 2. 渲染右侧破格衬线题号、标题、原文与提示词
    var idxInLevel = list.indexOf(current);
    var displayNo = current.no || String(idxInLevel + 1).padStart(2, "0");
    document.getElementById("trCurrentNo").textContent = "No. " + displayNo;
    document.getElementById("trCurrentMeta").textContent =
      current.level + " // " + (current.source || "自定义练习");
    document.getElementById("trCurrentTitle").textContent = current.title;
    document.getElementById("trCurrentChinese").textContent = current.chinese;

    var delBtn = document.getElementById("btnDeleteCustomTr");
    delBtn.classList.toggle("hidden", !current.custom);

    var hintsEl = document.getElementById("trCurrentHints");
    if (current.hints && current.hints.length) {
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
    document.getElementById("trWordCount").textContent = countEnglishWords(draftVal) + " WORDS";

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

  /* 提交 AI 翻译批改（强容错：绝不清空用户译稿） */
  async function handleSubmitTranslation() {
    var current = findTranslationById(state.selectedTrId, state.level);
    if (!current) return;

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

    var sysPrompt =
      "你是严谨的中国大学英语" +
      current.level +
      "阅卷组组长。请按四六级段落翻译满分 15 分制批改用户译文，必须且只能返回纯 JSON 对象（不要输出 Markdown 代码块标记或额外寒暄），JSON 字段严格如下：\n" +
      '{\n' +
      '  "score": 12.5,\n' +
      '  "comment": "总体评语（指出核心优点与主要扣分项，60字以内）",\n' +
      '  "sentence_reviews": [\n' +
      '    {\n' +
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

    var usrPrompt =
      "【题目级别】" +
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
    var current = findTranslationById(state.selectedTrId, state.level);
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

    document.getElementById("trWordCount").textContent = countEnglishWords(draftToUse) + " WORDS";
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

    var nextIdx = getTranslationsForLevel(state.level).length + 1;
    var nextNo = String(nextIdx).padStart(2, "0");

    if (!hasApiKey()) {
      var poolKeys = Object.keys(OFFLINE_GEN_POOL);
      var pickKey = OFFLINE_GEN_POOL[topic]
        ? topic
        : poolKeys[Math.floor(Math.random() * poolKeys.length)];
      var tpl = OFFLINE_GEN_POOL[pickKey];
      var offlineItem = {
        id: "custom-tr-" + Date.now(),
        level: state.level,
        no: nextNo,
        source: state.level + " 模拟新题 // " + pickKey,
        title: tpl.title,
        chinese: tpl.chinese,
        hints: tpl.hints,
        reference: tpl.reference,
        custom: true
      };
      state.customTranslations.push(offlineItem);
      state.selectedTrId = offlineItem.id;
      saveAppState();
      document.getElementById("aiGenTrPanel").classList.add("hidden");
      statusEl.textContent = "";
      renderTranslateModule();
      showToast("未配置 Key · 已载入内置「" + tpl.title + "」模拟新题");
      return;
    }

    btn.disabled = true;
    statusEl.textContent = "正在按 " + state.level + " 难度命题...";
    var wordLen = state.level === "CET-6" ? "180~210字" : "140~165字";
    var sysPrompt =
      "你是中国大学英语四六级命题专家。请生成一道符合 " +
      state.level +
      " 考试标准与语体风格的段落汉译英新题（中文长度 " +
      wordLen +
      "）。只返回纯 JSON 对象：\n" +
      '{"title":"题目标题","chinese":"中文段落原文","hints":[{"zh":"难点中文词","en":"英文提示"}],"reference":"地道高分参考英文译文"}';
    var usrPrompt = "命题主题方向：" + topic + "；考试级别：" + state.level;

    try {
      var res = await callOpenAiJson(sysPrompt, usrPrompt);
      var p = res.parsed;
      if (!p || !p.chinese) throw new Error("生成结果缺少中文题目字段");
      var newItem = {
        id: "ai-tr-" + Date.now(),
        level: state.level,
        no: nextNo,
        source: state.level + " AI 命题 // " + topic,
        title: p.title || topic + "专题练习",
        chinese: p.chinese,
        hints: Array.isArray(p.hints) ? p.hints : [],
        reference: p.reference || "",
        custom: true
      };
      state.customTranslations.push(newItem);
      state.selectedTrId = newItem.id;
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
     模块 02 // 听力精练（双引擎播控 + 游标卡尺标尺 + 两段式交卷复盘）
     ========================================================================== */
  function getListeningsForLevel(lvl) {
    var all = window.CET_DATA.listenings;
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].level === lvl) out.push(all[i]);
    }
    return out;
  }

  function findListeningById(id, lvl) {
    var list = lvl ? getListeningsForLevel(lvl) : window.CET_DATA.listenings;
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

  /* 双引擎播控器：有 audioUrl 走 <audio>，为空自动降级为 speechSynthesis 逐句英语朗读 */
  var ListenEngine = {
    currentSet: null,
    isPlaying: false,
    rate: 1.0,
    loopSentence: false,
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
      var ts = setObj && setObj.transcript ? setObj.transcript : [];
      this.totalDuration = ts.length ? ts[ts.length - 1].end : 45;

      var audioEl = document.getElementById("lsNativeAudio");
      var badge = document.getElementById("lsEngineBadge");
      if (setObj && setObj.audioUrl) {
        audioEl.src = setObj.audioUrl;
        audioEl.playbackRate = this.rate;
        if (badge) badge.textContent = "ENGINE: HTML5 AUDIO";
      } else {
        audioEl.removeAttribute("src");
        if (badge) badge.textContent = "ENGINE: WEB SPEECH TTS";
      }
      this.updateCaliperUI();
    },

    useNativeAudio: function () {
      return Boolean(this.currentSet && this.currentSet.audioUrl);
    },

    play: function () {
      if (!this.currentSet) return;
      this.isPlaying = true;
      this.syncButtons();

      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        audioEl.playbackRate = this.rate;
        var p = audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            showToast("音频加载失败，请检查音频地址");
          });
        }
      } else {
        this.speakCurrentSentence();
      }
    },

    pause: function () {
      this.isPlaying = false;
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
      if (this.useNativeAudio()) {
        var audioEl = document.getElementById("lsNativeAudio");
        audioEl.currentTime = Math.max(0, audioEl.currentTime - 3);
        this.syncSentenceFromTime(audioEl.currentTime);
        this.updateCaliperUI();
      } else {
        var ts = this.currentSet.transcript;
        var cur = ts[this.sentIndex] || ts[0];
        if (this.virtualTime - cur.start < 2.2 && this.sentIndex > 0) {
          this.sentIndex -= 1;
        }
        this.virtualTime = ts[this.sentIndex].start;
        this.updateCaliperUI();
        this.highlightPlayingTranscriptRow();
        if (this.isPlaying) {
          this.speakCurrentSentence();
        }
      }
    },

    replayCurrentSentence: function () {
      if (state.lsMode === "exam" || !this.currentSet) return;
      this.jumpToSentenceIndex(this.sentIndex, true);
    },

    jumpToSentenceById: function (sentId, autoLoopAndPlay) {
      if (!this.currentSet) return;
      var ts = this.currentSet.transcript;
      for (var i = 0; i < ts.length; i++) {
        if (ts[i].id === sentId) {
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
      this.virtualTime = sent.start;
      this.updateCaliperUI();
      this.highlightPlayingTranscriptRow();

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

      // 游标卡尺指针平滑推进计时器（同时兼容无语音引擎环境的保底推进）
      var hasSpeech = "speechSynthesis" in window;
      this.ttsTicker = window.setInterval(function () {
        if (session !== self.ttsSessionId || !self.isPlaying) return;
        var elapsed = ((Date.now() - startedAt) / 1000) * self.rate;
        self.virtualTime = Math.min(sent.end - 0.05, sent.start + elapsed);
        self.updateCaliperUI();
        // 若浏览器不支持 speechSynthesis 或超时未回调，自动兜底推进不卡死
        if ((!hasSpeech && elapsed >= segDur) || elapsed >= segDur * 2.4 + 4) {
          advanceNext();
        }
      }, 120);

      if (hasSpeech) {
        try {
          window.speechSynthesis.cancel();
          var utter = new SpeechSynthesisUtterance(sent.en);
          utter.lang = "en-US";
          utter.rate = this.rate;
          var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          for (var v = 0; v < voices.length; v++) {
            if (/^en(-|_)/i.test(voices[v].lang)) {
              utter.voice = voices[v];
              break;
            }
          }
          utter.onend = advanceNext;
          utter.onerror = function () {
            // 某些环境 cancel 也会触发 error，仅在当前会话有效时推进
            if (session === self.ttsSessionId && self.isPlaying && (Date.now() - startedAt) > 600) {
              advanceNext();
            }
          };
          window.speechSynthesis.speak(utter);
        } catch (e) {}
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
      ListenEngine.syncSentenceFromTime(t);
      ListenEngine.updateCaliperUI();
      ListenEngine.highlightPlayingTranscriptRow();
    });
    audioEl.addEventListener("ended", function () {
      ListenEngine.isPlaying = false;
      ListenEngine.syncButtons();
    });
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

    // 1. 左侧套题列表
    var setListEl = document.getElementById("lsSetList");
    var doneCount = 0;
    var listHtml = [];
    for (var i = 0; i < sets.length; i++) {
      var s = sets[i];
      var rec = state.lsRecords[s.id];
      var submitted = Boolean(rec && rec.submitted);
      if (submitted) doneCount++;
      var status = submitted ? "已交卷 · " + rec.score + "/" + rec.total : "待作答";
      listHtml.push(
        '<button type="button" class="q-index-item ' +
          (s.id === current.id ? "active" : "") +
          '" data-ls-id="' +
          esc(s.id) +
          '">' +
          '<span class="q-idx-left">' +
          '<span class="q-idx-no">' +
          esc(s.no) +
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
      : "日常练习：允许暂停、倍速、回退 3 秒、单句循环及拖动游标刻度。电脑端支持 Space 播停 / Left 后退 / R 重播本句。";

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
    document.getElementById("lsCurrentNo").textContent = "No. " + current.no;
    document.getElementById("lsCurrentMeta").textContent = current.level + " // " + current.type;
    document.getElementById("lsCurrentTitle").textContent = current.title;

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

    // 4. 渲染客观题列表（作答阶段隐藏对错与解析；交卷复盘阶段一次性标出冷松绿/铁锈红）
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
          '<div class="mc-review-explain">解析：' +
          esc(q.explanation) +
          "</div>" +
          '<div class="mc-review-actions">' +
          '<button type="button" class="ghost-btn small btn-locate-evidence" data-evid="' +
          esc(q.evidenceSentenceId) +
          '">定位原句并循环播报</button>' +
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
          q.no +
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
      ? "STAGE 02 // 交卷复盘完成（可定位证据原句、点词秒查或触发 AI 析错）"
      : "STAGE 01 // 盲听作答（交卷后解锁中英原文与证据定位）";

    document.getElementById("btnSubmitListen").classList.toggle("hidden", recCur.submitted);
    document.getElementById("btnResetListen").classList.toggle("hidden", !recCur.submitted);

    // 5. 交卷后解锁完整双语原文
    var tsZone = document.getElementById("lsTranscriptZone");
    var tsList = document.getElementById("lsTranscriptList");
    if (recCur.submitted) {
      tsZone.classList.remove("hidden");
      var tsRows = [];
      for (var t = 0; t < current.transcript.length; t++) {
        var sent = current.transcript[t];
        tsRows.push(
          '<div class="ts-sentence-item" id="ts-row-' +
            esc(sent.id) +
            '" data-sid="' +
            esc(sent.id) +
            '">' +
            '<button type="button" class="ts-sent-play-btn" data-play-sid="' +
            esc(sent.id) +
            '">S' +
            String(t + 1).padStart(2, "0") +
            "</button>" +
            "<div>" +
            '<div class="ts-en">' +
            wrapWords(sent.en) +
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

    // 交卷进入复盘时自动解除模考锁定以便定位原句循环精听
    if (state.lsMode === "exam") {
      state.lsMode = "practice";
    }
    if (firstSubmit) {
      ensureTodayActivity().lsCount += 1;
    }
    saveAppState();
    renderListenModule();
    showToast("交卷完成 // 正确 " + right + " / " + qs.length + "，已解锁双语原文");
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
     模块 03 // 间隔重复生词本（列表遮蔽自测 + 简化版 SM-2 闪卡）
     ========================================================================== */
  var vocabUi = {
    mode: "list", // 'list' | 'card'
    maskEn: false,
    maskZh: false,
    cardFlipped: false,
    activeCardId: null,
    reviewAhead: false
  };

  function addWordToVocab(item) {
    var cleanEn = String(item.en || "").trim();
    if (!cleanEn) return;
    for (var i = 0; i < state.vocabList.length; i++) {
      if (state.vocabList[i].en.toLowerCase() === cleanEn.toLowerCase()) {
        showToast("「" + cleanEn + "」已在生词本中");
        return;
      }
    }
    var dictHit = window.CET_DICT.lookup(cleanEn);
    var phonetic =
      item.phonetic ||
      (dictHit && dictHit.matched && dictHit.entry.phonetic ? dictHit.entry.phonetic : "");
    var zh =
      item.zh ||
      (dictHit && dictHit.matched ? window.CET_DICT.formatEntryPlainMeaning(dictHit.entry) : "");

    var now = Date.now();
    state.vocabList.unshift({
      id: "v-" + now + "-" + Math.floor(Math.random() * 999),
      en: cleanEn,
      phonetic: phonetic,
      zh: zh || "待补充中文释义",
      example: item.example || "",
      addedAt: now,
      repetitions: 0,
      efactor: 2.5,
      interval: 0,
      nextReview: now
    });
    saveAppState();
    if (state.activeTab === "vocab") renderVocabModule();
    showToast("已收录至生词本 // " + cleanEn);
  }

  function getDueVocabQueue() {
    var now = Date.now();
    var due = [];
    for (var i = 0; i < state.vocabList.length; i++) {
      if ((state.vocabList[i].nextReview || 0) <= now) {
        due.push(state.vocabList[i]);
      }
    }
    if (!due.length && vocabUi.reviewAhead && state.vocabList.length) {
      return state.vocabList.slice().sort(function (a, b) {
        return (a.nextReview || 0) - (b.nextReview || 0);
      });
    }
    return due;
  }

  /* 简化版 SM-2 算法：grade 1=忘记, 2=模糊, 3=认识 */
  function applySm2Review(wordId, grade) {
    var target = null;
    for (var i = 0; i < state.vocabList.length; i++) {
      if (state.vocabList[i].id === wordId) {
        target = state.vocabList[i];
        break;
      }
    }
    if (!target) return;

    var now = Date.now();
    var DAY_MS = 24 * 3600 * 1000;
    var ef = target.efactor || 2.5;
    var reps = target.repetitions || 0;
    var interval = target.interval || 0;

    if (grade === 1) {
      // 1 忘记：重置间隔，10 分钟后再次出现
      reps = 0;
      interval = 0;
      ef = Math.max(1.3, ef - 0.2);
      target.nextReview = now + 10 * 60 * 1000;
    } else if (grade === 2) {
      // 2 模糊：短步进 1 天（或原间隔 1.2 倍）
      reps += 1;
      interval = interval < 1 ? 1 : Math.max(1, Math.round(interval * 1.2));
      ef = Math.max(1.3, ef - 0.08);
      target.nextReview = now + interval * DAY_MS;
    } else {
      // 3 认识：标准 SM-2 指数拉长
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

    var act = ensureTodayActivity();
    act.vocabReviewed += 1;
    vocabUi.cardFlipped = false;
    vocabUi.activeCardId = null;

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
    var total = state.vocabList.length;
    document.getElementById("vocabCountSerif").textContent = String(total).padStart(2, "0");

    var dueCount = 0;
    var now = Date.now();
    for (var i = 0; i < total; i++) {
      if ((state.vocabList[i].nextReview || 0) <= now) dueCount++;
    }

    var todayRev = ensureTodayActivity().vocabReviewed || 0;
    var pct = Math.min(100, (todayRev / 10) * 100);
    document.getElementById("vocabDailyReadout").textContent =
      "今日已复习 " + todayRev + " / 10 词 · 当前待复习 " + dueCount + " 词";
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
      document.getElementById("btnMaskEn").textContent =
        "遮蔽英文: " + (vocabUi.maskEn ? "ON" : "OFF");
      document.getElementById("btnMaskZh").textContent =
        "遮蔽中文: " + (vocabUi.maskZh ? "ON" : "OFF");
      document.getElementById("btnMaskEn").classList.toggle("active", vocabUi.maskEn);
      document.getElementById("btnMaskZh").classList.toggle("active", vocabUi.maskZh);

      var ledgerEl = document.getElementById("vocabLedgerList");
      if (!total) {
        ledgerEl.innerHTML =
          '<div class="empty-ledger-note">生词本为空。在任意翻译范文或听力原文中双击/点选英文单词，即可一键收录。</div>';
        return;
      }
      var rows = [];
      for (var r = 0; r < total; r++) {
        var v = state.vocabList[r];
        var dueInfo = formatDueLabel(v.nextReview);
        rows.push(
          '<div class="vocab-row">' +
            '<div class="vocab-en-cell">' +
            '<span class="' +
            (vocabUi.maskEn ? "masked-text" : "") +
            '" data-peek="1">' +
            esc(v.en) +
            "</span>" +
            (v.phonetic && !vocabUi.maskEn
              ? '<span class="vocab-phonetic-sub">' + esc(v.phonetic) + "</span>"
              : "") +
            "</div>" +
            '<div class="vocab-zh-cell">' +
            '<span class="' +
            (vocabUi.maskZh ? "masked-text" : "") +
            '" data-peek="1">' +
            esc(v.zh) +
            "</span>" +
            "</div>" +
            '<div class="vocab-due-cell ' +
            (dueInfo.due ? "due-now" : "") +
            '">' +
            esc(dueInfo.text) +
            "</div>" +
            '<div class="vocab-ops-cell">' +
            '<button type="button" class="text-btn" data-speak-word="' +
            esc(v.en) +
            '">发音</button>' +
            '<button type="button" class="text-btn" data-del-vocab="' +
            esc(v.id) +
            '">移除</button>' +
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
    if (!state.vocabList.length) {
      stage.innerHTML =
        '<div class="empty-ledger-note">生词本暂无词条，请先在阅读中划词收录或手动添加。</div>';
      return;
    }

    var queue = getDueVocabQueue();
    if (!queue.length) {
      stage.innerHTML =
        '<div class="fc-meta-top"><span>SM-2 SCHEDULER</span><span>ALL CLEAR</span></div>' +
        '<h2 class="fc-word-hero" style="font-size:1.6rem;">当前到期生词已全部复习完毕</h2>' +
        '<p class="sidebar-note" style="margin-bottom:20px;">今日已复习 ' +
        (ensureTodayActivity().vocabReviewed || 0) +
        " 词。如需继续强化巩固，可开启提前复习轮次。</p>" +
        '<button type="button" class="ink-btn small" id="btnReviewAhead">提前巩固全部生词</button>';
      return;
    }

    var card = queue[0];
    var changedCard = vocabUi.activeCardId !== card.id;
    vocabUi.activeCardId = card.id;

    stage.innerHTML =
      '<div class="fc-meta-top">' +
      "<span>QUEUE REMAINING: " +
      queue.length +
      "</span>" +
      "<span>REPS: " +
      (card.repetitions || 0) +
      " // EF: " +
      (card.efactor || 2.5).toFixed(2) +
      "</span>" +
      "</div>" +
      '<h2 class="fc-word-hero">' +
      esc(card.en) +
      "</h2>" +
      '<div class="fc-phonetic">' +
      esc(card.phonetic || "") +
      ' <button type="button" class="text-btn" id="btnFcSpeak">重听发音 [R]</button></div>' +
      '<div class="fc-back-area">' +
      (vocabUi.cardFlipped
        ? '<div class="fc-meaning-text">' +
          esc(card.zh) +
          "</div>" +
          (card.example
            ? '<div class="fc-example-text">' + wrapWords(card.example) + "</div>"
            : "")
        : '<button type="button" class="ghost-btn" id="btnFcFlip">点击翻面查看释义 [Space]</button>') +
      "</div>" +
      (vocabUi.cardFlipped
        ? '<div class="fc-controls-grid">' +
          '<button type="button" class="fc-rate-btn forget" data-sm2-grade="1">' +
          '<span class="fc-rate-title">1 / 忘记</span>' +
          '<span class="fc-rate-sub">10 分钟后重现</span>' +
          "</button>" +
          '<button type="button" class="fc-rate-btn" data-sm2-grade="2">' +
          '<span class="fc-rate-title">2 / 模糊</span>' +
          '<span class="fc-rate-sub">1 天后短距复习</span>' +
          "</button>" +
          '<button type="button" class="fc-rate-btn know" data-sm2-grade="3">' +
          '<span class="fc-rate-title">3 / 认识</span>' +
          '<span class="fc-rate-sub">按 SM-2 延长间隔</span>' +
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
    repracticeOpenId: null
  };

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
            (isOpen ? "收起重练" : "原地重练") +
            "</button> " +
            '<button type="button" class="text-btn" data-del-tr-mistake="' +
            esc(m.id) +
            '">移除</button>' +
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
                '<div class="eyebrow" style="margin-bottom:6px;">RE-TRANSLATE // 已暂时隐藏原参考译句，请独立重写</div>' +
                '<textarea class="paper-textarea compact" rows="2" id="repracticeInput-' +
                esc(m.id) +
                '" placeholder="在此重新翻译上方中文句...">' +
                esc(m.lastRewrite || "") +
                "</textarea>" +
                '<div class="panel-btn-row">' +
                '<button type="button" class="ink-btn small" data-submit-repractice="' +
                esc(m.id) +
                '">对比新旧译文</button>' +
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
        lHtml.push(
          '<div class="errata-item">' +
            '<div class="errata-head">' +
            '<span class="errata-source-tag">' +
            esc(lm.level + " // " + lm.setTitle) +
            "</span>" +
            '<button type="button" class="text-btn" data-del-ls-mistake="' +
            esc(lm.id) +
            '">移除</button>' +
            "</div>" +
            '<div class="mc-q-title" style="margin-bottom:8px;">' +
            wrapWords(lm.prompt) +
            "</div>" +
            '<div style="font-size:13.5px;color:var(--rust);text-decoration:line-through;margin-bottom:4px;">误选 ' +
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
              : "") +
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
      version: 1,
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
    state = Object.assign(getDefaultState(), incoming);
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
      state.apiConfig.baseUrl || "https://open.bigmodel.cn/api/paas/v4";
    keyInput.value = state.apiConfig.apiKey || "";
    keyInput.type = "password";
    if (visBtn) visBtn.textContent = "显示";
    document.getElementById("cfgModelName").value = state.apiConfig.model || "glm-4.7-flash";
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

      // 翻译题目切换
      var trItem = e.target.closest("[data-tr-id]");
      if (trItem) {
        state.selectedTrId = trItem.getAttribute("data-tr-id");
        saveAppState();
        renderTranslateModule();
        return;
      }

      // 收录翻译核心短语至生词本
      var kpBtn = e.target.closest(".btn-collect-phrase");
      if (kpBtn) {
        var rec = state.trRecords[state.selectedTrId];
        var idx = parseInt(kpBtn.getAttribute("data-kidx"), 10);
        var kp = rec && rec.review && rec.review.key_phrases && rec.review.key_phrases[idx];
        if (kp) {
          addWordToVocab({ en: kp.en, zh: kp.zh, example: kp.example || "" });
        }
        return;
      }

      // 收录翻译错句至错题本
      var trErrBtn = e.target.closest(".btn-add-tr-mistake");
      if (trErrBtn) {
        var curQ = findTranslationById(state.selectedTrId, state.level);
        var recTr = state.trRecords[state.selectedTrId];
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

      // 听力点击原文单句播报
      var playSidBtn = e.target.closest("[data-play-sid]");
      if (playSidBtn) {
        ListenEngine.jumpToSentenceById(playSidBtn.getAttribute("data-play-sid"), false);
        ListenEngine.play();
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
        renderVocabModule();
        return;
      }

      if (e.target.id === "btnFcFlip") {
        vocabUi.cardFlipped = true;
        renderFlashcardStage(false);
        return;
      }

      if (e.target.id === "btnFcSpeak") {
        var qCards = getDueVocabQueue();
        if (qCards.length) speakEnglishText(qCards[0].en);
        return;
      }

      if (e.target.id === "btnReviewAhead") {
        vocabUi.reviewAhead = true;
        vocabUi.cardFlipped = false;
        renderFlashcardStage(true);
        return;
      }

      var sm2Btn = e.target.closest("[data-sm2-grade]");
      if (sm2Btn) {
        var g = parseInt(sm2Btn.getAttribute("data-sm2-grade"), 10);
        if (vocabUi.activeCardId) applySm2Review(vocabUi.activeCardId, g);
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
        state.mistakes.translations = state.mistakes.translations.filter(function (x) {
          return x.id !== dId;
        });
        saveAppState();
        renderMistakeModule();
        return;
      }

      var delLsM = e.target.closest("[data-del-ls-mistake]");
      if (delLsM) {
        var dlId = delLsM.getAttribute("data-del-ls-mistake");
        state.mistakes.listenings = state.mistakes.listenings.filter(function (x) {
          return x.id !== dlId;
        });
        saveAppState();
        renderMistakeModule();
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

    // 翻译输入字数统计与实时自动防丢草稿
    var draftInput = document.getElementById("trDraftInput");
    draftInput.addEventListener("input", function () {
      var val = draftInput.value;
      state.liveDrafts[state.selectedTrId] = val;
      document.getElementById("trWordCount").textContent = countEnglishWords(val) + " WORDS";
      saveAppState();
    });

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
      var title = document.getElementById("customTrTitle").value.trim() || "自定义翻译练习";
      var zh = document.getElementById("customTrChinese").value.trim();
      var ref = document.getElementById("customTrRef").value.trim();
      if (!zh) {
        showToast("请粘贴中文题目原文");
        return;
      }
      var nextNo = String(getTranslationsForLevel(state.level).length + 1).padStart(2, "0");
      var item = {
        id: "user-tr-" + Date.now(),
        level: state.level,
        no: nextNo,
        source: state.level + " 自定义题源",
        title: title,
        chinese: zh,
        hints: [],
        reference: ref,
        custom: true
      };
      state.customTranslations.push(item);
      state.selectedTrId = item.id;
      saveAppState();
      document.getElementById("customTrTitle").value = "";
      document.getElementById("customTrChinese").value = "";
      document.getElementById("customTrRef").value = "";
      document.getElementById("pasteTrPanel").classList.add("hidden");
      renderTranslateModule();
      showToast("新题已存入题库");
    });

    document.getElementById("btnDeleteCustomTr").addEventListener("click", function () {
      var cur = findTranslationById(state.selectedTrId, state.level);
      if (!cur || !cur.custom) return;
      state.customTranslations = state.customTranslations.filter(function (x) {
        return x.id !== cur.id;
      });
      var list = getTranslationsForLevel(state.level);
      state.selectedTrId = list.length ? list[0].id : "";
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
      addWordToVocab({ en: en, zh: zh });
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
          if (vocabUi.cardFlipped && vocabUi.activeCardId) {
            e.preventDefault();
            applySm2Review(vocabUi.activeCardId, parseInt(e.key, 10));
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
    if (window.CET_DICT) {
      window.CET_DICT.initLookupUI({
        onAddVocab: addWordToVocab,
        onSpeak: function (w) {
          speakEnglishText(w);
        }
      });
    }

    bindNativeAudioEvents();
    bindEvents();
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
