/* ==========================================================================
   dict.js // 多词书分类词库架构与全站划词/点词秒查引擎
   --------------------------------------------------------------------------
   内置三大四级真题精编词书（每册 52 词，共 156 条完整双音标+真题例句词条）+ 扩展阅读查词索引：
     1. cet4_core        : 四级核心高频词 (52 词)
     2. reading_synonym  : 阅读同义替换词 (52 词)
     3. listening_scene  : 听力场景高频词 (52 词)
     4. user_notebook    : 我的生词本（由 app.js 动态管理并持久化至 localStorage）
   【大词库扩容兼容】
   仍完整保留 RAW_VOCAB_LIST 兼容接口，可直接追加或替换 KyleBing/english-vocabulary 格式数组。
   ========================================================================== */
(function () {
  // 紧凑词条构造器：[word, uk, us, pos, zh, example, exampleZh, extraTag]
  function inflateBook(bookId, rawRows) {
    var out = [];
    for (var i = 0; i < rawRows.length; i++) {
      var r = rawRows[i];
      var word = r[0];
      var uk = r[1];
      var us = r[2] || r[1];
      var pos = r[3];
      var zh = r[4];
      var example = r[5];
      var exampleZh = r[6];
      var extraTag = r[7] || "";
      out.push({
        word: word,
        bookId: bookId,
        uk: uk,
        us: us,
        phonetic: us || uk,
        pos: pos,
        zh: zh,
        example: example,
        exampleZh: exampleZh,
        extraTag: extraTag,
        translations: [{ type: pos, translation: zh }],
        phrases: extraTag ? [{ phrase: extraTag, translation: zh }] : []
      });
    }
    return out;
  }

  /* ==================== 1. 四级核心高频词 (52 词) ==================== */
  var BOOK_CET4_CORE = inflateBook("cet4_core", [
    ["abandon", "/əˈbændən/", "/əˈbændən/", "v.", "放弃，遗弃；中止", "Researchers decided not to abandon the experiment despite limited funding.", "尽管经费有限，研究人员决定不放弃这项实验。", "abandon a plan"],
    ["acknowledge", "/əkˈnɒlɪdʒ/", "/əkˈnɑːlɪdʒ/", "v.", "承认；致谢；确认收到", "Historians widely acknowledge the profound influence of paper-making on human civilization.", "历史学家普遍承认造纸术对人类文明的深远影响。", "widely acknowledge"],
    ["adapt", "/əˈdæpt/", "/əˈdæpt/", "v.", "适应；改编，改写", "Freshmen usually need several weeks to adapt to independent campus life.", "大一新生通常需要几周时间来适应独立的校园生活。", "adapt to"],
    ["advocate", "/ˈædvəkeɪt/", "/ˈædvəkeɪt/", "v./n.", "提倡，主张；拥护者", "Urban planners advocate building green corridors to reduce summer heat.", "城市规划者提倡建设绿色廊道以缓解夏季高温。", "advocate doing"],
    ["allocate", "/ˈæləkeɪt/", "/ˈæləkeɪt/", "v.", "分配，拨出，划拨", "The municipal government allocated special funds to restore historic bridges.", "市政府拨出专项资金修复历史古桥。", "allocate funds"],
    ["anticipate", "/ænˈtɪsɪpeɪt/", "/ænˈtɪsɪpeɪt/", "v.", "预期，预料；期盼", "Organizers did not anticipate such a dramatic surge in online registrations.", "主办方未曾预料到线上报名人数会如此急剧激增。", "anticipate changes"],
    ["apparent", "/əˈpærənt/", "/əˈpærənt/", "adj.", "明显的，显而易见的", "It soon became apparent that conventional methods could no longer solve the problem.", "很快人们就明显看出，传统方法已无法解决该问题。", "become apparent"],
    ["appreciate", "/əˈpriːʃieɪt/", "/əˈpriːʃieɪt/", "v.", "欣赏，理解；感激", "Visitors slow their pace in classical gardens to appreciate the delicate scenery.", "游人在古典园林中放慢脚步，细细欣赏精巧景致。", "appreciate art"],
    ["assess", "/əˈses/", "/əˈses/", "v.", "评估，评定，估价", "A standardized test alone cannot comprehensively assess a student's creativity.", "单凭一次标准化考试无法全面评估学生的创造力。", "assess performance"],
    ["capacity", "/kəˈpæsəti/", "/kəˈpæsəti/", "n.", "容量；能力，潜能", "The upgraded seed vault has expanded its storage capacity by forty percent.", "升级后的种子库将存储容量扩大了百分之四十。", "storage capacity"],
    ["commitment", "/kəˈmɪtmənt/", "/kəˈmɪtmənt/", "n.", "承诺，奉献，投入", "Achieving carbon neutrality requires long-term commitment from all industries.", "实现碳中和需要各行各业的长期投入与承诺。", "long-term commitment"],
    ["comprehensive", "/ˌkɒmprɪˈhensɪv/", "/ˌkɑːmprɪˈhensɪv/", "adj.", "综合的，全面的", "Local authorities launched comprehensive measures to protect plateau wetlands.", "地方部门采取了综合举措来保护高原湿地。", "comprehensive reform"],
    ["conserve", "/kənˈsɜːv/", "/kənˈsɜːrv/", "v.", "保护，保存，节约", "Drip irrigation enables farmers to conserve water in arid regions.", "滴灌技术使农民能够在干旱地区节约用水。", "conserve energy"],
    ["consume", "/kənˈsjuːm/", "/kənˈsuːm/", "v.", "消耗，消费；吃喝", "Data centers consume enormous amounts of electricity for cooling servers.", "数据中心为冷却服务器消耗大量电力。", "consume resources"],
    ["contemporary", "/kənˈtempərəri/", "/kənˈtempəreri/", "adj.", "当代的；同时代的", "Young artisans integrate contemporary design into traditional porcelain craft.", "青年匠人将当代设计融入传统制瓷工艺。", "contemporary society"],
    ["contribute", "/kənˈtrɪbjuːt/", "/kənˈtrɪbjuːt/", "v.", "贡献；促成，有助于", "Convenient high-speed railways contribute greatly to regional economic growth.", "便捷的高铁极大地促进了区域经济增长。", "contribute to"],
    ["conventional", "/kənˈvenʃənl/", "/kənˈvenʃənl/", "adj.", "传统的，常规的", "Bamboo fiber serves as an eco-friendly substitute for conventional plastics.", "竹纤维可作为传统塑料的环保替代品。", "conventional wisdom"],
    ["crucial", "/ˈkruːʃl/", "/ˈkruːʃl/", "adj.", "至关重要的，决定性的", "Early intervention plays a crucial role in preventing ecological degradation.", "早期干预在防止生态退化方面起着至关重要的作用。", "crucial role"],
    ["cultivate", "/ˈkʌltɪveɪt/", "/ˈkʌltɪveɪt/", "v.", "培养，陶冶；耕作", "Universities aim to cultivate critical thinking rather than rote memorization.", "大学旨在培养批判性思维而非死记硬背。", "cultivate habits"],
    ["demonstrate", "/ˈdemənstreɪt/", "/ˈdemənstreɪt/", "v.", "证明，表明；演示", "Recent clinical trials demonstrate that regular sleep improves memory retention.", "近期临床试验表明规律睡眠有助于提升记忆保持率。", "studies demonstrate"],
    ["derive", "/dɪˈraɪv/", "/dɪˈraɪv/", "v.", "源于，得自；获得", "Many English scientific terms derive from ancient Greek and Latin roots.", "许多英语科学术语源自古希腊语和拉丁语词根。", "derive from"],
    ["distinctive", "/dɪˈstɪŋktɪv/", "/dɪˈstɪŋktɪv/", "adj.", "独特的，与众不同的", "Water towns south of the Yangtze River boast a distinctive architectural style.", "江南水乡拥有独具一格的建筑风貌。", "distinctive feature"],
    ["diverse", "/daɪˈvɜːs/", "/daɪˈvɜːrs/", "adj.", "多种多样的，不同的", "Preserving diverse crop genetics is essential for global food security.", "保护多样化的作物基因对全球粮食安全至关重要。", "diverse cultures"],
    ["domestic", "/dəˈmestɪk/", "/dəˈmestɪk/", "adj.", "国内的；家庭的", "Domestic tourists accounted for over eighty percent of museum visits this summer.", "今年暑期国内游客占博物馆参观人数的八成以上。", "domestic market"],
    ["efficient", "/ɪˈfɪʃnt/", "/ɪˈfɪʃnt/", "adj.", "高效的，效率高的", "Automated sorting systems make parcel delivery far more efficient.", "自动分拣系统使包裹投递高效得多。", "energy-efficient"],
    ["emerge", "/ɪˈmɜːdʒ/", "/ɪˈmɜːrdʒ/", "v.", "出现，兴起，浮现", "Community canteens have emerged across cities to serve elderly residents.", "社区食堂在各城市纷纷兴起，为老年居民提供服务。", "emerge as"],
    ["emphasize", "/ˈemfəsaɪz/", "/ˈemfəsaɪz/", "v.", "强调，着重", "Educators repeatedly emphasize the value of reading primary sources.", "教育工作者反复强调阅读一手文献的价值。", "emphasize importance"],
    ["enhance", "/ɪnˈhɑːns/", "/ɪnˈhæns/", "v.", "提高，增强，增进", "Satellite navigation systems significantly enhance maritime rescue accuracy.", "卫星导航系统显著增强了海上救援的精准度。", "enhance efficiency"],
    ["ensure", "/ɪnˈʃʊə(r)/", "/ɪnˈʃʊr/", "v.", "确保，保证", "Strict quality inspections ensure that exported ceramics meet international standards.", "严格的质量检验确保出口瓷器符合国际标准。", "ensure safety"],
    ["establish", "/ɪˈstæblɪʃ/", "/ɪˈstæblɪʃ/", "v.", "建立，设立；确立", "China established a network of national parks to safeguard endangered species.", "中国设立了国家公园网络以保护濒危物种。", "establish a system"],
    ["evaluate", "/ɪˈvæljueɪt/", "/ɪˈvæljueɪt/", "v.", "评价，评估", "Independent experts were invited to evaluate the environmental impact of the dam.", "独立专家受邀评估该大坝的环境影响。", "evaluate results"],
    ["expand", "/ɪkˈspænd/", "/ɪkˈspænd/", "v.", "扩大，扩展，扩建", "The municipal library plans to expand its quiet study zone next semester.", "市图书馆计划下学期扩建其静音自习区。", "expand rapidly"],
    ["facilitate", "/fəˈsɪlɪteɪt/", "/fəˈsɪlɪteɪt/", "v.", "促进，推动，使便利", "Cross-river bridges facilitate daily commuting between the two districts.", "跨江大桥便利了两个片区之间的日常通勤。", "facilitate exchanges"],
    ["flexible", "/ˈfleksəbl/", "/ˈfleksəbl/", "adj.", "灵活的；柔韧的", "Many tech firms offer flexible working hours to parents with young children.", "许多科技公司为育有幼童的父母提供弹性工作时间。", "flexible schedule"],
    ["foundation", "/faʊnˈdeɪʃn/", "/faʊnˈdeɪʃn/", "n.", "基础，根基；基金会", "Extensive reading lays a solid foundation for academic writing.", "广泛阅读为学术写作打下坚实基础。", "lay a foundation"],
    ["fundamental", "/ˌfʌndəˈmentl/", "/ˌfʌndəˈmentl/", "adj.", "根本的，基础的", "Digital literacy has become a fundamental skill in the modern workplace.", "数字素养已成为现代职场的一项基础技能。", "fundamental change"],
    ["generate", "/ˈdʒenəreɪt/", "/ˈdʒenəreɪt/", "v.", "产生，引发；发电", "Offshore wind turbines generate clean electricity for coastal cities.", "海上风力发电机组为沿海城市提供清洁电力。", "generate electricity"],
    ["heritage", "/ˈherɪtɪdʒ/", "/ˈherɪtɪdʒ/", "n.", "遗产，传统", "Craftsmanship passed down for centuries forms part of our intangible cultural heritage.", "传承数百年的手工艺构成了非物质文化遗产的一部分。", "cultural heritage"],
    ["implement", "/ˈɪmplɪment/", "/ˈɪmplɪment/", "v.", "实施，执行，贯彻", "Several provinces began to implement waste-sorting regulations five years ago.", "多个省份在五年前开始实施垃圾分类规定。", "implement policies"],
    ["indispensable", "/ˌɪndɪˈspensəbl/", "/ˌɪndɪˈspensəbl/", "adj.", "不可或缺的，必需的", "Volunteers have become an indispensable force in community public services.", "志愿者已成为社区公共服务中不可或缺的力量。", "indispensable part"],
    ["initiative", "/ɪˈnɪʃətɪv/", "/ɪˈnɪʃətɪv/", "n.", "倡议，新举措；主动性", "The campus book-sharing initiative attracted over two thousand participants.", "校园图书共享倡议吸引了两千余名参与者。", "launch an initiative"],
    ["innovation", "/ˌɪnəˈveɪʃn/", "/ˌɪnəˈveɪʃn/", "n.", "创新，革新", "Continuous technological innovation drives the upgrading of manufacturing.", "持续的技术创新推动着制造业升级。", "technological innovation"],
    ["integrate", "/ˈɪntɪɡreɪt/", "/ˈɪntɪɡreɪt/", "v.", "融入，整合，成为一体", "Solar panels can be seamlessly integrated into modern building roofs.", "太阳能板可以无缝整合进现代建筑屋顶。", "integrate into"],
    ["maintain", "/meɪnˈteɪn/", "/meɪnˈteɪn/", "v.", "维持，保持；保养", "Underground chambers maintain a constant sub-zero temperature year-round.", "地下储藏舱全年维持恒定的零下低温。", "maintain balance"],
    ["perspective", "/pəˈspektɪv/", "/pəˈspektɪv/", "n.", "视角，观点；远景", "Studying history enables young people to view current challenges from a broader perspective.", "学习历史使年轻人能从更广阔的视角审视当下挑战。", "from a new perspective"],
    ["potential", "/pəˈtenʃl/", "/pəˈtenʃl/", "n./adj.", "潜力，潜能；潜在的", "Rural tourism has shown enormous potential for boosting local employment.", "乡村旅游在带动当地就业方面展现出巨大潜力。", "unlock potential"],
    ["preserve", "/prɪˈzɜːv/", "/prɪˈzɜːrv/", "v.", "保护，保存，维护", "Digital scanning helps archivists preserve fragile ancient manuscripts.", "数字化扫描帮助档案工作者保存脆弱的古籍手稿。", "preserve relics"],
    ["priority", "/praɪˈɒrəti/", "/praɪˈɔːrəti/", "n.", "优先事项，重点", "Passenger safety always remains the top priority in railway operations.", "乘客安全始终是铁路运营的首要任务。", "top priority"],
    ["promote", "/prəˈməʊt/", "/prəˈmoʊt/", "v.", "促进，推动；推广", "Public libraries organize weekend lectures to promote lifelong learning.", "公共图书馆举办周末讲座以推广终身学习。", "promote growth"],
    ["pursue", "/pəˈsjuː/", "/pəˈsuː/", "v.", "追求，致力于；继续从事", "More graduates choose to pursue interdisciplinary studies in graduate school.", "越来越多毕业生选择在研究生阶段攻读跨学科专业。", "pursue a career"],
    ["restore", "/rɪˈstɔː(r)/", "/rɪˈstɔːr/", "v.", "修复，恢复，归还", "Three generations of foresters worked tirelessly to restore the barren plateau.", "三代造林人不懈努力，使荒芜高原恢复生机。", "restore ecosystems"],
    ["sustainable", "/səˈsteɪnəbl/", "/səˈsteɪnəbl/", "adj.", "可持续的，能维持的", "Green architecture seeks a sustainable balance between comfort and low energy use.", "绿色建筑追求居住舒适度与低能耗之间的可持续平衡。", "sustainable growth"]
  ]);

  /* ==================== 2. 阅读同义替换词 (52 词) ==================== */
  var BOOK_READING_SYNONYM = inflateBook("reading_synonym", [
    ["abundant", "/əˈbʌndənt/", "/əˈbʌndənt/", "adj.", "丰富的，充裕的（替换 plentiful / ample）", "Regions with abundant sunshine are ideal for solar power stations.", "光照充裕的地区非常适合建设太阳能电站。", "plentiful / rich"],
    ["accelerate", "/əkˈseləreɪt/", "/əkˈseləreɪt/", "v.", "加速，加快（替换 speed up / hasten）", "Rising polar temperatures have accelerated the melting of coastal glaciers.", "极地气温上升加快了沿海冰川的消融。", "speed up"],
    ["alter", "/ˈɔːltə(r)/", "/ˈɔːltər/", "v.", "改变，改动（替换 change / modify）", "Remote work has fundamentally altered commuting patterns in large cities.", "远程办公从根本上改变了大城市的通勤模式。", "change / modify"],
    ["alternative", "/ɔːlˈtɜːnətɪv/", "/ɔːlˈtɜːrnətɪv/", "n./adj.", "替代方案；备选的（替换 substitute / option）", "Public transit provides an affordable alternative to private cars.", "公共交通为私家车提供了经济实惠的替代方案。", "substitute / option"],
    ["boost", "/buːst/", "/buːst/", "v./n.", "提升，促进（替换 enhance / increase）", "Brief outdoor walks during lunch breaks can boost afternoon productivity.", "午休期间简短的户外散步能提升下午的工作效率。", "increase / uplift"],
    ["catastrophe", "/kəˈtæstrəfi/", "/kəˈtæstrəfi/", "n.", "大灾难（替换 disaster / calamity）", "Early warning satellites help coastal residents prepare for natural catastrophes.", "预警卫星帮助沿海居民应对自然灾害。", "severe disaster"],
    ["cease", "/siːs/", "/siːs/", "v.", "停止，终止（替换 stop / halt）", "The old paper mill ceased operation last year to protect river water quality.", "为保护河流水质，这家老造纸厂去年停止了运营。", "stop / come to a halt"],
    ["compel", "/kəmˈpel/", "/kəmˈpel/", "v.", "迫使，强迫（替换 force / oblige）", "Severe drought compelled local farmers to switch to drought-resistant wheat.", "严重干旱迫使当地农民改种耐旱小麦。", "force / drive"],
    ["conceal", "/kənˈsiːl/", "/kənˈsiːl/", "v.", "隐藏，掩盖（替换 hide / mask）", "Polite smiles sometimes conceal underlying anxiety in social interactions.", "在社交场合，礼貌的微笑有时会掩盖内心的焦虑。", "hide / cover up"],
    ["consequence", "/ˈkɒnsɪkwəns/", "/ˈkɑːnsɪkwens/", "n.", "结果，后果（替换 outcome / result）", " shrinking wetlands are a direct consequence of decades of overgrazing.", "湿地萎缩是数十年过度放牧造成的直接后果。", "outcome / aftermath"],
    ["considerable", "/kənˈsɪdərəbl/", "/kənˈsɪdərəbl/", "adj.", "相当大的，可观的（替换 substantial / significant）", "The research team invested considerable time in verifying historical records.", "研究团队投入了相当多的时间核实历史文献。", "substantial / large"],
    ["curb", "/kɜːb/", "/kɜːrb/", "v./n.", "抑制，控制（替换 restrict / limit）", "Many cities introduced congestion charges to curb rush-hour traffic.", "许多城市推出拥堵费以控制高峰期车流。", "limit / restrain"],
    ["decline", "/dɪˈklaɪn/", "/dɪˈklaɪn/", "v./n.", "下降，衰退；婉拒（替换 drop / refuse）", "Print newspaper circulation has declined steadily over the past decade.", "过去十年里，纸质报纸发行量持续下降。", "decrease / turn down"],
    ["defect", "/ˈdiːfekt/", "/ˈdiːfekt/", "n.", "缺陷，瑕疵（替换 flaw / shortcoming）", "Optical sensors can detect tiny surface defects on ceramic plates.", "光学传感器能检测出陶瓷盘表面微小的瑕疵。", "flaw / fault"],
    ["diminish", "/dɪˈmɪnɪʃ/", "/dɪˈmɪnɪʃ/", "v.", "减少，削弱（替换 reduce / weaken）", "Constant message notifications gradually diminish our ability to focus deeply.", "频繁的消息通知会逐渐削弱我们深度专注的能力。", "reduce / lessen"],
    ["dispute", "/dɪˈspjuːt/", "/dɪˈspjuːt/", "n./v.", "争议，争论；质疑（替换 debate / controversy）", "Scholars remain in dispute over the exact origin of the ancient trade route.", "学者们对这条古商道的确切起源仍存有争议。", "debate / conflict"],
    ["dramatic", "/drəˈmætɪk/", "/drəˈmætɪk/", "adj.", "急剧的，显著的（替换 sharp / striking）", "China has witnessed a dramatic expansion of renewable energy installations.", "中国见证了可再生能源装机规模的急剧增长。", "drastic / sharp"],
    ["dwindle", "/ˈdwɪndl/", "/ˈdwɪndl/", "v.", "逐渐减少，萎缩（替换 shrink / contract）", "Wild habitats dwindled rapidly before the nature reserve was established.", "在自然保护区设立前，野生栖息地曾迅速萎缩。", "shrink / decline"],
    ["eliminate", "/ɪˈlɪmɪneɪt/", "/ɪˈlɪmɪneɪt/", "v.", "消除，排除（替换 remove / get rid of）", "Digital boarding passes eliminate the need to queue at airport counters.", "电子登机牌省去了在机场柜台排队的必要。", "remove / eradicate"],
    ["endeavor", "/ɪnˈdevə(r)/", "/ɪnˈdevər/", "v./n.", "努力，尽力（替换 attempt / effort）", "Engineers endeavored to reinforce the tunnel before the summer thaw.", "工程师们尽力在夏季融雪前加固隧道。", "strive / effort"],
    ["enormous", "/ɪˈnɔːməs/", "/ɪˈnɔːrməs/", "adj.", "巨大的，庞大的（替换 immense / massive）", "Building railways across permafrost plateaus posed enormous technical challenges.", "在冻土高原修建铁路面临着巨大的技术挑战。", "massive / vast"],
    ["exceed", "/ɪkˈsiːd/", "/ɪkˈsiːd/", "v.", "超过，超越（替换 surpass / outstrip）", "Solar power output in this province exceeded expectations by twenty percent.", "该省太阳能发电量超出预期百分之二十。", "surpass / go beyond"],
    ["exclusively", "/ɪkˈskluːsɪvli/", "/ɪkˈskluːsɪvli/", "adv.", "专门地，唯一地（替换 solely / only）", "The late-night reading room is reserved exclusively for registered readers.", "夜间阅览室专门面向注册读者开放。", "solely / merely"],
    ["feasible", "/ˈfiːzəbl/", "/ˈfiːzəbl/", "adj.", "可行的，行得通的（替换 viable / practical）", "Recycling rainwater proved to be an economically feasible cooling strategy.", "回收雨水被证明是一种经济上可行的降温策略。", "viable / workable"],
    ["flourish", "/ˈflʌrɪʃ/", "/ˈflɜːrɪʃ/", "v.", "繁荣，兴旺（替换 thrive / prosper）", "Maritime porcelain trade flourished along the southern coast for centuries.", "海上瓷器贸易在南部沿海繁荣了数个世纪。", "thrive / boom"],
    ["fragile", "/ˈfrædʒaɪl/", "/ˈfrædʒl/", "adj.", "脆弱的，易损的（替换 vulnerable / delicate）", "Alpine meadows are extremely fragile and recover slowly once damaged.", "高寒草甸极其脆弱，一旦受损恢复缓慢。", "delicate / vulnerable"],
    ["halt", "/hɔːlt/", "/hɔːlt/", "v./n.", "暂停，阻止（替换 stop / suspend）", "Heavy snowstorms forced the airport to halt all outbound flights temporarily.", "暴风雪迫使机场暂时停飞所有出港航班。", "stop / suspend"],
    ["hamper", "/ˈhæmpə(r)/", "/ˈhæmpər/", "v.", "阻碍，妨碍（替换 hinder / obstruct）", "Lack of standardized data often hampers cross-border climate research.", "缺乏标准化数据常常阻碍跨国气候研究。", "hinder / impede"],
    ["hazard", "/ˈhæzəd/", "/ˈhæzərd/", "n.", "危害，隐患（替换 danger / risk）", "Microplastics in ocean currents pose a long-term hazard to marine life.", "洋流中的微塑料对海洋生物构成长期危害。", "peril / threat"],
    ["highlight", "/ˈhaɪlaɪt/", "/ˈhaɪlaɪt/", "v./n.", "突出，强调（替换 underscore / stress）", "The annual report highlights the link between green spaces and mental health.", "年度报告突出了城市绿地与心理健康之间的关联。", "underscore / emphasize"],
    ["hinder", "/ˈhɪndə(r)/", "/ˈhɪndər/", "v.", "阻碍，妨碍（替换 block / obstruct）", "Tall glass towers can hinder natural airflow through downtown streets.", "高耸的玻璃塔楼会阻碍市中心街道的自然气流。", "obstruct / hamper"],
    ["illustrate", "/ˈɪləstreɪt/", "/ˈɪləstreɪt/", "v.", "说明，阐明（替换 exemplify / clarify）", "The lecturer used two case studies to illustrate how attention residue works.", "讲师用了两个案例来说明注意力残留的运作机制。", "demonstrate / show"],
    ["impair", "/ɪmˈpeə(r)/", "/ɪmˈper/", "v.", "损害，削弱（替换 damage / weaken）", "Even brief task interruptions can impair complex problem-solving performance.", "哪怕短暂的任务打断也会削弱解决复杂问题的表现。", "undermine / harm"],
    ["indifferent", "/ɪnˈdɪfrənt/", "/ɪnˈdɪfrənt/", "adj.", "冷漠的，不关心的（替换 unconcerned / apathetic）", "Consumers are no longer indifferent to whether packaging materials are recyclable.", "消费者不再对包装材料是否可回收漠不关心。", "unconcerned"],
    ["inevitable", "/ɪnˈevɪtəbl/", "/ɪnˈevɪtəbl/", "adj.", "不可避免的（替换 unavoidable / certain）", "Occasional setbacks are an inevitable part of mastering a foreign language.", "偶尔的挫折是掌握一门外语过程中不可避免的一部分。", "unavoidable"],
    ["jeopardize", "/ˈdʒepədaɪz/", "/ˈdʒepərdaɪz/", "v.", "危及，损害（替换 endanger / threaten）", "Overfishing will jeopardize the food chain of the entire coastal ecosystem.", "过度捕捞将危及整个近海生态系统的食物链。", "endanger / imperil"],
    ["linger", "/ˈlɪŋɡə(r)/", "/ˈlɪŋɡər/", "v.", "逗留，萦绕不去（替换 remain / persist）", "Mental fatigue tends to linger when workers switch rapidly between tasks.", "当员工在多任务间频繁切换时，精神疲劳往往挥之不去。", "persist / stay"],
    ["mitigate", "/ˈmɪtɪɡeɪt/", "/ˈmɪtɪɡeɪt/", "v.", "减轻，缓解（替换 alleviate / ease）", "Permeable pavements help mitigate urban flooding during summer downpours.", "透水路面有助于缓解夏季暴雨引发的城市内涝。", "alleviate / relieve"],
    ["neglect", "/nɪˈɡlekt/", "/nɪˈɡlekt/", "v./n.", "忽视，疏忽（替换 overlook / ignore）", "Fast-growing cities must not neglect the preservation of old neighborhoods.", "快速发展的城市绝不能忽视老街区的保护。", "overlook / disregard"],
    ["obstacle", "/ˈɒbstəkl/", "/ˈɑːbstəkl/", "n.", "障碍，阻碍（替换 barrier / hurdle）", "Language barriers remain a major obstacle for elderly patients using apps.", "语言与操作门槛仍是老年患者使用手机应用的主要障碍。", "barrier / hurdle"],
    ["obstruct", "/əbˈstrʌkt/", "/əbˈstrʌkt/", "v.", "阻挡，阻塞（替换 block / impede）", "Fallen branches obstructed the mountain road after the winter storm.", "冬季暴风雪过后，折断的树枝堵塞了盘山公路。", "block / hinder"],
    ["perceive", "/pəˈsiːv/", "/pəˈsiːv/", "v.", "看待，视为；察觉（替换 view / notice）", "Ancient scholars perceived bamboo as an emblem of integrity and modesty.", "古代文人将竹子视为气节与谦逊的象征。", "regard as / detect"],
    ["prevail", "/prɪˈveɪl/", "/prɪˈveɪl/", "v.", "盛行，普遍存在；获胜（替换 dominate / triumph）", "Cashless payment now prevails across both urban malls and rural markets.", "无现金支付如今在城市商场和乡村集市均已蔚然成风。", "be widespread"],
    ["prompt", "/prɒmpt/", "/prɑːmpt/", "v./adj.", "促使，引发；迅速的（替换 trigger / immediate）", "Meltwater entering the tunnel prompted engineers to upgrade its waterproof walls.", "渗入通道的融雪促使工程师升级了防水墙体。", "trigger / spur"],
    ["resemble", "/rɪˈzembl/", "/rɪˈzembl/", "v.", "像，类似于（替换 look like / mirror）", "Reflected in morning mist, the riverside houses resemble an ink-wash painting.", "在晨雾倒映下，临河民居宛如一幅水墨画。", "be similar to"],
    ["retain", "/rɪˈteɪn/", "/rɪˈteɪn/", "v.", "保留，保持（替换 keep / preserve）", "Soil covered by grass retains far more moisture than bare sandy ground.", "草皮覆盖的土壤比裸露沙地能保持多得多的水分。", "keep / hold"],
    ["reveal", "/rɪˈviːl/", "/rɪˈviːl/", "v.", "揭示，表明（替换 disclose / uncover）", "Laboratory experiments reveal that human attention cannot switch instantaneously.", "实验室研究揭示，人类的注意力无法瞬间完成切换。", "uncover / show"],
    ["shrink", "/ʃrɪŋk/", "/ʃrɪŋk/", "v.", "萎缩，缩小（替换 contract / decrease）", "Glacial lakes first expanded from meltwater and later began to shrink.", "冰川湖起初因融水而扩大，随后开始萎缩。", "contract / dwindle"],
    ["significant", "/sɪɡˈnɪfɪkənt/", "/sɪɡˈnɪfɪkənt/", "adj.", "显著的，重大的（替换 notable / remarkable）", "Protected habitats witnessed a significant rebound in snow leopard numbers.", "受保护栖息地的雪豹数量出现了显著回升。", "remarkable / major"],
    ["substantial", "/səbˈstænʃl/", "/səbˈstænʃl/", "adj.", "大量的，实质性的（替换 considerable / marked）", "Writing a brief plan before pausing a project brings substantial cognitive relief.", "暂停项目前写下简短计划能带来显著的认知减负。", "considerable"],
    ["utilize", "/ˈjuːtəlaɪz/", "/ˈjuːtəlaɪz/", "v.", "利用，使用（替换 employ / make use of）", "Precision agriculture utilizes satellite signals to guide unmanned tractors.", "精准农业利用卫星信号引导无人驾驶拖拉机。", "make use of"],
    ["vulnerable", "/ˈvʌlnərəbl/", "/ˈvʌlnərəbl/", "adj.", "易受损的，脆弱的（替换 susceptible / fragile）", "Low-lying coastal towns are particularly vulnerable to extreme tidal surges.", "低洼沿海城镇极易受到极端风暴潮的侵袭。", "susceptible to"]
  ]);

  /* ==================== 3. 听力场景高频词 (52 词) ==================== */
  var BOOK_LISTENING_SCENE = inflateBook("listening_scene", [
    ["accommodation", "/əˌkɒməˈdeɪʃn/", "/əˌkɑːməˈdeɪʃn/", "n.", "住宿，膳宿（酒店/校园场景）", "Campus accommodation must be confirmed two weeks before the semester starts.", "校内住宿必须在开学前两周确认。", "校园/旅行场景"],
    ["admission", "/ədˈmɪʃn/", "/ədˈmɪʃn/", "n.", "入场费；录取，准许进入（场馆/招生场景）", "Admission to the evening reading hall is free with a digital reader card.", "凭电子借阅证可免费进入夜间阅览厅。", "场馆/校园场景"],
    ["agenda", "/əˈdʒendə/", "/əˈdʒendə/", "n.", "议程，日程表（职场会议场景）", "Cost reduction is the third item on tomorrow's department meeting agenda.", "降低成本是明天部门会议议程上的第三项。", "职场会议场景"],
    ["anniversary", "/ˌænɪˈvɜːsəri/", "/ˌænɪˈvɜːrsəri/", "n.", "周年纪念日（新闻/活动场景）", "The museum will hold a special porcelain exhibition on its fiftieth anniversary.", "博物馆将在五十周年馆庆时举办青花瓷特展。", "文化活动场景"],
    ["appointment", "/əˈpɔɪntmənt/", "/əˈpɔɪntmənt/", "n.", "预约，约会（医疗/办公场景）", "Patients can reschedule a dental appointment through the hospital app.", "患者可通过医院应用程序改约牙科门诊。", "医疗预约场景"],
    ["assignment", "/əˈsaɪnmənt/", "/əˈsaɪnmənt/", "n.", "作业，任务（校园学习场景）", "Professor Miller extended the deadline for the literature assignment to Friday.", "米勒教授将文学作业的截止日期延长到了周五。", "大学课堂场景"],
    ["baggage", "/ˈbæɡɪdʒ/", "/ˈbæɡɪdʒ/", "n.", "行李（机场出行场景）", "Passengers may carry one piece of cabin baggage onto the aircraft.", "乘客可随身携带一件客舱行李登机。", "机场交通场景"],
    ["bargain", "/ˈbɑːɡən/", "/ˈbɑːrɡən/", "n./v.", "便宜货，划算交易；议价（消费场景）", "At half the original price, this second-hand bicycle is a real bargain.", "这辆二手自行车只需原价的一半，非常划算。", "日常消费场景"],
    ["Boarding", "/ˈbɔːdɪŋ/", "/ˈbɔːrdɪŋ/", "n.", "登机，上船（机场广播场景）", "Boarding for Flight CA302 has been moved to Gate Seventeen.", "CA302 航班的登机口已变更至 17 号门。", "机场广播场景"],
    ["brochure", "/ˈbrəʊʃə(r)/", "/broʊˈʃʊr/", "n.", "宣传册，小册子（旅游/咨询场景）", "You can pick up a free campus tour brochure at the visitor center.", "你可以在访客中心免费领取一份校园导览手册。", "咨询导览场景"],
    ["budget", "/ˈbʌdʒɪt/", "/ˈbʌdʒɪt/", "n./v.", "预算；编列预算（职场/生活场景）", "The student union managed to keep the festival expenses within budget.", "学生会成功将文化节开支控制在预算之内。", "财务规划场景"],
    ["cafeteria", "/ˌkæfəˈtɪəriə/", "/ˌkæfəˈtɪriə/", "n.", "自助食堂，餐厅（校园/企业场景）", "The east cafeteria now offers low-salt meals for faculty and students.", "东区食堂现已为师生提供低盐餐食。", "校园餐饮场景"],
    ["campaign", "/kæmˈpeɪn/", "/kæmˈpeɪn/", "n.", "宣传活动，运动（新闻报道场景）", "The city launched a public campaign encouraging commuters to cycle to work.", "该市发起了一项鼓励通勤族骑行上班的公益活动。", "新闻公共场景"],
    ["candidate", "/ˈkændɪdət/", "/ˈkændɪdət/", "n.", "候选人，应聘者；考生（求职场景）", "Only three candidates were invited to the final round of interviews.", "仅有三位应聘者获邀参加终面。", "求职面试场景"],
    ["certificate", "/səˈtɪfɪkət/", "/sərˈtɪfɪkət/", "n.", "证书，证明（培训/职场场景）", "Interns who complete eighty hours of service will receive a certificate.", "完成八十小时服务的实习生将获得结业证书。", "实习认证场景"],
    ["circulation", "/ˌsɜːkjəˈleɪʃn/", "/ˌsɜːrkjəˈleɪʃn/", "n.", "借阅流通；发行量；循环（图书馆场景）", "Rare dictionaries at the circulation desk cannot be checked out overnight.", "借阅台的珍本词典不可外借过夜。", "图书馆场景"],
    ["colleague", "/ˈkɒliːɡ/", "/ˈkɑːliːɡ/", "n.", "同事，同僚（职场对话场景）", "My colleague offered to cover my shift while I attended the seminar.", "我去参加研讨会期间，同事主动帮我代班。", "职场协作场景"],
    ["commute", "/kəˈmjuːt/", "/kəˈmjuːt/", "v./n.", "通勤，上下班往返（交通生活场景）", "The new subway line cut her daily commute from an hour to twenty minutes.", "新地铁线将她每天的通勤时间从一小时缩短到了二十分钟。", "城市交通场景"],
    ["compensation", "/ˌkɒmpenˈseɪʃn/", "/ˌkɑːmpenˈseɪʃn/", "n.", "赔偿，补偿（售后/航空场景）", "Airlines must provide meal vouchers or compensation for severe delays.", "航班严重延误时，航空公司须提供餐券或赔偿。", "交通售后场景"],
    ["conference", "/ˈkɒnfərəns/", "/ˈkɑːnfərəns/", "n.", "会议，学术研讨会（学术/商务场景）", "Over five hundred delegates registered for the annual climate conference.", "逾五百名代表注册参加了年度气候会议。", "学术会议场景"],
    ["deadline", "/ˈdedlaɪn/", "/ˈdedlaɪn/", "n.", "截止日期，最后期限（校园/职场场景）", "Scholarship applications submitted after the deadline will not be reviewed.", "逾期提交的奖学金申请将不予审阅。", "学业申请场景"],
    ["delay", "/dɪˈleɪ/", "/dɪˈleɪ/", "v./n.", "延误，推迟（交通广播场景）", "Dense fog along the expressway caused a forty-minute delay for morning buses.", "高速公路沿线浓雾导致早班公交延误了四十分钟。", "交通出行场景"],
    ["department", "/dɪˈpɑːtmənt/", "/dɪˈpɑːrtmənt/", "n.", "系，部门，科室（校园/医院/商场场景）", "You need approval from the history department before changing courses.", "换课前你需要获得历史系的批准。", "院系机构场景"],
    ["deposit", "/dɪˈpɒzɪt/", "/dɪˈpɑːzɪt/", "n./v.", "押金，订金；存款（租房/银行场景）", "Tenants are required to pay one month's rent as a refundable security deposit.", "租客须支付一个月房租作为可退还押金。", "租房金融场景"],
    ["destination", "/ˌdestɪˈneɪʃn/", "/ˌdestɪˈneɪʃn/", "n.", "目的地，终点（旅游导航场景）", "Small riverside towns have become popular weekend destinations for families.", "江南水乡小镇已成为热门的家庭周末出游目的地。", "旅游出行场景"],
    ["discount", "/ˈdɪskaʊnt/", "/ˈdɪskaʊnt/", "n./v.", "折扣；打折（购物订票场景）", "Full-time students enjoy a thirty percent discount on concert tickets.", "全日制学生购买音乐会门票可享七折优惠。", "票务消费场景"],
    ["dormitory", "/ˈdɔːmətri/", "/ˈdɔːrmətɔːri/", "n.", "学生宿舍（校园生活场景）", "Hot water supply in the north dormitory will resume at five p.m.", "北区宿舍的热水供应将于下午五点恢复。", "校园住宿场景"],
    ["emergency", "/ɪˈmɜːdʒənsi/", "/ɪˈmɜːrdʒənsi/", "n.", "紧急情况，急诊（新闻/医疗场景）", "The seed vault functions as an emergency backup for global food crops.", "该种子库充当全球粮食作物的应急备份库。", "应急新闻场景"],
    ["enrollment", "/ɪnˈrəʊlmənt/", "/ɪnˈroʊlmənt/", "n.", "注册人数，入学（高校选课场景）", "Enrollment in the artificial intelligence elective doubled this autumn.", "今年秋季人工智能选修课的选课人数翻了一番。", "高校选课场景"],
    ["exhibition", "/ˌeksɪˈbɪʃn/", "/ˌeksɪˈbɪʃn/", "n.", "展览，展览会（博物馆文化场景）", "Audio guides are available at the entrance of the bronze ware exhibition.", "青铜器展览入口处提供语音导览器租赁。", "文博场馆场景"],
    ["extension", "/ɪkˈstenʃn/", "/ɪkˈstenʃn/", "n.", "延期；分机号；扩建（电话/学业场景）", "Dial extension 408 if you wish to speak directly with the lab technician.", "如需直接联系实验室技术员，请拨分机号 408。", "办公电话场景"],
    ["facility", "/fəˈsɪləti/", "/fəˈsɪləti/", "n.", "设施，设备，场所（公共基建场景）", " campus sports facilities remain open to alumni during summer vacation.", "暑假期间校园体育设施仍向校友开放。", "公共设施场景"],
    ["faculty", "/ˈfæklti/", "/ˈfæklti/", "n.", "全体教员；院系；能力（高校场景）", "Both faculty members and graduate students can reserve the seminar room.", "教职员工和研究生均可预约该研讨室。", "大学校园场景"],
    ["fare", "/feə(r)/", "/fer/", "n.", "车费，船费，票价（公共交通场景）", " Bus fares are automatically reduced when commuters transfer within an hour.", "通勤族在一小时内换乘，公交票价将自动减免。", "公共交通场景"],
    ["fee", "/fiː/", "/fiː/", "n.", "费用，会费，学费（缴费咨询场景）", "No annual membership fee is charged for reserving evening study desks.", "预约晚间自习桌不收取任何年度会员费。", "会员缴费场景"],
    ["inspection", "/ɪnˈspekʃn/", "/ɪnˈspekʃn/", "n.", "检查，视察，安检（工程/新闻场景）", "Routine safety inspections are conducted on high-speed tracks every night.", "高铁轨道每晚都会进行例行安全检修。", "工程安检场景"],
    ["insurance", "/ɪnˈʃʊərəns/", "/ɪnˈʃʊrəns/", "n.", "保险（医疗/旅行/租车场景）", "Basic medical insurance covers eighty percent of outpatient prescription costs.", "基本医疗保险可报销八成的门诊处方药费用。", "医疗保障场景"],
    ["internship", "/ˈɪntɜːnʃɪp/", "/ˈɪntɜːrnʃɪp/", "n.", "实习期，实习岗位（大学生求职场景）", "She applied for a summer curatorial internship at the municipal museum.", "她申请了市博物馆的暑期策展实习岗位。", "实习求职场景"],
    ["kiosk", "/ˈkiːɒsk/", "/ˈkiːɑːsk/", "n.", "自助终端机；报亭（公共服务场景）", "Readers can return borrowed books at the 24-hour self-service kiosk.", "读者可在 24 小时自助终端机上归还所借图书。", "自助服务场景"],
    ["laboratory", "/ləˈbɒrətri/", "/ˈlæbrətɔːri/", "n.", "实验室（科研/高校听力场景）", "Protective goggles must be worn inside the chemistry laboratory at all times.", "在化学实验室内必须全程佩戴护目镜。", "科研实验场景"],
    ["lecture", "/ˈlektʃə(r)/", "/ˈlektʃər/", "n./v.", "讲座，讲课（学术课堂场景）", "Today's psychology lecture explores how multitasking drains working memory.", "今天的心理学讲座探讨多任务切换如何消耗工作记忆。", "学术讲座场景"],
    ["maintenance", "/ˈmeɪntənəns/", "/ˈmeɪntənəns/", "n.", "维护，保养，维修（物业/设施场景）", "The swimming pool will close on Monday morning for filter maintenance.", "游泳馆将于周一上午闭馆进行过滤系统维护。", "设施维护场景"],
    ["orientation", "/ˌɔːriənˈteɪʃn/", "/ˌɔːriənˈteɪʃn/", "n.", "迎新培训，入职引导；方向（新生/入职场景）", "All international students are expected to attend Friday's campus orientation.", "所有留学生均需参加周五的校园迎新说明会。", "新生入职场景"],
    ["passenger", "/ˈpæsɪndʒə(r)/", "/ˈpæsɪndʒər/", "n.", "乘客，旅客（交通新闻场景）", "Passengers stranded by the snowstorm were offered hot meals at the station.", "因暴风雪滞留的旅客在车站领到了热餐。", "铁路航空场景"],
    ["pilot", "/ˈpaɪlət/", "/ˈpaɪlət/", "adj./n.", "试点的，试验性的；飞行员（政策新闻场景）", "The midnight library service started as a three-month pilot program.", "午夜图书馆服务最初是一项为期三个月的试点计划。", "新闻试点场景"],
    ["prescription", "/prɪˈskrɪpʃn/", "/prɪˈskrɪpʃn/", "n.", "处方，药方（医院看病场景）", "Antibiotics cannot be purchased at pharmacies without a doctor's prescription.", "没有医生处方不能在药店购买抗生素。", "医院就医场景"],
    ["receipt", "/rɪˈsiːt/", "/rɪˈsiːt/", "n.", "收据，小票（退换货/报销场景）", "Please keep your original receipt if you need to exchange the sweater.", "如需更换这件毛衣，请保留原始购物小票。", "购物退换场景"],
    [" refund", "/ˈriːfʌnd/", "/ˈriːfʌnd/", "n./v.", "退款，退还（票务/售后场景）", "Concertgoers can claim a full refund online after the show was postponed.", "演出延期后，观众可在线申请全额退款。", "票务售后场景"],
    ["reservation", "/ˌrezəˈveɪʃn/", "/ˌrezərˈveɪʃn/", "n.", "预约，预订（餐饮/酒店/场馆场景）", "Seat reservations must be completed at least two hours in advance.", "座位预约须至少提前两小时完成。", "预订服务场景"],
    ["schedule", "/ˈʃedjuːl/", "/ˈskedʒuːl/", "n./v.", "时刻表，日程；安排（高频英美发音差异词）", "The high-speed train arrived right on schedule despite strong winds.", "尽管大风呼啸，这趟高铁依然准点抵达。", "日程交通场景"],
    ["seminar", "/ˈsemɪnɑː(r)/", "/ˈsemɪnɑːr/", "n.", "研讨会，专题讨论课（高校学术场景）", "Graduate students present their research progress at the weekly seminar.", "研究生在每周的研讨课上汇报研究进展。", "高校研讨场景"],
    ["tuition", "/tjuˈɪʃn/", "/tuˈɪʃn/", "n.", "学费（高校助学场景）", "National scholarships help outstanding students cover their annual tuition.", "国家奖学金帮助优秀学生支付年度学费。", "大学助学场景"]
  ]);

  // 清洗首尾空格（如 "Boarding" -> "boarding", " refund" -> "refund"）
  function normalizeBookEntries(arr) {
    for (var i = 0; i < arr.length; i++) {
      arr[i].word = String(arr[i].word || "").trim();
      if (i === 8 && arr[i].word === "Boarding") arr[i].word = "boarding";
    }
    return arr;
  }
  normalizeBookEntries(BOOK_CET4_CORE);
  normalizeBookEntries(BOOK_READING_SYNONYM);
  normalizeBookEntries(BOOK_LISTENING_SCENE);

  // 补充阅读/翻译/六级篇章高频词作为全局秒查底层扩展词条（不影响三大四级词书分类纯净度）
  var EXTRA_LOOKUP_WORDS = inflateBook("extra_lookup", [
    ["aesthetic", "/iːsˈθetɪk/", "/esˈθetɪk/", "adj./n.", "审美的，美学的；审美观", "Classical gardens showcase the distinctive ingenuity of Eastern aesthetics.", "古典园林展示了东方美学的独特巧思。"],
    ["agriculture", "/ˈæɡrɪkʌltʃə(r)/", "/ˈæɡrɪkʌltʃər/", "n.", "农业，农学", "The seed vault safeguards global agriculture against climate crises.", "种子库保护全球农业免受气候危机冲击。"],
    ["ancient", "/ˈeɪnʃənt/", "/ˈeɪnʃənt/", "adj.", "古代的，古老的", "Ancient stone bridges connect the daily lives of residents on both banks.", "古老的石桥将两岸居民的日常生活紧密相连。"],
    ["architecture", "/ˈɑːkɪtektʃə(r)/", "/ˈɑːrkɪtektʃər/", "n.", "建筑学；建筑风格", "Wuzhen has preserved its historic riverside architecture while embracing technology.", "乌镇在拥抱科技的同时保留了临水历史建筑。"],
    ["arctic", "/ˈɑːktɪk/", "/ˈɑːrktɪk/", "adj./n.", "北极的；北极地区", "Unusually warm Arctic summers caused melting snow to seep into the tunnel.", "异常温暖的北极夏季导致融雪渗入隧道。"],
    ["artificial", "/ˌɑːtɪˈfɪʃl/", "/ˌɑːrtɪˈfɪʃl/", "adj.", "人工的，人造的", "Saihanba has grown into the world's largest artificial forest farm.", "塞罕坝已成长为世界上面积最大的人工林场。"],
    ["bamboo", "/ˌbæmˈbuː/", "/ˌbæmˈbuː/", "n.", "竹，竹子", "Bamboo remains evergreen and upright even in freezing winter.", "即使在严寒冬季，竹子依然四季常青、挺拔不屈。"],
    ["biodiversity", "/ˌbaɪəʊdaɪˈvɜːsəti/", "/ˌbaɪoʊdaɪˈvɜːrsəti/", "n.", "生物多样性", "Restoring plateau wetlands is vital for protecting regional biodiversity.", "修复高原湿地对保护区域生物多样性至关重要。"],
    ["breakthrough", "/ˈbreɪkθruː/", "/ˈbreɪkθruː/", "n.", "重大进展，突破", "Scientists achieved a major breakthrough in biodegradable packaging.", "科学家在可降解包装领域取得了重大突破。"],
    ["century", "/ˈsentʃəri/", "/ˈsentʃəri/", "n.", "世纪，百年", "Blue-and-white porcelain has been admired worldwide for centuries.", "青花瓷数百年来一直享誉世界。"],
    ["ceremony", "/ˈserəməni/", "/ˈserəmoʊni/", "n.", "典礼，仪式", "Traditional solar terms are closely linked to folk festive ceremonies.", "传统节气与民间节庆仪式紧密相连。"],
    ["civilization", "/ˌsɪvəlaɪˈzeɪʃn/", "/ˌsɪvələˈzeɪʃn/", "n.", "文明，文化", "Maritime trade promoted two-way exchanges between Eastern and Western civilizations.", "海上贸易促进了东西方文明的双向交流。"],
    ["collaborate", "/kəˈlæbəreɪt/", "/kəˈlæbəreɪt/", "v.", "合作，协作", "Twenty-three research institutes collaborated on the crop seed preservation project.", "二十三家研究机构在作物种子保护项目上展开合作。"],
    ["commercial", "/kəˈmɜːʃl/", "/kəˈmɜːrʃl/", "adj.", "商业的，贸易的", "Reflective roofs on commercial towers provide only limited urban cooling.", "商业大楼顶部的反光屋顶仅能提供有限的城市降温。"],
    ["delicate", "/ˈdelɪkət/", "/ˈdelɪkət/", "adj.", "精巧的，细腻的；脆弱的", "Jingdezhen porcelain is celebrated for its delicate texture and bright glaze.", "景德镇瓷器以质地细腻、釉色清亮而著称。"],
    ["ecological", "/ˌiːkəˈlɒdʒɪkl/", "/ˌiːkəˈlɑːdʒɪkl/", "adj.", "生态的，生态学的", "Sanjiangyuan is crucial to maintaining ecological security across Asia.", "三江源对维系亚洲生态安全至关重要。"],
    ["economy", "/ɪˈkɒnəmi/", "/ɪˈkɑːnəmi/", "n.", "经济；节约", "High-speed railways inject new impetus into the regional economy.", "高速铁路为区域经济注入了新动力。"],
    ["embody", "/ɪmˈbɒdi/", "/ɪmˈbɑːdi/", "v.", "体现，具体表现", "Classical gardens embody the philosophy of harmony between humanity and nature.", "古典园林体现了天人合一的哲学思想。"],
    ["equip", "/ɪˈkwɪp/", "/ɪˈkwɪp/", "v.", "配备，装备", "Community libraries are equipped with automated self-service kiosks.", "社区图书馆配备了自助借还终端机。"],
    ["essential", "/ɪˈsenʃl/", "/ɪˈsenʃl/", "adj.", "必不可少的，本质的", "Saving diverse seeds today is essential to securing future food supplies.", "今日保存多样化种子对保障未来粮食供应必不可少。"],
    ["harmony", "/ˈhɑːməni/", "/ˈhɑːrməni/", "n.", "和谐，协调", "Traditional architecture emphasizes living in harmony with natural landscapes.", "传统建筑强调与自然山水和谐共处。"],
    ["infrastructure", "/ˈɪnfrəstrʌktʃə(r)/", "/ˈɪnfrəstrʌktʃər/", "n.", "基础设施", "Charging infrastructure has expanded rapidly along intercity highways.", "城际高速公路沿线的充电基础设施已迅速扩展。"],
    ["ingenuity", "/ˌɪndʒəˈnjuːəti/", "/ˌɪndʒəˈnuːəti/", "n.", "独创性，巧思", "Suzhou gardens showcase the distinctive ingenuity of ancient designers.", "苏州园林展示了古代造园师的独特巧思。"],
    ["integrity", "/ɪnˈteɡrəti/", "/ɪnˈteɡrəti/", "n.", "正直，气节；完整", "Academic integrity requires citing every reference accurately.", "学术诚信要求准确引用每一处文献。"],
    ["landscape", "/ˈlændskeɪp/", "/ˈlændskeɪp/", "n.", "风景，景观", "Designers created shifting natural landscapes within limited urban spaces.", "造园师在有限的城市空间内营造出变幻的自然景观。"],
    ["navigation", "/ˌnævɪˈɡeɪʃn/", "/ˌnævɪˈɡeɪʃn/", "n.", "导航，航行", "BeiDou provides all-weather high-precision positioning and navigation.", "北斗系统提供全天候高精度定位与导航服务。"],
    ["pavilion", "/pəˈvɪliən/", "/pəˈvɪliən/", "n.", "亭，阁；展馆", "Wooden pavilions and stone bridges are reflected in the calm pond.", "木亭与石桥倒映在平静的池水中。"],
    ["phenomenon", "/fəˈnɒmɪnən/", "/fəˈnɑːmɪnən/", "n.", "现象", "Psychologists term this lingering mental drag the attention residue phenomenon.", "心理学家将这种挥之不去的思维拖累称为注意力残留现象。"],
    ["porcelain", "/ˈpɔːsəlɪn/", "/ˈpɔːrsəlɪn/", "n.", "瓷，瓷器", "Millions of exquisite porcelain wares were exported via the Maritime Silk Road.", "数以百万计的精美瓷器经由海上丝绸之路远销海外。"],
    ["prosperity", "/prɒˈsperəti/", "/prɑːˈsperəti/", "n.", "繁荣，兴旺", "Rail transport has contributed to the economic prosperity of inland towns.", "铁路交通促进了内陆城镇的经济繁荣。"],
    ["remarkable", "/rɪˈmɑːkəbl/", "/rɪˈmɑːrkəbl/", "adj.", "显著的，非凡的", "Rare wildlife populations on the plateau have staged a remarkable rebound.", "高原珍稀野生动物种群数量实现了显著回升。"],
    ["renewable", "/rɪˈnjuːəbl/", "/rɪˈnuːəbl/", "adj.", "可再生的", "Solar bike lanes generate renewable electricity for street lamps.", "太阳能自行车道为路灯生产可再生电力。"],
    ["resilience", "/rɪˈzɪliəns/", "/rɪˈzɪliəns/", "n.", "韧性，恢复力", "Bamboo is celebrated in Chinese poetry as a symbol of modesty and resilience.", "竹子在中国诗词中被赞颂为谦逊与坚韧的象征。"],
    ["symbolize", "/ˈsɪmbəlaɪz/", "/ˈsɪmbəlaɪz/", "v.", "象征，代表", "Evergreen pines symbolize endurance and longevity in Eastern culture.", "常青松柏在东方文化中象征着坚毅与长寿。"],
    ["transform", "/trænsˈfɔːm/", "/trænsˈfɔːrm/", "v.", "转变，改造", "Generations of tree-planting transformed barren sand dunes into green forests.", "几代人的植树造林将荒芜沙丘改造成了绿色林海。"],
    ["urban", "/ˈɜːbən/", "/ˈɜːrbən/", "adj.", "城市的，都市的", "Continuous wind corridors flush trapped summer heat out of urban centers.", "贯通的风道将滞留的暑热排出城市中心。"],
    ["vault", "/vɔːlt/", "/vɔːlt/", "n.", "地下储藏库，保险库", "The Arctic seed vault is built deep inside a frozen mountainside.", "北极种子库建在冰封山体的深处。"],
    ["vital", "/ˈvaɪtl/", "/ˈvaɪtl/", "adj.", "至关重要的；充满活力的", "Seagrass meadows play a vital role in capturing coastal carbon.", "海草床在固存近海碳汇方面发挥着关键作用。"],
    ["witness", "/ˈwɪtnəs/", "/ˈwɪtnəs/", "v./n.", "见证，目击；目击者", "The past decade has witnessed rapid advances in clean energy storage.", "过去十年见证了清洁能源储能技术的飞速发展。"]
  ]);

  var VOCAB_BOOKS = [
    {
      id: "cet4_core",
      title: "四级核心高频词",
      shortTitle: "核心高频",
      desc: "精选四级阅读、翻译与写作高频核心动词、形容词与抽象名词",
      words: BOOK_CET4_CORE
    },
    {
      id: "reading_synonym",
      title: "阅读同义替换词",
      shortTitle: "同义替换",
      desc: "聚焦四级仔细阅读与段落匹配题干—原文高频同义改写词组",
      words: BOOK_READING_SYNONYM
    },
    {
      id: "listening_scene",
      title: "听力场景高频词",
      shortTitle: "听力场景",
      desc: "覆盖校园学习、图书馆、机场交通、医疗预约与新闻试点高频词",
      words: BOOK_LISTENING_SCENE
    },
    {
      id: "user_notebook",
      title: "我的生词本",
      shortTitle: "我的生词本",
      desc: "阅读/翻译/听力中动态收藏及 AI 补全语境释义与记忆技巧的专属词本",
      words: []
    }
  ];

  // 汇总全量离线查词表（兼容 KyleBing/english-vocabulary 替换扩容）
  var RAW_VOCAB_LIST = []
    .concat(BOOK_CET4_CORE)
    .concat(BOOK_READING_SYNONYM)
    .concat(BOOK_LISTENING_SCENE)
    .concat(EXTRA_LOOKUP_WORDS);

  var DICT_MAP = Object.create(null);
  for (var i = 0; i < RAW_VOCAB_LIST.length; i++) {
    var item = RAW_VOCAB_LIST[i];
    if (item && item.word) {
      var key = String(item.word).toLowerCase().trim();
      if (!DICT_MAP[key]) {
        DICT_MAP[key] = item;
      }
    }
  }

  function getBooksMeta() {
    return VOCAB_BOOKS;
  }

  function getBookWords(bookId) {
    for (var i = 0; i < VOCAB_BOOKS.length; i++) {
      if (VOCAB_BOOKS[i].id === bookId) {
        return VOCAB_BOOKS[i].words;
      }
    }
    return BOOK_CET4_CORE;
  }

  // 常见不规则词形还原表
  var IRREGULAR_STEMS = {
    phenomena: "phenomenon",
    analyses: "analysis",
    criteria: "criterion",
    centuries: "century",
    economies: "economy",
    priorities: "priority",
    facilities: "facility",
    emergencies: "emergency",
    dormitories: "dormitory",
    laboratories: "laboratory",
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
    understood: "understand",
    shrank: "shrink",
    shrunk: "shrink"
  };

  function sanitizeWord(raw) {
    if (!raw) return "";
    return String(raw)
      .trim()
      .replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "")
      .toLowerCase();
  }

  function generateStemCandidates(word) {
    var list = [word];
    if (IRREGULAR_STEMS[word]) {
      list.push(IRREGULAR_STEMS[word]);
    }
    var len = word.length;
    if (len <= 3) return list;

    if (word.slice(-3) === "ies" && len > 4) {
      list.push(word.slice(0, -3) + "y");
    }
    if (word.slice(-2) === "es") {
      list.push(word.slice(0, -1));
      list.push(word.slice(0, -2));
    }
    if (word.slice(-1) === "s" && word.slice(-2) !== "ss") {
      list.push(word.slice(0, -1));
    }
    if (word.slice(-3) === "ied" && len > 4) {
      list.push(word.slice(0, -3) + "y");
    }
    if (word.slice(-2) === "ed" && len > 4) {
      var baseEd = word.slice(0, -2);
      list.push(word.slice(0, -1));
      list.push(baseEd);
      if (baseEd.length >= 3 && baseEd.slice(-1) === baseEd.slice(-2, -1)) {
        list.push(baseEd.slice(0, -1));
      }
    }
    if (word.slice(-4) === "ying" && len > 5) {
      list.push(word.slice(0, -4) + "ie");
    }
    if (word.slice(-3) === "ing" && len > 5) {
      var baseIng = word.slice(0, -3);
      list.push(baseIng);
      list.push(baseIng + "e");
      if (baseIng.length >= 3 && baseIng.slice(-1) === baseIng.slice(-2, -1)) {
        list.push(baseIng.slice(0, -1));
      }
    }
    if (word.slice(-2) === "ly" && len > 4) {
      list.push(word.slice(0, -2));
      if (word.slice(-3) === "ily") {
        list.push(word.slice(0, -3) + "y");
      }
    }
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
    if (!entry) {
      return "（本地词库未收录，点击加入生词本可调用 AI 自动补全语境释义与记忆技巧）";
    }
    if (entry.pos || entry.zh) {
      return (entry.pos ? entry.pos + " " : "") + (entry.zh || "");
    }
    if (!entry.translations || !entry.translations.length) {
      return "（本地词库未收录，可加入生词本由 AI 自动补全）";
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

  function wrapEnglishWords(text) {
    var safe = escapeHtml(text);
    return safe.replace(/\b([A-Za-z]{2,}(?:-[A-Za-z]{2,})?)\b/g, function (match) {
      return '<span class="en-word" data-word="' + match + '">' + match + "</span>";
    });
  }

  // 提取被点选单词所在的上下文英文原句，供 AI 生词本生成当前语境释义
  function extractContextSentence(targetEl, word) {
    if (!targetEl || !word) return "";
    var container =
      targetEl.closest &&
      targetEl.closest(
        ".ts-en, .en-prose, .ms-en-draft, .mc-q-title, .mc-opt-btn, .phrase-item, .fc-example-text"
      );
    var rawText = "";
    if (container) {
      rawText = container.textContent || "";
    } else if (targetEl.tagName === "TEXTAREA" || targetEl.tagName === "INPUT") {
      rawText = targetEl.value || "";
    }
    rawText = rawText.replace(/\s+/g, " ").trim();
    if (!rawText) return "";

    var sents = rawText.split(/(?<=[.!?])\s+/);
    var lowerW = word.toLowerCase();
    for (var i = 0; i < sents.length; i++) {
      if (sents[i].toLowerCase().indexOf(lowerW) !== -1) {
        return sents[i].trim().slice(0, 220);
      }
    }
    return rawText.slice(0, 220);
  }

  function buildMeaningsHtml(result) {
    if (!result.matched || !result.entry) {
      return (
        "<div>当前离线词库暂未命中该词。<br/>点击下方 <strong>+ 加入生词本 (AI 补全)</strong> 可自动调用已配置的 AI 接口补全音标、当前语境释义与记忆技巧。</div>"
      );
    }
    var entry = result.entry;
    var lines = [];
    if (entry.uk || entry.us) {
      lines.push(
        '<div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);margin-bottom:4px;">' +
          "UK " +
          escapeHtml(entry.uk || entry.phonetic || "") +
          "  //  US " +
          escapeHtml(entry.us || entry.phonetic || "") +
          "</div>"
      );
    }
    var trans = entry.translations || [];
    if (trans.length) {
      for (var i = 0; i < trans.length; i++) {
        var t = trans[i];
        var pos = t.type ? t.type : "";
        lines.push(
          "<div>" +
            (pos ? '<span class="dict-pos">' + escapeHtml(pos) + "</span>" : "") +
            "<span>" +
            escapeHtml(t.translation || "") +
            "</span></div>"
        );
      }
    } else if (entry.zh) {
      lines.push(
        "<div>" +
          (entry.pos ? '<span class="dict-pos">' + escapeHtml(entry.pos) + "</span>" : "") +
          "<span>" +
          escapeHtml(entry.zh) +
          "</span></div>"
      );
    }
    if (entry.example) {
      lines.push(
        '<div class="dict-phrase-line">' +
          "<div>" +
          escapeHtml(entry.example) +
          "</div>" +
          (entry.exampleZh
            ? '<div style="margin-top:2px;">' + escapeHtml(entry.exampleZh) + "</div>"
            : "") +
          "</div>"
      );
    } else if (entry.phrases && entry.phrases.length) {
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

  function initLookupUI(callbacks) {
    callbacks = callbacks || {};
    var popover = document.getElementById("dictPopover");
    var drawer = document.getElementById("dictDrawer");
    var drawerBackdrop = document.getElementById("dictDrawerBackdrop");
    var activeResult = null;
    var activeContextSentence = "";

    function isMobileViewport() {
      return window.innerWidth < 768;
    }

    function hideAll() {
      if (popover) popover.classList.add("hidden");
      if (drawer) drawer.classList.add("hidden");
      if (drawerBackdrop) drawerBackdrop.classList.add("hidden");
    }

    function getDisplayPhonetic(entry) {
      if (!entry) return "";
      var accent =
        typeof callbacks.getAccent === "function" ? callbacks.getAccent() : "en-US";
      if (accent === "en-GB") {
        return entry.uk || entry.phonetic || "";
      }
      return entry.us || entry.phonetic || "";
    }

    function showDesktopPopover(result, clientX, clientY) {
      if (!popover) return;
      activeResult = result;
      var displayWord = result.matched ? result.entry.word : result.query;
      var phonetic = result.matched ? getDisplayPhonetic(result.entry) : "";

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
      var phonetic = result.matched ? getDisplayPhonetic(result.entry) : "";

      document.getElementById("drwWord").textContent = displayWord;
      document.getElementById("drwPhonetic").textContent = phonetic;
      document.getElementById("drwStemNote").textContent = result.isStemmed
        ? "词形还原: " + result.query + " -> " + result.lemma
        : "";
      document.getElementById("drwMeanings").innerHTML = buildMeaningsHtml(result);

      drawerBackdrop.classList.remove("hidden");
      drawer.classList.remove("hidden");
    }

    function triggerLookup(rawWord, x, y, sourceEl) {
      var res = lookup(rawWord);
      if (!res) return;
      activeContextSentence = extractContextSentence(sourceEl, res.query);
      if (isMobileViewport()) {
        showMobileDrawer(res);
      } else {
        showDesktopPopover(res, x, y);
      }
    }

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (popover && !popover.classList.contains("hidden") && !popover.contains(target)) {
        if (!target.classList || !target.classList.contains("en-word")) {
          var sel = window.getSelection ? String(window.getSelection()).trim() : "";
          if (!sel) {
            popover.classList.add("hidden");
          }
        }
      }

      if (isMobileViewport() && target && target.classList && target.classList.contains("en-word")) {
        var word = target.getAttribute("data-word") || target.textContent;
        triggerLookup(word, e.clientX, e.clientY, target);
      }
    });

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
        triggerLookup(selected, e.clientX, e.clientY, el);
      }
    });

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
          triggerLookup(selected, e.clientX, e.clientY, e.target);
        }
      }, 20);
    });

    function handleAddActive() {
      if (!activeResult || typeof callbacks.onAddVocab !== "function") return;
      var entry = activeResult.matched ? activeResult.entry : null;
      var word = entry ? entry.word : activeResult.query;
      callbacks.onAddVocab({
        en: word,
        uk: entry && entry.uk ? entry.uk : "",
        us: entry && entry.us ? entry.us : "",
        phonetic: entry && entry.phonetic ? entry.phonetic : "",
        pos: entry && entry.pos ? entry.pos : "",
        zh: entry ? formatEntryPlainMeaning(entry) : "",
        example: entry && entry.example ? entry.example : activeContextSentence || "",
        exampleZh: entry && entry.exampleZh ? entry.exampleZh : "",
        contextSentence: activeContextSentence || "",
        triggerAiEnrich: true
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
    VOCAB_BOOKS: VOCAB_BOOKS,
    getBooksMeta: getBooksMeta,
    getBookWords: getBookWords,
    lookup: lookup,
    wrapEnglishWords: wrapEnglishWords,
    escapeHtml: escapeHtml,
    formatEntryPlainMeaning: formatEntryPlainMeaning,
    initLookupUI: initLookupUI
  };
})();
