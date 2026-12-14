/* ==========================================================================
   dict.js // 全站本地词库数据与划词/点词秒查引擎
   --------------------------------------------------------------------------
   【词库无缝扩容说明】
   本文件内置 115 个四六级高频核心词作为初始离线词库。
   若需接入完整四六级大词库，可直接从 GitHub 仓库 `KyleBing/english-vocabulary`
   下载 `3-CET4-顺序.json` 或 `4-CET6-顺序.json`（JSON 数组结构形如：
   `[{ "word": "abandon", "translations": [{ "translation": "放弃，遗弃", "type": "v" }], "phrases": [{ "phrase": "...", "translation": "..." }] }]`），
   直接将整个 JSON 数组粘贴替换下方的 `RAW_VOCAB_LIST` 变量即可无缝接管大词库，无需改动任何引擎代码。
   ========================================================================== */
(function () {
  var RAW_VOCAB_LIST = [
    { word: "abandon", phonetic: "/əˈbændən/", translations: [{ type: "v.", translation: "放弃，遗弃；沉湎于" }, { type: "n.", translation: "放任，狂热" }], phrases: [{ phrase: "abandon oneself to", translation: "沉溺于" }] },
    { word: "abundant", phonetic: "/əˈbʌndənt/", translations: [{ type: "adj.", translation: "丰富的，充裕的，大量的" }], phrases: [{ phrase: "be abundant in", translation: "富于，盛产" }] },
    { word: "accelerate", phonetic: "/əkˈseləreɪt/", translations: [{ type: "v.", translation: "加速，促进，加快" }], phrases: [{ phrase: "accelerate development", translation: "加快发展" }] },
    { word: "access", phonetic: "/ˈækses/", translations: [{ type: "n.", translation: "通道，入口；接触或使用的机会" }, { type: "v.", translation: "存取，访问" }], phrases: [{ phrase: "have access to", translation: "可以使用；有机会接触" }] },
    { word: "accommodate", phonetic: "/əˈkɒmədeɪt/", translations: [{ type: "v.", translation: "容纳；提供住宿；顺应，适应" }] },
    { word: "accumulate", phonetic: "/əˈkjuːmjəleɪt/", translations: [{ type: "v.", translation: "积累，积聚，堆积" }] },
    { word: "acknowledge", phonetic: "/əkˈnɒlɪdʒ/", translations: [{ type: "v.", translation: "承认；致谢；告知收到" }], phrases: [{ phrase: "it is widely acknowledged that", translation: "普遍认为" }] },
    { word: "adapt", phonetic: "/əˈdæpt/", translations: [{ type: "v.", translation: "适应；改编，改写" }], phrases: [{ phrase: "adapt to", translation: "适应于" }] },
    { word: "advocate", phonetic: "/ˈædvəkeɪt/", translations: [{ type: "v.", translation: "提倡，主张，拥护" }, { type: "n.", translation: "提倡者，拥护者" }] },
    { word: "aesthetic", phonetic: "/iːsˈθetɪk/", translations: [{ type: "adj.", translation: "审美的，美学的" }, { type: "n.", translation: "审美观，美学标准" }] },
    { word: "agriculture", phonetic: "/ˈæɡrɪkʌltʃə(r)/", translations: [{ type: "n.", translation: "农业，农学，农艺" }] },
    { word: "allocate", phonetic: "/ˈæləkeɪt/", translations: [{ type: "v.", translation: "分配，拨出，划拨" }] },
    { word: "alternative", phonetic: "/ɔːlˈtɜːnətɪv/", translations: [{ type: "n.", translation: "可供选择的事物，替代方案" }, { type: "adj.", translation: "替代的，备选的" }] },
    { word: "ancient", phonetic: "/ˈeɪnʃənt/", translations: [{ type: "adj.", translation: "古代的，古老的" }] },
    { word: "anticipate", phonetic: "/ænˈtɪsɪpeɪt/", translations: [{ type: "v.", translation: "预期，预料；期盼" }] },
    { word: "apparent", phonetic: "/əˈpærənt/", translations: [{ type: "adj.", translation: "明显的，显而易见的；表面上的" }] },
    { word: "appealing", phonetic: "/əˈpiːlɪŋ/", translations: [{ type: "adj.", translation: "吸引人的，有感染力的" }] },
    { word: "appreciate", phonetic: "/əˈpriːʃieɪt/", translations: [{ type: "v.", translation: "欣赏，赏识；感激；升值" }] },
    { word: "architecture", phonetic: "/ˈɑːkɪtektʃə(r)/", translations: [{ type: "n.", translation: "建筑学；建筑风格；体系结构" }] },
    { word: "arctic", phonetic: "/ˈɑːktɪk/", translations: [{ type: "adj.", translation: "北极的，极寒的" }, { type: "n.", translation: "北极地区" }] },
    { word: "artificial", phonetic: "/ˌɑːtɪˈfɪʃl/", translations: [{ type: "adj.", translation: "人工的，人造的；人为的" }], phrases: [{ phrase: "artificial intelligence", translation: "人工智能" }] },
    { word: "assess", phonetic: "/əˈses/", translations: [{ type: "v.", translation: "评估，估价，评定" }] },
    { word: "authentic", phonetic: "/ɔːˈθentɪk/", translations: [{ type: "adj.", translation: "真正的，真品的；可靠的" }] },
    { word: "bamboo", phonetic: "/ˌbæmˈbuː/", translations: [{ type: "n.", translation: "竹，竹子" }] },
    { word: "biodiversity", phonetic: "/ˌbaɪəʊdaɪˈvɜːsəti/", translations: [{ type: "n.", translation: "生物多样性" }] },
    { word: "breakthrough", phonetic: "/ˈbreɪkθruː/", translations: [{ type: "n.", translation: "重大进展，突破" }] },
    { word: "capacity", phonetic: "/kəˈpæsəti/", translations: [{ type: "n.", translation: "容量；能力；身份，职位" }] },
    { word: "catastrophe", phonetic: "/kəˈtæstrəfi/", translations: [{ type: "n.", translation: "大灾难，灾变" }] },
    { word: "century", phonetic: "/ˈsentʃəri/", translations: [{ type: "n.", translation: "世纪，百年" }] },
    { word: "ceremony", phonetic: "/ˈserəməni/", translations: [{ type: "n.", translation: "典礼，仪式；礼节" }] },
    { word: "characterize", phonetic: "/ˈkærəktəraɪz/", translations: [{ type: "v.", translation: "以……为特征；描绘……的特性" }], phrases: [{ phrase: "be characterized by", translation: "以……为特征" }] },
    { word: "civilization", phonetic: "/ˌsɪvəlaɪˈzeɪʃn/", translations: [{ type: "n.", translation: "文明，文化" }] },
    { word: "collaborate", phonetic: "/kəˈlæbəreɪt/", translations: [{ type: "v.", translation: "合作，协作" }], phrases: [{ phrase: "collaborate with", translation: "与……合作" }] },
    { word: "commercial", phonetic: "/kəˈmɜːʃl/", translations: [{ type: "adj.", translation: "商业的，贸易的" }, { type: "n.", translation: "商业广告" }] },
    { word: "commitment", phonetic: "/kəˈmɪtmənt/", translations: [{ type: "n.", translation: "承诺，奉献，投入" }] },
    { word: "commute", phonetic: "/kəˈmjuːt/", translations: [{ type: "v.", translation: "通勤，上下班往返" }, { type: "n.", translation: "上下班路程" }] },
    { word: "comprehensive", phonetic: "/ˌkɒmprɪˈhensɪv/", translations: [{ type: "adj.", translation: "综合的，全面的，详尽的" }] },
    { word: "conserve", phonetic: "/kənˈsɜːv/", translations: [{ type: "v.", translation: "保护，保存，节约使用" }] },
    { word: "consist", phonetic: "/kənˈsɪst/", translations: [{ type: "v.", translation: "由……组成；在于" }], phrases: [{ phrase: "consist of", translation: "由……组成" }] },
    { word: "consume", phonetic: "/kənˈsjuːm/", translations: [{ type: "v.", translation: "消耗，消费；吃喝" }] },
    { word: "contemporary", phonetic: "/kənˈtempərəri/", translations: [{ type: "adj.", translation: "当代的，现代的；同时代的" }] },
    { word: "contribute", phonetic: "/kənˈtrɪbjuːt/", translations: [{ type: "v.", translation: "贡献，促成；捐助；投稿" }], phrases: [{ phrase: "contribute to", translation: "有助于；促成" }] },
    { word: "conventional", phonetic: "/kənˈvenʃənl/", translations: [{ type: "adj.", translation: "传统的，常规的，习惯的" }] },
    { word: "crucial", phonetic: "/ˈkruːʃl/", translations: [{ type: "adj.", translation: "至关重要的，决定性的" }] },
    { word: "cultivate", phonetic: "/ˈkʌltɪveɪt/", translations: [{ type: "v.", translation: "耕作，栽培；培养，陶冶" }] },
    { word: "decline", phonetic: "/dɪˈklaɪn/", translations: [{ type: "v.", translation: "下降，衰退；婉言拒绝" }, { type: "n.", translation: "减少，衰退" }] },
    { word: "delicate", phonetic: "/ˈdelɪkət/", translations: [{ type: "adj.", translation: "精巧的，精致的；脆弱的；微妙的" }] },
    { word: "demonstrate", phonetic: "/ˈdemənstreɪt/", translations: [{ type: "v.", translation: "证明，表明；演示，示范" }] },
    { word: "derive", phonetic: "/dɪˈraɪv/", translations: [{ type: "v.", translation: "源于，得自；导出" }], phrases: [{ phrase: "derive from", translation: "起源于，来自" }] },
    { word: "distinctive", phonetic: "/dɪˈstɪŋktɪv/", translations: [{ type: "adj.", translation: "独特的，有特色的，与众不同的" }] },
    { word: "diverse", phonetic: "/daɪˈvɜːs/", translations: [{ type: "adj.", translation: "多种多样的，不同的" }] },
    { word: "domestic", phonetic: "/dəˈmestɪk/", translations: [{ type: "adj.", translation: "国内的；家庭的；驯养的" }] },
    { word: "dramatic", phonetic: "/drəˈmætɪk/", translations: [{ type: "adj.", translation: "急剧的，引人注目的；戏剧的" }] },
    { word: "ecological", phonetic: "/ˌiːkəˈlɒdʒɪkl/", translations: [{ type: "adj.", translation: "生态的，生态学的" }] },
    { word: "economy", phonetic: "/ɪˈkɒnəmi/", translations: [{ type: "n.", translation: "经济；节约" }] },
    { word: "efficient", phonetic: "/ɪˈfɪʃnt/", translations: [{ type: "adj.", translation: "高效的，效率高的" }] },
    { word: "eliminate", phonetic: "/ɪˈlɪmɪneɪt/", translations: [{ type: "v.", translation: "消除，排除，淘汰" }] },
    { word: "embody", phonetic: "/ɪmˈbɒdi/", translations: [{ type: "v.", translation: "体现，具体表现；包含" }] },
    { word: "emerge", phonetic: "/ɪˈmɜːdʒ/", translations: [{ type: "v.", translation: "出现，浮现，兴起" }] },
    { word: "emphasize", phonetic: "/ˈemfəsaɪz/", translations: [{ type: "v.", translation: "强调，着重" }] },
    { word: "enhance", phonetic: "/ɪnˈhɑːns/", translations: [{ type: "v.", translation: "提高，增强，增进" }] },
    { word: "enormous", phonetic: "/ɪˈnɔːməs/", translations: [{ type: "adj.", translation: "巨大的，庞大的" }] },
    { word: "ensure", phonetic: "/ɪnˈʃʊə(r)/", translations: [{ type: "v.", translation: "确保，保证" }] },
    { word: "equip", phonetic: "/ɪˈkwɪp/", translations: [{ type: "v.", translation: "配备，装备；使具备能力" }], phrases: [{ phrase: "be equipped with", translation: "配备有" }] },
    { word: "essential", phonetic: "/ɪˈsenʃl/", translations: [{ type: "adj.", translation: "必不可少的，本质的" }, { type: "n.", translation: "要素，必需品" }] },
    { word: "establish", phonetic: "/ɪˈstæblɪʃ/", translations: [{ type: "v.", translation: "建立，创立；确立" }] },
    { word: "evaluate", phonetic: "/ɪˈvæljueɪt/", translations: [{ type: "v.", translation: "评价，评估，估价" }] },
    { word: "expand", phonetic: "/ɪkˈspænd/", translations: [{ type: "v.", translation: "扩大，扩建，扩展，膨胀" }] },
    { word: "exploit", phonetic: "/ɪkˈsplɔɪt/", translations: [{ type: "v.", translation: "开发，利用；剥削" }, { type: "n.", translation: "英勇事迹" }] },
    { word: "facilitate", phonetic: "/fəˈsɪlɪteɪt/", translations: [{ type: "v.", translation: "促进，推动，使便利" }] },
    { word: "flexible", phonetic: "/ˈfleksəbl/", translations: [{ type: "adj.", translation: "灵活的，有弹性的" }] },
    { word: "flourish", phonetic: "/ˈflʌrɪʃ/", translations: [{ type: "v.", translation: "繁荣，兴旺，茁壮成长" }] },
    { word: "foundation", phonetic: "/faʊnˈdeɪʃn/", translations: [{ type: "n.", translation: "基础，根基；基金会" }], phrases: [{ phrase: "lay a solid foundation for", translation: "为……奠定坚实基础" }] },
    { word: "fundamental", phonetic: "/ˌfʌndəˈmentl/", translations: [{ type: "adj.", translation: "根本的，基础的，核心的" }] },
    { word: "generate", phonetic: "/ˈdʒenəreɪt/", translations: [{ type: "v.", translation: "产生，发电，引发" }] },
    { word: "harmony", phonetic: "/ˈhɑːməni/", translations: [{ type: "n.", translation: "和谐，融洽，协调" }], phrases: [{ phrase: "in harmony with", translation: "与……和谐相处" }] },
    { word: "heritage", phonetic: "/ˈherɪtɪdʒ/", translations: [{ type: "n.", translation: "遗产，传统" }], phrases: [{ phrase: "cultural heritage", translation: "文化遗产" }] },
    { word: "highlight", phonetic: "/ˈhaɪlaɪt/", translations: [{ type: "v.", translation: "突出，强调" }, { type: "n.", translation: "最精彩的部分" }] },
    { word: "implement", phonetic: "/ˈɪmplɪment/", translations: [{ type: "v.", translation: "实施，执行，贯彻" }, { type: "n.", translation: "工具，器具" }] },
    { word: "indispensable", phonetic: "/ˌɪndɪˈspensəbl/", translations: [{ type: "adj.", translation: "不可或缺的，必需的" }] },
    { word: "infrastructure", phonetic: "/ˈɪnfrəstrʌktʃə(r)/", translations: [{ type: "n.", translation: "基础设施，基础建设" }] },
    { word: "ingenuity", phonetic: "/ˌɪndʒəˈnjuːəti/", translations: [{ type: "n.", translation: "独创性，巧思，心灵手巧" }] },
    { word: "initiative", phonetic: "/ɪˈnɪʃətɪv/", translations: [{ type: "n.", translation: "倡议，新方案；主动性" }] },
    { word: "innovation", phonetic: "/ˌɪnəˈveɪʃn/", translations: [{ type: "n.", translation: "创新，革新；新方法" }] },
    { word: "integrate", phonetic: "/ˈɪntɪɡreɪt/", translations: [{ type: "v.", translation: "融合，成为一体，整合" }], phrases: [{ phrase: "integrate into", translation: "融入" }] },
    { word: "integrity", phonetic: "/ɪnˈteɡrəti/", translations: [{ type: "n.", translation: "正直，诚实；完整" }] },
    { word: "landscape", phonetic: "/ˈlændskeɪp/", translations: [{ type: "n.", translation: "风景，景观；格局" }] },
    { word: "maintain", phonetic: "/meɪnˈteɪn/", translations: [{ type: "v.", translation: "维持，保持；维修；主张" }] },
    { word: "navigation", phonetic: "/ˌnævɪˈɡeɪʃn/", translations: [{ type: "n.", translation: "导航，航行，航海" }] },
    { word: "obstacle", phonetic: "/ˈɒbstəkl/", translations: [{ type: "n.", translation: "障碍，阻碍" }] },
    { word: "pavilion", phonetic: "/pəˈvɪliən/", translations: [{ type: "n.", translation: "亭，阁；展馆" }] },
    { word: "perceive", phonetic: "/pəˈsiːv/", translations: [{ type: "v.", translation: "察觉，感知；看待，理解" }] },
    { word: "perspective", phonetic: "/pəˈspektɪv/", translations: [{ type: "n.", translation: "视角，观点；远景；透视法" }] },
    { word: "phenomenon", phonetic: "/fəˈnɒmɪnən/", translations: [{ type: "n.", translation: "现象；非凡的人或事物" }] },
    { word: "porcelain", phonetic: "/ˈpɔːsəlɪn/", translations: [{ type: "n.", translation: "瓷，瓷器" }] },
    { word: "potential", phonetic: "/pəˈtenʃl/", translations: [{ type: "n.", translation: "潜力，潜能" }, { type: "adj.", translation: "潜在的，可能的" }] },
    { word: "preserve", phonetic: "/prɪˈzɜːv/", translations: [{ type: "v.", translation: "保护，保存，维护" }] },
    { word: "priority", phonetic: "/praɪˈɒrəti/", translations: [{ type: "n.", translation: "优先事项，优先权" }] },
    { word: "promote", phonetic: "/prəˈməʊt/", translations: [{ type: "v.", translation: "促进，推动；晋升；促销" }] },
    { word: "prosperity", phonetic: "/prɒˈsperəti/", translations: [{ type: "n.", translation: "繁荣，兴旺，昌盛" }] },
    { word: "pursue", phonetic: "/pəˈsjuː/", translations: [{ type: "v.", translation: "追求，致力于；追赶" }] },
    { word: "remarkable", phonetic: "/rɪˈmɑːkəbl/", translations: [{ type: "adj.", translation: "非凡的，显著的，引人注目的" }] },
    { word: "renewable", phonetic: "/rɪˈnjuːəbl/", translations: [{ type: "adj.", translation: "可再生的，可更新的" }], phrases: [{ phrase: "renewable energy", translation: "可再生能源" }] },
    { word: "resilience", phonetic: "/rɪˈzɪliəns/", translations: [{ type: "n.", translation: "韧性，恢复力，适应力" }] },
    { word: "restore", phonetic: "/rɪˈstɔː(r)/", translations: [{ type: "v.", translation: "修复，恢复，归还" }] },
    { word: "significant", phonetic: "/sɪɡˈnɪfɪkənt/", translations: [{ type: "adj.", translation: "重大的，显著的，有意义的" }] },
    { word: "sustainable", phonetic: "/səˈsteɪnəbl/", translations: [{ type: "adj.", translation: "可持续的，能维持的" }], phrases: [{ phrase: "sustainable development", translation: "可持续发展" }] },
    { word: "symbolize", phonetic: "/ˈsɪmbəlaɪz/", translations: [{ type: "v.", translation: "象征，代表" }] },
    { word: "transform", phonetic: "/trænsˈfɔːm/", translations: [{ type: "v.", translation: "转变，改造，使改观" }] },
    { word: "urban", phonetic: "/ˈɜːbən/", translations: [{ type: "adj.", translation: "城市的，都市的" }] },
    { word: "utilize", phonetic: "/ˈjuːtəlaɪz/", translations: [{ type: "v.", translation: "利用，使用" }] },
    { word: "vault", phonetic: "/vɔːlt/", translations: [{ type: "n.", translation: "地下储藏室，保险库；拱顶" }] },
    { word: "vital", phonetic: "/ˈvaɪtl/", translations: [{ type: "adj.", translation: "至关重要的；充满活力的" }], phrases: [{ phrase: "play a vital role in", translation: "在……中起关键作用" }] },
    { word: "vulnerable", phonetic: "/ˈvʌlnərəbl/", translations: [{ type: "adj.", translation: "易受损的，脆弱的" }] },
    { word: "witness", phonetic: "/ˈwɪtnəs/", translations: [{ type: "v.", translation: "见证，目击" }, { type: "n.", translation: "目击者，证人" }] }
  ];

  // 构建 O(1) 哈希索引（同时兼容 KyleBing/english-vocabulary 的字段结构）
  var DICT_MAP = Object.create(null);
  for (var i = 0; i < RAW_VOCAB_LIST.length; i++) {
    var item = RAW_VOCAB_LIST[i];
    if (item && item.word) {
      DICT_MAP[String(item.word).toLowerCase().trim()] = item;
    }
  }

  // 常见不规则词形还原表
  var IRREGULAR_STEMS = {
    phenomena: "phenomenon",
    analyses: "analysis",
    criteria: "criterion",
    centuries: "century",
    economies: "economy",
    priorities: "priority",
    built: "build",
    led: "lead",
    held: "hold",
    taken: "take",
    took: "take",
    driven: "drive",
    drove: "drive",
    written: "write",
    wrote: "write",
    risen: "rise",
    rose: "rise",
    grown: "grow",
    grew: "grow",
    chosen: "choose",
    chose: "choose",
    spoken: "speak",
    spoke: "speak",
    begun: "begin",
    began: "begin",
    brought: "bring",
    sought: "seek",
    thought: "think",
    caught: "catch",
    taught: "teach",
    found: "find",
    kept: "keep",
    left: "leave",
    lost: "lose",
    meant: "mean",
    met: "meet",
    paid: "pay",
    spent: "spend",
    stood: "stand",
    understood: "understand"
  };

  function sanitizeWord(raw) {
    if (!raw) return "";
    return String(raw)
      .trim()
      .replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "")
      .toLowerCase();
  }

  // 基础词形还原候选序列（兼容 -s/-es/-ies/-ed/-ied/-ing/-ly/-er/-est 及双写辅音）
  function generateStemCandidates(word) {
    var list = [word];
    if (IRREGULAR_STEMS[word]) {
      list.push(IRREGULAR_STEMS[word]);
    }
    var len = word.length;
    if (len <= 3) return list;

    // -ies -> -y
    if (word.slice(-3) === "ies" && len > 4) {
      list.push(word.slice(0, -3) + "y");
    }
    // -es -> 去掉 es 或只去 s
    if (word.slice(-2) === "es") {
      list.push(word.slice(0, -1));
      list.push(word.slice(0, -2));
    }
    // -s -> 去掉 s
    if (word.slice(-1) === "s" && word.slice(-2) !== "ss") {
      list.push(word.slice(0, -1));
    }
    // -ied -> -y
    if (word.slice(-3) === "ied" && len > 4) {
      list.push(word.slice(0, -3) + "y");
    }
    // -ed -> 去 d / 去 ed / 双写辅音还原
    if (word.slice(-2) === "ed" && len > 4) {
      var baseEd = word.slice(0, -2);
      list.push(word.slice(0, -1)); // preserved -> preserve
      list.push(baseEd);            // developed -> develop
      if (baseEd.length >= 3 && baseEd.slice(-1) === baseEd.slice(-2, -1)) {
        list.push(baseEd.slice(0, -1)); // equipped -> equip
      }
    }
    // -ying -> -ie
    if (word.slice(-4) === "ying" && len > 5) {
      list.push(word.slice(0, -4) + "ie");
    }
    // -ing -> 去 ing / +e / 双写辅音还原
    if (word.slice(-3) === "ing" && len > 5) {
      var baseIng = word.slice(0, -3);
      list.push(baseIng);            // expanding -> expand
      list.push(baseIng + "e");      // promoting -> promote
      if (baseIng.length >= 3 && baseIng.slice(-1) === baseIng.slice(-2, -1)) {
        list.push(baseIng.slice(0, -1)); // running -> run
      }
    }
    // -ly -> 去 ly
    if (word.slice(-2) === "ly" && len > 4) {
      list.push(word.slice(0, -2));
      if (word.slice(-3) === "ily") {
        list.push(word.slice(0, -3) + "y");
      }
    }
    // -er / -est
    if (word.slice(-2) === "er" && len > 4) {
      list.push(word.slice(0, -2));
      list.push(word.slice(0, -1));
    }
    if (word.slice(-3) === "est" && len > 5) {
      list.push(word.slice(0, -3));
      list.push(word.slice(0, -2));
    }
    return list;
  }

  function lookup(rawWord) {
    var clean = sanitizeWord(rawWord);
    if (!clean || clean.length < 2) {
      return null;
    }
    var candidates = generateStemCandidates(clean);
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (DICT_MAP[cand]) {
        return {
          matched: true,
          query: clean,
          lemma: cand,
          isStemmed: cand !== clean,
          entry: DICT_MAP[cand]
        };
      }
    }
    return {
      matched: false,
      query: clean,
      lemma: clean,
      isStemmed: false,
      entry: null
    };
  }

  function formatEntryPlainMeaning(entry) {
    if (!entry || !entry.translations || !entry.translations.length) {
      return "（本地精简词库未收录，可点击加入生词本并自定义释义）";
    }
    var parts = [];
    for (var i = 0; i < entry.translations.length; i++) {
      var t = entry.translations[i];
      var pos = t.type ? (t.type.indexOf(".") === -1 ? t.type + ". " : t.type + " ") : "";
      parts.push(pos + (t.translation || ""));
    }
    return parts.join("；");
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 将英文段落中的单词包裹为 <span class="en-word">，支持手机端单击秒查与电脑端双击秒查
  function wrapEnglishWords(text) {
    var safe = escapeHtml(text);
    return safe.replace(/\b([A-Za-z]{2,}(?:-[A-Za-z]{2,})?)\b/g, function (match) {
      return '<span class="en-word" data-word="' + match + '">' + match + "</span>";
    });
  }

  function buildMeaningsHtml(result) {
    if (!result.matched || !result.entry) {
      return (
        '<div>当前内置 115 词高频库暂未命中该词。<br/>仍可直接朗读发音或点击下方收录生词本（参见 <code>dict.js</code> 顶部注释可一键替换为完整四六级大词库）。</div>'
      );
    }
    var entry = result.entry;
    var lines = [];
    var trans = entry.translations || [];
    for (var i = 0; i < trans.length; i++) {
      var t = trans[i];
      var pos = t.type ? (t.type.indexOf(".") === -1 ? t.type + "." : t.type) : "";
      lines.push(
        "<div>" +
          (pos ? '<span class="dict-pos">' + escapeHtml(pos) + "</span>" : "") +
          "<span>" +
          escapeHtml(t.translation || "") +
          "</span></div>"
      );
    }
    if (entry.phrases && entry.phrases.length) {
      var p = entry.phrases[0];
      lines.push(
        '<div class="dict-phrase-line">' +
          escapeHtml(p.phrase) +
          " — " +
          escapeHtml(p.translation) +
          "</div>"
      );
    }
    return lines.join("");
  }

  // 绑定电脑端浮窗与手机端底部抽屉交互
  function initLookupUI(callbacks) {
    callbacks = callbacks || {};
    var popover = document.getElementById("dictPopover");
    var drawer = document.getElementById("dictDrawer");
    var drawerBackdrop = document.getElementById("dictDrawerBackdrop");
    var activeResult = null;

    function isMobileViewport() {
      return window.innerWidth < 768;
    }

    function hideAll() {
      if (popover) popover.classList.add("hidden");
      if (drawer) drawer.classList.add("hidden");
      if (drawerBackdrop) drawerBackdrop.classList.add("hidden");
    }

    function showDesktopPopover(result, clientX, clientY) {
      if (!popover) return;
      activeResult = result;
      var displayWord = result.matched ? result.entry.word : result.query;
      var phonetic = result.matched && result.entry.phonetic ? result.entry.phonetic : "";

      document.getElementById("popWord").textContent = displayWord;
      document.getElementById("popPhonetic").textContent = phonetic;
      document.getElementById("popStemNote").textContent = result.isStemmed
        ? "词形还原: " + result.query + " -> " + result.lemma
        : "";
      document.getElementById("popMeanings").innerHTML = buildMeaningsHtml(result);

      popover.classList.remove("hidden");
      var rect = popover.getBoundingClientRect();
      var left = Math.min(Math.max(12, clientX - 24), window.innerWidth - rect.width - 14);
      var top = clientY + 18;
      if (top + rect.height > window.innerHeight - 14) {
        top = Math.max(12, clientY - rect.height - 14);
      }
      popover.style.left = left + "px";
      popover.style.top = top + "px";
    }

    function showMobileDrawer(result) {
      if (!drawer || !drawerBackdrop) return;
      activeResult = result;
      var displayWord = result.matched ? result.entry.word : result.query;
      var phonetic = result.matched && result.entry.phonetic ? result.entry.phonetic : "";

      document.getElementById("drwWord").textContent = displayWord;
      document.getElementById("drwPhonetic").textContent = phonetic;
      document.getElementById("drwStemNote").textContent = result.isStemmed
        ? "词形还原: " + result.query + " -> " + result.lemma
        : "";
      document.getElementById("drwMeanings").innerHTML = buildMeaningsHtml(result);

      drawerBackdrop.classList.remove("hidden");
      drawer.classList.remove("hidden");
    }

    function triggerLookup(rawWord, x, y) {
      var res = lookup(rawWord);
      if (!res) return;
      if (isMobileViewport()) {
        showMobileDrawer(res);
      } else {
        showDesktopPopover(res, x, y);
      }
    }

    // 1. 手机端单击 .en-word 直接底部滑出薄层释义抽屉
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (popover && !popover.classList.contains("hidden") && !popover.contains(target)) {
        // 若不是双击或刚选词，点击空白处关闭浮窗
        if (!target.classList || !target.classList.contains("en-word")) {
          var sel = window.getSelection ? String(window.getSelection()).trim() : "";
          if (!sel) {
            popover.classList.add("hidden");
          }
        }
      }

      if (isMobileViewport() && target && target.classList && target.classList.contains("en-word")) {
        var word = target.getAttribute("data-word") || target.textContent;
        triggerLookup(word, e.clientX, e.clientY);
      }
    });

    // 2. 电脑端双击任意英文单词（含普通文本与 textarea 内单词）
    document.addEventListener("dblclick", function (e) {
      if (isMobileViewport()) return;
      if (popover && popover.contains(e.target)) return;

      var selected = "";
      var el = e.target;
      if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT")) {
        var start = el.selectionStart || 0;
        var end = el.selectionEnd || 0;
        selected = el.value.slice(start, end).trim();
      } else if (window.getSelection) {
        selected = String(window.getSelection()).trim();
      }

      if (/^[A-Za-z][A-Za-z-]{1,28}$/.test(selected)) {
        triggerLookup(selected, e.clientX, e.clientY);
      }
    });

    // 3. 电脑端鼠标划选单个英文单词
    document.addEventListener("mouseup", function (e) {
      if (isMobileViewport()) return;
      if (popover && popover.contains(e.target)) return;

      window.setTimeout(function () {
        var selected = "";
        var el = document.activeElement;
        if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT") && el === e.target) {
          var s = el.selectionStart || 0;
          var ed = el.selectionEnd || 0;
          selected = el.value.slice(s, ed).trim();
        } else if (window.getSelection) {
          selected = String(window.getSelection()).trim();
        }
        if (/^[A-Za-z][A-Za-z-]{1,28}$/.test(selected)) {
          triggerLookup(selected, e.clientX, e.clientY);
        }
      }, 20);
    });

    function handleAddActive() {
      if (!activeResult || typeof callbacks.onAddVocab !== "function") return;
      var word = activeResult.matched ? activeResult.entry.word : activeResult.query;
      var phonetic = activeResult.matched && activeResult.entry.phonetic ? activeResult.entry.phonetic : "";
      var meaning = activeResult.matched
        ? formatEntryPlainMeaning(activeResult.entry)
        : "待补充释义（来自划词收录）";
      var example =
        activeResult.matched && activeResult.entry.phrases && activeResult.entry.phrases.length
          ? activeResult.entry.phrases[0].phrase + " (" + activeResult.entry.phrases[0].translation + ")"
          : "";
      callbacks.onAddVocab({
        en: word,
        phonetic: phonetic,
        zh: meaning,
        example: example
      });
      hideAll();
    }

    function handleSpeakActive() {
      if (!activeResult || typeof callbacks.onSpeak !== "function") return;
      var word = activeResult.matched ? activeResult.entry.word : activeResult.query;
      callbacks.onSpeak(word);
    }

    document.getElementById("popAddVocabBtn").addEventListener("click", handleAddActive);
    document.getElementById("drwAddVocabBtn").addEventListener("click", handleAddActive);
    document.getElementById("popSpeakBtn").addEventListener("click", handleSpeakActive);
    document.getElementById("drwSpeakBtn").addEventListener("click", handleSpeakActive);
    document.getElementById("popCloseBtn").addEventListener("click", hideAll);
    document.getElementById("drwCloseBtn").addEventListener("click", hideAll);
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", hideAll);
    }
  }

  window.CET_DICT = {
    RAW_VOCAB_LIST: RAW_VOCAB_LIST,
    lookup: lookup,
    wrapEnglishWords: wrapEnglishWords,
    escapeHtml: escapeHtml,
    formatEntryPlainMeaning: formatEntryPlainMeaning,
    initLookupUI: initLookupUI
  };
})();
