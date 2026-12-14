/* ==========================================================================
   dict.js // 四六级双轨分类词库（共 600 词：CET-4 / CET-6 各 3 册 × 100 词）+ 全站划词秒查引擎
   --------------------------------------------------------------------------
   双轨独立命名空间：
     - CET-4: core (100词) / reading_synonym (100词) / listening_scene (100词) / user_notebook
     - CET-6: core (100词) / reading_synonym (100词) / listening_scene (100词) / user_notebook
   每条词目均含：单词、英/美双音标、词性、核心释义、真题难度例句与中文翻译。
   ========================================================================== */
(function () {
  function inflateBook(level, bookId, rawRows) {
    var out = [];
    for (var i = 0; i < rawRows.length; i++) {
      var r = rawRows[i];
      var word = String(r[0] || "").trim();
      var uk = r[1] || "";
      var us = r[2] || uk;
      var pos = r[3] || "";
      var zh = r[4] || "";
      var example = r[5] || "";
      var exampleZh = r[6] || "";
      var extraTag = r[7] || "";
      out.push({
        word: word,
        level: level,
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

  /* ==================== CET-4 01 / 四级核心高频词 (100 词) ==================== */
  var CET4_CORE = inflateBook("CET-4", "core", [
    ["abandon", "/əˈbændən/", "/əˈbændən/", "v.", "放弃，遗弃；中止", "Researchers decided not to abandon the experiment despite limited funding.", "尽管经费有限，研究人员决定不放弃这项实验。", "abandon a plan"],
    ["acknowledge", "/əkˈnɒlɪdʒ/", "/əkˈnɑːlɪdʒ/", "v.", "承认；致谢；确认收到", "Historians widely acknowledge the profound influence of paper-making.", "历史学家普遍承认造纸术的深远影响。", "widely acknowledge"],
    ["adapt", "/əˈdæpt/", "/əˈdæpt/", "v.", "适应；改编", "Freshmen usually need several weeks to adapt to independent campus life.", "大一新生通常需要几周时间来适应独立的校园生活。", "adapt to"],
    ["advocate", "/ˈædvəkeɪt/", "/ˈædvəkeɪt/", "v./n.", "提倡，主张；拥护者", "Urban planners advocate building green corridors to reduce summer heat.", "城市规划者提倡建设绿色廊道以缓解夏季高温。", "advocate doing"],
    ["allocate", "/ˈæləkeɪt/", "/ˈæləkeɪt/", "v.", "分配，拨出", "The city allocated special funds to restore historic stone bridges.", "市政府拨出专项资金修复历史古石桥。", "allocate funds"],
    ["anticipate", "/ænˈtɪsɪpeɪt/", "/ænˈtɪsɪpeɪt/", "v.", "预期，预料", "Organizers did not anticipate such a rapid surge in registrations.", "主办方未曾预料到报名人数会如此激增。", "anticipate changes"],
    ["apparent", "/əˈpærənt/", "/əˈpærənt/", "adj.", "明显的，显而易见的", "It soon became apparent that conventional methods could not solve it.", "很快人们就明显看出，传统方法无法解决该问题。", "become apparent"],
    ["appreciate", "/əˈpriːʃieɪt/", "/əˈpriːʃieɪt/", "v.", "欣赏，理解；感激", "Visitors slow their pace in classical gardens to appreciate the scenery.", "游人在古典园林中放慢脚步，细细欣赏景致。", "appreciate art"],
    ["assess", "/əˈses/", "/əˈses/", "v.", "评估，评定", "A single standardized test cannot comprehensively assess creativity.", "单凭一次标准化考试无法全面评估创造力。", "assess performance"],
    ["capacity", "/kəˈpæsəti/", "/kəˈpæsəti/", "n.", "容量；能力", "The upgraded seed vault expanded its storage capacity by forty percent.", "升级后的种子库将存储容量扩大了百分之四十。", "storage capacity"],
    ["commitment", "/kəˈmɪtmənt/", "/kəˈmɪtmənt/", "n.", "承诺，投入，奉献", "Carbon neutrality requires long-term commitment from every industry.", "碳中和需要各行各业的长期投入与承诺。", "long-term commitment"],
    ["comprehensive", "/ˌkɒmprɪˈhensɪv/", "/ˌkɑːmprɪˈhensɪv/", "adj.", "综合的，全面的", "Local authorities launched comprehensive measures to protect wetlands.", "地方部门采取了综合举措来保护湿地。", "comprehensive reform"],
    ["conserve", "/kənˈsɜːv/", "/kənˈsɜːrv/", "v.", "保护，节约", "Drip irrigation enables farmers to conserve water in arid regions.", "滴灌技术使农民能够在干旱地区节约用水。", "conserve water"],
    ["consume", "/kənˈsjuːm/", "/kənˈsuːm/", "v.", "消耗，消费", "Data centers consume enormous amounts of electricity for cooling.", "数据中心为冷却服务器消耗大量电力。", "consume resources"],
    ["contemporary", "/kənˈtempərəri/", "/kənˈtempəreri/", "adj.", "当代的；同时代的", "Young artisans integrate contemporary design into traditional porcelain.", "青年匠人将当代设计融入传统瓷器。", "contemporary society"],
    ["contribute", "/kənˈtrɪbjuːt/", "/kənˈtrɪbjuːt/", "v.", "贡献；促成", "High-speed railways contribute greatly to regional economic growth.", "高速铁路极大地促进了区域经济增长。", "contribute to"],
    ["conventional", "/kənˈvenʃənl/", "/kənˈvenʃənl/", "adj.", "传统的，常规的", "Bamboo fiber serves as a substitute for conventional plastics.", "竹纤维可作为传统塑料的环保替代品。", "conventional wisdom"],
    ["crucial", "/ˈkruːʃl/", "/ˈkruːʃl/", "adj.", "至关重要的", "Early intervention plays a crucial role in preventing degradation.", "早期干预在防止生态退化方面起着至关重要的作用。", "crucial role"],
    ["cultivate", "/ˈkʌltɪveɪt/", "/ˈkʌltɪveɪt/", "v.", "培养；耕作", "Universities aim to cultivate critical thinking among undergraduates.", "大学旨在培养本科生的批判性思维。", "cultivate habits"],
    ["demonstrate", "/ˈdemənstreɪt/", "/ˈdemənstreɪt/", "v.", "证明，表明；演示", "Clinical trials demonstrate that regular sleep improves memory.", "临床试验表明规律睡眠有助于提升记忆力。", "studies demonstrate"],
    ["derive", "/dɪˈraɪv/", "/dɪˈraɪv/", "v.", "源于，得自", "Many scientific terms derive from ancient Greek and Latin roots.", "许多科学术语源自古希腊语和拉丁语词根。", "derive from"],
    ["distinctive", "/dɪˈstɪŋktɪv/", "/dɪˈstɪŋktɪv/", "adj.", "独特的，有特色的", "Jiangnan water towns boast a distinctive architectural landscape.", "江南水乡拥有独具一格的建筑风貌。", "distinctive feature"],
    ["diverse", "/daɪˈvɜːs/", "/daɪˈvɜːrs/", "adj.", "多种多样的", "Preserving diverse crop genetics is essential for food security.", "保护多样化的作物基因对粮食安全至关重要。", "diverse cultures"],
    ["domestic", "/dəˈmestɪk/", "/dəˈmestɪk/", "adj.", "国内的；家庭的", "Domestic tourists accounted for over eighty percent of visits.", "国内游客占参观总人数的八成以上。", "domestic market"],
    ["efficient", "/ɪˈfɪʃnt/", "/ɪˈfɪʃnt/", "adj.", "高效的", "Automated sorting systems make parcel delivery far more efficient.", "自动分拣系统使包裹投递高效得多。", "energy-efficient"],
    ["emerge", "/ɪˈmɜːdʒ/", "/ɪˈmɜːrdʒ/", "v.", "出现，兴起", "Community canteens have emerged across cities for elderly residents.", "社区食堂在各城市纷纷兴起，服务老年居民。", "emerge as"],
    ["emphasize", "/ˈemfəsaɪz/", "/ˈemfəsaɪz/", "v.", "强调，着重", "Educators repeatedly emphasize the value of reading primary texts.", "教育者反复强调阅读一手文献的价值。", "emphasize importance"],
    ["enhance", "/ɪnˈhɑːns/", "/ɪnˈhæns/", "v.", "提高，增强", "Satellite navigation significantly enhances maritime rescue accuracy.", "卫星导航显著增强了海上救援精准度。", "enhance efficiency"],
    ["ensure", "/ɪnˈʃʊə(r)/", "/ɪnˈʃʊr/", "v.", "确保，保证", "Strict inspections ensure that products meet international standards.", "严格检验确保产品符合国际标准。", "ensure safety"],
    ["establish", "/ɪˈstæblɪʃ/", "/ɪˈstæblɪʃ/", "v.", "建立，设立", "China established national parks to safeguard endangered wildlife.", "中国设立了国家公园以保护濒危野生动物。", "establish a system"],
    ["evaluate", "/ɪˈvæljueɪt/", "/ɪˈvæljueɪt/", "v.", "评价，评估", "Independent experts were invited to evaluate the project's impact.", "独立专家受邀评估该项目的环境影响。", "evaluate results"],
    ["expand", "/ɪkˈspænd/", "/ɪkˈspænd/", "v.", "扩大，扩建", "The municipal library plans to expand its quiet study hall.", "市图书馆计划扩建其静音自习厅。", "expand rapidly"],
    ["facilitate", "/fəˈsɪlɪteɪt/", "/fəˈsɪlɪteɪt/", "v.", "促进，使便利", "Cross-river bridges facilitate daily commuting between districts.", "跨江大桥便利了片区之间的日常通勤。", "facilitate exchanges"],
    ["flexible", "/ˈfleksəbl/", "/ˈfleksəbl/", "adj.", "灵活的，有弹性的", "Many firms offer flexible working hours to young parents.", "许多公司为年轻父母提供弹性工作时间。", "flexible schedule"],
    ["foundation", "/faʊnˈdeɪʃn/", "/faʊnˈdeɪʃn/", "n.", "基础，根基", "Extensive reading lays a solid foundation for academic writing.", "广泛阅读为学术写作打下坚实基础。", "lay a foundation"],
    ["fundamental", "/ˌfʌndəˈmentl/", "/ˌfʌndəˈmentl/", "adj.", "根本的，基础的", "Digital literacy has become a fundamental workplace skill.", "数字素养已成为现代职场的基础技能。", "fundamental change"],
    ["generate", "/ˈdʒenəreɪt/", "/ˈdʒenəreɪt/", "v.", "产生；发电", "Offshore wind turbines generate clean electricity for coastal cities.", "海上风力机组为沿海城市提供清洁电力。", "generate electricity"],
    ["heritage", "/ˈherɪtɪdʒ/", "/ˈherɪtɪdʒ/", "n.", "遗产，传统", "Centuries-old craft forms part of our intangible cultural heritage.", "百年手工艺构成了非物质文化遗产的一部分。", "cultural heritage"],
    ["implement", "/ˈɪmplɪment/", "/ˈɪmplɪment/", "v.", "实施，执行", "Several provinces began to implement waste-sorting rules years ago.", "多个省份数年前开始实施垃圾分类规定。", "implement policies"],
    ["indispensable", "/ˌɪndɪˈspensəbl/", "/ˌɪndɪˈspensəbl/", "adj.", "不可或缺的", "Volunteers are an indispensable force in community public services.", "志愿者是社区公共服务中不可或缺的力量。", "indispensable part"],
    ["initiative", "/ɪˈnɪʃətɪv/", "/ɪˈnɪʃətɪv/", "n.", "倡议，新举措", "The campus book-sharing initiative attracted two thousand readers.", "校园图书共享倡议吸引了两千名读者。", "launch an initiative"],
    ["innovation", "/ˌɪnəˈveɪʃn/", "/ˌɪnəˈveɪʃn/", "n.", "创新，革新", "Continuous technological innovation drives manufacturing upgrades.", "持续的技术创新推动着制造业升级。", "tech innovation"],
    ["integrate", "/ˈɪntɪɡreɪt/", "/ˈɪntɪɡreɪt/", "v.", "融入，整合", "Solar panels can be seamlessly integrated into modern roofs.", "太阳能板可以无缝整合进现代屋顶。", "integrate into"],
    ["maintain", "/meɪnˈteɪn/", "/meɪnˈteɪn/", "v.", "维持，保持", "Underground chambers maintain a constant sub-zero temperature.", "地下储藏舱全年维持恒定零下低温。", "maintain balance"],
    ["perspective", "/pəˈspektɪv/", "/pəˈspektɪv/", "n.", "视角，观点", "Studying history lets students view challenges from a new perspective.", "学习历史让学生能从新视角审视挑战。", "broad perspective"],
    ["potential", "/pəˈtenʃl/", "/pəˈtenʃl/", "n./adj.", "潜力；潜在的", "Rural tourism has shown huge potential for boosting employment.", "乡村旅游在带动就业方面展现出巨大潜力。", "unlock potential"],
    ["preserve", "/prɪˈzɜːv/", "/prɪˈzɜːrv/", "v.", "保护，保存", "Digital scanning helps archivists preserve fragile manuscripts.", "数字化扫描帮助档案员保存脆弱手稿。", "preserve relics"],
    ["priority", "/praɪˈɒrəti/", "/praɪˈɔːrəti/", "n.", "优先事项", "Passenger safety always remains the top priority on railways.", "乘客安全始终是铁路运营的首要任务。", "top priority"],
    ["promote", "/prəˈməʊt/", "/prəˈmoʊt/", "v.", "促进，推广", "Public libraries host weekend lectures to promote lifelong learning.", "公共图书馆举办周末讲座以推广终身学习。", "promote growth"],
    ["pursue", "/pəˈsjuː/", "/pəˈsuː/", "v.", "追求，致力于", "More graduates pursue interdisciplinary studies in graduate school.", "越来越多毕业生在研究生阶段攻读跨学科专业。", "pursue a career"],
    ["restore", "/rɪˈstɔː(r)/", "/rɪˈstɔːr/", "v.", "修复，恢复", "Three generations of foresters worked to restore the barren plateau.", "三代造林人努力使荒芜高原恢复生机。", "restore ecosystems"],
    ["sustainable", "/səˈsteɪnəbl/", "/səˈsteɪnəbl/", "adj.", "可持续的", "Green architecture seeks a sustainable balance of comfort and energy.", "绿色建筑追求舒适与能耗的可持续平衡。", "sustainable growth"],
    ["acquire", "/əˈkwaɪə(r)/", "/əˈkwaɪər/", "v.", "获得，学到", "Children naturally acquire basic grammar through daily conversation.", "儿童通过日常交谈自然习得基础语法。", "acquire skills"],
    ["adequate", "/ˈædɪkwət/", "/ˈædɪkwət/", "adj.", "足够的，充分的", "Adequate sleep is vital for maintaining focus during final exams.", "充足睡眠对期末考试期间保持专注至关重要。", "adequate supply"],
    ["adjust", "/əˈdʒʌst/", "/əˈdʒʌst/", "v.", "调整，适应", "People often adjust their diet according to seasonal shifts.", "人们常根据节气变化调整饮食起居。", "adjust to"],
    ["affect", "/əˈfekt/", "/əˈfekt/", "v.", "影响；打动", "Extreme winter storms can seriously affect regional power grids.", "极端冬季暴雪可能严重影响区域电网。", "directly affect"],
    ["analyze", "/ˈænəlaɪz/", "/ˈænəlaɪz/", "v.", "分析，解析", "Scientists analyze ice cores to reconstruct past climate trends.", "科学家分析冰芯以重建历史气候趋势。", "analyze data"],
    ["approach", "/əˈprəʊtʃ/", "/əˈproʊtʃ/", "n./v.", "方法；接近", "Universities are adopting a practical approach to career guidance.", "高校正采取务实的方法开展就业指导。", "new approach"],
    ["appropriate", "/əˈprəʊpriət/", "/əˈproʊpriət/", "adj.", "恰当的，合适的", "Choosing appropriate vocabulary improves clarity in translation.", "选用恰当词汇能提升翻译的清晰度。", "appropriate time"],
    ["assume", "/əˈsjuːm/", "/əˈsuːm/", "v.", "假设，认为；承担", "We should not assume that older adults dislike digital tools.", "我们不应想当然地认为老年人排斥数字工具。", "assume responsibility"],
    ["attach", "/əˈtætʃ/", "/əˈtætʃ/", "v.", "附上；重视", "Traditional families attach great importance to reunion dinners.", "传统家庭非常重视团圆饭。", "attach importance to"],
    ["attempt", "/əˈtempt/", "/əˈtempt/", "v./n.", "尝试，企图", "Engineers made a bold attempt to build solar bike lanes.", "工程师大胆尝试修建太阳能自行车道。", "make an attempt"],
    ["attitude", "/ˈætɪtjuːd/", "/ˈætɪtuːd/", "n.", "态度，看法", "A positive attitude helps learners overcome temporary setbacks.", "积极态度有助于学习者克服暂时挫折。", "positive attitude"],
    ["available", "/əˈveɪləbl/", "/əˈveɪləbl/", "adj.", "可获得的，有空的", "Free audio guides are available at the museum entrance.", "博物馆入口处提供免费语音导览器。", "widely available"],
    ["aware", "/əˈweə(r)/", "/əˈwer/", "adj.", "意识到的", "Young consumers are increasingly aware of eco-friendly packaging.", "年轻消费者越来越关注环保包装。", "be aware of"],
    ["balance", "/ˈbæləns/", "/ˈbæləns/", "n./v.", "平衡；权衡", "Remote workers strive to keep a healthy work-life balance.", "远程办公者努力保持健康的工作生活平衡。", "strike a balance"],
    ["benefit", "/ˈbenɪfɪt/", "/ˈbenɪfɪt/", "n./v.", "益处；有益于", "Community parks benefit both physical fitness and mental peace.", "社区公园既有益于身体健康也有助于心理平和。", "benefit from"],
    ["challenge", "/ˈtʃælɪndʒ/", "/ˈtʃælɪndʒ/", "n./v.", "挑战；质疑", "Aging populations pose a new challenge to public healthcare.", "人口老龄化对公共医疗提出了新挑战。", "meet a challenge"],
    ["characteristic", "/ˌkærəktəˈrɪstɪk/", "/ˌkærəktəˈrɪstɪk/", "n./adj.", "特征；特有的", "White walls and black tiles are characteristic of Huizhou houses.", "白墙黑瓦是徽派民居的典型特征。", "key characteristic"],
    ["circumstance", "/ˈsɜːkəmstəns/", "/ˈsɜːrkəmstæns/", "n.", "环境，情况", "Under no circumstances should lab safety rules be ignored.", "在任何情况下都不应忽视实验室安全规章。", "under circumstances"],
    ["combine", "/kəmˈbaɪn/", "/kəmˈbaɪn/", "v.", "结合，联合", "Modern museums combine physical relics with digital projection.", "现代博物馆将实体文物与数字投影相结合。", "combine with"],
    ["communicate", "/kəˈmjuːnɪkeɪt/", "/kəˈmjuːnɪkeɪt/", "v.", "交流，传达", "Clear diagrams help researchers communicate complex findings.", "清晰图表有助于研究人员传达复杂发现。", "communicate clearly"],
    ["compare", "/kəmˈpeə(r)/", "/kəmˈper/", "v.", "比较，对比", "Compared with driving, high-speed rail saves hours on long trips.", "与自驾相比，高铁在长途出行中节省数小时。", "compared with"],
    ["compete", "/kəmˈpiːt/", "/kəmˈpiːt/", "v.", "竞争，比赛", "Over sixty students competed for the summer museum internship.", "六十余名学生竞争这一暑期博物馆实习岗位。", "compete for"],
    ["concentrate", "/ˈkɒnsntreɪt/", "/ˈkɑːnsntreɪt/", "v.", "集中注意力，专心", "Quiet study rooms help commuters concentrate on exam prep.", "静音自习室帮助通勤族专心备考。", "concentrate on"],
    ["concept", "/ˈkɒnsept/", "/ˈkɑːnsept/", "n.", "概念，观念", "The concept of low-carbon travel has gained wide support.", "低碳出行的理念已赢得广泛支持。", "core concept"],
    ["concern", "/kənˈsɜːn/", "/kənˈsɜːrn/", "n./v.", "担忧，关注；涉及", "Data privacy has become a major concern for smartphone users.", "数据隐私已成为智能手机用户的核心关切。", "express concern"],
    ["conduct", "/kənˈdʌkt/", "/kənˈdʌkt/", "v./n.", "进行，实施；行为", "Psychologists conducted a follow-up quiz one week later.", "心理学家在一周后进行了跟踪测验。", "conduct a survey"],
    ["confirm", "/kənˈfɜːm/", "/kənˈfɜːrm/", "v.", "确认，证实", "Students must confirm dormitory arrangements before arrival.", "学生必须在到校前确认宿舍安排。", "confirm details"],
    ["connect", "/kəˈnekt/", "/kəˈnekt/", "v.", "连接，联系", "Ancient stone bridges closely connect residents on both banks.", "古老石桥把两岸居民紧密相连。", "connect with"],
    ["consist", "/kənˈsɪst/", "/kənˈsɪst/", "v.", "由……组成", "The CET-4 listening paper consists of three distinct sections.", "四级听力试卷由三个不同部分组成。", "consist of"],
    ["constant", "/ˈkɒnstənt/", "/ˈkɑːnstənt/", "adj.", "恒定的，持续的", "The cooling chamber maintains a constant minus eighteen degrees.", "冷却舱维持零下十八度的恒定低温。", "constant speed"],
    ["construct", "/kənˈstrʌkt/", "/kənˈstrʌkt/", "v.", "建造，构建", "Engineers constructed waterproof walls to block melting snow.", "工程师修建了防水墙体以阻挡融雪。", "construct infrastructure"],
    ["context", "/ˈkɒntekst/", "/ˈkɑːntekst/", "n.", "语境，背景", "Learning words in real sentence context boosts retention.", "在真实句子语境中记单词能提升记忆效果。", "in context"],
    ["contrast", "/ˈkɒntrɑːst/", "/ˈkɑːntræst/", "n./v.", "对比，反差", "In contrast to laptops, handwriting slows students down helpfully.", "与电脑打字相比，手写有益地放慢了记录节奏。", "in contrast to"],
    ["convenient", "/kənˈviːniənt/", "/kənˈviːniənt/", "adj.", "方便的，便利的", "Self-service kiosks make late-night book returns convenient.", "自助终端机让夜间还书十分便捷。", "convenient access"],
    ["cooperate", "/kəʊˈɒpəreɪt/", "/koʊˈɑːpəreɪt/", "v.", "合作，协作", "Research institutes cooperate globally to safeguard rare seeds.", "研究机构在全球范围内合作保护珍稀种子。", "cooperate with"],
    ["create", "/kriˈeɪt/", "/kriˈeɪt/", "v.", "创造，营造", "Garden designers create vast scenery within small courtyards.", "造园师在小小庭院内营造出开阔景致。", "create value"],
    ["critical", "/ˈkrɪtɪkl/", "/ˈkrɪtɪkl/", "adj.", "关键的；批判性的", "Critical reading helps students spot logical flaws quickly.", "批判性阅读帮助学生迅速发现逻辑漏洞。", "critical thinking"],
    ["current", "/ˈkʌrənt/", "/ˈkɜːrənt/", "adj./n.", "当前的；水流，电流", "Dense seagrass slows down coastal ocean currents naturally.", "茂密海草自然减缓近海海流速度。", "current trend"],
    ["define", "/dɪˈfaɪn/", "/dɪˈfaɪn/", "v.", "定义，界定", "Psychologists define attention residue as lingering mental drag.", "心理学家将注意力残留定义为滞留的思维拖累。", "define clearly"],
    ["demand", "/dɪˈmɑːnd/", "/dɪˈmænd/", "n./v.", "需求；要求", "Green wind corridors lower peak summer electricity demand.", "绿色通风廊道降低了夏季高峰用电需求。", "high demand"],
    ["depend", "/dɪˈpend/", "/dɪˈpend/", "v.", "取决于，依赖", "Listening accuracy depends heavily on recognizing paraphrasing.", "听力准确率很大程度上取决于识别同义替换。", "depend on"],
    ["design", "/dɪˈzaɪn/", "/dɪˈzaɪn/", "v./n.", "设计，构思", "The pilot program was designed specifically for young commuters.", "该试点计划专门为年轻通勤族设计。", "be designed for"],
    ["develop", "/dɪˈveləp/", "/dɪˈveləp/", "v.", "发展；研发；养成", "Marine biologists developed biodegradable bags for seagrass seeds.", "海洋生物学家研发了用于海草种子的可降解袋。", "develop skills"],
    ["device", "/dɪˈvaɪs/", "/dɪˈvaɪs/", "n.", "设备，装置", "Wearable devices can monitor heart rate and sleep quality.", "可穿戴设备能够监测心率与睡眠质量。", "smart device"],
    ["distribute", "/dɪˈstrɪbjuːt/", "/dɪˈstrɪbjuːt/", "v.", "分发，分布", "The library redistributed three thousand donated textbooks.", "图书馆重新分发了三千册捐赠教材。", "evenly distribute"],
    ["economy", "/ɪˈkɒnəmi/", "/ɪˈkɑːnəmi/", "n.", "经济；节约", "Convenient rail links strengthen the local rural economy.", "便捷铁路连接增强了当地乡村经济。", "digital economy"],
    ["effective", "/ɪˈfektɪv/", "/ɪˈfektɪv/", "adj.", "有效的", "Writing a next-step note is an effective way to clear the mind.", "写下下一步便签是清空思绪的有效方法。", "effective method"],
    ["element", "/ˈelɪmənt/", "/ˈelɪmənt/", "n.", "要素，元素", "Water and stone are core elements of classical Chinese gardens.", "山水叠石是中国古典园林的核心要素。", "key element"]
  ]);

  /* ==================== CET-4 02 / 四级阅读同义替换词 (100 词) ==================== */
  var CET4_SYN = inflateBook("CET-4", "reading_synonym", [
    ["abundant", "/əˈbʌndənt/", "/əˈbʌndənt/", "adj.", "丰富的（替换 plentiful / ample）", "Regions with abundant sunshine are ideal for solar stations.", "光照充裕的地区非常适合建设太阳能电站。", "plentiful / rich"],
    ["accelerate", "/əkˈseləreɪt/", "/əkˈseləreɪt/", "v.", "加速（替换 speed up / hasten）", "Rising temperatures accelerated the melting of polar ice.", "气温上升加快了极地冰层消融。", "speed up"],
    ["alter", "/ˈɔːltə(r)/", "/ˈɔːltər/", "v.", "改变（替换 change / modify）", "Remote work has fundamentally altered urban commuting patterns.", "远程办公从根本上改变了城市通勤模式。", "change / modify"],
    ["alternative", "/ɔːlˈtɜːnətɪv/", "/ɔːlˈtɜːrnətɪv/", "n./adj.", "替代方案（替换 substitute / option）", "Public transit offers a green alternative to private cars.", "公共交通为私家车提供了绿色替代方案。", "substitute"],
    ["boost", "/buːst/", "/buːst/", "v./n.", "提升，促进（替换 enhance / increase）", "Brief outdoor walks boost afternoon work productivity.", "午间简短户外散步能提升下午工作效率。", "increase / uplift"],
    ["catastrophe", "/kəˈtæstrəfi/", "/kəˈtæstrəfi/", "n.", "大灾难（替换 disaster / calamity）", "Early warning satellites help prepare for natural catastrophes.", "预警卫星帮助应对自然大灾难。", "severe disaster"],
    ["cease", "/siːs/", "/siːs/", "v.", "停止（替换 stop / halt）", "The old factory ceased operation to protect river water.", "这家老厂停止运营以保护河流水质。", "stop / halt"],
    ["compel", "/kəmˈpel/", "/kəmˈpel/", "v.", "迫使（替换 force / oblige）", "Severe drought compelled farmers to plant resilient wheat.", "严重干旱迫使农民改种耐旱小麦。", "force / drive"],
    ["conceal", "/kənˈsiːl/", "/kənˈsiːl/", "v.", "隐藏（替换 hide / mask）", "Polite smiles sometimes conceal inner stress at work.", "礼貌的微笑有时会掩盖职场中的内心压力。", "hide / cover"],
    ["consequence", "/ˈkɒnsɪkwəns/", "/ˈkɑːnsɪkwens/", "n.", "后果（替换 outcome / result）", "Shrinking wetlands are a direct consequence of overgrazing.", "湿地萎缩是过度放牧造成的直接后果。", "outcome / result"],
    ["considerable", "/kənˈsɪdərəbl/", "/kənˈsɪdərəbl/", "adj.", "相当大的（替换 substantial / large）", "The team invested considerable effort in verifying records.", "团队投入了相当大的精力核实历史记录。", "substantial"],
    ["curb", "/kɜːb/", "/kɜːrb/", "v./n.", "抑制，控制（替换 restrict / limit）", "Cities introduced congestion fees to curb rush-hour traffic.", "城市推出拥堵费以控制高峰车流。", "limit / restrain"],
    ["decline", "/dɪˈklaɪn/", "/dɪˈklaɪn/", "v./n.", "下降；婉拒（替换 drop / refuse）", "Print newspaper circulation has declined steadily.", "纸质报纸发行量持续下降。", "decrease / drop"],
    ["defect", "/ˈdiːfekt/", "/ˈdiːfekt/", "n.", "缺陷（替换 flaw / shortcoming）", "Optical sensors detect tiny surface defects on ceramics.", "光学传感器能检测出陶瓷表面微小瑕疵。", "flaw / fault"],
    ["diminish", "/dɪˈmɪnɪʃ/", "/dɪˈmɪnɪʃ/", "v.", "减少，削弱（替换 reduce / weaken）", "Constant alerts gradually diminish deep focus.", "频繁提示音会逐渐削弱深度专注力。", "reduce / lessen"],
    ["dispute", "/dɪˈspjuːt/", "/dɪˈspjuːt/", "n./v.", "争议（替换 debate / controversy）", "Scholars remain in dispute over the trade route's origin.", "学者们对古商道起源仍存有争议。", "debate"],
    ["dramatic", "/drəˈmætɪk/", "/drəˈmætɪk/", "adj.", "急剧的（替换 sharp / striking）", "China witnessed a dramatic expansion in solar capacity.", "中国见证了太阳能装机的急剧扩张。", "drastic / sharp"],
    ["dwindle", "/ˈdwɪndl/", "/ˈdwɪndl/", "v.", "萎缩（替换 shrink / contract）", "Wild habitats dwindled before the reserve was built.", "保护区设立前野生栖息地曾迅速萎缩。", "shrink / drop"],
    ["eliminate", "/ɪˈlɪmɪneɪt/", "/ɪˈlɪmɪneɪt/", "v.", "消除（替换 remove / get rid of）", "Digital passes eliminate long queues at counters.", "电子通行证省去了柜台排长队的必要。", "remove"],
    ["endeavor", "/ɪnˈdevə(r)/", "/ɪnˈdevər/", "v./n.", "努力（替换 attempt / effort）", "Engineers endeavored to reinforce the Arctic tunnel.", "工程师尽力加固北极隧道。", "strive / effort"],
    ["enormous", "/ɪˈnɔːməs/", "/ɪˈnɔːrməs/", "adj.", "巨大的（替换 immense / massive）", "Plateau railways posed enormous technical challenges.", "高原铁路建设面临巨大技术挑战。", "massive / vast"],
    ["exceed", "/ɪkˈsiːd/", "/ɪkˈsiːd/", "v.", "超过（替换 surpass / outstrip）", "Solar bike-lane output exceeded expectations by twenty percent.", "太阳能自行车道发电量超出预期两成。", "surpass"],
    ["exclusively", "/ɪkˈskluːsɪvli/", "/ɪkˈskluːsɪvli/", "adv.", "专门地（替换 solely / only）", "The quiet hall is reserved exclusively for cardholders.", "静音阅览厅专门面向持卡读者开放。", "solely / only"],
    ["feasible", "/ˈfiːzəbl/", "/ˈfiːzəbl/", "adj.", "可行的（替换 viable / practical）", "Rainwater cooling proved to be an economically feasible plan.", "雨水降温被证明是经济可行的方案。", "viable / workable"],
    ["flourish", "/ˈflʌrɪʃ/", "/ˈflɜːrɪʃ/", "v.", "繁荣（替换 thrive / prosper）", "Maritime porcelain trade flourished for centuries.", "海上瓷器贸易繁荣了数个世纪。", "thrive / boom"],
    ["fragile", "/ˈfrædʒaɪl/", "/ˈfrædʒl/", "adj.", "脆弱的（替换 vulnerable / delicate）", "Alpine meadows are fragile and recover very slowly.", "高寒草甸很脆弱，受损后恢复缓慢。", "delicate"],
    ["halt", "/hɔːlt/", "/hɔːlt/", "v./n.", "暂停（替换 stop / suspend）", "Heavy snowstorms forced airports to halt outbound flights.", "暴风雪迫使机场暂停出港航班。", "stop / suspend"],
    ["hamper", "/ˈhæmpə(r)/", "/ˈhæmpər/", "v.", "阻碍（替换 hinder / obstruct）", "Missing data often hampers cross-border climate studies.", "数据缺失常阻碍跨国气候研究。", "hinder / impede"],
    ["hazard", "/ˈhæzəd/", "/ˈhæzərd/", "n.", "危害（替换 danger / risk）", "Microplastics pose a long-term hazard to marine life.", "微塑料对海洋生物构成长期危害。", "peril / risk"],
    ["highlight", "/ˈhaɪlaɪt/", "/ˈhaɪlaɪt/", "v./n.", "突出（替换 underscore / stress）", "The report highlights links between parks and mental health.", "报告突出了公园与心理健康间的联系。", "underscore"],
    ["hinder", "/ˈhɪndə(r)/", "/ˈhɪndər/", "v.", "阻碍（替换 block / obstruct）", "Tall skyscrapers can hinder natural street airflow.", "摩天大楼可能阻碍街道自然气流。", "obstruct"],
    ["illustrate", "/ˈɪləstreɪt/", "/ˈɪləstreɪt/", "v.", "说明（替换 exemplify / clarify）", "The speaker used two cases to illustrate attention residue.", "主讲人用两个案例说明注意力残留。", "demonstrate"],
    ["impair", "/ɪmˈpeə(r)/", "/ɪmˈper/", "v.", "损害（替换 damage / weaken）", "Brief interruptions can impair complex problem solving.", "短暂打断也会削弱复杂问题求解能力。", "undermine"],
    ["indifferent", "/ɪnˈdɪfrənt/", "/ɪnˈdɪfrənt/", "adj.", "冷漠的（替换 unconcerned）", "Shoppers are no longer indifferent to green packaging.", "消费者不再对环保包装漠不关心。", "unconcerned"],
    ["inevitable", "/ɪnˈevɪtəbl/", "/ɪnˈevɪtəbl/", "adj.", "不可避免的（替换 unavoidable）", "Occasional setbacks are inevitable when learning languages.", "学习外语过程中偶尔遇到挫折不可避免。", "unavoidable"],
    ["jeopardize", "/ˈdʒepədaɪz/", "/ˈdʒepərdaɪz/", "v.", "危及（替换 endanger / threaten）", "Overfishing will jeopardize the coastal food chain.", "过度捕捞将危及近海食物链。", "endanger"],
    ["linger", "/ˈlɪŋɡə(r)/", "/ˈlɪŋɡər/", "v.", "萦绕不去（替换 remain / persist）", "Mental drag tends to linger after switching tasks.", "切换任务后思维拖累往往挥之不去。", "persist / stay"],
    ["mitigate", "/ˈmɪtɪɡeɪt/", "/ˈmɪtɪɡeɪt/", "v.", "缓解（替换 alleviate / ease）", "Permeable pavements mitigate summer urban flooding.", "透水路面有助于缓解夏季城市内涝。", "alleviate"],
    ["neglect", "/nɪˈɡlekt/", "/nɪˈɡlekt/", "v./n.", "忽视（替换 overlook / ignore）", "Growing cities must not neglect old historic streets.", "发展中的城市不可忽视历史老街保护。", "overlook"],
    ["obstacle", "/ˈɒbstəkl/", "/ˈɑːbstəkl/", "n.", "障碍（替换 barrier / hurdle）", "Complex menus are an obstacle for elderly app users.", "复杂菜单是老年用户使用应用的障碍。", "barrier / hurdle"],
    ["obstruct", "/əbˈstrʌkt/", "/əbˈstrʌkt/", "v.", "阻塞（替换 block / impede）", "Fallen branches obstructed the icy mountain road.", "折断树枝堵塞了结冰的盘山公路。", "block / hinder"],
    ["perceive", "/pəˈsiːv/", "/pəˈsiːv/", "v.", "看待，察觉（替换 view / notice）", "Ancient poets perceived bamboo as a symbol of modesty.", "古代诗人将竹子视为谦逊的象征。", "regard as"],
    ["prevail", "/prɪˈveɪl/", "/prɪˈveɪl/", "v.", "盛行（替换 dominate / be common）", "Mobile payment now prevails in both cities and villages.", "移动支付如今在城乡均已蔚然成风。", "be widespread"],
    ["prompt", "/prɒmpt/", "/prɑːmpt/", "v./adj.", "促使；迅速的（替换 trigger / swift）", "Meltwater prompted authorities to reinforce the vault.", "融雪促使管理部门加固种子库。", "trigger / spur"],
    ["resemble", "/rɪˈzembl/", "/rɪˈzembl/", "v.", "类似（替换 look like / mirror）", "Misty riverside houses resemble an ink-wash painting.", "薄雾中的临河民居宛如一幅水墨画。", "be similar to"],
    ["retain", "/rɪˈteɪn/", "/rɪˈteɪn/", "v.", "保留（替换 keep / preserve）", "Grass-covered soil retains far more rainwater.", "草皮覆盖的土壤能保持多得多的雨水。", "keep / hold"],
    ["reveal", "/rɪˈviːl/", "/rɪˈviːl/", "v.", "揭示（替换 disclose / uncover）", "Lab tests reveal that attention cannot snap instantly.", "实验揭示注意力无法瞬间切换。", "uncover / show"],
    ["shrink", "/ʃrɪŋk/", "/ʃrɪŋk/", "v.", "萎缩（替换 contract / decrease）", "Nearly a third of seagrass habitats have shrunk.", "近三分之一的海草栖息地已萎缩。", "contract"],
    ["significant", "/sɪɡˈnɪfɪkənt/", "/sɪɡˈnɪfɪkənt/", "adj.", "显著的（替换 notable / major）", "Protected parks saw a significant wildlife rebound.", "保护区见证了野生动物种群显著回升。", "remarkable"],
    ["substantial", "/səbˈstænʃl/", "/səbˈstænʃl/", "adj.", "大量的（替换 considerable）", "Brief planning brings substantial cognitive relief.", "简短规划能带来显著的认知减负。", "considerable"],
    ["utilize", "/ˈjuːtəlaɪz/", "/ˈjuːtəlaɪz/", "v.", "利用（替换 employ / use）", "Farms utilize satellite signals for precision sowing.", "农场利用卫星信号开展精准播种。", "make use of"],
    ["vulnerable", "/ˈvʌlnərəbl/", "/ˈvʌlnərəbl/", "adj.", "脆弱的（替换 susceptible）", "Low coastal towns are vulnerable to storm tides.", "低洼沿海城镇易受风暴潮侵袭。", "susceptible"],
    ["accurate", "/ˈækjərət/", "/ˈækjərət/", "adj.", "准确的（替换 precise / exact）", "Accurate weather forecasts help protect coastal farms.", "准确的天气预报有助于保护沿海农田。", "precise / exact"],
    ["achieve", "/əˈtʃiːv/", "/əˈtʃiːv/", "v.", "达到，实现（替换 accomplish / attain）", "The team achieved remarkable progress in two months.", "团队在两个月内取得了显著进展。", "accomplish"],
    ["adverse", "/ˈædvɜːs/", "/ædˈvɜːrs/", "adj.", "不利的（替换 unfavorable / harmful）", "Extreme heat has an adverse effect on crop yields.", "极端高温对农作物产量有不利影响。", "harmful"],
    ["affluent", "/ˈæfluənt/", "/ˈæfluənt/", "adj.", "富裕的（替换 wealthy / prosperous）", "Affluent neighborhoods often have denser tree canopies.", "富裕社区往往拥有更茂密的树冠覆盖。", "wealthy"],
    ["aggravate", "/ˈæɡrəveɪt/", "/ˈæɡrəveɪt/", "v.", "加重，恶化（替换 worsen）", "Traffic congestion aggravates summer urban heat.", "交通拥堵加剧了夏季城市热岛效应。", "worsen"],
    ["alleviate", "/əˈliːvieɪt/", "/əˈliːvieɪt/", "v.", "缓解（替换 ease / relieve）", "Community canteens alleviate cooking burdens for seniors.", "社区食堂缓解了老年人的做饭负担。", "ease / relieve"],
    ["ambiguous", "/æmˈbɪɡjuəs/", "/æmˈbɪɡjuəs/", "adj.", "模糊的（替换 vague / unclear）", "Avoid ambiguous expressions in formal exam essays.", "在正式考试作文中应避免含糊表达。", "vague / unclear"],
    ["ample", "/ˈæmpl/", "/ˈæmpl/", "adj.", "充足的（替换 sufficient / plenty）", "Students should leave ample time to review their drafts.", "考生应留出充足时间检查译稿。", "sufficient"],
    ["annual", "/ˈænjuəl/", "/ˈænjuəl/", "adj.", "每年的（替换 yearly）", "The town hosts the annual internet conference in autumn.", "该镇每年秋季举办互联网大会。", "yearly"],
    ["arise", "/əˈraɪz/", "/əˈraɪz/", "v.", "出现，产生（替换 occur / emerge）", "Unexpected technical issues may arise during field trials.", "实地试验期间可能出现意外技术问题。", "occur / emerge"],
    ["artificial", "/ˌɑːtɪˈfɪʃl/", "/ˌɑːrtɪˈfɪʃl/", "adj.", "人工的（替换 synthetic / man-made）", "Artificial wetlands also help purify urban rainwater.", "人工湿地也有助于净化城市雨水。", "man-made"],
    ["assert", "/əˈsɜːt/", "/əˈsɜːrt/", "v.", "断言，主张（替换 claim / state）", "Some critics assert that screen reading reduces depth.", "部分评论者主张屏幕阅读降低了理解深度。", "claim / argue"],
    ["authentic", "/ɔːˈθentɪk/", "/ɔːˈθentɪk/", "adj.", "真正的（替换 genuine / real）", "Museums preserve authentic records of maritime trade.", "博物馆保存着海上贸易的真实记录。", "genuine"],
    ["barrier", "/ˈbæriə(r)/", "/ˈbæriər/", "n.", "障碍，屏障（替换 obstacle / hurdle）", "Afforestation built a green barrier against desert winds.", "植树造林筑起了抵御风沙的绿色屏障。", "obstacle"],
    ["brief", "/briːf/", "/briːf/", "adj.", "简短的（替换 concise / short）", "Even a brief glance at email can disrupt deep work.", "哪怕瞥一眼邮件也会打断深度工作。", "concise / short"],
    ["capture", "/ˈkæptʃə(r)/", "/ˈkæptʃər/", "v.", "捕获（替换 trap / seize）", "Seagrass captures carbon dioxide through photosynthesis.", "海草通过光合作用捕获二氧化碳。", "trap / absorb"],
    ["chronic", "/ˈkrɒnɪk/", "/ˈkrɑːnɪk/", "adj.", "慢性的，长期的（替换 persistent）", "Chronic sleep loss hurts both mood and memory.", "长期睡眠不足既伤情绪又损记忆。", "long-term"],
    ["clarify", "/ˈklærəfaɪ/", "/ˈklærəfaɪ/", "v.", "阐明（替换 explain / clear up）", "The speaker paused to clarify a technical term.", "主讲人停顿下来阐明了一个专业术语。", "explain"],
    ["collapse", "/kəˈlæps/", "/kəˈlæps/", "v./n.", "崩塌，骤降（替换 fail / break down）", "Coral reefs may collapse if ocean warming continues.", "若海洋持续变暖，珊瑚礁可能崩溃。", "break down"],
    ["compensate", "/ˈkɒmpenseɪt/", "/ˈkɑːmpenseɪt/", "v.", "弥补，赔偿（替换 make up for）", "Mechanical cooling cannot fully compensate for poor design.", "机械制冷无法完全弥补规划设计的缺陷。", "make up for"],
    ["concise", "/kənˈsaɪs/", "/kənˈsaɪs/", "adj.", "简明的（替换 brief / succinct）", "Jotting down a concise plan frees working memory.", "记下简明计划能释放工作记忆。", "brief / crisp"],
    ["confront", "/kənˈfrʌnt/", "/kənˈfrʌnt/", "v.", "面对（替换 face / encounter）", "Coastal cities confront rising sea levels every decade.", "沿海城市每十年都面临海平面上升挑战。", "face"],
    ["consent", "/kənˈsent/", "/kənˈsent/", "n./v.", "同意（替换 agreement / permit）", "Apps must obtain user consent before collecting data.", "应用程序在收集数据前必须获得用户同意。", "agreement"],
    ["contend", "/kənˈtend/", "/kənˈtend/", "v.", "主张，争辩（替换 argue / maintain）", "Researchers contend that handwriting aids deep recall.", "研究人员主张手写有助于深度记忆。", "argue / claim"],
    ["convert", "/kənˈvɜːt/", "/kənˈvɜːrt/", "v.", "转换（替换 transform / turn into）", "Solar cells convert daylight directly into electricity.", "太阳能电池将日光直接转化为电能。", "transform"],
    ["core", "/kɔː(r)/", "/kɔːr/", "n./adj.", "核心（替换 central / essential）", "Mastering core verbs speeds up sentence translation.", "掌握核心动词能加快句子翻译速度。", "central"],
    ["delicate", "/ˈdelɪkət/", "/ˈdelɪkət/", "adj.", "精致的；脆弱的（替换 exquisite / fragile）", "Song porcelain is prized for its delicate glaze.", "宋代瓷器以精致釉色备受珍视。", "exquisite"],
    ["depict", "/dɪˈpɪkt/", "/dɪˈpɪkt/", "v.", "描绘（替换 portray / describe）", "Ink paintings often depict misty mountains and rivers.", "水墨画常描绘烟雨朦胧的山水。", "portray"],
    ["deplete", "/dɪˈpliːt/", "/dɪˈpliːt/", "v.", "耗尽（替换 exhaust / drain）", "Excessive pumping can deplete underground water.", "过度开采可能耗尽地下水资源。", "exhaust"],
    ["detect", "/dɪˈtekt/", "/dɪˈtekt/", "v.", "察觉，检测（替换 spot / discover）", "Sensors detect rail cracks long before accidents happen.", "传感器能在事故前及早检测出铁轨裂纹。", "spot / identify"],
    ["deteriorate", "/dɪˈtɪəriəreɪt/", "/dɪˈtɪriəreɪt/", "v.", "恶化（替换 worsen / decline）", "Air quality can deteriorate rapidly in stagnant winter air.", "冬季静稳天气下空气质量可能迅速恶化。", "worsen"],
    ["disrupt", "/dɪsˈrʌpt/", "/dɪsˈrʌpt/", "v.", "打断，扰乱（替换 interrupt / disturb）", "Frequent pop-up messages disrupt focused reading.", "频繁弹窗消息会打断专注阅读。", "interrupt"],
    ["distinct", "/dɪˈstɪŋkt/", "/dɪˈstɪŋkt/", "adj.", "明显的，截然不同的（替换 clear / separate）", "Each turn in the corridor reveals a distinct garden view.", "回廊每次转折都呈现截然不同的园林景致。", "clear / separate"],
    ["dominate", "/ˈdɒmɪneɪt/", "/ˈdɑːmɪneɪt/", "v.", "主导（替换 control / prevail）", "Digital platforms now dominate how youth access news.", "数字平台如今主导着年轻人获取新闻的方式。", "control"],
    ["durable", "/ˈdjʊərəbl/", "/ˈdʊrəbl/", "adj.", "耐用的（替换 lasting / sturdy）", "Tempered glass makes solar bike paths durable.", "钢化玻璃使太阳能自行车道结实耐用。", "long-lasting"],
    ["embrace", "/ɪmˈbreɪs/", "/ɪmˈbreɪs/", "v.", "拥抱，接受（替换 adopt / welcome）", "Ancient towns embrace modern tech while keeping heritage.", "古镇在保留遗产的同时拥抱现代科技。", "adopt / accept"],
    ["endure", "/ɪnˈdjʊə(r)/", "/ɪnˈdʊr/", "v.", "忍受，持久（替换 withstand / last）", "Evergreen pines endure severe frost without shedding leaves.", "常青松树能抵御严霜而不落叶。", "withstand"],
    ["evident", "/ˈevɪdənt/", "/ˈevɪdənt/", "adj.", "明显的（替换 obvious / apparent）", "The benefits of green corridors are evident in summer.", "绿色廊道的降温效益在夏季十分明显。", "obvious"],
    ["foster", "/ˈfɒstə(r)/", "/ˈfɑːstər/", "v.", "培养，促进（替换 nurture / promote）", "Community book clubs foster a love of reading.", "社区读书会培养人们对阅读的热爱。", "promote / nurture"],
    ["immense", "/ɪˈmens/", "/ɪˈmens/", "adj.", "巨大的（替换 huge / enormous）", "Building the forest farm required immense perseverance.", "建设林场需要巨大的毅力。", "huge / vast"],
    ["impetus", "/ˈɪmpɪtəs/", "/ˈɪmpɪtəs/", "n.", "动力（替换 boost / momentum）", "High-speed rail gave fresh impetus to inland tourism.", "高铁为内陆旅游业注入了新动力。", "momentum"],
    ["incentive", "/ɪnˈsentɪv/", "/ɪnˈsentɪv/", "n.", "激励，动机（替换 motivation）", "Transit subsidies give commuters an incentive to ride buses.", "交通补贴激励通勤族乘坐公交。", "motivation"],
    ["modest", "/ˈmɒdɪst/", "/ˈmɑːdɪst/", "adj.", "谦虚的；适度的（替换 humble / moderate）", "Modest daily targets keep study habits sustainable.", "适度的每日微目标让学习习惯得以持续。", "moderate"],
    ["notable", "/ˈnəʊtəbl/", "/ˈnoʊtəbl/", "adj.", "显著的（替换 remarkable / notable）", "There was a notable drop in energy waste this year.", "今年能源浪费出现了显著下降。", "remarkable"],
    ["overlook", "/ˌəʊvəˈlʊk/", "/ˌoʊvərˈlʊk/", "v.", "忽视（替换 neglect / miss）", "Careless readers often overlook negative words in questions.", "粗心的考生常忽略题干中的否定词。", "neglect / miss"],
    ["plentiful", "/ˈplentɪfl/", "/ˈplentɪfl/", "adj.", "充足的（替换 abundant / ample）", "Clean solar power is plentiful across western plateaus.", "西部高原清洁太阳能资源十分充沛。", "abundant"],
    ["rebound", "/rɪˈbaʊnd/", "/rɪˈbaʊnd/", "v./n.", "回升，反弹（替换 recover / bounce back）", "Rare antelope populations staged a remarkable rebound.", "珍稀藏羚羊种群实现了显著回升。", "recover"],
    ["viable", "/ˈvaɪəbl/", "/ˈvaɪəbl/", "adj.", "可行的（替换 feasible / practical）", "Bamboo offers a viable substitute for single-use plastic.", "竹材为一次性塑料提供了可行替代方案。", "feasible"]
  ]);

  /* ==================== CET-4 03 / 四级听力场景高频词 (100 词) ==================== */
  var CET4_LS = inflateBook("CET-4", "listening_scene", [
    ["accommodation", "/əˌkɒməˈdeɪʃn/", "/əˌkɑːməˈdeɪʃn/", "n.", "住宿，膳宿", "Campus accommodation must be confirmed two weeks ahead.", "校内住宿须提前两周确认。", "校园/旅行"],
    ["admission", "/ədˈmɪʃn/", "/ədˈmɪʃn/", "n.", "入场费；录取", "Admission to the evening reading hall is completely free.", "夜间阅览厅完全免费入场。", "场馆/招生"],
    ["agenda", "/əˈdʒendə/", "/əˈdʒendə/", "n.", "议程，日程", "Cost reduction is item three on tomorrow's meeting agenda.", "降低成本是明天会议议程的第三项。", "职场会议"],
    ["anniversary", "/ˌænɪˈvɜːsəri/", "/ˌænɪˈvɜːrsəri/", "n.", "周年纪念日", "The museum hosts a porcelain show on its fiftieth anniversary.", "博物馆在五十周年馆庆举办瓷器特展。", "文化活动"],
    ["appointment", "/əˈpɔɪntmənt/", "/əˈpɔɪntmənt/", "n.", "预约，门诊", "Patients can reschedule a dental appointment on the app.", "患者可在应用上改约牙科门诊。", "医疗预约"],
    ["assignment", "/əˈsaɪnmənt/", "/əˈsaɪnmənt/", "n.", "作业，任务", "The professor extended the assignment deadline to Friday.", "教授把作业截止日期延到了周五。", "大学课堂"],
    ["baggage", "/ˈbæɡɪdʒ/", "/ˈbæɡɪdʒ/", "n.", "行李", "Passengers may carry one piece of cabin baggage onboard.", "乘客可随身携带一件客舱行李登机。", "机场出行"],
    ["bargain", "/ˈbɑːɡən/", "/ˈbɑːrɡən/", "n./v.", "便宜货；议价", "At half price, this second-hand bicycle is a real bargain.", "半价买下这辆二手自行车非常划算。", "日常消费"],
    ["boarding", "/ˈbɔːdɪŋ/", "/ˈbɔːrdɪŋ/", "n.", "登机，上船", "Boarding for Flight CA302 has moved to Gate Seventeen.", "CA302 航班登机口已变更至 17 号门。", "机场广播"],
    ["brochure", "/ˈbrəʊʃə(r)/", "/broʊˈʃʊr/", "n.", "宣传册，导览手册", "Pick up a free campus tour brochure at the visitor center.", "可在访客中心免费领取校园导览手册。", "咨询导览"],
    ["budget", "/ˈbʌdʒɪt/", "/ˈbʌdʒɪt/", "n./v.", "预算", "The student union kept festival expenses within budget.", "学生会将文化节开支控制在预算内。", "财务规划"],
    ["cafeteria", "/ˌkæfəˈtɪəriə/", "/ˌkæfəˈtɪriə/", "n.", "自助食堂", "The east cafeteria now offers low-salt meals for students.", "东区食堂现为学生提供低盐餐食。", "校园餐饮"],
    ["campaign", "/kæmˈpeɪn/", "/kæmˈpeɪn/", "n.", "宣传活动，运动", "The city launched a campaign encouraging green commuting.", "该市发起了一项鼓励绿色通勤的活动。", "新闻公共"],
    ["candidate", "/ˈkændɪdət/", "/ˈkændɪdət/", "n.", "候选人，应聘者", "Twelve candidates were shortlisted for the translation test.", "十二名应聘者入围了翻译测试。", "求职面试"],
    ["certificate", "/səˈtɪfɪkət/", "/sərˈtɪfɪkət/", "n.", "证书，证明", "Interns completing eighty hours receive an official certificate.", "完成八十小时实习可获官方证书。", "实习认证"],
    ["circulation", "/ˌsɜːkjəˈleɪʃn/", "/ˌsɜːrkjəˈleɪʃn/", "n.", "借阅流通；发行量", "Rare dictionaries at the circulation desk stay in the library.", "借阅台的珍本词典仅限馆内查阅。", "图书馆"],
    ["colleague", "/ˈkɒliːɡ/", "/ˈkɑːliːɡ/", "n.", "同事，同僚", "My colleague covered my shift during the morning seminar.", "我去参加上午研讨会时同事帮我代班。", "职场协作"],
    ["commute", "/kəˈmjuːt/", "/kəˈmjuːt/", "v./n.", "通勤，上下班往返", "The new subway line cut her daily commute in half.", "新地铁线让她的日常通勤时间减半。", "城市交通"],
    ["compensation", "/ˌkɒmpenˈseɪʃn/", "/ˌkɑːmpenˈseɪʃn/", "n.", "赔偿，补偿", "Airlines offer meal vouchers or compensation for long delays.", "航班长时间延误时航司提供餐券或赔偿。", "交通售后"],
    ["conference", "/ˈkɒnfərəns/", "/ˈkɑːnfərəns/", "n.", "会议，学术研讨会", "Five hundred delegates attended the annual climate conference.", "五百名代表参加了年度气候会议。", "学术会议"],
    ["deadline", "/ˈdedlaɪn/", "/ˈdedlaɪn/", "n.", "截止日期", "Applications submitted past the deadline will not be reviewed.", "逾期提交的申请将不予审阅。", "学业申请"],
    ["delay", "/dɪˈleɪ/", "/dɪˈleɪ/", "v./n.", "延误，推迟", "Dense morning fog caused a forty-minute bus delay.", "清晨浓雾导致公交延误了四十分钟。", "交通出行"],
    ["department", "/dɪˈpɑːtmənt/", "/dɪˈpɑːrtmənt/", "n.", "系，部门，科室", "You need history department approval to switch electives.", "换选修课需获得历史系批准。", "院系机构"],
    ["deposit", "/dɪˈpɒzɪt/", "/dɪˈpɑːzɪt/", "n./v.", "押金；存款", "Tenants pay one month's rent as a refundable deposit.", "租客须付一个月房租作为可退押金。", "租房金融"],
    ["destination", "/ˌdestɪˈneɪʃn/", "/ˌdestɪˈneɪʃn/", "n.", "目的地", "Riverside towns are popular weekend destinations for families.", "水乡小镇是热门的家庭周末出游地。", "旅游出行"],
    ["discount", "/ˈdɪskaʊnt/", "/ˈdɪskaʊnt/", "n./v.", "折扣；打折", "Full-time students enjoy a thirty percent ticket discount.", "全日制学生购票可享七折优惠。", "票务消费"],
    ["dormitory", "/ˈdɔːmətri/", "/ˈdɔːrmətɔːri/", "n.", "学生宿舍", "Hot water in the north dormitory resumes at five p.m.", "北区宿舍热水供应下午五点恢复。", "校园住宿"],
    ["emergency", "/ɪˈmɜːdʒənsi/", "/ɪˈmɜːrdʒənsi/", "n.", "紧急情况，急诊", "The vault serves as an emergency backup for global crops.", "种子库充当全球农作物的应急备份。", "应急新闻"],
    ["enrollment", "/ɪnˈrəʊlmənt/", "/ɪnˈroʊlmənt/", "n.", "注册人数，选课人数", "Enrollment in the AI elective doubled this semester.", "本学期人工智能选修课人数翻番。", "高校选课"],
    ["exhibition", "/ˌeksɪˈbɪʃn/", "/ˌeksɪˈbɪʃn/", "n.", "展览会", "Audio guides are provided at the ceramic exhibition gate.", "陶瓷展入口处提供语音导览器。", "文博场馆"],
    ["extension", "/ɪkˈstenʃn/", "/ɪkˈstenʃn/", "n.", "延期；分机号；扩建", "Dial extension 408 to reach the chemistry lab technician.", "请拨分机号 408 联系化学实验室技术员。", "办公电话"],
    ["facility", "/fəˈsɪləti/", "/fəˈsɪləti/", "n.", "设施，场所", "Campus sports facilities stay open during summer break.", "暑假期间校园体育设施照常开放。", "公共设施"],
    ["faculty", "/ˈfæklti/", "/ˈfæklti/", "n.", "全体教员；院系", "Both faculty and students may book the seminar room.", "教职员工与学生均可预约该研讨室。", "大学校园"],
    ["fare", "/feə(r)/", "/fer/", "n.", "车费，票价", "Bus fares drop automatically when transferring within an hour.", "一小时内换乘公交票价自动减免。", "公共交通"],
    ["fee", "/fiː/", "/fiː/", "n.", "费用，会费", "No membership fee is charged for late-night library desks.", "预约夜间图书馆书桌不收会员费。", "会员缴费"],
    ["inspection", "/ɪnˈspekʃn/", "/ɪnˈspekʃn/", "n.", "检查，安检", "Routine track inspections are performed every night.", "铁轨每晚都会进行例行安全检修。", "工程安检"],
    ["insurance", "/ɪnˈʃʊərəns/", "/ɪnˈʃʊrəns/", "n.", "保险", "Medical insurance covers eighty percent of clinic fees.", "医保可报销八成的门诊费用。", "医疗保障"],
    ["internship", "/ˈɪntɜːnʃɪp/", "/ˈɪntɜːrnʃɪp/", "n.", "实习岗位", "She applied for a summer curatorial internship.", "她申请了暑期策展实习岗位。", "实习求职"],
    ["kiosk", "/ˈkiːɒsk/", "/ˈkiːɑːsk/", "n.", "自助终端机；报亭", "Readers return books at the 24-hour self-service kiosk.", "读者可在 24 小时自助终端机还书。", "自助服务"],
    ["laboratory", "/ləˈbɒrətri/", "/ˈlæbrətɔːri/", "n.", "实验室", "Safety goggles must be worn inside the laboratory.", "实验室内必须全程佩戴护目镜。", "科研实验"],
    ["lecture", "/ˈlektʃə(r)/", "/ˈlektʃər/", "n./v.", "讲座，讲课", "Today's lecture examines multitasking and memory.", "今天的讲座探讨多任务处理与记忆。", "学术讲座"],
    ["maintenance", "/ˈmeɪntənəns/", "/ˈmeɪntənəns/", "n.", "维护，保养", "The pool closes Monday morning for filter maintenance.", "游泳馆周一上午闭馆维护过滤系统。", "设施维护"],
    ["orientation", "/ˌɔːriənˈteɪʃn/", "/ˌɔːriənˈteɪʃn/", "n.", "迎新培训，岗前引导", "Admitted interns will attend Friday's orientation.", "录取实习生将参加周五岗前培训。", "新生入职"],
    ["passenger", "/ˈpæsɪndʒə(r)/", "/ˈpæsɪndʒər/", "n.", "乘客，旅客", "Stranded passengers received hot meals at the station.", "滞留旅客在车站领到了热餐。", "铁路航空"],
    ["pilot", "/ˈpaɪlət/", "/ˈpaɪlət/", "adj./n.", "试点的；飞行员", "The midnight library began as a three-month pilot program.", "午夜图书馆最初是三个月的试点计划。", "新闻试点"],
    ["prescription", "/prɪˈskrɪpʃn/", "/prɪˈskrɪpʃn/", "n.", "处方，药方", "Antibiotics require a doctor's written prescription.", "购买抗生素须凭医生处方。", "医院就医"],
    ["receipt", "/rɪˈsiːt/", "/rɪˈsiːt/", "n.", "收据，小票", "Keep your original receipt to exchange the item.", "请保留原始小票以便退换货。", "购物退换"],
    ["refund", "/ˈriːfʌnd/", "/ˈriːfʌnd/", "n./v.", "退款，退还", "Concertgoers can claim a full refund online.", "观众可在线申请全额退款。", "票务售后"],
    ["reservation", "/ˌrezəˈveɪʃn/", "/ˌrezərˈveɪʃn/", "n.", "预约，预订", "Desk reservations must be made two hours in advance.", "书桌预约须提前两小时完成。", "预订服务"],
    ["schedule", "/ˈʃedjuːl/", "/ˈskedʒuːl/", "n./v.", "时刻表，日程", "The train arrived right on schedule despite strong winds.", "尽管大风呼啸，列车仍准点抵达。", "日程交通"],
    ["seminar", "/ˈsemɪnɑː(r)/", "/ˈsemɪnɑːr/", "n.", "研讨会，讨论课", "Graduate students share progress at the weekly seminar.", "研究生在每周研讨课上汇报进展。", "高校研讨"],
    ["tuition", "/tjuˈɪʃn/", "/tuˈɪʃn/", "n.", "学费", "Scholarships help students cover their annual tuition.", "奖学金帮助学生支付年度学费。", "大学助学"],
    ["allowance", "/əˈlaʊəns/", "/əˈlaʊəns/", "n.", "津贴，补贴", "Interns receive a daily meal and transit allowance.", "实习生享有每日餐补和交通补贴。", "职场福利"],
    ["applicant", "/ˈæplɪkənt/", "/ˈæplɪkənt/", "n.", "申请人", "Each applicant must attach an updated resume.", "每位申请人须附上最新简历。", "求职申请"],
    ["auditorium", "/ˌɔːdɪˈtɔːriəm/", "/ˌɔːdɪˈtɔːriəm/", "n.", "礼堂，大报告厅", "The graduation ceremony moves to the main auditorium.", "毕业典礼改在主礼堂举行。", "校园场馆"],
    ["available", "/əˈveɪləbl/", "/əˈveɪləbl/", "adj.", "可用的，有空位的", "Are there any window seats still available on this train?", "这趟列车还有靠窗座位吗？", "订票咨询"],
    ["battery", "/ˈbætri/", "/ˈbætəri/", "n.", "电池", "Solar charging stations top up e-bike batteries quickly.", "太阳能充电站可快速为电瓶车充电。", "出行设备"],
    ["bookmark", "/ˈbʊkmɑːk/", "/ˈbʊkmɑːrk/", "n./v.", "书签；收藏", "Students can bookmark digital readings for review.", "学生可收藏电子阅读材料以便复习。", "学习工具"],
    ["campus", "/ˈkæmpəs/", "/ˈkæmpəs/", "n.", "校园", "Shuttle buses link the north and south campus every ten minutes.", "校车每十分钟往返南北校区。", "大学校园"],
    ["cancel", "/ˈkænsl/", "/ˈkænsl/", "v.", "取消", "Please cancel your desk booking if plans change.", "如行程有变请及时取消书桌预约。", "预约管理"],
    ["catalog", "/ˈkætəlɒɡ/", "/ˈkætəlɔːɡ/", "n.", "目录，书目", "Search the online library catalog by author or title.", "可按作者或书名检索在线馆藏书目。", "图书馆"],
    ["charity", "/ˈtʃærəti/", "/ˈtʃærəti/", "n.", "慈善机构，公益", "Proceeds from the book fair go to a rural charity.", "书展收益将捐给乡村公益机构。", "社会新闻"],
    ["clinic", "/ˈklɪnɪk/", "/ˈklɪnɪk/", "n.", "诊所，校医院", "The campus clinic offers free flu shots in November.", "校医院十一月提供免费流感疫苗接种。", "医疗健康"],
    ["complaint", "/kəmˈpleɪnt/", "/kəmˈpleɪnt/", "n.", "投诉，抱怨", "Noise complaints dropped after quiet zones opened.", "静音区开放后噪音投诉明显减少。", "客服售后"],
    ["confirm", "/kənˈfɜːm/", "/kənˈfɜːrm/", "v.", "确认", "You will receive a text to confirm your parcel delivery.", "您将收到短信确认包裹投递。", "快递服务"],
    ["coupon", "/ˈkuːpɒn/", "/ˈkuːpɑːn/", "n.", "优惠券", "Use this digital coupon for twenty percent off textbooks.", "使用电子优惠券购教材享八折。", "消费折扣"],
    ["credit", "/ˈkredɪt/", "/ˈkredɪt/", "n.", "学分；信用", "This elective course counts for two graduation credits.", "这门选修课计两个毕业学分。", "选课学分"],
    ["curator", "/kjʊəˈreɪtə(r)/", "/ˈkjʊreɪtər/", "n.", "策展人，馆长", "The museum curator introduced newly restored celadon wares.", "博物馆策展人介绍了新修复的青瓷。", "文博场馆"],
    ["customs", "/ˈkʌstəmz/", "/ˈkʌstəmz/", "n.", "海关", "Declare all plant seeds when passing through customs.", "过海关时须申报所有植物种子。", "出境海关"],
    ["deliver", "/dɪˈlɪvə(r)/", "/dɪˈlɪvər/", "v.", "投递；发表演讲", "Community canteens deliver hot lunches to senior homes.", "社区食堂为独居老人上门送热午餐。", "生活服务"],
    ["departure", "/dɪˈpɑːtʃə(r)/", "/dɪˈpɑːrtʃər/", "n.", "出发，启程", "Check the departure board for platform updates.", "请查看出发屏了解站台变更信息。", "车站机场"],
    ["diet", "/ˈdaɪət/", "/ˈdaɪət/", "n.", "日常饮食", "A balanced diet supports steady daytime energy.", "均衡饮食有助于保持白天充沛精力。", "健康生活"],
    ["donate", "/dəʊˈneɪt/", "/ˈdoʊneɪt/", "v.", "捐赠", "Graduating seniors donate reference books to freshmen.", "毕业生向新生捐赠参考书。", "校园公益"],
    ["elective", "/ɪˈlektɪv/", "/ɪˈlektɪv/", "n./adj.", "选修课", "Photography is the most popular elective this autumn.", "摄影是今年秋季最热门的选修课。", "高校选课"],
    ["elevator", "/ˈelɪveɪtə(r)/", "/ˈelɪveɪtər/", "n.", "电梯", "The west elevator is under routine inspection today.", "西侧电梯今日进行例行检修。", "楼宇物业"],
    ["entrance", "/ˈentrəns/", "/ˈentrəns/", "n.", "入口", "Meet me at the main library entrance at seven.", "七点在主图书馆入口处碰面。", "日常邀约"],
    ["equipment", "/ɪˈkwɪpmənt/", "/ɪˈkwɪpmənt/", "n.", "设备，器材", "Students may borrow recording equipment from the media lab.", "学生可从媒体实验室借用录音器材。", "校园实验"],
    ["exchange", "/ɪksˈtʃeɪndʒ/", "/ɪksˈtʃeɪndʒ/", "v./n.", "交换，退换；交流生", "She spent a spring semester as an exchange student.", "她春季学期做了一学期交换生。", "国际交流"],
    ["expire", "/ɪkˈspaɪə(r)/", "/ɪkˈspaɪər/", "v.", "到期，失效", "Library cards expire automatically upon graduation.", "借阅证在毕业后自动失效。", "证件管理"],
    ["express", "/ɪkˈspres/", "/ɪkˈspres/", "adj./n.", "特快的；快递", "Take the airport express train to avoid rush-hour traffic.", "乘坐机场快线可避开高峰拥堵。", "交通出行"],
    ["forecast", "/ˈfɔːkɑːst/", "/ˈfɔːrkæst/", "n./v.", "天气预报；预测", "The weather forecast warns of freezing rain overnight.", "天气预报预警夜间有冻雨。", "新闻气象"],
    ["freshman", "/ˈfreʃmən/", "/ˈfreʃmən/", "n.", "大一新生", "Every freshman attends a library orientation workshop.", "每位大一新生都需参加图书馆迎新课。", "大学新生"],
    ["gallery", "/ˈɡæləri/", "/ˈɡæləri/", "n.", "画廊，展厅", "The north gallery showcases contemporary ink paintings.", "北展厅展出当代水墨画作。", "艺术展馆"],
    ["graduate", "/ˈɡrædʒuət/", "/ˈɡrædʒuət/", "n./v.", "毕业生；毕业", "Over eighty percent of graduates found jobs before June.", "逾八成毕业生在六月前落实了工作。", "高校就业"],
    ["gymnasium", "/dʒɪmˈneɪziəm/", "/dʒɪmˈneɪziəm/", "n.", "体育馆", "Badminton courts in the gymnasium require online booking.", "体育馆羽毛球场需在线预约。", "校园体育"],
    ["interview", "/ˈɪntəvjuː/", "/ˈɪntərvjuː/", "n./v.", "面试；采访", "Soundproof library booths help students take online interviews.", "图书馆静音舱方便学生参加线上面试。", "求职面试"],
    ["itinerary", "/aɪˈtɪnərəri/", "/aɪˈtɪnəreri/", "n.", "行程单", "The travel agent emailed our updated train itinerary.", "旅行社发来了更新后的列车行程单。", "差旅出行"],
    ["journal", "/ˈdʒɜːnl/", "/ˈdʒɜːrnl/", "n.", "学术期刊；日志", "Students can download journal articles on campus Wi-Fi.", "学生可在校园网免费下载期刊论文。", "学术研究"],
    ["laundry", "/ˈlɔːndri/", "/ˈlɔːndri/", "n.", "洗衣房，待洗衣物", "The dormitory laundry room accepts mobile QR payment.", "宿舍洗衣房支持手机扫码支付。", "宿舍生活"],
    ["luggage", "/ˈlʌɡɪdʒ/", "/ˈlʌɡɪdʒ/", "n.", "行李", "Free luggage lockers are available near the museum lobby.", "博物馆大厅旁提供免费行李寄存柜。", "出行寄存"],
    ["manual", "/ˈmænjuəl/", "/ˈmænjuəl/", "n./adj.", "说明书，手册；手动的", "Read the safety manual before operating lab devices.", "操作实验设备前请阅读安全手册。", "使用说明"],
    ["membership", "/ˈmembəʃɪp/", "/ˈmembərʃɪp/", "n.", "会员资格", "Students enjoy discounted gym membership all year.", "学生全年享受健身房会员折扣。", "健身会籍"],
    ["menu", "/ˈmenjuː/", "/ˈmenjuː/", "n.", "菜单", "The senior canteen updates its nutritious menu weekly.", "长者食堂每周更新营养菜单。", "餐饮服务"],
    ["nutrition", "/njuˈtrɪʃn/", "/nuˈtrɪʃn/", "n.", "营养", "Campus dietitians post nutrition labels beside each dish.", "校园营养师在每道菜旁标注营养标签。", "健康餐饮"],
    ["overdue", "/ˌəʊvəˈdjuː/", "/ˌoʊvərˈduː/", "adj.", "逾期的，过期的", "You can renew library books online before they become overdue.", "图书逾期前可在线续借。", "图书馆"],
    ["package", "/ˈpækɪdʒ/", "/ˈpækɪdʒ/", "n.", "包裹；套餐", "Smart lockers notify students when a package arrives.", "包裹到达时智能快递柜会通知学生。", "快递服务"],
    ["platform", "/ˈplætfɔːm/", "/ˈplætfɔːrm/", "n.", "站台；平台", "The Beijing express departs from Platform Six in five minutes.", "开往北京的快车五分钟后从 6 号站台发车。", "铁路车站"],
    ["register", "/ˈredʒɪstə(r)/", "/ˈredʒɪstər/", "v.", "注册，报名", "Students must register for elective courses before Friday.", "学生须在周五前完成选修课报名。", "选课报名"],
    ["subsidy", "/ˈsʌbsɪdi/", "/ˈsʌbsɪdi/", "n.", "补贴，津贴", "Summer interns receive both meal cards and transit subsidies.", "暑期实习生享有餐卡与交通补贴。", "实习福利"],
    ["workshop", "/ˈwɜːkʃɒp/", "/ˈwɜːrkʃɑːp/", "n.", "工作坊，研讨班", "The volunteer workshop repairs campus bicycles for free.", "志愿者工作坊免费修理校园自行车。", "校园活动"]
  ]);

  /* ==================== CET-6 01 / 六级核心高频词 (100 词) ==================== */
  var CET6_CORE = inflateBook("CET-6", "core", [
    ["aesthetic", "/iːsˈθetɪk/", "/esˈθetɪk/", "adj./n.", "审美的，美学的；审美观", "Suzhou gardens embody the refined aesthetic principles of Eastern art.", "苏州园林体现了东方艺术精妙的审美原则。", "aesthetic ideal"],
    ["alleviate", "/əˈliːvieɪt/", "/əˈliːvieɪt/", "v.", "缓和，减轻", "Ventilation corridors help alleviate severe summer heat islands.", "通风廊道有助于缓解严重的夏季热岛效应。", "alleviate stress"],
    ["ambivalent", "/æmˈbɪvələnt/", "/æmˈbɪvələnt/", "adj.", "矛盾心理的，摇摆不定的", "Workers feel ambivalent about artificial intelligence automating routine tasks.", "员工对人工智能自动化日常工作怀有矛盾心理。", "feel ambivalent"],
    ["analogous", "/əˈnæləɡəs/", "/əˈnæləɡəs/", "adj.", "类似的，可比拟的", "Attention residue is analogous to background apps draining a phone battery.", "注意力残留类似于后台应用持续消耗手机电量。", "analogous to"],
    ["anomaly", "/əˈnɒməli/", "/əˈnɑːməli/", "n.", "异常现象，反常", "Climate scientists investigated the sudden winter temperature anomaly.", "气候科学家调查了这一突发的冬季气温异常现象。", "climate anomaly"],
    ["arbitrary", "/ˈɑːbɪtrəri/", "/ˈɑːrbɪtreri/", "adj.", "任意的，武断的", "Algorithmic grading must avoid arbitrary penalties on creative phrasing.", "算法评分必须避免对创意表达施加武断扣分。", "arbitrary decision"],
    ["articulate", "/ɑːˈtɪkjuleɪt/", "/ɑːrˈtɪkjuleɪt/", "v./adj.", "清晰表达；口齿清晰的", "Young scholars should learn to articulate complex arguments concisely.", "青年学者应学会简明清晰地阐述复杂论点。", "articulate ideas"],
    ["aspiration", "/ˌæspəˈreɪʃn/", "/ˌæspəˈreɪʃn/", "n.", "抱负，志向，渴望", "Public libraries nurture the intellectual aspirations of rural youth.", "公共图书馆滋养着乡村青年的求知志向。", "career aspiration"],
    ["assimilate", "/əˈsɪməleɪt/", "/əˈsɪməleɪt/", "v.", "吸收，同化，消化理解", "Students need quiet reflection to assimilate dense academic lectures.", "学生需要静心反思以消化高密度学术讲座。", "assimilate knowledge"],
    ["augment", "/ɔːɡˈment/", "/ɔːɡˈment/", "v.", "增强，扩大，补充", "Digital archives augment traditional museums rather than replacing them.", "数字档案馆补充增强而非取代传统博物馆。", "augment capacity"],
    ["autonomous", "/ɔːˈtɒnəməs/", "/ɔːˈtɑːnəməs/", "adj.", "自主的，自治的", "Autonomous drones now patrol remote plateau nature reserves.", "自主无人机如今在偏远高原自然保护区巡护。", "autonomous system"],
    ["biodiversity", "/ˌbaɪəʊdaɪˈvɜːsəti/", "/ˌbaɪoʊdaɪˈvɜːrsəti/", "n.", "生物多样性", "Sanjiangyuan National Park safeguards fragile alpine biodiversity.", "三江源国家公园守护着脆弱的高寒生物多样性。", "protect biodiversity"],
    ["catalyst", "/ˈkætəlɪst/", "/ˈkætəlɪst/", "n.", "催化剂，促进因素", "High-speed rail acted as a catalyst for inland urban integration.", "高铁成为内陆城市一体化的催化剂。", "serve as a catalyst"],
    ["coherent", "/kəʊˈhɪərənt/", "/koʊˈhɪrənt/", "adj.", "连贯的，条理清晰的", "High-scoring CET-6 translations maintain coherent logical flow.", "高分六级译文始终保持连贯的逻辑脉络。", "coherent argument"],
    ["coincide", "/ˌkəʊɪnˈsaɪd/", "/ˌkoʊɪnˈsaɪd/", "v.", "同时发生；相一致", "Peak summer electricity demand coincides with midday heatwaves.", "夏季用电高峰与午间热浪恰好重合。", "coincide with"],
    ["collaborate", "/kəˈlæbəreɪt/", "/kəˈlæbəreɪt/", "v.", "合作，协作", "Architects and meteorologists collaborate to design breezy cities.", "建筑师与气象学家合作设计通风宜居城市。", "collaborate on"],
    ["commemorate", "/kəˈmeməreɪt/", "/kəˈmeməreɪt/", "v.", "纪念，缅怀", "The exhibition commemorates six centuries of maritime ceramic trade.", "该展览纪念六个世纪的海上陶瓷贸易。", "commemorate history"],
    ["compatible", "/kəmˈpætəbl/", "/kəmˈpætəbl/", "adj.", "兼容的，和谐共存的", "Economic modernization is fully compatible with ecological restoration.", "经济现代化与生态修复完全可以和谐共存。", "compatible with"],
    ["compile", "/kəmˈpaɪl/", "/kəmˈpaɪl/", "v.", "汇编，编纂", "Scholars spent a decade compiling an encyclopedia of ancient kilns.", "学者们耗费十年编纂了一部古窑百科全书。", "compile data"],
    ["complement", "/ˈkɒmplɪment/", "/ˈkɑːmplɪment/", "v./n.", "补充，相辅相成", "Permeable pavements complement wind corridors in cooling cities.", "透水路面与通风廊道在城市降温中相辅相成。", "complement each other"],
    ["comply", "/kəmˈplaɪ/", "/kəmˈplaɪ/", "v.", "遵守，服从", "Industrial plants must comply with strict emission standards.", "工业企业必须遵守严格的排放标准。", "comply with"],
    ["conceive", "/kənˈsiːv/", "/kənˈsiːv/", "v.", "构想，设想", "Ancient garden masters conceived courtyards as three-dimensional poems.", "古代造园大师将庭院构想为立体诗画。", "conceive a plan"],
    ["conducive", "/kənˈdjuːsɪv/", "/kənˈduːsɪv/", "adj.", "有助于……的", "A calm winter interface is conducive to sustained deep study.", "清冷克制的界面有助于维持持续的深度专注。", "conducive to"],
    ["consolidate", "/kənˈsɒlɪdeɪt/", "/kənˈsɑːlɪdeɪt/", "v.", "巩固，整合", "Spaced repetition helps learners consolidate long-term vocabulary.", "间隔重复有助于学习者巩固长期词汇记忆。", "consolidate memory"],
    ["constraint", "/kənˈstreɪnt/", "/kənˈstreɪnt/", "n.", "限制，约束", "Designers turned tight urban space constraints into artistic charm.", "设计师将狭小城市空间的约束转化为艺术魅力。", "budget constraint"],
    ["contradict", "/ˌkɒntrəˈdɪkt/", "/ˌkɑːntrəˈdɪkt/", "v.", "与……矛盾，反驳", "New fossil evidence contradicts earlier assumptions about migration.", "新化石证据反驳了早先关于迁徙的假设。", "contradict findings"],
    ["controversial", "/ˌkɒntrəˈvɜːʃl/", "/ˌkɑːntrəˈvɜːrʃl/", "adj.", "有争议的", "Congestion pricing remained controversial before transit improved.", "在公共交通改善前，拥堵收费一直颇具争议。", "controversial issue"],
    ["converge", "/kənˈvɜːdʒ/", "/kənˈvɜːrdʒ/", "v.", "汇聚，趋同", "Three great rivers converge in the cultural memory of the plateau.", "三条大河在高原文化记忆中交汇。", "converge on"],
    ["correlate", "/ˈkɒrəleɪt/", "/ˈkɔːrəleɪt/", "v.", "相关联", "Frequent task switching correlates strongly with higher mental fatigue.", "频繁切换任务与更高的精神疲劳高度相关。", "correlate with"],
    ["credibility", "/ˌkredəˈbɪləti/", "/ˌkredəˈbɪləti/", "n.", "可信度，公信力", "Transparent peer review safeguards the credibility of scientific journals.", "透明的同行评审维护着学术期刊的公信力。", "gain credibility"],
    ["culminate", "/ˈkʌlmɪneɪt/", "/ˈkʌlmɪneɪt/", "v.", "达到顶点，以……告终", "Years of afforestation culminated in a vast green ecological barrier.", "多年的植树造林最终筑成了一道辽阔绿色屏障。", "culminate in"],
    ["cumulative", "/ˈkjuːmjələtɪv/", "/ˈkjuːmjəleɪtɪv/", "adj.", "累积的，渐增的", "Small daily translation drills yield remarkable cumulative gains.", "每日微小的翻译精练能带来显著的累积提升。", "cumulative effect"],
    ["degrade", "/dɪˈɡreɪd/", "/dɪˈɡreɪd/", "v.", "退化，降级", "Overgrazing degraded once-lush grasslands into sandy plains.", "过度放牧使昔日水草丰美的草原退化为沙地。", "degrade soil"],
    ["deliberate", "/dɪˈlɪbərət/", "/dɪˈlɪbərət/", "adj.", "深思熟虑的；故意的", "Deliberate practice targets specific weak points rather than blind repetition.", "刻意练习直击薄弱环节而非盲目重复。", "deliberate practice"],
    ["demographic", "/ˌdeməˈɡræfɪk/", "/ˌdeməˈɡræfɪk/", "adj./n.", "人口统计的；人口结构", "Demographic shifts have spurred demand for senior-friendly communities.", "人口结构变化催生了适老化社区需求。", "demographic shift"],
    ["depreciate", "/dɪˈpriːʃieɪt/", "/dɪˈpriːʃieɪt/", "v.", "贬值，折旧", "Electronic gadgets depreciate far faster than timeless craftwork.", "电子产品折旧速度远快于传世手工艺品。", "depreciate rapidly"],
    ["designate", "/ˈdezɪɡneɪt/", "/ˈdezɪɡneɪt/", "v.", "指定，划定", "UNESCO designated several Suzhou gardens as World Heritage sites.", "联合国教科文组织将多座苏州园林列为世界遗产。", "designate as"],
    ["deter", "/dɪˈtɜː(r)/", "/dɪˈtɜːr/", "v.", "威慑，阻止", "Strict penalties deter illegal wildlife poaching in reserves.", "严厉处罚有效震慑了保护区内的非法盗猎。", "deter violations"],
    ["deviate", "/ˈdiːvieɪt/", "/ˈdiːvieɪt/", "v.", "偏离，背离", "Translations should not deviate from the factual tone of the source.", "译文不应偏离原文客观平实的语体基调。", "deviate from"],
    ["dichotomy", "/daɪˈkɒtəmi/", "/daɪˈkɑːtəmi/", "n.", "二分法，对立", "Modern heritage protection avoids a rigid dichotomy of old versus new.", "现代遗产保护避免将新旧做僵硬二元对立。", "false dichotomy"],
    ["diffuse", "/dɪˈfjuːz/", "/dɪˈfjuːz/", "v./adj.", "扩散，漫射；分散的", "Overcast winter light diffuses softly across mineral paper.", "阴天冬日微光轻柔地漫射在矿物纸面上。", "diffuse light"],
    ["dilemma", "/dɪˈlemə/", "/dɪˈlemə/", "n.", "进退两难的困境", "Historic towns face a dilemma between tourism revenue and quiet living.", "古镇面临旅游收益与宁静居住之间的两难。", "face a dilemma"],
    ["discrepancy", "/dɪˈskrepənsi/", "/dɪˈskrepənsi/", "n.", "差异，不一致", "Auditors investigated the discrepancy between forecast and actual output.", "审计人员调查了预测产出与实际产出间的差异。", "minor discrepancy"],
    ["disseminate", "/dɪˈsemɪneɪt/", "/dɪˈsemɪneɪt/", "v.", "传播，散布", "Silk Road caravans helped disseminate papermaking and astronomy.", "丝绸之路商队助力传播了造纸术与天文学。", "disseminate culture"],
    ["divert", "/daɪˈvɜːt/", "/daɪˈvɜːrt/", "v.", "转移，分流", "Subway rings divert commuter cars away from historic city centers.", "地铁环线将通勤车辆分流出历史老城区。", "divert traffic"],
    ["ecological", "/ˌiːkəˈlɒdʒɪkl/", "/ˌiːkəˈlɑːdʒɪkl/", "adj.", "生态的，生态学的", "Ecological relocation gave degraded highland pastures time to heal.", "生态移民为退化的高原牧场赢得了休养生息的时间。", "ecological security"],
    ["elicit", "/ɪˈlɪsɪt/", "/ɪˈlɪsɪt/", "v.", "引出，诱发", "Open-ended questions elicit deeper discussion in academic seminars.", "开放式提问在学术研讨会上能引出更深讨论。", "elicit responses"],
    ["embody", "/ɪmˈbɒdi/", "/ɪmˈbɑːdi/", "v.", "体现，具体表现", "Mortise-and-tenon architecture embodies structural wisdom.", "榫卯建筑体现了精妙的结构智慧。", "embody philosophy"],
    ["empirical", "/ɪmˈpɪrɪkl/", "/ɪmˈpɪrɪkl/", "adj.", "实证的，经验的", "Empirical studies confirm that handwriting strengthens conceptual recall.", "实证研究证实手写能够强化概念记忆。", "empirical evidence"],
    ["encompass", "/ɪnˈkʌmpəs/", "/ɪnˈkʌmpəs/", "v.", "涵盖，包含", "Traditional Chinese medicine encompasses herbal remedies and lifestyle.", "中医药涵盖草药方剂与日常起居养生。", "encompass all"],
    ["endorse", "/ɪnˈdɔːs/", "/ɪnˈdɔːrs/", "v.", "赞同，认可，背书", "Urban climate experts endorse permeable roads for coastal cities.", "城市气候专家赞同在沿海城市推广透水路面。", "widely endorse"],
    ["entail", "/ɪnˈteɪl/", "/ɪnˈteɪl/", "v.", "意味着，牵涉，需要", "Transitioning to clean grids entails massive storage upgrades.", "向清洁电网转型意味着大规模储能升级。", "entail effort"],
    ["equilibrium", "/ˌiːkwɪˈlɪbriəm/", "/ˌiːkwɪˈlɪbriəm/", "n.", "平衡，均衡状态", "Wetland flora maintains a delicate ecological equilibrium.", "湿地植物维系着微妙的生态平衡。", "dynamic equilibrium"],
    ["erode", "/ɪˈrəʊd/", "/ɪˈroʊd/", "v.", "侵蚀，削弱", "Fragmented short videos can gradually erode deep reading stamina.", "碎片化短视频可能逐渐侵蚀深度阅读耐力。", "erode trust"],
    ["escalate", "/ˈeskəleɪt/", "/ˈeskəleɪt/", "v.", "升级，加剧", "Unchecked urban sprawl escalated peak air-conditioning loads.", "无序城市扩张加剧了空调高峰负荷。", "escalate rapidly"],
    ["ethic", "/ˈeθɪk/", "/ˈeθɪk/", "n.", "伦理，道德准则", "AI ethics require clear accountability for automated decisions.", "人工智能伦理要求自动化决策具备明确责任归属。", "work ethic"],
    ["exemplify", "/ɪɡˈzemplɪfaɪ/", "/ɪɡˈzemplɪfaɪ/", "v.", "例证，典范体现", "Wuzhen exemplifies the fusion of ancient waterways and digital summits.", "乌镇典范性地体现了古水乡与数字峰会的融合。", "exemplify excellence"],
    ["explicit", "/ɪkˈsplɪsɪt/", "/ɪkˈsplɪsɪt/", "adj.", "明确的，直白的", "Exam rubrics give explicit weight to accuracy and fluency.", "考试评分标准明确赋予准确性与流畅度相应权重。", "explicit guideline"],
    ["exponential", "/ˌekspəˈnenʃl/", "/ˌekspəˈnenʃl/", "adj.", "指数级的，急剧增长的", "Satellite data volume has seen exponential growth in the last decade.", "过去十年卫星数据量呈现指数级增长。", "exponential growth"],
    ["extrapolate", "/ɪkˈstræpəleɪt/", "/ɪkˈstræpəleɪt/", "v.", "推断，外推", "Scientists caution against extrapolating global trends from one winter.", "科学家告诫不要仅凭单个冬季外推全球趋势。", "extrapolate trends"],
    ["fluctuate", "/ˈflʌktʃueɪt/", "/ˈflʌktʃueɪt/", "v.", "波动，起伏", "Solar output fluctuates with cloud cover, requiring battery buffers.", "太阳能发电随云层波动，因而需要电池储能缓冲。", "fluctuate widely"],
    ["formidable", "/ˈfɔːmɪdəbl/", "/ˈfɔːrmɪdəbl/", "adj.", "艰巨的，令人生畏的", "Restoring desertified highlands remained a formidable task.", "修复沙化高原曾是一项极其艰巨的任务。", "formidable challenge"],
    ["foster", "/ˈfɒstə(r)/", "/ˈfɑːstər/", "v.", "培育，促进", "Cross-disciplinary labs foster original scientific breakthroughs.", "跨学科实验室培育着原创科学突破。", "foster innovation"],
    ["hierarchy", "/ˈhaɪərɑːki/", "/ˈhaɪərɑːrki/", "n.", "等级制度，层级结构", "Clean typography establishes a clear visual hierarchy without clutter.", "克制的排印无需繁杂装饰即可建立清晰视觉层级。", "visual hierarchy"],
    ["homogeneous", "/ˌhɒməˈdʒiːniəs/", "/ˌhoʊməˈdʒiːniəs/", "adj.", "同质的，单一的", "Critics warn against turning unique old towns into homogeneous malls.", "批评者警告不要把特色古镇变成千篇一律的商场。", "homogeneous design"],
    ["hypothesis", "/haɪˈpɒθəsɪs/", "/haɪˈpɑːθəsɪs/", "n.", "假设，假说", "Controlled lab trials confirmed the attention-residue hypothesis.", "受控实验室试验验证了注意力残留假说。", "test a hypothesis"],
    ["ideology", "/ˌaɪdiˈɒlədʒi/", "/ˌaɪdiˈɑːlədʒi/", "n.", "思想体系，理念", "Classical gardens reflect the Confucian and Daoist aesthetic ideology.", "古典园林折射出儒道交融的审美理念。", "cultural ideology"],
    ["imminent", "/ˈɪmɪnənt/", "/ˈɪmɪnənt/", "adj.", "迫在眉睫的", "Early flood alerts warn residents of imminent river surges.", "早期洪水预警提醒居民河水暴涨迫在眉睫。", "imminent threat"],
    ["imperative", "/ɪmˈperətɪv/", "/ɪmˈperətɪv/", "adj./n.", "势在必行的；必要的事", "Protecting headwater wetlands is an ecological imperative.", "保护江河源头湿地是势在必行的生态要务。", "moral imperative"],
    ["implicit", "/ɪmˈplɪsɪt/", "/ɪmˈplɪsɪt/", "adj.", "含蓄的，隐含的", "CET-6 listening often tests implicit speaker attitudes rather than literal words.", "六级听力常考查说话人隐含态度而非字面原词。", "implicit meaning"],
    ["indigenous", "/ɪnˈdɪdʒənəs/", "/ɪnˈdɪdʒənəs/", "adj.", "本土的，固有的", "Indigenous highland shrubs survive harsh frost far better than imported trees.", "本土高原灌木比外来树种更能耐受严霜。", "indigenous species"],
    ["ingenuity", "/ˌɪndʒəˈnjuːəti/", "/ˌɪndʒəˈnjuːəti/", "n.", "独创性，巧思", "Ancient wooden bridges display extraordinary engineering ingenuity.", "古代木拱桥展现着非凡的工程巧思。", "human ingenuity"],
    ["inherent", "/ɪnˈherənt/", "/ɪnˈhɪrənt/", "adj.", "固有的，内在的", "Every renewable energy source carries inherent seasonal variability.", "每种可再生能源都具有固有的季节波动性。", "inherent risk"],
    ["inscribe", "/ɪnˈskraɪb/", "/ɪnˈskraɪb/", "v.", "铭刻；列入名录", "The Grand Canal was inscribed on the World Heritage List in 2014.", "大运河于 2014 年被列入世界遗产名录。", "be inscribed on"],
    ["integrity", "/ɪnˈteɡrəti/", "/ɪnˈteɡrəti/", "n.", "完整性；正直，诚信", "Waterproof walls preserve the structural integrity of the Arctic vault.", "防水墙体维护着北极种子库的结构完整性。", "structural integrity"],
    ["interdisciplinary", "/ˌɪntəˈdɪsəplənəri/", "/ˌɪntərˈdɪsəpləneri/", "adj.", "跨学科的", "Urban micro-climate research demands interdisciplinary collaboration.", "城市微气候研究需要跨学科协同合作。", "interdisciplinary field"],
    ["intricate", "/ˈɪntrɪkət/", "/ˈɪntrɪkət/", "adj.", "错综复杂的，精巧的", "Blue-and-white porcelain features intricate cobalt floral motifs.", "青花瓷饰有精巧繁复的钴蓝花卉纹样。", "intricate pattern"],
    ["intrinsic", "/ɪnˈtrɪnzɪk/", "/ɪnˈtrɪnzɪk/", "adj.", "内在的，本质的", "Intrinsic curiosity sustains lifelong learning far better than badges.", "内在好奇心比徽章激励更能维系终身学习。", "intrinsic value"],
    ["longevity", "/lɒnˈdʒevəti/", "/lɔːnˈdʒevəti/", "n.", "长寿，持久性", "Balanced diets and community ties contribute to human longevity.", "均衡饮食与社区联结有助于人类长寿。", "promote longevity"],
    ["luminous", "/ˈluːmɪnəs/", "/ˈluːmɪnəs/", "adj.", "清亮的，发光的", "Jingdezhen wares are celebrated for their luminous glaze.", "景德镇瓷器以清亮釉色享誉全球。", "luminous glaze"],
    ["manifest", "/ˈmænɪfest/", "/ˈmænɪfest/", "v./adj.", "显现，表明；明显的", "Cognitive overload often manifests as careless reading errors.", "认知过载常表现为粗心的阅读失误。", "manifest itself"],
    ["metropolis", "/məˈtrɒpəlɪs/", "/məˈtrɑːpəlɪs/", "n.", "大都市", "Summer nights in a dense metropolis stay several degrees warmer.", "人口稠密大都市的夏夜气温高出数度。", "modern metropolis"],
    ["nuance", "/ˈnjuːɑːns/", "/ˈnuːɑːns/", "n.", "细微差别", "Accurate translation captures the cultural nuance behind idioms.", "精准翻译能捕捉习语背后的文化细微差别。", "subtle nuance"],
    ["obsolete", "/ˌɒbsəˈliːt/", "/ˌɑːbsəˈliːt/", "adj.", "过时的，淘汰的", "Paper tickets became virtually obsolete after digital rail gates.", "电子铁路闸机普及后纸质车票几近淘汰。", "become obsolete"],
    ["paradigm", "/ˈpærədaɪm/", "/ˈpærədaɪm/", "n.", "范式，典范模式", "Ventilation corridors mark a paradigm shift in sustainable urban design.", "通风廊道标志着可持续城市设计的范式转变。", "paradigm shift"],
    ["paradox", "/ˈpærədɒks/", "/ˈpærədɑːks/", "n.", "悖论，看似矛盾的真理", "Multitasking creates the paradox of feeling busy while achieving less.", "多任务处理制造了看似忙碌却产出更低的悖论。", "modern paradox"],
    ["pervasive", "/pəˈveɪsɪv/", "/pərˈveɪsɪv/", "adj.", "无处不在的，普遍渗透的", "Instant messaging has become pervasive in contemporary offices.", "即时通讯已在当代职场无处不在。", "pervasive impact"],
    ["pinnacle", "/ˈpɪnəkl/", "/ˈpɪnəkl/", "n.", "巅峰，顶峰", "Classical Suzhou gardens represent the pinnacle of landscape design.", "苏州古典园林代表了中国造园艺术的巅峰。", "reach the pinnacle"],
    ["plausible", "/ˈplɔːzəbl/", "/ˈplɔːzəbl/", "adj.", "看似合理的，可信的", "Exam distractors sound plausible but contradict one key detail.", "考题干扰项听起来合理却与某个关键细节相悖。", "plausible claim"],
    ["pragmatic", "/præɡˈmætɪk/", "/præɡˈmætɪk/", "adj.", "务实的，实用的", "Pragmatic micro-goals help busy students study every day.", "务实的微目标帮助忙碌的学生坚持每日精练。", "pragmatic approach"],
    ["precedent", "/ˈpresɪdənt/", "/ˈpresɪdənt/", "n.", "先例，前例", "The midnight library pilot set an encouraging precedent for other cities.", "午夜图书馆试点为其他城市树立了可喜先例。", "set a precedent"],
    ["prevalent", "/ˈprevələnt/", "/ˈprevələnt/", "adj.", "普遍的，流行的", "Attention fragmentation is increasingly prevalent among digital natives.", "注意力碎片化在数字原住民中愈发普遍。", "widely prevalent"],
    ["profound", "/prəˈfaʊnd/", "/prəˈfaʊnd/", "adj.", "深远的，深刻的", "Maritime porcelain trade had a profound impact on European aesthetics.", "海上瓷器贸易对欧洲审美产生了深远影响。", "profound impact"],
    ["proliferate", "/prəˈlɪfəreɪt/", "/prəˈlɪfəreɪt/", "v.", "激增，迅速扩散", "Community senior canteens have proliferated across Chinese cities.", "社区长者食堂在中国各城市迅速普及。", "proliferate rapidly"],
    ["reconcile", "/ˈrekənsaɪl/", "/ˈrekənsaɪl/", "v.", "调和，使一致", "Planners strive to reconcile heritage conservation with modern transit.", "规划师努力调和遗产保护与现代交通之间的矛盾。", "reconcile differences"],
    ["resilience", "/rɪˈzɪliəns/", "/rɪˈzɪliəns/", "n.", "韧性，恢复力", "Ecological resilience enables wetlands to recover after droughts.", "生态韧性使湿地在干旱后得以恢复。", "build resilience"],
    ["scrutinize", "/ˈskruːtənaɪz/", "/ˈskruːtənaɪz/", "v.", "仔细审视，细查", "Reviewers scrutinize statistical methods before accepting papers.", "审稿人在录用论文前会仔细审视统计方法。", "scrutinize closely"],
    ["stagnant", "/ˈstæɡnənt/", "/ˈstæɡnənt/", "adj.", "停滞的，不流动的", "Stagnant downtown air traps vehicle heat well into the night.", "市中心不流动的空气将尾气热量滞留至深夜。", "stagnant air"],
    ["synergy", "/ˈsɪnədʒi/", "/ˈsɪnərdʒi/", "n.", "协同效应", "Green roofs and wind corridors create a cooling synergy.", "绿色屋顶与通风廊道形成降温协同效应。", "create synergy"],
    ["ubiquitous", "/juːˈbɪkwɪtəs/", "/juːˈbɪkwɪtəs/", "adj.", "无所不在的", "QR code payments have become ubiquitous from subways to markets.", "二维码支付从地铁到集市已无所不在。", "become ubiquitous"]
  ]);

  /* ==================== CET-6 02 / 六级阅读同义替换词 (100 词) ==================== */
  var CET6_SYN = inflateBook("CET-6", "reading_synonym", [
    ["abate", "/əˈbeɪt/", "/əˈbeɪt/", "v.", "减弱，缓和（替换 subside / diminish）", "Winter gusts began to abate shortly after midnight.", "冬夜狂风在午夜过后不久开始减弱。", "subside / ease"],
    ["aberration", "/ˌæbəˈreɪʃn/", "/ˌæbəˈreɪʃn/", "n.", "反常，偏差（替换 anomaly / deviation）", "Meteorologists debated whether the warm winter was a brief aberration.", "气象学家争论这个暖冬是否只是短暂反常。", "anomaly"],
    ["abstain", "/əbˈsteɪn/", "/əbˈsteɪn/", "v.", "戒除，克制（替换 refrain / avoid）", "Participants were asked to abstain from checking email for two hours.", "受试者被要求两小时内克制不查收邮件。", "refrain from"],
    ["acclaim", "/əˈkleɪm/", "/əˈkleɪm/", "v./n.", "称赞，赞誉（替换 praise / applaud）", "The restored timber pavilion won international architectural acclaim.", "修复后的木构凉亭赢得国际建筑界赞誉。", "praise / hail"],
    ["accrue", "/əˈkruː/", "/əˈkruː/", "v.", "累积，增长（替换 accumulate / gather）", "Cognitive benefits accrue steadily from daily bilingual reading.", "每日双语阅读带来的认知收益稳步累积。", "accumulate"],
    ["acute", "/əˈkjuːt/", "/əˈkjuːt/", "adj.", "敏锐的；严峻的（替换 severe / sharp）", "Arid western provinces face acute seasonal water shortages.", "干旱西部省份面临严峻的季节性缺水。", "severe / keen"],
    ["adhere", "/ədˈhɪə(r)/", "/ədˈhɪr/", "v.", "坚持，遵守（替换 stick to / comply）", "Craftsmen adhere strictly to traditional kiln firing temperatures.", "匠人严格恪守传统窑炉烧制温度。", "stick to"],
    ["adjunct", "/ˈædʒʌŋkt/", "/ˈædʒʌŋkt/", "n.", "附属物，辅助（替换 supplement）", "AI tools act as a helpful adjunct to independent human judgment.", "AI 工具是独立人工判断的有益辅助。", "supplement"],
    ["adversity", "/ədˈvɜːsəti/", "/ədˈvɜːrsəti/", "n.", "逆境，困境（替换 hardship / difficulty）", "Bamboo symbolizes quiet integrity and grace under adversity.", "竹子象征着逆境中的沉静气节与风度。", "hardship"],
    ["affinity", "/əˈfɪnəti/", "/əˈfɪnəti/", "n.", "亲和力，喜爱（替换 fondness / kinship）", "Young designers show a growing affinity for minimalist craftsmanship.", "青年设计师对极简手工艺表现出日益浓厚的喜爱。", "fondness"],
    ["allude", "/əˈluːd/", "/əˈluːd/", "v.", "暗指，间接提及（替换 refer to / imply）", "The lecturer alluded to earlier studies on working memory limits.", "讲师间接提到了早期关于工作记忆上限的研究。", "hint at"],
    ["amalgamate", "/əˈmælɡəmeɪt/", "/əˈmælɡəmeɪt/", "v.", "合并，融合（替换 merge / combine）", "The cultural center amalgamates a library, gallery, and archive.", "该文化中心融合了图书馆、美术馆与档案馆。", "merge / blend"],
    ["ameliorate", "/əˈmiːliəreɪt/", "/əˈmiːliəreɪt/", "v.", "改善，缓解（替换 improve / mitigate）", "Green transit subsidies ameliorate daily commuter expenses.", "绿色交通补贴减轻了日常通勤开支。", "improve / ease"],
    ["annihilate", "/əˈnaɪəleɪt/", "/əˈnaɪəleɪt/", "v.", "彻底消除（替换 eradicate / destroy）", "Invasive weeds can annihilate native wetland species if unchecked.", "若不加控制，入侵杂草可能彻底摧毁本土湿地物种。", "eradicate"],
    ["antithesis", "/ænˈtɪθəsɪs/", "/ænˈtɪθəsɪs/", "n.", "对立面（替换 opposite / contrast）", "Calm folio design is the antithesis of noisy pop-up dashboards.", "沉静刊物排印是喧嚣弹窗大屏的对立面。", "exact opposite"],
    ["apathy", "/ˈæpəθi/", "/ˈæpəθi/", "n.", "冷漠，漠不关心（替换 indifference）", "Public apathy toward water waste faded after severe droughts.", "经历严峻干旱后，公众对水资源浪费的冷漠消退了。", "indifference"],
    ["appraise", "/əˈpreɪz/", "/əˈpreɪz/", "v.", "评估，鉴定（替换 evaluate / assess）", "Specialists appraise ancient porcelain by glaze luster and clay.", "专家通过釉面光泽与胎质鉴定古瓷。", "assess / value"],
    ["arduous", "/ˈɑːdʒuəs/", "/ˈɑːrdʒuəs/", "adj.", "艰巨的，费力的（替换 strenuous / tough）", "Reforesting Saihanba was an arduous multi-generational mission.", "塞罕坝造林是一项跨越数代人的艰巨使命。", "strenuous"],
    ["ascend", "/əˈsend/", "/əˈsend/", "v.", "上升，攀登（替换 rise / climb）", "Clean energy share continues to ascend in national power grids.", "清洁能源在国家电网中的占比持续攀升。", "rise / climb"],
    ["attenuate", "/əˈtenjueɪt/", "/əˈtenjueɪt/", "v.", "衰减，减弱（替换 weaken / reduce）", "Coastal mangroves attenuate storm waves before they hit towns.", "近海红树林在风暴潮抵达城镇前将其削弱。", "weaken"],
    ["attrition", "/əˈtrɪʃn/", "/əˈtrɪʃn/", "n.", "消耗，损耗（替换 erosion / wear）", "Language attrition occurs quickly without regular active output.", "若缺乏持续主动输出，外语能力会迅速退化损耗。", "gradual loss"],
    ["auspicious", "/ɔːˈspɪʃəs/", "/ɔːˈspɪʃəs/", "adj.", "吉利的，前景看好的（替换 promising）", "High trial output marked an auspicious debut for solar bike paths.", "出色的试运行发电量标志着太阳能车道的良好开端。", "promising"],
    ["austere", "/ɒˈstɪə(r)/", "/ɔːˈstɪr/", "adj.", "朴素克制的，简峻的（替换 stark / spare）", "The austere winter palette keeps focus squarely on the text.", "朴素克制的冬日色盘让注意力牢牢聚焦在文本上。", "spare / restrained"],
    ["avert", "/əˈvɜːt/", "/əˈvɜːrt/", "v.", "避免，防止（替换 prevent / ward off）", "Early flood barriers helped avert catastrophic crop losses.", "提前修筑防洪堤帮助避免了灾难性农作物损失。", "prevent"],
    ["bolster", "/ˈbəʊlstə(r)/", "/ˈboʊlstər/", "v.", "加强，支撑（替换 reinforce / boost）", "Digital translation labs bolster bilingual talent training.", "数字翻译实验室强化了双语人才培养。", "reinforce"],
    ["brevity", "/ˈbrevəti/", "/ˈbrevəti/", "n.", "简洁，简短（替换 conciseness）", "Scientific abstracts prize precision and brevity above ornament.", "科学摘要看重精准与简洁胜过华丽辞藻。", "conciseness"],
    ["burgeon", "/ˈbɜːdʒən/", "/ˈbɜːrdʒən/", "v.", "迅速兴起（替换 flourish / boom）", "Nighttime study spaces have burgeoned near metro hubs.", "夜间自习空间在地铁枢纽周边迅速兴起。", "flourish / expand"],
    ["calibrate", "/ˈkælɪbreɪt/", "/ˈkælɪbreɪt/", "v.", "校准，精确调整（替换 fine-tune）", "Daily vocabulary scales calibrate review pace automatically.", "每日词汇刻度条自动校准复习节奏。", "fine-tune"],
    ["candor", "/ˈkændə(r)/", "/ˈkændər/", "n.", "坦率，直率（替换 frankness / honesty）", "Editorial red-pen notes point out grammar flaws with candor.", "编辑红笔批注坦率直指语法硬伤。", "frankness"],
    ["circumvent", "/ˌsɜːkəmˈvent/", "/ˌsɜːrkəmˈvent/", "v.", "绕过，规避（替换 bypass / avoid）", "Local server relays circumvent browser CORS blocks cleanly.", "本地服务转发干净地绕过了浏览器跨域拦截。", "bypass / evade"],
    ["clandestine", "/klænˈdestɪn/", "/klænˈdestɪn/", "adj.", "秘密的，隐蔽的（替换 covert / hidden）", "Unregulated data brokers operate in a clandestine market.", "不受监管的数据经纪商在隐蔽市场中运作。", "secret / covert"],
    ["coalesce", "/ˌkəʊəˈles/", "/ˌkoʊəˈles/", "v.", "联合，凝聚（替换 unite / merge）", "Diverse craft guilds coalesced around Jingdezhen's imperial kilns.", "各路工匠行会曾围绕景德镇御窑凝聚壮大。", "merge / unite"],
    ["cogent", "/ˈkəʊdʒənt/", "/ˈkoʊdʒənt/", "adj.", "有说服力的（替换 compelling / convincing）", "The author presented a cogent case for early urban airflow design.", "作者为城市早期通风规划提出了极具说服力的论据。", "convincing"],
    ["commensurate", "/kəˈmenʃərət/", "/kəˈmenʃərət/", "adj.", "相称的（替换 proportional / matching）", "Exam scores are generally commensurate with steady daily drills.", "考试成绩通常与稳定的日常精练投入成正比。", "proportional"],
    ["compelling", "/kəmˈpelɪŋ/", "/kəmˈpelɪŋ/", "adj.", "令人信服的（替换 persuasive / forceful）", "Laboratory quizzes provided compelling evidence for handwriting.", "实验室测验为手写笔记提供了令人信服的证据。", "persuasive"],
    ["concur", "/kənˈkɜː(r)/", "/kənˈkɜːr/", "v.", "同意，一致（替换 agree / coincide）", "Most hydrologists concur that wetland restoration reduces floods.", "多数水文学家一致认为湿地修复能减轻洪涝。", "agree"],
    ["conjecture", "/kənˈdʒektʃə(r)/", "/kənˈdʒektʃər/", "n./v.", "推测，猜想（替换 speculation / guess）", "Without empirical data, the claim remains mere conjecture.", "没有实证数据支撑，这一说法仅停留在推测层面。", "speculation"],
    ["conspicuous", "/kənˈspɪkjuəs/", "/kənˈspɪkjuəs/", "adj.", "显眼的，引人注目的（替换 prominent）", "High-speed rail has brought conspicuous gains to inland towns.", "高铁给内陆城镇带来了显而易见的发展收益。", "prominent"],
    ["contingent", "/kənˈtɪndʒənt/", "/kənˈtɪndʒənt/", "adj.", "取决于……的（替换 dependent on）", "Full admission is contingent upon passing the translation test.", "最终录取取决于是否通过实操翻译测试。", "dependent on"],
    ["corroborate", "/kəˈrɒbəreɪt/", "/kəˈrɑːbəreɪt/", "v.", "证实，佐证（替换 confirm / verify）", "Satellite imagery corroborated field reports of grassland recovery.", "卫星影像佐证了关于草原恢复的实地报告。", "confirm / verify"],
    ["curtail", "/kɜːˈteɪl/", "/kɜːrˈteɪl/", "v.", "削减，限制（替换 cut back / curb）", "Nighttime automated kiosks curtail library operating costs.", "夜间自助终端机削减了图书馆运营成本。", "cut back / limit"],
    ["daunting", "/ˈdɔːntɪŋ/", "/ˈdɔːntɪŋ/", "adj.", "令人生畏的（替换 intimidating / tough）", "Long academic passages seem less daunting after sentence drills.", "经过逐句精听后，长篇学术文章不再令人生畏。", "intimidating"],
    ["dearth", "/dɜːθ/", "/dɜːrθ/", "n.", "匮乏，短缺（替换 scarcity / shortage）", "A dearth of quiet study spaces prompted late-night library trials.", "安静自习空间的匮乏催生了夜间图书馆试点。", "shortage"],
    ["debilitate", "/dɪˈbɪlɪteɪt/", "/dɪˈbɪlɪteɪt/", "v.", "使虚弱，削弱（替换 weaken / drain）", "Chronic sleep deprivation can debilitate immune resilience.", "长期睡眠不足会削弱免疫恢复力。", "weaken"],
    ["decipher", "/dɪˈsaɪfə(r)/", "/dɪˈsaɪfər/", "v.", "破译，辨认（替换 decode / interpret）", "Historians deciphered kiln marks stamped under Song bowls.", "历史学家破译了宋代瓷碗底部的窑口款识。", "decode"],
    ["defunct", "/dɪˈfʌŋkt/", "/dɪˈfʌŋkt/", "adj.", "废弃的，不再使用的（替换 obsolete）", "Architects converted a defunct warehouse into a quiet bookshop.", "建筑师将一座废弃仓库改造成了安静书店。", "no longer used"],
    ["delineate", "/dɪˈlɪnieɪt/", "/dɪˈlɪnieɪt/", "v.", "勾勒，清晰界定（替换 outline / define）", "Hairline rules delineate workspace modules without heavy borders.", "极细网格线无需厚重边框即可清晰划分工作区。", "outline"],
    ["detrimental", "/ˌdetrɪˈmentl/", "/ˌdetrɪˈmentl/", "adj.", "有害的（替换 harmful / damaging）", "Constant inbox alerts are detrimental to analytical writing.", "持续的收件箱提醒对分析性写作十分有害。", "harmful"],
    ["disparate", "/ˈdɪspərət/", "/ˈdɪspərət/", "adj.", "迥然不同的（替换 diverse / distinct）", "The summit gathered scholars from disparate engineering fields.", "峰会汇聚了来自不同工程领域的学者。", "distinct"],
    ["dispel", "/dɪˈspel/", "/dɪˈspel/", "v.", "消除，打消（替换 eliminate / dismiss）", "Six-month trial data dispelled doubts about solar bike lanes.", "六个月的试运行数据打消了对太阳能车道的疑虑。", "dismiss"],
    ["divergent", "/daɪˈvɜːdʒənt/", "/daɪˈvɜːrdʒənt/", "adj.", "分歧的，不同的（替换 differing）", "Economists held divergent views on congestion toll rates.", "经济学家对拥堵费费率持不同意见。", "differing"],
    ["ebullient", "/ɪˈbʌliənt/", "/ɪˈbʌliənt/", "adj.", "热情洋溢的（替换 enthusiastic）", "Critics remained cautious despite ebullient early tech forecasts.", "尽管早期技术预测热情洋溢，评论者仍保持审慎。", "enthusiastic"],
    ["eclectic", "/ɪˈklektɪk/", "/ɪˈklektɪk/", "adj.", "兼收并蓄的（替换 varied / diverse）", "The coastal port developed an eclectic architectural heritage.", "这座沿海港口形成了兼收并蓄的建筑遗产。", "diverse"],
    ["efficacy", "/ˈefɪkəsi/", "/ˈefɪkəsi/", "n.", "功效，有效性（替换 effectiveness）", "Long-term quizzes tested the efficacy of spaced repetition.", "长期测验检验了间隔重复算法的记忆功效。", "effectiveness"],
    ["elusive", "/ɪˈluːsɪv/", "/ɪˈluːsɪv/", "adj.", "难以捉摸的（替换 hard to grasp）", "Snow leopards remain elusive even in protected mountain valleys.", "即便在受保护山谷中，雪豹依然行踪难觅。", "hard to find"],
    ["emulate", "/ˈemjuleɪt/", "/ˈemjuleɪt/", "v.", "效仿，仿效（替换 imitate / model after）", "Neighboring cities hope to emulate the midnight library program.", "周边城市希望效仿这一午夜图书馆计划。", "imitate"],
    ["engender", "/ɪnˈdʒendə(r)/", "/ɪnˈdʒendər/", "v.", "引发，产生（替换 generate / cause）", "Fair academic standards engender lasting trust among scholars.", "公正的学术标准在学者间催生持久信任。", "generate / cause"],
    ["ephemeral", "/ɪˈfemərəl/", "/ɪˈfemərəl/", "adj.", "短暂的，转瞬即逝的（替换 fleeting）", "Social media trends are ephemeral compared with classic texts.", "与经典文献相比，社交媒体热潮转瞬即逝。", "short-lived"],
    ["equivocal", "/ɪˈkwɪvəkl/", "/ɪˈkwɪvəkl/", "adj.", "模棱两可的（替换 ambiguous）", "Early survey results were too equivocal to justify policy shifts.", "早期调查结果过于模棱两可，不足以支撑政策转向。", "ambiguous"],
    ["eradicate", "/ɪˈrædɪkeɪt/", "/ɪˈrædɪkeɪt/", "v.", "根除，彻底消除（替换 eliminate）", "Automated filters aim to eradicate microplastics from runoff.", "自动过滤装置旨在彻底清除径流中的微塑料。", "wipe out"],
    ["exacerbate", "/ɪɡˈzæsəbeɪt/", "/ɪɡˈzæsərbeɪt/", "v.", "加剧，使恶化（替换 worsen / aggravate）", "Glass towers blocking wind exacerbate downtown heatwaves.", "阻挡风道的玻璃高楼加剧了市中心热浪。", "worsen"],
    ["exhaustive", "/ɪɡˈzɔːstɪv/", "/ɪɡˈzɔːstɪv/", "adj.", "详尽无遗的（替换 thorough / complete）", "The archive holds an exhaustive catalog of Ming trade ships.", "档案馆藏有一份详尽无遗的明代商船目录。", "thorough"],
    ["expedite", "/ˈekspədaɪt/", "/ˈekspədaɪt/", "v.", "加快，加速推进（替换 accelerate）", "Digital customs clearance expedites fresh agricultural exports.", "电子清关加速了生鲜农产品的出口流程。", "speed up"],
    ["extol", "/ɪkˈstəʊl/", "/ɪkˈstoʊl/", "v.", "赞颂，高度评价（替换 praise / hail）", "Classical poets extolled bamboo for staying green through frost.", "古代诗人赞颂竹子历经严霜依然苍翠。", "praise highly"],
    ["fastidious", "/fæˈstɪdiəs/", "/fæˈstɪdiəs/", "adj.", "一丝不苟的（替换 meticulous）", "Archivists are fastidious about humidity inside manuscript vaults.", "档案员对手稿库房的湿度控制一丝不苟。", "meticulous"],
    ["fortify", "/ˈfɔːtɪfaɪ/", "/ˈfɔːrtɪfaɪ/", "v.", "加固，强化（替换 reinforce / strengthen）", "Norwegian engineers fortified the Arctic vault against meltwater.", "挪威工程师加固北极种子库以抵御融水。", "strengthen"],
    ["frugal", "/ˈfruːɡl/", "/ˈfruːɡl/", "adj.", "节俭的，精简的（替换 economical）", "Self-service kiosks keep evening library operations frugal.", "自助终端机使夜间图书馆运营保持节俭高效。", "economical"],
    ["galvanize", "/ˈɡælvənaɪz/", "/ˈɡælvənaɪz/", "v.", "激励，促使行动（替换 spur / motivate）", "Summer flood alerts galvanized coastal towns to upgrade drains.", "夏季防汛预警促使沿海城镇升级排水系统。", "spur into action"],
    ["garner", "/ˈɡɑːnə(r)/", "/ˈɡɑːrnər/", "v.", "赢得，收集（替换 gather / earn）", "The ceramic showcase garnered praise from visiting curators.", "这场陶瓷展赢得了来访策展人的赞誉。", "earn / collect"],
    ["hamstring", "/ˈhæmstrɪŋ/", "/ˈhæmstrɪŋ/", "v.", "掣肘，削弱（替换 cripple / hinder）", "Outdated power grids can hamstring renewable energy expansion.", "老旧电网会掣肘可再生能源的扩张。", "hinder"],
    ["harbinger", "/ˈhɑːbɪndʒə(r)/", "/ˈhɑːrbɪndʒər/", "n.", "先兆，预兆（替换 forerunner / sign）", "Early spring thaws are a harbinger of shifting Arctic climates.", "早春解冻是北极气候转变的先兆。", "sign / omen"],
    ["impede", "/ɪmˈpiːd/", "/ɪmˈpiːd/", "v.", "妨碍，阻碍（替换 obstruct / hinder）", "Frequent notifications impede sustained analytical reasoning.", "频繁通知妨碍持续的分析推理。", "obstruct"],
    ["inadvertent", "/ˌɪnədˈvɜːtnt/", "/ˌɪnədˈvɜːrtnt/", "adj.", "无意的，疏忽的（替换 unintentional）", "The undo bar protects learners from inadvertent deletions.", "撤销提示条防止学习者因误触删除错题。", "accidental"],
    ["incessant", "/ɪnˈsesnt/", "/ɪnˈsesnt/", "adj.", "不断的，持续的（替换 ceaseless）", "Incessant inbox alerts fragment afternoon study blocks.", "接连不断的收件箱提醒割裂了下午的学习时段。", "nonstop"],
    ["incipient", "/ɪnˈsɪpiənt/", "/ɪnˈsɪpiənt/", "adj.", "初期的，刚兴起的（替换 emerging）", "Sensors detected incipient cracks along the concrete slab.", "传感器检测到混凝土板上的初期细微裂纹。", "emerging"],
    ["indubitable", "/ɪnˈdjuːbɪtəbl/", "/ɪnˈduːbɪtəbl/", "adj.", "不容置疑的（替换 undeniable）", "The ecological value of plateau wetlands is indubitable.", "高原湿地的生态价值不容置疑。", "undeniable"],
    ["insidious", "/ɪnˈsɪdiəs/", "/ɪnˈsɪdiəs/", "adj.", "潜移默化有害的（替换 subtle harm）", "Attention residue exerts an insidious drag on complex work.", "注意力残留对复杂工作施加着潜移默化的拖累。", "subtly harmful"],
    ["intrepid", "/ɪnˈtrepɪd/", "/ɪnˈtrepɪd/", "adj.", "无畏的，勇毅的（替换 fearless）", "Intrepid marine divers planted seagrass seeds along stormy coasts.", "无畏的海洋潜水员在风浪海岸播下海草种子。", "fearless"],
    ["juxtapose", "/ˌdʒʌkstəˈpəʊz/", "/ˌdʒʌkstəˈpoʊz/", "v.", "并置对比（替换 place side by side）", "The exhibition juxtaposes Song porcelain with modern glass.", "展览将宋代瓷器与当代玻璃艺术并置呈现。", "contrast"],
    ["laconic", "/ləˈkɒnɪk/", "/ləˈkɑːnɪk/", "adj.", "简洁凝练的（替换 terse / concise）", "Laconic editorial margin notes pinpoint errors instantly.", "凝练的编辑旁批瞬间直指语法错误。", "concise"],
    ["lucid", "/ˈluːsɪd/", "/ˈluːsɪd/", "adj.", "清晰易懂的（替换 clear / coherent）", "Her lucid translation preserved every logical transition.", "她清晰流畅的译文保留了每一处逻辑衔接。", "clear"],
    ["meticulous", "/məˈtɪkjələs/", "/məˈtɪkjələs/", "adj.", "一丝不苟的（替换 thorough / careful）", "Meticulous proofreading eliminates careless subject-verb slips.", "一丝不苟的校对能消除粗心的主谓一致失误。", "painstaking"],
    ["myriad", "/ˈmɪriəd/", "/ˈmɪriəd/", "adj./n.", "无数的（替换 countless / numerous）", "Seagrass beds shelter a myriad of juvenile marine species.", "海草床庇护着无数海洋幼鱼与生物。", "countless"],
    ["negligible", "/ˈneɡlɪdʒəbl/", "/ˈneɡlɪdʒəbl/", "adj.", "微不足道的（替换 trivial / minimal）", "Isolated trees had a negligible cooling effect on dense downtowns.", "孤立行道树对密集市中心的降温效果微乎其微。", "trivial"],
    ["ostensible", "/ɒˈstensəbl/", "/ɑːˈstensəbl/", "adj.", "表面上的（替换 apparent / seeming）", "Despite its ostensible simplicity, the passage hides subtle traps.", "尽管表面看似简单，这篇听力实则暗藏陷阱。", "seeming"],
    ["palpable", "/ˈpælpəbl/", "/ˈpælpəbl/", "adj.", "明显的，可感知的（替换 tangible）", "The cooling drop inside wind corridors is immediately palpable.", "通风廊道内的凉意立即可感。", "tangible"],
    ["panacea", "/ˌpænəˈsiːə/", "/ˌpænəˈsiːə/", "n.", "万能灵药（替换 cure-all）", "Technology is a helpful tool rather than a panacea for study.", "技术是有益工具，但并非学习的万能灵药。", "cure-all"],
    ["perennial", "/pəˈreniəl/", "/pəˈreniəl/", "adj.", "长期存在的；多年生的（替换 lasting）", "Balancing exam speed with accuracy is a perennial challenge.", "平衡答题速度与准确率是长期存在的挑战。", "enduring"],
    ["precipitate", "/prɪˈsɪpɪteɪt/", "/prɪˈsɪpɪteɪt/", "v.", "突然引发（替换 trigger / hasten）", "Unusually warm summers precipitated meltwater seepage in Norway.", "异常温暖的夏季引发了挪威隧道融水渗漏。", "trigger"],
    ["propensity", "/prəˈpensəti/", "/prəˈpensəti/", "n.", "倾向，习性（替换 tendency）", "Modern workers show a propensity to check alerts every few minutes.", "现代职场人倾向于每隔几分钟就查看提醒。", "tendency"],
    ["quell", "/kwel/", "/kwel/", "v.", "平息，消除（替换 calm / suppress）", "Transparent trial reports helped quell public safety worries.", "透明的试验报告平息了公众的安全担忧。", "calm / ease"],
    ["ramification", "/ˌræmɪfɪˈkeɪʃn/", "/ˌræmɪfɪˈkeɪʃn/", "n.", "深远后果（替换 consequence / impact）", "Melting permafrost carries global climatic ramifications.", "冻土融化带来深远的全球气候后果。", "consequence"],
    ["redress", "/rɪˈdres/", "/rɪˈdres/", "v./n.", "纠正，弥补（替换 rectify / remedy）", "Targeted errata drills redress recurring grammar blind spots.", "针对性错题重练能纠正反复出现的语法盲区。", "remedy"],
    ["salient", "/ˈseɪliənt/", "/ˈseɪliənt/", "adj.", "最突出的（替换 prominent / key）", "Summarize the three most salient arguments from the lecture.", "请概括讲座中最突出的三个论点。", "prominent"],
    ["scrupulous", "/ˈskruːpjələs/", "/ˈskruːpjələs/", "adj.", "严谨细致的（替换 conscientious）", "Scrupulous citation practice upholds academic integrity.", "严谨细致的引文规范维护着学术诚信。", "conscientious"],
    ["spurious", "/ˈspjʊəriəs/", "/ˈspjʊriəs/", "adj.", "虚假的，站不住脚的（替换 false）", "Listening distractors often build spurious cause-effect links.", "听力干扰项常捏造站不住脚的因果关系。", "false / bogus"],
    ["succinct", "/səkˈsɪŋkt/", "/səkˈsɪŋkt/", "adj.", "简明扼要的（替换 concise / brief）", "A succinct next-step plan releases anxious working memory.", "一份简明扼要的下一步计划能释放焦虑的工作记忆。", "concise"],
    ["tenacious", "/təˈneɪʃəs/", "/təˈneɪʃəs/", "adj.", "坚韧不拔的（替换 persistent）", "Tenacious foresters turned wind-swept dunes into timberlands.", "坚韧不拔的造林人将风沙荒原化作林海。", "persistent"],
    ["unprecedented", "/ʌnˈpresɪdentɪd/", "/ʌnˈpresɪdentɪd/", "adj.", "史无前例的（替换 unmatched）", "The past decade saw unprecedented growth in high-speed rail.", "过去十年见证了高铁史无前例的发展。", "unmatched"],
    ["vindicate", "/ˈvɪndɪkeɪt/", "/ˈvɪndɪkeɪt/", "v.", "证明正确（替换 justify / validate）", "Higher quiz scores vindicated the shift back to pen-and-paper notes.", "更高的测验分数证明回归纸笔笔记是正确的。", "validate"]
  ]);

  /* ==================== CET-6 03 / 六级听力学术场景高频词 (100 词) ==================== */
  var CET6_LS = inflateBook("CET-6", "listening_scene", [
    ["abstract", "/ˈæbstrækt/", "/ˈæbstrækt/", "n./adj.", "论文摘要；抽象的", "Submit a three-hundred-word abstract before the symposium.", "研讨会前请提交三百字论文摘要。", "学术讲座"],
    ["accreditation", "/əˌkredɪˈteɪʃn/", "/əˌkredɪˈteɪʃn/", "n.", "资质认证，评定", "The engineering school renewed its international accreditation.", "工程学院续期了国际工程教育认证。", "高校制度"],
    ["acoustics", "/əˈkuːstɪks/", "/əˈkuːstɪks/", "n.", "声学，音响效果", "Timber panels dramatically improved the auditorium's acoustics.", "木质吸音板大幅改善了礼堂声学效果。", "建筑声学"],
    ["aerosol", "/ˈeərəsɒl/", "/ˈerəsɔːl/", "n.", "气溶胶", "Volcanic aerosols temporarily cooled northern summer temperatures.", "火山气溶胶曾短暂降低了北半球夏季气温。", "大气科学"],
    ["algorithm", "/ˈælɡərɪðəm/", "/ˈælɡərɪðəm/", "n.", "算法", "Scheduling algorithms dynamically space out difficult vocabulary.", "调度算法动态拉长已掌握词汇的复习间隔。", "计算机"],
    ["allocation", "/ˌæləˈkeɪʃn/", "/ˌæləˈkeɪʃn/", "n.", "资源分配，划拨", "Grant allocation prioritizes interdisciplinary ecological projects.", "科研经费划拨优先支持跨学科生态项目。", "科研管理"],
    ["anthropology", "/ˌænθrəˈpɒlədʒi/", "/ˌænθrəˈpɑːlədʒi/", "n.", "人类学", "Urban anthropology studies how commuters use night libraries.", "城市人类学研究通勤族如何使用夜间图书馆。", "社科学科"],
    ["apparatus", "/ˌæpəˈreɪtəs/", "/ˌæpəˈrætəs/", "n.", "仪器，装置", "Calibrate the optical apparatus before starting measurements.", "开始测量前请先校准光学仪器。", "实验设备"],
    ["aquifer", "/ˈækwɪfə(r)/", "/ˈækwɪfər/", "n.", "含水层，地下水层", "Permeable roads allow rainwater to recharge urban aquifers.", "透水路面让雨水能够回补城市地下水层。", "水文地理"],
    ["archaeology", "/ˌɑːkiˈɒlədʒi/", "/ˌɑːrkiˈɑːlədʒi/", "n.", "考古学", "Underwater archaeology uncovered intact Song porcelain cargo.", "水下考古发掘出保存完好的宋代瓷器船货。", "历史考古"],
    ["archive", "/ˈɑːkaɪv/", "/ˈɑːrkaɪv/", "n./v.", "档案馆；归档", "The municipal archive digitized century-old weather logs.", "市档案馆将百年气象日志全部数字化。", "文博档案"],
    ["automation", "/ˌɔːtəˈmeɪʃn/", "/ˌɔːtəˈmeɪʃn/", "n.", "自动化", "Library automation lets kiosks process midnight book returns.", "图书馆自动化让自助机处理午夜还书。", "科技趋势"],
    ["bandwidth", "/ˈbændwɪdθ/", "/ˈbændwɪdθ/", "n.", "带宽；心智精力", "Unfinished tasks consume a slice of mental bandwidth.", "未完成任务会持续占用一部分心智带宽。", "认知心理"],
    ["benchmark", "/ˈbentʃmɑːk/", "/ˈbentʃmɑːrk/", "n./v.", "基准，标杆", "The trial set a new energy-efficiency benchmark for transit.", "该试验为公共交通树立了新的能效基准。", "行业评估"],
    ["bias", "/ˈbaɪəs/", "/ˈbaɪəs/", "n.", "偏见，偏差", "Blind peer review reduces institutional bias in publishing.", "双盲同行评审减少了出版中的机构偏见。", "科研方法"],
    ["biodegradable", "/ˌbaɪəʊdɪˈɡreɪdəbl/", "/ˌbaɪoʊdɪˈɡreɪdəbl/", "adj.", "可生物降解的", "Divers planted seagrass seeds in biodegradable hemp bags.", "潜水员用可生物降解麻袋播撒海草种子。", "环保材料"],
    ["canopy", "/ˈkænəpi/", "/ˈkænəpi/", "n.", "树冠层；顶棚", "Continuous street canopies shade pedestrians during heatwaves.", "连片行道树树冠在热浪期为行人遮阴。", "城市生态"],
    ["carbon", "/ˈkɑːbən/", "/ˈkɑːrbən/", "n.", "碳", "Seagrass meadows lock coastal carbon inside seabed sediments.", "海草床将近海碳封存在海底沉积物中。", "气候环保"],
    ["chronology", "/krəˈnɒlədʒi/", "/krəˈnɑːlədʒi/", "n.", "年代学，时间顺序", "The curator arranged kiln artifacts in strict chronology.", "策展人按严格年代顺序陈列各窑口文物。", "历史展览"],
    ["cognition", "/kɒɡˈnɪʃn/", "/kɑːɡˈnɪʃn/", "n.", "认知，认识力", "Sleep quality directly shapes memory and higher cognition.", "睡眠质量直接塑造记忆与高阶认知能力。", "认知科学"],
    ["colloquium", "/kəˈləʊkwiəm/", "/kəˈloʊkwiəm/", "n.", "学术讨论会", "Visiting architects will speak at Thursday's design colloquium.", "客座建筑师将在周四的设计讨论会上发言。", "高校学术"],
    ["combustion", "/kəmˈbʌstʃən/", "/kəmˈbʌstʃən/", "n.", "燃烧", "Electric transit eliminates tailpipe combustion emissions.", "电动交通消除了尾气燃烧排放。", "能源工程"],
    ["consensus", "/kənˈsensəs/", "/kənˈsensəs/", "n.", "共识，一致意见", "There is broad scientific consensus on polar warming trends.", "科学界对极地变暖趋势存在广泛共识。", "学术共识"],
    ["conservation", "/ˌkɒnsəˈveɪʃn/", "/ˌkɑːnsərˈveɪʃn/", "n.", "保护，保育", "Wetland conservation requires balancing herding and ecology.", "湿地保护需要在放牧与生态之间取得平衡。", "生态保护"],
    ["corridor", "/ˈkɒrɪdɔː(r)/", "/ˈkɔːrɪdɔːr/", "n.", "走廊，通风廊道", "Ventilation corridors channel cool river breezes downtown.", "通风廊道将清凉河风引入市中心。", "城市规划"],
    ["curriculum", "/kəˈrɪkjələm/", "/kəˈrɪkjələm/", "n.", "课程体系", "The college added data ethics to its core curriculum.", "学院将数据伦理纳入了核心课程体系。", "高等教育"],
    ["database", "/ˈdeɪtəbeɪs/", "/ˈdeɪtəbeɪs/", "n.", "数据库", "The seed vault tracks samples in an open global database.", "种子库在开放全球数据库中追踪样本。", "信息技术"],
    ["deforestation", "/ˌdiːˌfɒrɪˈsteɪʃn/", "/ˌdiːˌfɔːrɪˈsteɪʃn/", "n.", "森林砍伐", "Satellite imagery detects illegal deforestation in real time.", "卫星影像实时监测非法森林砍伐。", "环境新闻"],
    ["dehydration", "/ˌdiːhaɪˈdreɪʃn/", "/ˌdiːhaɪˈdreɪʃn/", "n.", "脱水", "Mild dehydration alone can slow afternoon reaction times.", "哪怕轻度脱水也会减慢下午的反应速度。", "医学健康"],
    ["demography", "/dɪˈmɒɡrəfi/", "/dɪˈmɑːɡrəfi/", "n.", "人口统计学", "Changing demography drives investment in barrier-free housing.", "人口结构变迁推动着无障碍住宅投资。", "社会经济"],
    ["desalination", "/ˌdiːˌsælɪˈneɪʃn/", "/ˌdiːˌsælɪˈneɪʃn/", "n.", "海水淡化", "Solar-powered desalination supplies fresh water to islands.", "太阳能海水淡化为海岛提供淡水。", "水利工程"],
    ["diagnostic", "/ˌdaɪəɡˈnɒstɪk/", "/ˌdaɪəɡˈnɑːstɪk/", "adj./n.", "诊断的；诊断工具", "AI imaging serves as a rapid diagnostic aid for clinics.", "AI 影像成为诊所的快速诊断辅助工具。", "医疗科技"],
    ["dissertation", "/ˌdɪsəˈteɪʃn/", "/ˌdɪsərˈteɪʃn/", "n.", "学位论文", "She defended her doctoral dissertation on Ming porcelain trade.", "她通过了关于明代瓷器贸易的博士论文答辩。", "研究生"],
    ["dredging", "/ˈdredʒɪŋ/", "/ˈdredʒɪŋ/", "n.", "疏浚，清淤", "Unplanned coastal dredging damaged fragile seagrass beds.", "无序海岸疏浚破坏了脆弱的海草床。", "海洋生态"],
    ["ecosystem", "/ˈiːkəʊsɪstəm/", "/ˈiːkoʊsɪstəm/", "n.", "生态系统", "Plateau ecosystems recovered steadily after grazing bans.", "禁牧退牧后高原生态系统稳步恢复。", "生态讲座"],
    ["emission", "/ɪˈmɪʃn/", "/ɪˈmɪʃn/", "n.", "排放物，散发", "High-speed rail has far lower per-passenger emissions than flights.", "高铁的人均碳排放远低于航空航班。", "环保政策"],
    ["endangered", "/ɪnˈdeɪndʒəd/", "/ɪnˈdeɪndʒərd/", "adj.", "濒危的", "Protected corridors link fragmented habitats of endangered species.", "保护廊道连接起濒危物种破碎的栖息地。", "野生动物"],
    ["epidemic", "/ˌepɪˈdemɪk/", "/ˌepɪˈdemɪk/", "n./adj.", "流行病；蔓延的", "Public health labs monitor seasonal respiratory epidemics.", "公共卫生实验室监测季节性呼吸道流行病。", "公共卫生"],
    ["ergonomics", "/ˌɜːɡəˈnɒmɪks/", "/ˌɜːrɡəˈnɑːmɪks/", "n.", "人体工程学", "Good desk ergonomics reduce neck strain during long study.", "良好书桌人体工学可减轻久坐颈部劳损。", "设计讲座"],
    ["evaporation", "/ɪˌvæpəˈreɪʃn/", "/ɪˌvæpəˈreɪʃn/", "n.", "蒸发", "Permeable pavements cool street air through moisture evaporation.", "透水路面通过水分蒸发冷却街道空气。", "物理气象"],
    ["excavation", "/ˌekskəˈveɪʃn/", "/ˌekskəˈveɪʃn/", "n.", "发掘，开挖", "Careful excavation revealed wooden drainage pipes from Han times.", "细致发掘出土了汉代木质排水管道。", "考古发现"],
    ["fatigue", "/fəˈtiːɡ/", "/fəˈtiːɡ/", "n.", "疲劳，倦怠", "Decision fatigue rises sharply late in the afternoon.", "决策疲劳在下午晚些时候急剧上升。", "心理学"],
    ["feasibility", "/ˌfiːzəˈbɪləti/", "/ˌfiːzəˈbɪləti/", "n.", "可行性", "Engineers published a feasibility study on tidal turbines.", "工程师发布了潮汐涡轮发电可行性报告。", "工程评估"],
    ["fellowship", "/ˈfeləʊʃɪp/", "/ˈfeloʊʃɪp/", "n.", "研究员职位；奖学金", "He won a postdoctoral fellowship in cognitive linguistics.", "他获得了认知语言学博士后研究资助。", "高校学术"],
    ["fermentation", "/ˌfɜːmenˈteɪʃn/", "/ˌfɜːrmenˈteɪʃn/", "n.", "发酵", "Traditional tea craft relies on controlled leaf fermentation.", "传统制茶工艺依赖精准控制的叶片发酵。", "食品科学"],
    ["filtration", "/fɪlˈtreɪʃn/", "/fɪlˈtreɪʃn/", "n.", "过滤，渗透", "Wetland reeds provide natural filtration for agricultural runoff.", "湿地芦苇为农业径流提供天然过滤。", "环境工程"],
    ["fossil", "/ˈfɒsl/", "/ˈfɑːsl/", "n.", "化石", "Replacing fossil fuels with renewables lowers urban smog.", "用可再生能源替代化石燃料可减少城市雾霾。", "地质能源"],
    ["genetics", "/dʒəˈnetɪks/", "/dʒəˈnetɪks/", "n.", "遗传学，基因特性", "Crop genetics stored in Arctic vaults guard against blight.", "北极种子库保存的作物基因可防范病害。", "生物科学"],
    ["geology", "/dʒiˈɒlədʒi/", "/dʒiˈɑːlədʒi/", "n.", "地质学", "Mountain geology determines safe routes for rail tunnels.", "山地地质决定了铁路隧道的安全走向。", "地球科学"],
    ["geometry", "/dʒiˈɒmətri/", "/dʒiˈɑːmətri/", "n.", "几何结构，布局形态", "Rethinking building geometry lets prevailing winds sweep heat away.", "重新设计建筑形态能让盛行风带走热量。", "建筑规划"],
    ["glacier", "/ˈɡlæsiə(r)/", "/ˈɡleɪʃər/", "n.", "冰川", "Plateau glaciers feed three major Asian river basins.", "高原冰川滋养着亚洲三大江河流域。", "冰川地理"],
    ["habitat", "/ˈhæbɪtæt/", "/ˈhæbɪtæt/", "n.", "栖息地", "Restoring meadows expands safe habitats for migratory birds.", "修复草甸扩大了候鸟的安全栖息地。", "生态保护"],
    ["hinterland", "/ˈhɪntəlænd/", "/ˈhɪntərlænd/", "n.", "腹地，内陆地区", "Sanjiangyuan sits in the hinterland of the Qinghai-Tibet Plateau.", "三江源位于青藏高原腹地。", "地理人文"],
    ["hydrology", "/haɪˈdrɒlədʒi/", "/haɪˈdrɑːlədʒi/", "n.", "水文学", "Urban hydrology tracks how pavement design changes flood peaks.", "城市水文学追踪铺装设计如何改变洪峰。", "水文科学"],
    ["incentive", "/ɪnˈsentɪv/", "/ɪnˈsentɪv/", "n.", "激励机制，补贴政策", "Tax incentives accelerated residential rooftop solar adoption.", "税收激励加快了居民屋顶光伏的普及。", "政策经济"],
    ["infrared", "/ˌɪnfrəˈred/", "/ˌɪnfrəˈred/", "adj./n.", "红外的；红外线", "Infrared cameras mapped downtown heat islands at midnight.", "红外相机在午夜绘制了市中心热岛图。", "遥感技术"],
    ["infrastructure", "/ˈɪnfrəstrʌktʃə(r)/", "/ˈɪnfrəstrʌktʃər/", "n.", "基础设施", "Charging infrastructure now covers rural highway service areas.", "充电基础设施现已覆盖乡村高速服务区。", "基建新闻"],
    ["insulation", "/ˌɪnsjuˈleɪʃn/", "/ˌɪnsəˈleɪʃn/", "n.", "隔热，保温材料", "Triple-glazed windows improve winter thermal insulation.", "三层中空玻璃提升了冬季保温隔热性能。", "绿色建筑"],
    ["irrigation", "/ˌɪrɪˈɡeɪʃn/", "/ˌɪrɪˈɡeɪʃn/", "n.", "灌溉", "Smart soil sensors automate precision drip irrigation.", "智能土壤传感器实现精准滴灌自动化。", "现代农业"],
    ["jurisdiction", "/ˌdʒʊərɪsˈdɪkʃn/", "/ˌdʒʊrɪsˈdɪkʃn/", "n.", "管辖权，司法权限", "Cross-provincial rivers require joint ecological jurisdiction.", "跨省江河需要联合生态管辖治理。", "公共治理"],
    ["kiln", "/kɪln/", "/kɪln/", "n.", "窑，瓷窑", "Archaeologists uncovered an intact imperial porcelain kiln.", "考古学家发掘出一座保存完好的御瓷古窑。", "历史工艺"],
    ["logistics", "/ləˈdʒɪstɪks/", "/ləˈdʒɪstɪks/", "n.", "物流，后勤", "Cold-chain logistics keep fresh mountain produce crisp.", "冷链物流保持山区生鲜农产品新鲜爽脆。", "商业贸易"],
    ["manuscript", "/ˈmænjuskrɪpt/", "/ˈmænjuskrɪpt/", "n.", "手稿，原稿", "Red-pen annotations turn raw drafts into revised manuscripts.", "红笔批注将初稿转化为精校修订手稿。", "出版文献"],
    ["meteorology", "/ˌmiːtiəˈrɒlədʒi/", "/ˌmiːtiəˈrɑːlədʒi/", "n.", "气象学", "Urban meteorology models predict street-level summer heat.", "城市气象模型可预测街道级夏季高温。", "气象科学"],
    ["microclimate", "/ˈmaɪkrəʊklaɪmət/", "/ˈmaɪkroʊklaɪmət/", "n.", "微气候", "Ponds and bamboo groves create a cool courtyard microclimate.", "池塘与竹林营造出清凉的庭院微气候。", "建筑气候"],
    ["microplastic", "/ˌmaɪkrəʊˈplæstɪk/", "/ˌmaɪkroʊˈplæstɪk/", "n.", "微塑料", "Dense seagrass blades trap drifting coastal microplastics.", "茂密海草叶片能拦截漂浮的近海微塑料。", "海洋环保"],
    ["migration", "/maɪˈɡreɪʃn/", "/maɪˈɡreɪʃn/", "n.", "迁徙；迁移", "Radar tracking maps nocturnal bird migration across cities.", "雷达追踪绘制出候鸟夜间穿越城市的迁徙图。", "生态研究"],
    ["mitigation", "/ˌmɪtɪˈɡeɪʃn/", "/ˌmɪtɪˈɡeɪʃn/", "n.", "缓解，减灾措施", "Conventional heat mitigation relied too much on single trees.", "传统降温措施过度依赖零散单株行道树。", "气候政策"],
    ["monograph", "/ˈmɒnəɡrɑːf/", "/ˈmɑːnəɡræf/", "n.", "学术专著", "The library acquired a rare monograph on Song architecture.", "图书馆购藏了一部罕见的宋代建筑专著。", "图书馆学"],
    ["multitasking", "/ˌmʌltiˈtɑːskɪŋ/", "/ˌmʌltiˈtæskɪŋ/", "n.", "多任务处理", "Lab studies debunk the myth that rapid multitasking saves time.", "实验研究打破了快速多任务省时的迷思。", "认知心理"],
    ["municipal", "/mjuːˈnɪsɪpl/", "/mjuːˈnɪsɪpl/", "adj.", "市政的，市立的", "The municipal library extended quiet hours until midnight.", "市立图书馆将静音阅览时间延长至午夜。", "城市治理"],
    ["navigation", "/ˌnævɪˈɡeɪʃn/", "/ˌnævɪˈɡeɪʃn/", "n.", "导航，航行", "BeiDou provides centimeter-level navigation for precision farming.", "北斗为精准农业提供厘米级导航服务。", "航天科技"],
    ["neuroscience", "/ˈnjʊərəʊsaɪəns/", "/ˈnʊroʊsaɪəns/", "n.", "神经科学", "Neuroscience links handwriting to richer motor-memory traces.", "神经科学将手写与更丰富的运动记忆痕迹相连。", "脑科学"],
    ["nutrient", "/ˈnjuːtriənt/", "/ˈnuːtriənt/", "n.", "营养素，养分", "Coastal runoff carries excess nutrients that trigger algae blooms.", "近海径流携带过量养分引发藻类爆发。", "生态生物"],
    ["optical", "/ˈɒptɪkl/", "/ˈɑːptɪkl/", "adj.", "光学的，视觉的", "Optical sorting machines separate recycled glass by color.", "光学分选机按颜色分拣回收玻璃。", "工业科技"],
    ["permafrost", "/ˈpɜːməfrɒst/", "/ˈpɜːrməfrɔːst/", "n.", "永久冻土", "Thawing Arctic permafrost poses risks to northern tunnels.", "北极永冻土融化给北方隧道带来风险。", "极地气候"],
    ["permeable", "/ˈpɜːmiəbl/", "/ˈpɜːrmiəbl/", "adj.", "透水的，可渗透的", "Permeable concrete pavements absorb heavy summer downpours.", "透水混凝土路面可吸收夏季强降雨。", "海绵城市"],
    ["photosynthesis", "/ˌfəʊtəʊˈsɪnθəsɪs/", "/ˌfoʊtoʊˈsɪnθəsɪs/", "n.", "光合作用", "Seagrass absorbs carbon dioxide rapidly via photosynthesis.", "海草通过光合作用快速吸收二氧化碳。", "植物生理"],
    ["procurement", "/prəˈkjʊəmənt/", "/prəˈkjʊrmənt/", "n.", "采购，获取", "Green public procurement favors recycled paper and bamboo.", "绿色公共采购优先选用再生纸与竹制品。", "经济管理"],
    ["prototype", "/ˈprəʊtətaɪp/", "/ˈproʊtətaɪp/", "n.", "原型机，样机", "Engineers tested the solar glass prototype under winter frost.", "工程师在冬霜下测试了太阳能玻璃样机。", "工程研发"],
    ["questionnaire", "/ˌkwestʃəˈneə(r)/", "/ˌkwestʃəˈner/", "n.", "调查问卷", "Over two thousand commuters completed the transit questionnaire.", "逾两千名通勤族完成了交通调查问卷。", "社会调研"],
    ["reclamation", "/ˌrekləˈmeɪʃn/", "/ˌrekləˈmeɪʃn/", "n.", "开垦，填海，修复", "Excessive historical reclamation once turned steppe into desert.", "历史上过度开垦曾将草原变为荒漠。", "土地生态"],
    ["relocation", "/ˌriːləʊˈkeɪʃn/", "/ˌriːloʊˈkeɪʃn/", "n.", "搬迁，移民安置", "Ecological relocation protected headwater wetlands from grazing.", "生态移民保护了源头湿地免受过度放牧。", "社会政策"],
    ["remediation", "/rɪˌmiːdiˈeɪʃn/", "/rɪˌmiːdiˈeɪʃn/", "n.", "修复治理", "Soil remediation restored abandoned industrial riverbanks.", "土壤修复治理让废弃工业河岸重焕生机。", "环境治理"],
    ["renewable", "/rɪˈnjuːəbl/", "/rɪˈnjuːəbl/", "adj.", "可再生的", "Wind and solar lead China's renewable electricity expansion.", "风电与光伏引领中国可再生电力扩张。", "能源转型"],
    ["replication", "/ˌreplɪˈkeɪʃn/", "/ˌreplɪˈkeɪʃn/", "n.", "重复验证，复制", "Independent replication is essential to confirm lab discoveries.", "独立重复实验对确认实验室发现至关重要。", "科研规范"],
    ["residue", "/ˈrezɪdjuː/", "/ˈrezɪduː/", "n.", "残留物，残余", "Attention residue lingers for over fifteen minutes after interruptions.", "被打断后注意力残留会持续十五分钟以上。", "认知实验"],
    ["restoration", "/ˌrestəˈreɪʃn/", "/ˌrestəˈreɪʃn/", "n.", "修复，复原", "Ceramic restoration blends traditional lacquer with modern imaging.", "陶瓷修复融合传统大漆与现代影像技术。", "文物修复"],
    ["runoff", "/ˈrʌnɒf/", "/ˈrʌnɔːf/", "n.", "地表径流", "Sponge-city parks capture storm runoff before it floods roads.", "海绵城市公园在积水漫路前蓄滞暴雨径流。", "市政水利"],
    ["sediment", "/ˈsedɪmənt/", "/ˈsedɪmənt/", "n.", "沉积物，沉淀", "Oxygen-poor seabed sediments lock carbon away for centuries.", "缺氧海底沉积物能将碳封存数百年。", "海洋地质"],
    ["simulation", "/ˌsɪmjuˈleɪʃn/", "/ˌsɪmjuˈleɪʃn/", "n.", "模拟，仿真", "Climate simulations revealed why scattered trees cooled poorly.", "气候模拟揭示了零散树木降温不佳的原因。", "计算科学"],
    ["sustainability", "/səˌsteɪnəˈbɪləti/", "/səˌsteɪnəˈbɪləti/", "n.", "可持续性", "Sustainability now anchors urban planning curricula worldwide.", "可持续性如今已成为全球城市规划课程核心。", "学术议题"],
    ["symposium", "/sɪmˈpəʊziəm/", "/sɪmˈpoʊziəm/", "n.", "专题学术研讨会", "The autumn symposium examined East-West maritime ceramic routes.", "秋季专题研讨会探讨了东西方海上瓷路。", "学术会议"],
    ["telemetry", "/təˈlemətri/", "/təˈlemətri/", "n.", "遥测技术", "Wildlife telemetry collars track snow leopard corridors safely.", "野生动物遥测项圈安全追踪雪豹迁徙通道。", "科研技术"],
    ["thermal", "/ˈθɜːml/", "/ˈθɜːrml/", "adj.", "热的，热能的", "Thermal imaging exposes heat leaks in older winter buildings.", "热成像仪能揭示老旧建筑冬季的热量流失。", "建筑物理"],
    ["topography", "/təˈpɒɡrəfi/", "/təˈpɑːɡrəfi/", "n.", "地形，地貌", "Valley topography guides natural prevailing winds through cities.", "河谷地形引导自然盛行风穿过城市。", "地理规划"],
    ["transcript", "/ˈtrænskrɪpt/", "/ˈtrænskript/", "n.", "听力原文，成绩单", "Unlock the bilingual transcript after blind listening submission.", "盲听交卷后即可解锁双语对照原文。", "考试学习"],
    ["ventilation", "/ˌventɪˈleɪʃn/", "/ˌventɪˈleɪʃn/", "n.", "通风，换气", "Continuous ventilation corridors flush trapped summer heat.", "贯通通风廊道排出滞留的夏季热量。", "建筑工程"],
    ["verbatim", "/vɜːˈbeɪtɪm/", "/vɜːrˈbeɪtɪm/", "adv./adj.", "逐字地，一字不差地", "Typing slides verbatim produces weaker recall than summarizing.", "逐字敲下幻灯片比提炼概括的记忆效果更弱。", "教育心理"],
    ["watershed", "/ˈwɔːtəʃed/", "/ˈwɔːtərʃed/", "n.", "流域，分水岭；转折点", "Protecting the upper watershed safeguards downstream cities.", "保护上游流域就是守护下游城市水安全。", "地理生态"]
  ]);

  /* ==================== 双级别词书元数据与全站 O(1) 词形还原引擎 ==================== */
  var LEVEL_BOOKS = {
    "CET-4": [
      { id: "core", title: "四级核心高频词", shortTitle: "核心高频", desc: "精选四级阅读、翻译与写作高频核心动词、形容词与抽象名词（100 词）", words: CET4_CORE },
      { id: "reading_synonym", title: "四级阅读同义替换", shortTitle: "同义替换", desc: "聚焦四级仔细阅读与段落匹配题干—原文高频同义改写词（100 词）", words: CET4_SYN },
      { id: "listening_scene", title: "四级听力场景高频", shortTitle: "听力场景", desc: "覆盖校园学习、图书馆、交通出行、医疗预约与新闻试点场景词（100 词）", words: CET4_LS },
      { id: "user_notebook", title: "我的生词本 (AI)", shortTitle: "我的生词本", desc: "阅读/翻译/听力动态收藏、自定义导入及 AI 补全语境助记词本", words: [] }
    ],
    "CET-6": [
      { id: "core", title: "六级核心高频词", shortTitle: "核心高频", desc: "精选六级学术阅读、长难句翻译与论述写作高频抽象进阶词（100 词）", words: CET6_CORE },
      { id: "reading_synonym", title: "六级阅读同义替换", shortTitle: "同义替换", desc: "聚焦六级高阶改写词、态度评价词与精准书面动词替换（100 词）", words: CET6_SYN },
      { id: "listening_scene", title: "六级听力学术场景", shortTitle: "学术场景", desc: "覆盖学术讲座、生态气候、认知心理、科研方法与政策经济高频词（100 词）", words: CET6_LS },
      { id: "user_notebook", title: "我的生词本 (AI)", shortTitle: "我的生词本", desc: "阅读/翻译/听力动态收藏、自定义导入及 AI 补全语境助记词本", words: [] }
    ]
  };

  var RAW_VOCAB_LIST = []
    .concat(CET4_CORE)
    .concat(CET4_SYN)
    .concat(CET4_LS)
    .concat(CET6_CORE)
    .concat(CET6_SYN)
    .concat(CET6_LS);

  var DICT_MAP = Object.create(null);
  function registerIntoMap(arr) {
    if (!Array.isArray(arr)) return;
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      if (item && (item.word || item.en)) {
        var w = String(item.word || item.en).toLowerCase().trim();
        if (!DICT_MAP[w]) {
          DICT_MAP[w] = item;
        }
      }
    }
  }
  registerIntoMap(RAW_VOCAB_LIST);

  function normalizeBookId(bookId) {
    if (bookId === "cet4_core" || bookId === "cet6_core") return "core";
    if (bookId === "reading_synonym" || bookId === "listening_scene" || bookId === "user_notebook") {
      return bookId;
    }
    return "core";
  }

  function getBooksMeta(level) {
    var lvl = level === "CET-6" ? "CET-6" : "CET-4";
    return LEVEL_BOOKS[lvl];
  }

  function getBookWords(bookId, level) {
    var normId = normalizeBookId(bookId);
    var books = getBooksMeta(level);
    for (var i = 0; i < books.length; i++) {
      if (books[i].id === normId) return books[i].words;
    }
    return books[0].words;
  }

  var IRREGULAR_STEMS = {
    phenomena: "phenomenon", analyses: "analysis", criteria: "criterion", centuries: "century",
    economies: "economy", priorities: "priority", facilities: "facility", emergencies: "emergency",
    dormitories: "dormitory", laboratories: "laboratory", built: "build", led: "lead", held: "hold",
    taken: "take", took: "take", driven: "drive", drove: "drive", written: "write", wrote: "write",
    risen: "rise", rose: "rise", grown: "grow", grew: "grow", chosen: "choose", chose: "choose",
    spoken: "speak", spoke: "speak", begun: "begin", began: "begin", brought: "bring", sought: "seek",
    thought: "think", caught: "catch", taught: "teach", found: "find", kept: "keep", left: "leave",
    lost: "lose", meant: "mean", met: "meet", paid: "pay", spent: "spend", stood: "stand",
    understood: "understand", shrank: "shrink", shrunk: "shrink"
  };

  function sanitizeWord(raw) {
    if (!raw) return "";
    return String(raw).trim().replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
  }

  function generateStemCandidates(word) {
    var list = [word];
    if (IRREGULAR_STEMS[word]) list.push(IRREGULAR_STEMS[word]);
    var len = word.length;
    if (len <= 3) return list;
    if (word.slice(-3) === "ies" && len > 4) list.push(word.slice(0, -3) + "y");
    if (word.slice(-2) === "es") { list.push(word.slice(0, -1)); list.push(word.slice(0, -2)); }
    if (word.slice(-1) === "s" && word.slice(-2) !== "ss") list.push(word.slice(0, -1));
    if (word.slice(-3) === "ied" && len > 4) list.push(word.slice(0, -3) + "y");
    if (word.slice(-2) === "ed" && len > 4) {
      var baseEd = word.slice(0, -2);
      list.push(word.slice(0, -1));
      list.push(baseEd);
      if (baseEd.length >= 3 && baseEd.slice(-1) === baseEd.slice(-2, -1)) list.push(baseEd.slice(0, -1));
    }
    if (word.slice(-4) === "ying" && len > 5) list.push(word.slice(0, -4) + "ie");
    if (word.slice(-3) === "ing" && len > 5) {
      var baseIng = word.slice(0, -3);
      list.push(baseIng);
      list.push(baseIng + "e");
      if (baseIng.length >= 3 && baseIng.slice(-1) === baseIng.slice(-2, -1)) list.push(baseIng.slice(0, -1));
    }
    if (word.slice(-2) === "ly" && len > 4) {
      list.push(word.slice(0, -2));
      if (word.slice(-3) === "ily") list.push(word.slice(0, -3) + "y");
    }
    if (word.slice(-2) === "er" && len > 4) { list.push(word.slice(0, -2)); list.push(word.slice(0, -1)); }
    if (word.slice(-3) === "est" && len > 5) { list.push(word.slice(0, -3)); list.push(word.slice(0, -2)); }
    return list;
  }

  function lookup(rawWord) {
    var clean = sanitizeWord(rawWord);
    if (!clean || clean.length < 2) return null;
    var candidates = generateStemCandidates(clean);
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (DICT_MAP[cand]) {
        return { matched: true, query: clean, lemma: cand, isStemmed: cand !== clean, entry: DICT_MAP[cand] };
      }
    }
    return { matched: false, query: clean, lemma: clean, isStemmed: false, entry: null };
  }

  function formatEntryPlainMeaning(entry) {
    if (!entry) return "（本地词库未收录，点击加入生词本可调用 AI 补全）";
    if (entry.pos || entry.zh) return (entry.pos ? entry.pos + " " : "") + (entry.zh || "");
    if (!entry.translations || !entry.translations.length) return "（点击加入生词本可调用 AI 补全）";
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
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function wrapEnglishWords(text) {
    var safe = escapeHtml(text);
    return safe.replace(/\b([A-Za-z]{2,}(?:-[A-Za-z]{2,})?)\b/g, function (match) {
      return '<span class="en-word" data-word="' + match + '">' + match + "</span>";
    });
  }

  function extractContextSentence(targetEl, word) {
    if (!targetEl || !word) return "";
    var container = targetEl.closest && targetEl.closest(".ts-en, .en-prose, .ms-en-draft, .mc-q-title, .mc-opt-btn, .phrase-item, .fc-example-text");
    var rawText = container ? container.textContent || "" : (targetEl.tagName === "TEXTAREA" || targetEl.tagName === "INPUT" ? targetEl.value || "" : "");
    rawText = rawText.replace(/\s+/g, " ").trim();
    if (!rawText) return "";
    var sents = rawText.split(/(?<=[.!?])\s+/);
    var lowerW = word.toLowerCase();
    for (var i = 0; i < sents.length; i++) {
      if (sents[i].toLowerCase().indexOf(lowerW) !== -1) return sents[i].trim().slice(0, 220);
    }
    return rawText.slice(0, 220);
  }

  function buildMeaningsHtml(result) {
    if (!result.matched || !result.entry) {
      return "<div>内置 600 词四六级核心库暂未命中该词。<br/>点击下方 <strong>+ 加入生词本</strong> 可调用 AI 自动补全音标、当前语境释义与记忆技巧。</div>";
    }
    var entry = result.entry;
    var lines = [];
    if (entry.uk || entry.us) {
      lines.push(
        '<div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);margin-bottom:4px;">' +
          "UK " + escapeHtml(entry.uk || entry.phonetic || "") +
          "  //  US " + escapeHtml(entry.us || entry.phonetic || "") + "</div>"
      );
    }
    if (entry.zh) {
      lines.push("<div>" + (entry.pos ? '<span class="dict-pos">' + escapeHtml(entry.pos) + "</span>" : "") + "<span>" + escapeHtml(entry.zh) + "</span></div>");
    } else if (entry.translations && entry.translations.length) {
      for (var i = 0; i < entry.translations.length; i++) {
        var t = entry.translations[i];
        lines.push("<div>" + (t.type ? '<span class="dict-pos">' + escapeHtml(t.type) + "</span>" : "") + "<span>" + escapeHtml(t.translation || "") + "</span></div>");
      }
    }
    if (entry.example) {
      lines.push('<div class="dict-phrase-line"><div>' + escapeHtml(entry.example) + "</div>" + (entry.exampleZh ? '<div style="margin-top:2px;">' + escapeHtml(entry.exampleZh) + "</div>" : "") + "</div>");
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

    function isMobileViewport() { return window.innerWidth < 768; }
    function hideAll() {
      if (popover) popover.classList.add("hidden");
      if (drawer) drawer.classList.add("hidden");
      if (drawerBackdrop) drawerBackdrop.classList.add("hidden");
    }
    function getDisplayPhonetic(entry) {
      if (!entry) return "";
      var accent = typeof callbacks.getAccent === "function" ? callbacks.getAccent() : "en-US";
      return accent === "en-GB" ? (entry.uk || entry.phonetic || "") : (entry.us || entry.phonetic || "");
    }
    function showDesktopPopover(result, clientX, clientY) {
      if (!popover) return;
      activeResult = result;
      var displayWord = result.matched ? result.entry.word : result.query;
      document.getElementById("popWord").textContent = displayWord;
      document.getElementById("popPhonetic").textContent = result.matched ? getDisplayPhonetic(result.entry) : "";
      document.getElementById("popStemNote").textContent = result.isStemmed ? "词形还原: " + result.query + " -> " + result.lemma : "";
      document.getElementById("popMeanings").innerHTML = buildMeaningsHtml(result);
      popover.classList.remove("hidden");
      var rect = popover.getBoundingClientRect();
      var left = Math.min(Math.max(12, clientX - 24), window.innerWidth - rect.width - 14);
      var top = clientY + 18;
      if (top + rect.height > window.innerHeight - 14) top = Math.max(12, clientY - rect.height - 14);
      popover.style.left = left + "px";
      popover.style.top = top + "px";
    }
    function showMobileDrawer(result) {
      if (!drawer || !drawerBackdrop) return;
      activeResult = result;
      var displayWord = result.matched ? result.entry.word : result.query;
      document.getElementById("drwWord").textContent = displayWord;
      document.getElementById("drwPhonetic").textContent = result.matched ? getDisplayPhonetic(result.entry) : "";
      document.getElementById("drwStemNote").textContent = result.isStemmed ? "词形还原: " + result.query + " -> " + result.lemma : "";
      document.getElementById("drwMeanings").innerHTML = buildMeaningsHtml(result);
      drawerBackdrop.classList.remove("hidden");
      drawer.classList.remove("hidden");
    }
    function triggerLookup(rawWord, x, y, sourceEl) {
      var res = lookup(rawWord);
      if (!res) return;
      activeContextSentence = extractContextSentence(sourceEl, res.query);
      if (isMobileViewport()) showMobileDrawer(res); else showDesktopPopover(res, x, y);
    }

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (popover && !popover.classList.contains("hidden") && !popover.contains(target)) {
        if (!target.classList || !target.classList.contains("en-word")) {
          var sel = window.getSelection ? String(window.getSelection()).trim() : "";
          if (!sel) popover.classList.add("hidden");
        }
      }
      if (isMobileViewport() && target && target.classList && target.classList.contains("en-word")) {
        triggerLookup(target.getAttribute("data-word") || target.textContent, e.clientX, e.clientY, target);
      }
    });

    document.addEventListener("dblclick", function (e) {
      if (isMobileViewport()) return;
      if (popover && popover.contains(e.target)) return;
      if (e.target && e.target.classList && e.target.classList.contains("cloze-input")) return;
      var selected = "";
      var el = e.target;
      if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT")) {
        selected = el.value.slice(el.selectionStart || 0, el.selectionEnd || 0).trim();
      } else if (window.getSelection) {
        selected = String(window.getSelection()).trim();
      }
      if (/^[A-Za-z][A-Za-z-]{1,28}$/.test(selected)) triggerLookup(selected, e.clientX, e.clientY, el);
    });

    document.addEventListener("mouseup", function (e) {
      if (isMobileViewport()) return;
      if (popover && popover.contains(e.target)) return;
      if (e.target && e.target.classList && e.target.classList.contains("cloze-input")) return;
      window.setTimeout(function () {
        var selected = "";
        var el = document.activeElement;
        if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT") && el === e.target) {
          selected = el.value.slice(el.selectionStart || 0, el.selectionEnd || 0).trim();
        } else if (window.getSelection) {
          selected = String(window.getSelection()).trim();
        }
        if (/^[A-Za-z][A-Za-z-]{1,28}$/.test(selected)) triggerLookup(selected, e.clientX, e.clientY, e.target);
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
      callbacks.onSpeak(activeResult.matched ? activeResult.entry.word : activeResult.query);
    }

    document.getElementById("popAddVocabBtn").addEventListener("click", handleAddActive);
    document.getElementById("drwAddVocabBtn").addEventListener("click", handleAddActive);
    document.getElementById("popSpeakBtn").addEventListener("click", handleSpeakActive);
    document.getElementById("drwSpeakBtn").addEventListener("click", handleSpeakActive);
    document.getElementById("popCloseBtn").addEventListener("click", hideAll);
    document.getElementById("drwCloseBtn").addEventListener("click", hideAll);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", hideAll);
  }

  window.CET_DICT = {
    RAW_VOCAB_LIST: RAW_VOCAB_LIST,
    LEVEL_BOOKS: LEVEL_BOOKS,
    getBooksMeta: getBooksMeta,
    getBookWords: getBookWords,
    normalizeBookId: normalizeBookId,
    registerCustomWords: registerIntoMap,
    lookup: lookup,
    wrapEnglishWords: wrapEnglishWords,
    escapeHtml: escapeHtml,
    formatEntryPlainMeaning: formatEntryPlainMeaning,
    initLookupUI: initLookupUI
  };
})();
