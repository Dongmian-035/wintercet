/* ==========================================================================
   data.js // 内置 CET-4 / CET-6 翻译真题（各 12 道）与听力模拟套题（各 8 套）
   均附带完整的无 Key 离线演示批改数据（demoSampleDraft / demoReview / demoAiAnalysis）
   ========================================================================== */
(function () {
  var TRANSLATIONS = [
    /* ==================== CET-4 翻译真题 (3 道) ==================== */
    {
      id: "cet4-tr-01",
      level: "CET-4",
      no: "01",
      source: "CET-4 真题精选 // 传统文化",
      title: "中国竹文化",
      chinese:
        "竹子在中国文化中占据着独特地位。几千年来，古人不仅用竹子建造房屋、制作乐器和造纸，还将其视为谦逊与坚韧的象征。即使在严寒的冬季，竹子依然四季常青、挺拔不屈。如今，随着绿色环保理念的普及，竹制品作为一种可持续的替代材料，正受到越来越多国内外消费者的青睐。",
      hints: [
        { zh: "占据独特地位", en: "occupy a unique position" },
        { zh: "谦逊与坚韧", en: "modesty and resilience" },
        { zh: "可持续的替代材料", en: "sustainable alternative material" }
      ],
      reference:
        "Bamboo occupies a unique position in Chinese culture. For thousands of years, ancient Chinese people not only used bamboo to build houses, make musical instruments and produce paper, but also regarded it as a symbol of modesty and resilience. Even in the freezing winter, bamboo remains evergreen and stands upright without yielding. Nowadays, with the growing popularity of green environmental concepts, bamboo products, as a sustainable alternative material, are gaining increasing favor among consumers at home and abroad.",
      demoSampleDraft:
        "Bamboo takes a unique place in Chinese culture. For thousands years, ancient people not only used bamboo to build house, make music instruments and paper, also saw it as a symbol of modest and tough. Even in cold winter, bamboo still keeps green and stands straight. Today, with green protection idea becoming popular, bamboo products as a sustainable alternative material is favored by more and more domestic and foreign consumers.",
      demoReview: {
        score: 12.5,
        comment:
          "整体句架完整，准确传达了四句原文的核心语义；主要扣分点集中在固定搭配（thousands of years / not only...but also）、词性误用（modest/tough 作介词宾语）及主谓一致（products...are）。",
        sentence_reviews: [
          {
            chinese: "竹子在中国文化中占据着独特地位。",
            user_translation: "Bamboo takes a unique place in Chinese culture.",
            is_good: true,
            issue_tag: "地道达意",
            explanation: "主谓宾表达自然，若将 takes a unique place 升级为 occupies a unique position 更具书面正式感。",
            corrected: "Bamboo occupies a unique position in Chinese culture."
          },
          {
            chinese: "几千年来，古人不仅用竹子建造房屋、制作乐器和造纸，还将其视为谦逊与坚韧的象征。",
            user_translation:
              "For thousands years, ancient people not only used bamboo to build house, make music instruments and paper, also saw it as a symbol of modest and tough.",
            is_good: false,
            issue_tag: "词性与搭配",
            explanation:
              "1) thousands 后漏掉介词 of；2) 乐器应为 musical instruments；3) not only 后半句需搭配 but also；4) 介词 of 后应接名词 modesty and resilience 而非形容词 modest and tough。",
            corrected:
              "For thousands of years, ancient people not only used bamboo to build houses, make musical instruments and paper, but also regarded it as a symbol of modesty and resilience."
          },
          {
            chinese: "即使在严寒的冬季，竹子依然四季常青、挺拔不屈。",
            user_translation: "Even in cold winter, bamboo still keeps green and stands straight.",
            is_good: false,
            issue_tag: "中式连词冗余",
            explanation:
              "英文中 Even 引导让步状语时，主句不宜再叠用粗糙的 still keeps green；改用 remains evergreen and upright 更精准洗练。",
            corrected: "Even in the severe winter, bamboo remains evergreen and stands upright."
          },
          {
            chinese: "如今，随着绿色环保理念的普及，竹制品作为一种可持续的替代材料，正受到越来越多国内外消费者的青睐。",
            user_translation:
              "Today, with green protection idea becoming popular, bamboo products as a sustainable alternative material is favored by more and more domestic and foreign consumers.",
            is_good: false,
            issue_tag: "主谓一致",
            explanation:
              "主语 bamboo products 为复数，系动词必须用 are 而非 is（不受插入语 as a...material 影响）。",
            corrected:
              "Today, with green concepts becoming popular, bamboo products, as a sustainable alternative material, are favored by an increasing number of domestic and foreign consumers."
          }
        ],
        high_score_version:
          "Bamboo occupies a unique position in Chinese culture. For thousands of years, ancient Chinese people not only used bamboo to build houses, make musical instruments and produce paper, but also regarded it as a symbol of modesty and resilience. Even in the freezing winter, bamboo remains evergreen and stands upright without yielding. Nowadays, with the growing popularity of green environmental concepts, bamboo products, as a sustainable alternative material, are gaining increasing favor among consumers at home and abroad.",
        key_phrases: [
          {
            en: "a symbol of modesty and resilience",
            zh: "谦逊与坚韧的象征",
            example: "Pine and bamboo have long been admired as symbols of modesty and resilience."
          },
          {
            en: "remain evergreen",
            zh: "四季常青",
            example: "These conifers remain evergreen throughout the harsh northern winter."
          },
          {
            en: "sustainable alternative",
            zh: "可持续替代方案/材料",
            example: "Bamboo fiber offers a sustainable alternative to single-use plastics."
          }
        ]
      }
    },
    {
      id: "cet4-tr-02",
      level: "CET-4",
      no: "02",
      source: "CET-4 真题精选 // 历史地理",
      title: "江南水乡乌镇",
      chinese:
        "乌镇是浙江省一座有着一千三百多年历史的江南水乡古镇。纵横交错的河道将小镇划分为四个区域，古老的石桥把两岸居民的生活紧密相连。清晨薄雾笼罩河面，白墙黑瓦的传统民居倒映在水中，宛如一幅水墨画。近年来，乌镇在妥善保护历史建筑的同时，也成为了世界互联网大会的永久举办地。",
      hints: [
        { zh: "纵横交错的河道", en: "crisscrossing waterways" },
        { zh: "白墙黑瓦", en: "white walls and black tiles" },
        { zh: "永久举办地", en: "permanent venue" }
      ],
      reference:
        "Wuzhen is an ancient riverside town south of the Yangtze River in Zhejiang Province, boasting a history of more than 1,300 years. Crisscrossing waterways divide the town into four districts, while ancient stone bridges closely connect the lives of residents on both banks. When morning mist shrouds the river, traditional dwellings with white walls and black tiles are reflected in the water, resembling an ink-wash painting. In recent years, while properly preserving its historic architecture, Wuzhen has also become the permanent venue for the World Internet Conference.",
      demoSampleDraft:
        "Wuzhen is an old water town in Zhejiang Province which has more than 1,300 years history. Crossing rivers divide the town into four parts, and old stone bridges connect residents' life on two sides closely. In the morning mist covers the river, traditional houses with white walls and black tiles reflect in water like an ink painting. Recently, when protecting historic buildings properly, Wuzhen also became the permanent place of World Internet Conference.",
      demoReview: {
        score: 12.0,
        comment:
          "叙事脉络清晰，空间描写到位；需注意名词所有格与数词连用规范、主动与被动语态（be reflected in）以及近年来（In recent years）对应的现在完成时。",
        sentence_reviews: [
          {
            chinese: "乌镇是浙江省一座有着一千三百多年历史的江南水乡古镇。",
            user_translation:
              "Wuzhen is an old water town in Zhejiang Province which has more than 1,300 years history.",
            is_good: false,
            issue_tag: "定语结构",
            explanation: "1,300 years history 语法不当，应写作 a history of more than 1,300 years。",
            corrected:
              "Wuzhen is an ancient water town in Zhejiang Province with a history of more than 1,300 years."
          },
          {
            chinese: "纵横交错的河道将小镇划分为四个区域，古老的石桥把两岸居民的生活紧密相连。",
            user_translation:
              "Crossing rivers divide the town into four parts, and old stone bridges connect residents' life on two sides closely.",
            is_good: true,
            issue_tag: "结构达意",
            explanation: "并列分句清晰自然，若将 Crossing rivers 优化为 Crisscrossing waterways、two sides 改为 both banks 更地道。",
            corrected:
              "Crisscrossing waterways divide the town into four districts, and ancient stone bridges closely connect the lives of residents on both banks."
          },
          {
            chinese: "清晨薄雾笼罩河面，白墙黑瓦的传统民居倒映在水中，宛如一幅水墨画。",
            user_translation:
              "In the morning mist covers the river, traditional houses with white walls and black tiles reflect in water like an ink painting.",
            is_good: false,
            issue_tag: "逗号粘连与语态",
            explanation:
              "两个完整主谓句之间缺少连词（Comma Splice），且“倒映在水中”应用被动 are reflected in the water。",
            corrected:
              "As morning mist covers the river, traditional houses with white walls and black tiles are reflected in the water like an ink-wash painting."
          },
          {
            chinese: "近年来，乌镇在妥善保护历史建筑的同时，也成为了世界互联网大会的永久举办地。",
            user_translation:
              "Recently, when protecting historic buildings properly, Wuzhen also became the permanent place of World Internet Conference.",
            is_good: false,
            issue_tag: "时态与选词",
            explanation: "“近年来”应用 In recent years 并搭配现在完成时 has become；“举办地”用 venue 比 place 更准确。",
            corrected:
              "In recent years, while properly preserving its historic architecture, Wuzhen has also become the permanent venue for the World Internet Conference."
          }
        ],
        high_score_version:
          "Wuzhen is an ancient riverside town south of the Yangtze River in Zhejiang Province, boasting a history of more than 1,300 years. Crisscrossing waterways divide the town into four districts, while ancient stone bridges closely connect the lives of residents on both banks. When morning mist shrouds the river, traditional dwellings with white walls and black tiles are reflected in the water, resembling an ink-wash painting. In recent years, while properly preserving its historic architecture, Wuzhen has also become the permanent venue for the World Internet Conference.",
        key_phrases: [
          {
            en: "boast a history of",
            zh: "拥有……的历史",
            example: "The ancient city boasts a history of over two millennia."
          },
          {
            en: "be reflected in the water",
            zh: "倒映在水中",
            example: "Stone pavilions are clearly reflected in the calm lake water."
          },
          {
            en: "permanent venue",
            zh: "永久举办地",
            example: "The town was selected as the permanent venue for the annual summit."
          }
        ]
      }
    },
    {
      id: "cet4-tr-03",
      level: "CET-4",
      no: "03",
      source: "CET-4 真题精选 // 科技民生",
      title: "高铁改变城乡出行",
      chinese:
        "过去十几年里，中国建成了世界上规模最大的高速铁路网。高铁以准时、平稳和高效著称，大幅缩短了城市之间的通行时间。如今，人们上午还在北方城市开会，傍晚就能回到南方家中与家人共进晚餐。便捷的铁路交通不仅方便了公众日常通勤与旅游，也为沿线地区的经济繁荣注入了新动力。",
      hints: [
        { zh: "高速铁路网", en: "high-speed rail network" },
        { zh: "以……著称", en: "be renowned for / be characterized by" },
        { zh: "注入新动力", en: "inject new impetus into" }
      ],
      reference:
        "Over the past decade or so, China has built the largest high-speed rail network in the world. Renowned for its punctuality, smoothness and efficiency, high-speed rail has dramatically shortened travel time between cities. Today, people can attend a meeting in a northern city in the morning and return home in the south to have dinner with their families by evening. Convenient rail transport has not only facilitated daily commuting and tourism for the public, but also injected new impetus into the economic prosperity of regions along the lines.",
      demoSampleDraft:
        "In the past more than ten years, China built the world's largest high-speed railway network. High-speed train is famous for on time, smooth and efficient, greatly shortening the travel time between cities. Now people have meeting in northern city in morning, and can go back southern home for dinner in evening. Convenient railway not only facilitates people's commute and travel, but also brings new power to economic prosperity along the line.",
      demoReview: {
        score: 11.5,
        comment:
          "核心信息无遗漏，分词状语 shortening 使用得当；但在现在完成时、介词后接名词（for punctuality...）及冠词使用上有明显提升空间。",
        sentence_reviews: [
          {
            chinese: "过去十几年里，中国建成了世界上规模最大的高速铁路网。",
            user_translation:
              "In the past more than ten years, China built the world's largest high-speed railway network.",
            is_good: false,
            issue_tag: "时态错误",
            explanation: "Over/In the past... 是典型的现在完成时标志，谓语应使用 has built 而非一般过去时 built。",
            corrected:
              "Over the past decade or so, China has built the world's largest high-speed rail network."
          },
          {
            chinese: "高铁以准时、平稳和高效著称，大幅缩短了城市之间的通行时间。",
            user_translation:
              "High-speed train is famous for on time, smooth and efficient, greatly shortening the travel time between cities.",
            is_good: false,
            issue_tag: "介词宾语词性",
            explanation: "介词 for 后必须跟名词短语（punctuality, smoothness and efficiency），不能直接堆叠形容词和介词短语 on time。",
            corrected:
              "High-speed rail is renowned for its punctuality, smoothness and efficiency, greatly shortening travel time between cities."
          },
          {
            chinese: "如今，人们上午还在北方城市开会，傍晚就能回到南方家中与家人共进晚餐。",
            user_translation:
              "Now people have meeting in northern city in morning, and can go back southern home for dinner in evening.",
            is_good: false,
            issue_tag: "冠词缺失",
            explanation: "可数单数名词 meeting、northern city 前缺少不定冠词 a，morning/evening 前缺定冠词 the，return/go back 后需接 to。",
            corrected:
              "Nowadays, people can attend a meeting in a northern city in the morning and return home in the south for dinner in the evening."
          },
          {
            chinese: "便捷的铁路交通不仅方便了公众日常通勤与旅游，也为沿线地区的经济繁荣注入了新动力。",
            user_translation:
              "Convenient railway not only facilitates people's commute and travel, but also brings new power to economic prosperity along the line.",
            is_good: true,
            issue_tag: "结构稳健",
            explanation: "not only...but also 并列谓语工整；若将 brings new power 升级为 injects new impetus into 则更具高分质感。",
            corrected:
              "Convenient rail transport not only facilitates public commuting and tourism, but also injects new impetus into economic prosperity along the lines."
          }
        ],
        high_score_version:
          "Over the past decade or so, China has built the largest high-speed rail network in the world. Renowned for its punctuality, smoothness and efficiency, high-speed rail has dramatically shortened travel time between cities. Today, people can attend a meeting in a northern city in the morning and return home in the south to have dinner with their families by evening. Convenient rail transport has not only facilitated daily commuting and tourism for the public, but also injected new impetus into the economic prosperity of regions along the lines.",
        key_phrases: [
          {
            en: "punctuality, smoothness and efficiency",
            zh: "准时、平稳与高效",
            example: "Passengers choose high-speed trains for their punctuality, smoothness and efficiency."
          },
          {
            en: "facilitate daily commuting",
            zh: "方便日常通勤",
            example: "Subway extensions greatly facilitate daily commuting in metropolitan areas."
          },
          {
            en: "inject new impetus into",
            zh: "为……注入新动力",
            example: "Technological innovation has injected new impetus into regional prosperity."
          }
        ]
      }
    },

    /* ==================== CET-6 翻译真题 (3 道) ==================== */
    {
      id: "cet6-tr-01",
      level: "CET-6",
      no: "01",
      source: "CET-6 真题精选 // 建筑美学",
      title: "苏州古典园林",
      chinese:
        "苏州古典园林是中国传统造园艺术的巅峰之作，集中体现了古人“天人合一”的哲学思想。造园者善于在有限的城市空间内，通过叠山理水、栽植花木与配置亭台楼阁，营造出变幻无穷的自然山水意境。游人漫步于曲折的回廊之中，每移一步便能欣赏到截然不同的景致，即所谓“步移景异”。如今，多座苏州园林已被列入世界文化遗产名录，持续向世界展示东方审美的独特巧思。",
      hints: [
        { zh: "天人合一", en: "harmony between humanity and nature" },
        { zh: "亭台楼阁", en: "pavilions and terraces" },
        { zh: "世界文化遗产名录", en: "World Cultural Heritage List" }
      ],
      reference:
        "The Classical Gardens of Suzhou represent the pinnacle of traditional Chinese landscape design, vividly embodying the ancient philosophical ideal of harmony between humanity and nature. Within limited urban spaces, garden designers excelled at piling rocks, channeling water, planting flora, and arranging pavilions and terraces to create an endlessly shifting artistic conception of natural scenery. Strolling along winding corridors, visitors encounter a distinctly different view with every step, an effect known as 'changing scenery with each step.' Today, several Suzhou gardens have been inscribed on the World Cultural Heritage List, continuously showcasing the distinctive ingenuity of Eastern aesthetics to the world.",
      demoSampleDraft:
        "Suzhou classical gardens are the peak of traditional Chinese garden art, reflecting ancient people's philosophy of harmony between human and nature. Builders are good at using rocks, water, plants and pavilions in limited urban space to create endless natural landscape atmosphere. Visitors walk in winding corridors, every step can appreciate totally different view, which is called changing view with steps. Today, many Suzhou gardens were listed in World Cultural Heritage, showing unique wisdom of Eastern aesthetic to the world.",
      demoReview: {
        score: 12.5,
        comment:
          "具备六级复杂句式的组织意识，核心文化意象传达准确；主要问题在于古今时态区分（ancient builders 应用过去时或泛指）、every step 作主语的逻辑主语错位，以及 aesthetic 单复数与现在完成时被动语态。",
        sentence_reviews: [
          {
            chinese: "苏州古典园林是中国传统造园艺术的巅峰之作，集中体现了古人“天人合一”的哲学思想。",
            user_translation:
              "Suzhou classical gardens are the peak of traditional Chinese garden art, reflecting ancient people's philosophy of harmony between human and nature.",
            is_good: true,
            issue_tag: "分词伴随地道",
            explanation: "现在分词 reflecting 衔接自然；human 单用泛指人类建议改为 humanity 或 humans。",
            corrected:
              "The Classical Gardens of Suzhou represent the pinnacle of traditional Chinese garden art, embodying the ancient philosophy of harmony between humanity and nature."
          },
          {
            chinese: "造园者善于在有限的城市空间内，通过叠山理水、栽植花木与配置亭台楼阁，营造出变幻无穷的自然山水意境。",
            user_translation:
              "Builders are good at using rocks, water, plants and pavilions in limited urban space to create endless natural landscape atmosphere.",
            is_good: false,
            issue_tag: "选词精度",
            explanation: "造园者译为 Garden designers 更贴切；“山水意境”用 artistic conception of natural landscapes 远优于生硬的 atmosphere。",
            corrected:
              "Garden designers excelled at arranging rocks, water, plants and pavilions within limited urban spaces to create an endlessly varied conception of natural landscapes."
          },
          {
            chinese: "游人漫步于曲折的回廊之中，每移一步便能欣赏到截然不同的景致，即所谓“步移景异”。",
            user_translation:
              "Visitors walk in winding corridors, every step can appreciate totally different view, which is called changing view with steps.",
            is_good: false,
            issue_tag: "主语悬垂与逗号粘连",
            explanation:
              "every step 不能发出 appreciate 的动作（逻辑主语应是 visitors），且前后两个分句无连词直接用逗号连接。",
            corrected:
              "Strolling along winding corridors, visitors can appreciate a distinctly different view with every step, an effect known as 'scenery changing with every step.'"
          },
          {
            chinese: "如今，多座苏州园林已被列入世界文化遗产名录，持续向世界展示东方审美的独特巧思。",
            user_translation:
              "Today, many Suzhou gardens were listed in World Cultural Heritage, showing unique wisdom of Eastern aesthetic to the world.",
            is_good: false,
            issue_tag: "时态与词形",
            explanation: "“如今……已被列入”强调对现在的影响，需用 have been inscribed on；“审美/美学”学科名词应为复数形式 aesthetics。",
            corrected:
              "Today, several Suzhou gardens have been inscribed on the World Cultural Heritage List, continuously showcasing the distinctive ingenuity of Eastern aesthetics to the world."
          }
        ],
        high_score_version:
          "The Classical Gardens of Suzhou represent the pinnacle of traditional Chinese landscape design, vividly embodying the ancient philosophical ideal of harmony between humanity and nature. Within limited urban spaces, garden designers excelled at piling rocks, channeling water, planting flora, and arranging pavilions and terraces to create an endlessly shifting artistic conception of natural scenery. Strolling along winding corridors, visitors encounter a distinctly different view with every step, an effect known as 'changing scenery with each step.' Today, several Suzhou gardens have been inscribed on the World Cultural Heritage List, continuously showcasing the distinctive ingenuity of Eastern aesthetics to the world.",
        key_phrases: [
          {
            en: "embody the philosophical ideal of",
            zh: "体现……的哲学思想",
            example: "Classical courtyards embody the philosophical ideal of balance and restraint."
          },
          {
            en: "be inscribed on the World Cultural Heritage List",
            zh: "被列入世界文化遗产名录",
            example: "The ancient monument was inscribed on the World Cultural Heritage List in 1997."
          },
          {
            en: "distinctive ingenuity",
            zh: "独特巧思",
            example: "Mortise-and-tenon joints demonstrate the distinctive ingenuity of ancient craftsmen."
          }
        ]
      }
    },
    {
      id: "cet6-tr-02",
      level: "CET-6",
      no: "02",
      source: "CET-6 真题精选 // 文明互鉴",
      title: "景德镇青花瓷与海上丝路",
      chinese:
        "景德镇素有“千年瓷都”之称，其烧制的青花瓷以质地细腻、釉色清亮、纹饰典雅而享誉全球。自宋元至明清时期，数以百万计的精美瓷器经由海上丝绸之路远销亚非欧各国，不仅深刻影响了当地的饮食起居与审美风尚，也促进了东西方工艺技术的双向交流。如今，新一代青年陶艺家汇聚景德镇，将当代设计理念融入传统制瓷技艺，使这一古老文化遗产焕发出蓬勃生机。",
      hints: [
        { zh: "青花瓷", en: "blue-and-white porcelain" },
        { zh: "海上丝绸之路", en: "Maritime Silk Road" },
        { zh: "焕发出蓬勃生机", en: "radiate vigorous vitality / take on new vitality" }
      ],
      reference:
        "Known as the 'Porcelain Capital of a Millennium,' Jingdezhen produces blue-and-white porcelain celebrated worldwide for its delicate texture, luminous glaze, and elegant patterns. From the Song and Yuan dynasties through the Ming and Qing periods, millions of exquisite porcelain wares were exported via the Maritime Silk Road to countries across Asia, Africa, and Europe, not only profoundly shaping local daily life and aesthetic tastes, but also facilitating two-way exchanges in craftsmanship between East and West. Today, a new generation of young ceramic artists are gathering in Jingdezhen to integrate contemporary design concepts into conventional porcelain-making techniques, breathing vigorous new vitality into this ancient cultural heritage.",
      demoSampleDraft:
        "Jingdezhen is known as thousand-year porcelain capital, and its blue-and-white porcelain is famous in the world for delicate quality, bright glaze and graceful pattern. From Song and Yuan to Ming and Qing dynasties, millions of fine porcelains sold abroad through Maritime Silk Road to Asia, Africa and Europe, which not only influenced local daily life and aesthetic style deeply, but also promoted two-way communication of craft technology. Nowadays, young ceramic artists gather in Jingdezhen, integrating contemporary design into traditional skills, making this ancient cultural heritage full of new vitality.",
      demoReview: {
        score: 13.0,
        comment:
          "长难句拆分与非谓语结构（integrating..., making...）运用纯熟，达六级高分段水准；注意 porcelain 作物质名词不可数，且“远销”需用被动语态 were exported。",
        sentence_reviews: [
          {
            chinese: "景德镇素有“千年瓷都”之称，其烧制的青花瓷以质地细腻、釉色清亮、纹饰典雅而享誉全球。",
            user_translation:
              "Jingdezhen is known as thousand-year porcelain capital, and its blue-and-white porcelain is famous in the world for delicate quality, bright glaze and graceful pattern.",
            is_good: true,
            issue_tag: "句式流畅",
            explanation: "整体通顺，capital 前补上定冠词 the，pattern 用复数 patterns 更严谨。",
            corrected:
              "Jingdezhen is known as the 'Millennium Porcelain Capital,' and its blue-and-white porcelain is renowned worldwide for its delicate texture, bright glaze and graceful patterns."
          },
          {
            chinese: "自宋元至明清时期，数以百万计的精美瓷器经由海上丝绸之路远销亚非欧各国，不仅深刻影响了当地的饮食起居与审美风尚，也促进了东西方工艺技术的双向交流。",
            user_translation:
              "From Song and Yuan to Ming and Qing dynasties, millions of fine porcelains sold abroad through Maritime Silk Road to Asia, Africa and Europe, which not only influenced local daily life and aesthetic style deeply, but also promoted two-way communication of craft technology.",
            is_good: false,
            issue_tag: "不可数名词与语态",
            explanation:
              "porcelain 为不可数名词，应写作 porcelain wares/pieces，且瓷器“被远销”应使用被动语态 were exported via the Maritime Silk Road。",
            corrected:
              "From the Song and Yuan to the Ming and Qing dynasties, millions of exquisite porcelain pieces were exported via the Maritime Silk Road to Asia, Africa and Europe, which not only profoundly influenced local daily life and aesthetic tastes, but also promoted two-way exchanges in craftsmanship."
          },
          {
            chinese: "如今，新一代青年陶艺家汇聚景德镇，将当代设计理念融入传统制瓷技艺，使这一古老文化遗产焕发出蓬勃生机。",
            user_translation:
              "Nowadays, young ceramic artists gather in Jingdezhen, integrating contemporary design into traditional skills, making this ancient cultural heritage full of new vitality.",
            is_good: true,
            issue_tag: "亮点分词衔接",
            explanation: "integrating... into... 用词精准，尾句也可升级为 breathing vigorous vitality into this ancient cultural heritage。",
            corrected:
              "Nowadays, a new generation of young ceramic artists gather in Jingdezhen, integrating contemporary design concepts into traditional porcelain-making skills and breathing vigorous vitality into this ancient cultural heritage."
          }
        ],
        high_score_version:
          "Known as the 'Porcelain Capital of a Millennium,' Jingdezhen produces blue-and-white porcelain celebrated worldwide for its delicate texture, luminous glaze, and elegant patterns. From the Song and Yuan dynasties through the Ming and Qing periods, millions of exquisite porcelain wares were exported via the Maritime Silk Road to countries across Asia, Africa, and Europe, not only profoundly shaping local daily life and aesthetic tastes, but also facilitating two-way exchanges in craftsmanship between East and West. Today, a new generation of young ceramic artists are gathering in Jingdezhen to integrate contemporary design concepts into conventional porcelain-making techniques, breathing vigorous new vitality into this ancient cultural heritage.",
        key_phrases: [
          {
            en: "delicate texture",
            zh: "质地细腻",
            example: "White porcelain from Song kilns is prized for its delicate texture."
          },
          {
            en: "integrate contemporary design into",
            zh: "将当代设计融入……",
            example: "Architects sought to integrate contemporary design into the historic district."
          },
          {
            en: "breathe new vitality into",
            zh: "使……焕发新生机",
            example: "Digital exhibitions have breathed new vitality into traditional museums."
          }
        ]
      }
    },
    {
      id: "cet6-tr-03",
      level: "CET-6",
      no: "03",
      source: "CET-6 真题精选 // 地理生态",
      title: "三江源生态保护",
      chinese:
        "地处青藏高原腹地的三江源地区是长江、黄河和澜沧江的发源地，素有“中华水塔”之称，对维系中国乃至亚洲的生态安全至关重要。过去曾因气候变化与过度放牧，这里的湿地萎缩、生物多样性面临严峻威胁。自三江源国家公园设立以来，通过实施退牧还草与生态移民等综合举措，高原生态系统逐步得以修复，藏羚羊与雪豹等珍稀野生动物种群数量显著回升。",
      hints: [
        { zh: "发源地", en: "headwaters / source region" },
        { zh: "生物多样性", en: "biodiversity" },
        { zh: "退牧还草", en: "returning grazing land to grassland" }
      ],
      reference:
        "Located in the hinterland of the Qinghai-Tibet Plateau, the Sanjiangyuan region forms the headwaters of the Yangtze, Yellow, and Lancang rivers; hailed as 'China's Water Tower,' it is crucial to maintaining ecological security in China and across Asia. In the past, due to climate change and overgrazing, its wetlands shrank and biodiversity faced severe threats. Since the establishment of Sanjiangyuan National Park, through comprehensive initiatives such as returning grazing land to grassland and ecological relocation, the plateau ecosystem has been gradually restored, witnessing a remarkable rebound in the populations of rare wildlife like Tibetan antelopes and snow leopards.",
      demoSampleDraft:
        "Located in the center of Qinghai-Tibet Plateau, Sanjiangyuan area is the source of Yangtze, Yellow and Lancang rivers, known as China's Water Tower, which is very important to maintain ecological safety of China and Asia. In the past because of climate change and too much grazing, wetlands reduced and biodiversity faced serious threat. Since Sanjiangyuan National Park established, by implementing comprehensive measures like returning grazing to grass, the plateau ecosystem restored gradually, and rare wild animals such as Tibetan antelopes and snow leopards increased significantly.",
      demoReview: {
        score: 12.0,
        comment:
          "过去分词前置定语 Located in... 开篇地道；失分点主要集中在主动与被动混淆（was established / has been restored）以及“动物数量增加”误写为“动物本身变大/增加”（populations increased）。",
        sentence_reviews: [
          {
            chinese: "地处青藏高原腹地的三江源地区是长江、黄河和澜沧江的发源地，素有“中华水塔”之称，对维系中国乃至亚洲的生态安全至关重要。",
            user_translation:
              "Located in the center of Qinghai-Tibet Plateau, Sanjiangyuan area is the source of Yangtze, Yellow and Lancang rivers, known as China's Water Tower, which is very important to maintain ecological safety of China and Asia.",
            is_good: true,
            issue_tag: "句架稳固",
            explanation: "专有名词江河与高原前建议补全定冠词 the；is crucial to maintaining 比 very important to maintain 更符合六级书面语。",
            corrected:
              "Located in the heart of the Qinghai-Tibet Plateau, the Sanjiangyuan region is the headwaters of the Yangtze, Yellow and Lancang rivers; known as 'China's Water Tower,' it is crucial to maintaining ecological security in China and even Asia."
          },
          {
            chinese: "过去曾因气候变化与过度放牧，这里的湿地萎缩、生物多样性面临严峻威胁。",
            user_translation:
              "In the past because of climate change and too much grazing, wetlands reduced and biodiversity faced serious threat.",
            is_good: false,
            issue_tag: "选词与可数名词",
            explanation: "“过度放牧”有精准合成词 overgrazing；reduce 多作及物动词，“萎缩”不及物用 shrank；threat 为可数名词需用 a severe threat 或 severe threats。",
            corrected:
              "In the past, due to climate change and overgrazing, wetlands shrank and biodiversity faced severe threats."
          },
          {
            chinese: "自三江源国家公园设立以来，通过实施退牧还草与生态移民等综合举措，高原生态系统逐步得以修复，藏羚羊与雪豹等珍稀野生动物种群数量显著回升。",
            user_translation:
              "Since Sanjiangyuan National Park established, by implementing comprehensive measures like returning grazing to grass, the plateau ecosystem restored gradually, and rare wild animals such as Tibetan antelopes and snow leopards increased significantly.",
            is_good: false,
            issue_tag: "被动语态与主语精度",
            explanation:
              "1) 公园“被设立”需用 was established；2) 生态系统“得以修复”需用现在完成时被动 has been gradually restored；3) 增加的是“种群数量（populations of rare wildlife）”而非动物个体本身。",
            corrected:
              "Since Sanjiangyuan National Park was established, by implementing comprehensive initiatives such as returning grazing land to grassland and ecological relocation, the plateau ecosystem has been gradually restored, and the populations of rare wildlife like Tibetan antelopes and snow leopards have rebounded remarkably."
          }
        ],
        high_score_version:
          "Located in the hinterland of the Qinghai-Tibet Plateau, the Sanjiangyuan region forms the headwaters of the Yangtze, Yellow, and Lancang rivers; hailed as 'China's Water Tower,' it is crucial to maintaining ecological security in China and across Asia. In the past, due to climate change and overgrazing, its wetlands shrank and biodiversity faced severe threats. Since the establishment of Sanjiangyuan National Park, through comprehensive initiatives such as returning grazing land to grassland and ecological relocation, the plateau ecosystem has been gradually restored, witnessing a remarkable rebound in the populations of rare wildlife like Tibetan antelopes and snow leopards.",
        key_phrases: [
          {
            en: "ecological security",
            zh: "生态安全",
            example: "Wetland conservation plays a vital role in regional ecological security."
          },
          {
            en: "comprehensive initiatives",
            zh: "综合举措",
            example: "Local authorities launched comprehensive initiatives to restore degraded grasslands."
          },
          {
            en: "a remarkable rebound",
            zh: "显著回升",
            example: "Conservation efforts led to a remarkable rebound in endangered species."
          }
        ]
      }
    }
  ];

  /* ==========================================================================
     CET-4 标准真题题库 (5 篇：涵盖短篇新闻 News Report、长对话 Long Conversation、篇章理解 Passage)
     + CET-6 进阶听力题库 (2 篇)
     说明：若配置了 audioUrl（如 "./audio/cet4-01.mp3"），播放器自动优先使用 HTML5 <audio> 加载；
          若 audioUrl 为空（或本地音频不存在），自动降级为 Web Speech TTS，且长对话按说话人角色自动分配男/女音色交替朗读。
     ========================================================================== */
  var LISTENINGS = [
    /* ---------- CET-4 No.01 // 短篇新闻 News Report ---------- */
    {
      id: "cet4-ls-01",
      level: "CET-4",
      no: "01",
      category: "News Report",
      type: "NEWS REPORT // 短篇新闻",
      title: "北极全球种子库地下扩建工程",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          speaker: "narrator",
          start: 0,
          end: 7,
          en: "Engineers in Norway have completed a major underground expansion of the Svalbard Global Seed Vault deep inside the Arctic Circle.",
          zh: "挪威工程师已完成位于北极圈深处的斯瓦尔巴全球种子库的一项重大地下扩建工程。"
        },
        {
          id: "s2",
          speaker: "narrator",
          start: 7,
          end: 15,
          en: "Built into a frozen mountainside, the vault serves as an emergency backup for global agriculture against climate catastrophes and plant diseases.",
          zh: "该种子库建于冰封的山体内部，作为全球农业应对气候灾难和植物病害的应急备份库。"
        },
        {
          id: "s3",
          speaker: "narrator",
          start: 15,
          end: 23,
          en: "Unusually warm Arctic summers in recent years caused melting snow to enter the outer access tunnel, prompting authorities to reinforce its waterproof structure.",
          zh: "近年来异常温暖的北极夏季导致融雪渗入外部通道，促使管理机构加固其防水结构。"
        },
        {
          id: "s4",
          speaker: "narrator",
          start: 23,
          end: 31,
          en: "The newly upgraded facility adds two cooling chambers capable of maintaining a constant temperature of minus eighteen degrees Celsius.",
          zh: "新升级的设施增加了两个冷却舱，能够维持零下 18 摄氏度的恒定低温。"
        },
        {
          id: "s5",
          speaker: "narrator",
          start: 31,
          end: 39,
          en: "Last week, over thirty thousand new seed samples from twenty-three research institutes arrived, including drought-tolerant wheat and wild rice varieties.",
          zh: "上周，来自 23 家研究机构的超过三万份新种子样本运抵此处，其中包括耐旱小麦和野生稻品种。"
        },
        {
          id: "s6",
          speaker: "narrator",
          start: 39,
          end: 46,
          en: "Researchers emphasize that preserving diverse crop genetics today is essential to securing food supplies for future generations.",
          zh: "研究人员强调，如今保存多样化的作物基因对于保障子孙后代的粮食供应至关重要。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-01-q1",
          no: 1,
          prompt: "What is the primary purpose of the Svalbard Global Seed Vault mentioned in the report?",
          options: {
            A: "To test commercial fertilizers in polar climates.",
            B: "To safeguard backup crop seeds against global crises.",
            C: "To export Arctic wild plants to tropical farms.",
            D: "To train engineers in underground tunnel construction."
          },
          answer: "B",
          evidenceSentenceId: "s2",
          explanation: "原文第 2 句指出该库作为全球农业应对气候灾难和植物病害的应急备份（emergency backup for global agriculture）。",
          demoAiAnalysis: {
            synonymMap: "原文 serves as an emergency backup for global agriculture against climate catastrophes <-> 正确项 B: safeguard backup crop seeds against global crises。",
            distractorAnalysis: "A 项 commercial fertilizers 无中生有；C 项 export 偷换概念；D 项借首句 Engineers 制造表层词汇干扰。"
          }
        },
        {
          id: "cet4-ls-01-q2",
          no: 2,
          prompt: "Why did authorities decide to reinforce the vault's outer tunnel?",
          options: {
            A: "Frequent earthquakes damaged the mountain rock.",
            B: "Tourists requested wider access corridors.",
            C: "Melting snow seeped in during unusually warm summers.",
            D: "The old cooling machines consumed excessive electricity."
          },
          answer: "C",
          evidenceSentenceId: "s3",
          explanation: "原文第 3 句明确提到异常温暖的夏季导致融雪进入外部通道（caused melting snow to enter the outer access tunnel）。",
          demoAiAnalysis: {
            synonymMap: "原文 melting snow to enter the outer access tunnel <-> 正确项 C: Melting snow seeped in。",
            distractorAnalysis: "D 项借第 4 句 cooling chambers 嫁接因果，原文并未提及耗电量过大。"
          }
        },
        {
          id: "cet4-ls-01-q3",
          no: 3,
          prompt: "What arrived at the upgraded facility last week?",
          options: {
            A: "Over 30,000 crop seed samples from research institutes.",
            B: "Twenty-three automated harvesting robots.",
            C: "A team of international climate negotiators.",
            D: "Funding documents from domestic supermarkets."
          },
          answer: "A",
          evidenceSentenceId: "s5",
          explanation: "原文第 5 句指出上周有来自 23 家研究机构的逾 30,000 份种子样本运抵。",
          demoAiAnalysis: {
            synonymMap: "原文 over thirty thousand new seed samples from twenty-three research institutes <-> 正确项 A 数字与主体完全吻合。",
            distractorAnalysis: "B 项故意提取原文数字 Twenty-three 偷换修饰对象（属典型数字张冠李戴陷阱）。"
          }
        }
      ]
    },

    /* ---------- CET-4 No.02 // 短篇新闻 News Report ---------- */
    {
      id: "cet4-ls-02",
      level: "CET-4",
      no: "02",
      category: "News Report",
      type: "NEWS REPORT // 短篇新闻",
      title: "荷兰城市启用太阳能发电自行车道",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          speaker: "narrator",
          start: 0,
          end: 7,
          en: "Transportation authorities in the Netherlands have unveiled a two-kilometer solar-powered bicycle lane connecting two suburban commuter towns.",
          zh: "荷兰交通部门近日启用了一条长两公里、连接两座郊区通勤城镇的太阳能发电自行车道。"
        },
        {
          id: "s2",
          speaker: "narrator",
          start: 7,
          end: 15,
          en: "Unlike conventional rooftop panels, the bike path is paved with concrete modules embedded with solar cells and coated in non-slip tempered glass.",
          zh: "与传统的屋顶太阳能板不同，这条自行车道由嵌有太阳能电池并覆有防滑钢化玻璃的混凝土模块铺设而成。"
        },
        {
          id: "s3",
          speaker: "narrator",
          start: 15,
          end: 23,
          en: "Electricity generated during daylight hours powers nearby street lamps, traffic signals, and public charging stations for electric bicycles.",
          zh: "白天产生的电力可为附近的路灯、交通信号灯以及电动自行车公共充电站供电。"
        },
        {
          id: "s4",
          speaker: "narrator",
          start: 23,
          end: 31,
          en: "During its first six months of trial operation, the lane exceeded engineering expectations by producing enough clean energy to supply forty households.",
          zh: "在试运行的前六个月里，该车道表现超出工程预期，产出的清洁能源足以满足四十户家庭的用电需求。"
        },
        {
          id: "s5",
          speaker: "narrator",
          start: 31,
          end: 39,
          en: "Critics initially worried about high construction costs and winter snow coverage, yet built-in heating wires kept the surface ice-free during frosty mornings.",
          zh: "批评人士起初担忧建设成本高昂及冬季积雪覆盖问题，但内置加热丝使路面在霜冻清晨保持无冰状态。"
        },
        {
          id: "s6",
          speaker: "narrator",
          start: 39,
          end: 46,
          en: "Officials plan to utilize similar solar paving on bus stops and campus walkways where rooftop space is limited.",
          zh: "有关部门计划在屋顶空间有限的公交站台和大学校园步道推广类似的太阳能铺装技术。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-02-q1",
          no: 1,
          prompt: "What makes the surface of the new solar bicycle lane safe for cyclists?",
          options: {
            A: "It is covered with soft recycled rubber.",
            B: "It is coated with non-slip tempered glass.",
            C: "It blocks rain with an overhead plastic roof.",
            D: "It restricts riding speed to ten kilometers per hour."
          },
          answer: "B",
          evidenceSentenceId: "s2",
          explanation: "原文第 2 句指出混凝土模块嵌有太阳能电池，表面涂覆了防滑钢化玻璃（coated in non-slip tempered glass）。",
          demoAiAnalysis: {
            synonymMap: "原文 coated in non-slip tempered glass <-> 正确项 B 原词精准对应。",
            distractorAnalysis: "C 项借第 2 句 rooftop panels 反向捏造顶棚，原文恰恰强调无需占用屋顶。"
          }
        },
        {
          id: "cet4-ls-02-q2",
          no: 2,
          prompt: "How did the solar bike path perform during its six-month trial?",
          options: {
            A: "It generated more electricity than engineers had anticipated.",
            B: "It cracked repeatedly under heavy delivery trucks.",
            C: "It failed to operate during cloudy autumn weeks.",
            D: "It reduced local bus fares by forty percent."
          },
          answer: "A",
          evidenceSentenceId: "s4",
          explanation: "原文第 4 句指出试运行前六个月发电量超出工程预期（exceeded engineering expectations）。",
          demoAiAnalysis: {
            synonymMap: "原文 exceeded engineering expectations by producing enough clean energy <-> 正确项 A: generated more electricity than engineers had anticipated（exceeded expectations = more than anticipated）。",
            distractorAnalysis: "D 项将原文数字 forty households（四十户家庭）偷换为 forty percent（百分之四十）。"
          }
        },
        {
          id: "cet4-ls-02-q3",
          no: 3,
          prompt: "How does the lane handle frost and snow on cold winter mornings?",
          options: {
            A: "Volunteers sweep the glass panels every two hours.",
            B: "Chemical salt is sprayed automatically at dawn.",
            C: "Internal heating wires prevent ice from forming on the path.",
            D: "The lane closes to the public from December to February."
          },
          answer: "C",
          evidenceSentenceId: "s5",
          explanation: "原文第 5 句说明内置加热丝（built-in heating wires）使路面在结霜清晨保持无冰。",
          demoAiAnalysis: {
            synonymMap: "原文 built-in heating wires kept the surface ice-free <-> 正确项 C: Internal heating wires prevent ice from forming（built-in = internal，kept ice-free = prevent ice from forming）。",
            distractorAnalysis: "A、B、D 均为常见冬季除雪常识臆测，与原文技术方案不符。"
          }
        }
      ]
    },

    /* ---------- CET-4 No.03 // 长对话 Long Conversation (男女交替音色) ---------- */
    {
      id: "cet4-ls-03",
      level: "CET-4",
      no: "03",
      category: "Long Conversation",
      type: "LONG CONVERSATION // 长对话",
      title: "城市社区夜间静音图书馆试点",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          speaker: "female",
          start: 0,
          end: 7,
          en: "Woman: Have you noticed that the municipal library branch near the subway station stays lit until midnight now?",
          zh: "女：你注意到地铁站附近的市图书馆分馆现在一直亮灯到午夜了吗？"
        },
        {
          id: "s2",
          speaker: "male",
          start: 7,
          end: 15,
          en: "Man: Yes, I went there on Tuesday evening. It is part of a three-month pilot program offering quiet study desks for commuters and young professionals.",
          zh: "男：注意到了，我周二晚上刚去过。那是一项为期三个月的试点计划，专门为通勤族和年轻职场人提供安静的自习桌。"
        },
        {
          id: "s3",
          speaker: "female",
          start: 15,
          end: 22,
          en: "Woman: Does it require an annual membership fee to reserve a seat after eight p.m.?",
          zh: "女：晚上八点以后预约座位需要交年度会员费吗？"
        },
        {
          id: "s4",
          speaker: "male",
          start: 22,
          end: 30,
          en: "Man: Not at all. Admission is completely free, though visitors must scan their digital reader card and book a desk two hours in advance.",
          zh: "男：完全不用。入场完全免费，不过读者需要扫描电子借阅证并提前两小时预约书桌。"
        },
        {
          id: "s5",
          speaker: "female",
          start: 30,
          end: 38,
          en: "Woman: That sounds practical. Studying at home can be distracting, while coffee shops are often too noisy and expensive in the evening.",
          zh: "女：听起来很实用。在家学习容易分心，而咖啡馆晚上往往又吵又贵。"
        },
        {
          id: "s6",
          speaker: "male",
          start: 38,
          end: 46,
          en: "Man: Exactly. To keep operating costs low, late-night borrowing counters are closed, and automated self-service kiosks handle book returns.",
          zh: "男：确实如此。为了控制运营成本，夜间人工借阅台不开放，改由自助终端机处理还书。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-03-q1",
          no: 1,
          prompt: "Who is the late-night library pilot program mainly designed to serve?",
          options: {
            A: "Primary school students waiting for school buses.",
            B: "Retired residents organizing choir rehearsals.",
            C: "Commuters and young working professionals.",
            D: "Foreign tourists looking for overnight accommodation."
          },
          answer: "C",
          evidenceSentenceId: "s2",
          explanation: "男士在第 2 句指出试点旨在为 commuters and young professionals 提供安静书桌。",
          demoAiAnalysis: {
            synonymMap: "原文 commuters and young professionals <-> 正确项 C: Commuters and young working professionals。",
            distractorAnalysis: "D 项 overnight accommodation 曲解了 stays lit until midnight（开放至午夜而非过夜住宿）。"
          }
        },
        {
          id: "cet4-ls-03-q2",
          no: 2,
          prompt: "What must visitors do to use a desk during the late-night hours?",
          options: {
            A: "Pay a monthly subscription fee in cash.",
            B: "Reserve a seat two hours ahead with a digital reader card.",
            C: "Bring a printed recommendation letter from an employer.",
            D: "Volunteer at the circulation counter once a week."
          },
          answer: "B",
          evidenceSentenceId: "s4",
          explanation: "第 4 句说明入馆免费，但必须使用电子读者卡提前两小时预约座位。",
          demoAiAnalysis: {
            synonymMap: "原文 book a desk two hours in advance <-> 正确项 B: Reserve a seat two hours ahead（book = reserve，in advance = ahead）。",
            distractorAnalysis: "A 项利用女士提问中的 membership fee 设陷，被男士用 Not at all 直接否定。"
          }
        },
        {
          id: "cet4-ls-03-q3",
          no: 3,
          prompt: "How does the library branch keep its evening operating expenses low?",
          options: {
            A: "By turning off heating throughout the reading hall.",
            B: "By charging extra fees for wireless internet access.",
            C: "By closing staffed counters and using self-service kiosks.",
            D: "By limiting entry to twenty readers per week."
          },
          answer: "C",
          evidenceSentenceId: "s6",
          explanation: "第 6 句说明为降低运营成本，夜间人工柜台关闭，由自助机（automated self-service kiosks）处理归还。",
          demoAiAnalysis: {
            synonymMap: "原文 late-night borrowing counters are closed, and automated self-service kiosks handle book returns <-> 正确项 C。",
            distractorAnalysis: "A、B、D 均为主观臆测的省钱方式，原文未提及。"
          }
        }
      ]
    },

    /* ---------- CET-4 No.04 // 长对话 Long Conversation (男女交替音色) ---------- */
    {
      id: "cet4-ls-04",
      level: "CET-4",
      no: "04",
      category: "Long Conversation",
      type: "LONG CONVERSATION // 长对话",
      title: "大学生暑期博物馆策展实习申请",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          speaker: "male",
          start: 0,
          end: 7,
          en: "Man: Hi Clara, I heard you just came back from an interview at the City Museum. Did you apply for a tour guide position?",
          zh: "男：嗨，克拉拉，听说你刚从市博物馆面试回来。你申请的是讲解员岗位吗？"
        },
        {
          id: "s2",
          speaker: "female",
          start: 7,
          end: 15,
          en: "Woman: Actually, I applied for their summer curatorial internship in the ancient ceramics department, mainly assisting with bilingual exhibition labels.",
          zh: "女：其实我申请的是他们古代陶瓷部的暑期策展实习生，主要协助撰写双语展品说明牌。"
        },
        {
          id: "s3",
          speaker: "male",
          start: 15,
          end: 22,
          en: "Man: That fits your history major so well! Were there many candidates competing for the internship?",
          zh: "男：那太契合你的历史专业了！竞争这个实习岗位的应聘者多吗？"
        },
        {
          id: "s4",
          speaker: "female",
          start: 22,
          end: 30,
          en: "Woman: Over sixty students submitted applications before the deadline, and twelve of us were shortlisted for today's practical translation test.",
          zh: "女：截止日期前有六十多名学生提交了申请，我们十二个人入围了今天的现场实操翻译测试。"
        },
        {
          id: "s5",
          speaker: "male",
          start: 30,
          end: 37,
          en: "Man: Does the museum provide campus accommodation or a daily meal allowance during July and August?",
          zh: "男：七八月份实习期间，博物馆提供住宿或者每日餐补吗？"
        },
        {
          id: "s6",
          speaker: "female",
          start: 37,
          end: 45,
          en: "Woman: They don't offer dormitories, so I'll stay in my campus dorm, but interns receive free cafeteria lunches, transit subsidies, and an official certificate.",
          zh: "女：他们不提供宿舍，所以我会住在学校宿舍里；不过实习生有免费员工食堂午餐、交通补贴以及官方实习证书。"
        },
        {
          id: "s7",
          speaker: "male",
          start: 45,
          end: 51,
          en: "Man: When will you find out the final result?",
          zh: "男：你什么时候能知道最终录取结果？"
        },
        {
          id: "s8",
          speaker: "female",
          start: 51,
          end: 58,
          en: "Woman: The department supervisor promised to send email notifications before next Wednesday afternoon so admitted interns can attend Friday's orientation.",
          zh: "女：部门主管承诺在下周三下午前发送邮件通知，以便录取的实习生参加周五的岗前培训。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-04-q1",
          no: 1,
          prompt: "What will Clara mainly help with if she gets the museum internship?",
          options: {
            A: "Selling souvenir brochures at the ticket office.",
            B: "Repairing broken bronze statues in the laboratory.",
            C: "Preparing bilingual descriptions for ceramic exhibits.",
            D: "Inspecting security cameras in the underground vault."
          },
          answer: "C",
          evidenceSentenceId: "s2",
          explanation: "女士在第 2 句说明她申请的是古代陶瓷部策展实习，主要协助撰写双语展品标签（bilingual exhibition labels）。",
          demoAiAnalysis: {
            synonymMap: "原文 ancient ceramics department, mainly assisting with bilingual exhibition labels <-> 正确项 C: Preparing bilingual descriptions for ceramic exhibits（labels = descriptions）。",
            distractorAnalysis: "男士首句提到的 tour guide 被女士用 Actually 直接纠正，属对话开头常见试探性否定陷阱。"
          }
        },
        {
          id: "cet4-ls-04-q2",
          no: 2,
          prompt: "What benefit will the museum provide to its summer interns?",
          options: {
            A: "Free single rooms in a nearby hotel.",
            B: "Complimentary lunches and public transport subsidies.",
            C: "Full tuition waivers for the upcoming autumn semester.",
            D: "Discounted air tickets for overseas field trips."
          },
          answer: "B",
          evidenceSentenceId: "s6",
          explanation: "第 6 句指出虽然不提供住宿，但实习生享有免费食堂午餐、交通补贴和实习证书。",
          demoAiAnalysis: {
            synonymMap: "原文 free cafeteria lunches, transit subsidies <-> 正确项 B: Complimentary lunches and public transport subsidies（free = complimentary，transit = public transport）。",
            distractorAnalysis: "A 项与原文 They don't offer dormitories 相反。"
          }
        },
        {
          id: "cet4-ls-04-q3",
          no: 3,
          prompt: "Why will the museum send admission emails before next Wednesday afternoon?",
          options: {
            A: "So selected interns can join the orientation session on Friday.",
            B: "Because the museum building will close for roof maintenance.",
            C: "So candidates have time to mail back paper receipts.",
            D: "Because university final exams start on Thursday morning."
          },
          answer: "A",
          evidenceSentenceId: "s8",
          explanation: "末句说明下周三前发邮件是为了让录取者参加周五的迎新岗前培训（attend Friday's orientation）。",
          demoAiAnalysis: {
            synonymMap: "原文 so admitted interns can attend Friday's orientation <-> 正确项 A: So selected interns can join the orientation session on Friday（admitted = selected，attend = join）。",
            distractorAnalysis: "B、C、D 均为无原文依据的因果干扰。"
          }
        }
      ]
    },

    /* ---------- CET-4 No.05 // 篇章理解 Passage ---------- */
    {
      id: "cet4-ls-05",
      level: "CET-4",
      no: "05",
      category: "Passage",
      type: "PASSAGE // 篇章理解",
      title: "近海海草床生态修复与蓝碳固存",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          speaker: "narrator",
          start: 0,
          end: 8,
          en: "When people think of natural carbon sinks, tropical rainforests usually come to mind first, yet underwater seagrass meadows are far more efficient per square meter.",
          zh: "当人们想到天然碳汇时，脑海中首先浮现的往往是热带雨林，然而按每平方米计算，水下海草床的固碳效率要高得多。"
        },
        {
          id: "s2",
          speaker: "narrator",
          start: 8,
          end: 16,
          en: "Growing in shallow coastal waters, seagrass captures carbon dioxide through photosynthesis and locks it deep inside oxygen-poor seabed sediments for centuries.",
          zh: "海草生长在浅海沿岸水域，通过光合作用捕获二氧化碳，并将其封存在缺氧的海底沉积物深处长达数百年。"
        },
        {
          id: "s3",
          speaker: "narrator",
          start: 16,
          end: 24,
          en: "Beyond storing carbon, dense seagrass blades slow down coastal currents, trapping floating microplastics and providing safe nurseries for young fish.",
          zh: "除了储存碳之外，茂密的海草叶片还能减缓近海水流，拦截漂浮的微塑料，并为幼鱼提供安全的育幼栖息地。"
        },
        {
          id: "s4",
          speaker: "narrator",
          start: 24,
          end: 32,
          en: "Over the past half-century, however, nearly a third of global seagrass habitats have dwindled due to coastal dredging, chemical runoff, and boat anchors.",
          zh: "然而在过去半个世纪里，受海岸疏浚、化学径流和船锚拖拽影响，全球近三分之一的海草栖息地已经萎缩。"
        },
        {
          id: "s5",
          speaker: "narrator",
          start: 32,
          end: 40,
          en: "To reverse this decline, marine biologists have developed biodegradable hemp-fiber bags filled with sand and seagrass seeds that divers can place directly onto the sea floor.",
          zh: "为扭转这一衰退趋势，海洋生物学家研发了装满沙子和海草种子的可生物降解麻纤维袋，潜水员可将其直接布设在海底。"
        },
        {
          id: "s6",
          speaker: "narrator",
          start: 40,
          end: 48,
          en: "The weighted bags prevent ocean waves from washing the seeds away until strong roots take hold, boosting seedling survival rates threefold.",
          zh: "加重的麻袋能防止海浪在根系扎稳前冲走种子，从而将幼苗存活率提高了三倍。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-05-q1",
          no: 1,
          prompt: "How do underwater seagrass meadows compare with tropical rainforests according to the passage?",
          options: {
            A: "They cover ten times more surface area on Earth.",
            B: "They store carbon much more efficiently per unit area.",
            C: "They require warmer temperatures all year round.",
            D: "They attract far more international eco-tourists."
          },
          answer: "B",
          evidenceSentenceId: "s1",
          explanation: "首句对比热带雨林与海草床，指出海草床按每平方米计算固碳效率高得多（far more efficient per square meter）。",
          demoAiAnalysis: {
            synonymMap: "原文 far more efficient per square meter <-> 正确项 B: store carbon much more efficiently per unit area（per square meter = per unit area）。",
            distractorAnalysis: "A 项偷换了面积与单位面积效率的概念。"
          }
        },
        {
          id: "cet4-ls-05-q2",
          no: 2,
          prompt: "What has caused nearly one-third of global seagrass habitats to shrink?",
          options: {
            A: "Sudden volcanic eruptions on the ocean floor.",
            B: "Excessive harvesting of seagrass for human food.",
            C: "Coastal dredging, chemical pollution, and boat anchors.",
            D: "A sharp rise in wild shark populations."
          },
          answer: "C",
          evidenceSentenceId: "s4",
          explanation: "第 4 句指出海岸疏浚、化学径流污染和船锚破坏导致全球近三分之一海草栖息地萎缩。",
          demoAiAnalysis: {
            synonymMap: "原文 dwindled due to coastal dredging, chemical runoff, and boat anchors <-> 正确项 C（dwindled 同义替换题干 shrink，runoff 对应 pollution）。",
            distractorAnalysis: "A、B、D 均未在原文提及。"
          }
        },
        {
          id: "cet4-ls-05-q3",
          no: 3,
          prompt: "Why do marine biologists put sand and seagrass seeds inside biodegradable bags?",
          options: {
            A: "To keep waves from sweeping the seeds away before roots grow.",
            B: "To float the seeds across the ocean to distant islands.",
            C: "To change the color of shallow coastal water.",
            D: "To feed hungry crabs during the winter months."
          },
          answer: "A",
          evidenceSentenceId: "s6",
          explanation: "末句说明配重沙袋能防止海浪在海草生根前将种子冲走（prevent ocean waves from washing the seeds away until strong roots take hold）。",
          demoAiAnalysis: {
            synonymMap: "原文 prevent ocean waves from washing the seeds away until strong roots take hold <-> 正确项 A: keep waves from sweeping the seeds away before roots grow。",
            distractorAnalysis: "B 项 float 与原文 weighted bags（配重沉底袋）语义完全相反。"
          }
        }
      ]
    },

    /* ==================== CET-6 听力模拟套题 (2 篇) ==================== */
    {
      id: "cet6-ls-01",
      level: "CET-6",
      no: "01",
      type: "ACADEMIC LECTURE // 学术讲座",
      title: "城市热岛效应与通风微气候廊道",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          start: 0,
          end: 8,
          en: "In densely populated metropolises, summer evening temperatures can remain four to six degrees higher than in surrounding rural areas, a phenomenon known as the urban heat island effect.",
          zh: "在人口稠密的大都市，夏季夜间气温可能比周边乡村地区高出 4 到 6 度，这一现象被称为城市热岛效应。"
        },
        {
          id: "s2",
          start: 8,
          end: 17,
          en: "Conventional mitigation strategies have relied heavily on planting isolated street trees or installing reflective white roofs on commercial towers.",
          zh: "传统的缓解策略高度依赖种植孤立的行道树，或在商业高楼顶层铺设反光白屋顶。"
        },
        {
          id: "s3",
          start: 17,
          end: 26,
          en: "However, recent urban climate modeling demonstrates that scattered greenery yields limited cooling if tall glass skyscrapers block natural prevailing winds.",
          zh: "然而，近期的城市气候建模表明，如果高耸的玻璃摩天大楼阻挡了自然盛行风，零散绿植所能带来的降温效果十分有限。"
        },
        {
          id: "s4",
          start: 26,
          end: 35,
          en: "Instead, architects now advocate establishing continuous ventilation corridors aligned with river valleys and major avenues to flush trapped heat out of city centers.",
          zh: "相反，建筑师如今主张顺应河谷与主干道建立贯通的通风廊道，将滞留热量排出市中心。"
        },
        {
          id: "s5",
          start: 35,
          end: 44,
          en: "When combined with permeable pavements that absorb rainwater and release cooling moisture through evaporation, these corridors significantly reduce peak electricity demand for air conditioning.",
          zh: "当与能够吸收雨水并通过蒸发释放降温水汽的透水路面相结合时，这类廊道能显著降低空调的高峰电力需求。"
        },
        {
          id: "s6",
          start: 44,
          end: 52,
          en: "Ultimately, rethinking building geometry and airflow early in urban planning proves far more sustainable than compensating with energy-intensive mechanical cooling later.",
          zh: "归根结底，在城市规划早期重新审视建筑几何布局与气流走向，远比事后依靠高耗能的机械制冷来弥补更具可持续性。"
        }
      ],
      questions: [
        {
          id: "cet6-ls-01-q1",
          no: 1,
          prompt: "Why do scattered street trees often fail to cool dense city centers effectively?",
          options: {
            A: "Urban soil lacks essential minerals for tree roots.",
            B: "High-rise buildings obstruct natural wind circulation.",
            C: "Reflective roofs burn surrounding tree canopies.",
            D: "Exhaust fumes prevent leaves from absorbing sunlight."
          },
          answer: "B",
          evidenceSentenceId: "s3",
          explanation: "第 3 句转折指出，若高楼阻挡自然盛行风（tall glass skyscrapers block natural prevailing winds），零散绿化降温有限。",
          demoAiAnalysis: {
            synonymMap: "原文 tall glass skyscrapers block natural prevailing winds <-> 正确项 B: High-rise buildings obstruct natural wind circulation（skyscrapers = high-rise buildings，block = obstruct）。",
            distractorAnalysis: "C 项将第 2 句并列提及的 reflective white roofs 与 trees 强行捏造为破坏关系，属六级典型原词拼接干扰。"
          }
        },
        {
          id: "cet6-ls-01-q2",
          no: 2,
          prompt: "What solution do contemporary architects advocate according to the speaker?",
          options: {
            A: "Relocating all commercial towers to suburban hillsides.",
            B: "Replacing river valleys with underground highways.",
            C: "Creating unbroken airflow corridors along rivers and main avenues.",
            D: "Mandating central air conditioning in every historic district."
          },
          answer: "C",
          evidenceSentenceId: "s4",
          explanation: "第 4 句指出建筑师提倡顺沿河谷与主干道建立连续贯通的通风廊道（continuous ventilation corridors）。",
          demoAiAnalysis: {
            synonymMap: "原文 continuous ventilation corridors aligned with river valleys and major avenues <-> 正确项 C: unbroken airflow corridors along rivers and main avenues（continuous = unbroken，ventilation = airflow）。",
            distractorAnalysis: "B 项篡改了 river valleys 的用途（原文是利用河谷引导风道而非填埋修路）。"
          }
        },
        {
          id: "cet6-ls-01-q3",
          no: 3,
          prompt: "How do permeable pavements contribute to urban cooling?",
          options: {
            A: "By storing rainwater that evaporates to cool the air.",
            B: "By generating solar power for street lighting.",
            C: "By reflecting headlights away from glass facades.",
            D: "By accelerating vehicle traffic during rush hours."
          },
          answer: "A",
          evidenceSentenceId: "s5",
          explanation: "第 5 句说明透水路面吸收雨水并通过蒸发释放清凉水汽（absorb rainwater and release cooling moisture through evaporation）。",
          demoAiAnalysis: {
            synonymMap: "原文 absorb rainwater and release cooling moisture through evaporation <-> 正确项 A: storing rainwater that evaporates to cool the air。",
            distractorAnalysis: "其余三项均与 permeable pavements（透水铺装）的物理机制无关。"
          }
        },
        {
          id: "cet6-ls-01-q4",
          no: 4,
          prompt: "What conclusion does the speaker draw at the end of the lecture?",
          options: {
            A: "Mechanical air conditioning will soon become carbon-free.",
            B: "Early spatial and airflow planning outperforms post-construction mechanical cooling.",
            C: "Rural temperatures are rising faster than metropolitan temperatures.",
            D: "Glass facades should be completely banned in modern architecture."
          },
          answer: "B",
          evidenceSentenceId: "s6",
          explanation: "末句总结：在规划早期统筹建筑形态与气流，远比事后用高耗能机械制冷弥补更可持续。",
          demoAiAnalysis: {
            synonymMap: "原文 rethinking building geometry and airflow early... proves far more sustainable than compensating with energy-intensive mechanical cooling later <-> 正确项 B（proves far more sustainable 对应 outperforms）。",
            distractorAnalysis: "D 项 completely banned 属于绝对化极端词陷阱，六级听力中无明确原文支撑的绝对化表述通常为错项。"
          }
        }
      ]
    },
    {
      id: "cet6-ls-02",
      level: "CET-6",
      no: "02",
      type: "ACADEMIC LECTURE // 认知心理学讲座",
      title: "注意力残留与碎片化多任务损耗",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          start: 0,
          end: 8,
          en: "Many modern knowledge workers pride themselves on multitasking, rapidly switching between analytical reports, instant messages, and inbox notifications.",
          zh: "许多现代知识工作者以多线程处理任务为荣，在分析报告、即时消息和收件箱通知之间频繁切换。"
        },
        {
          id: "s2",
          start: 8,
          end: 17,
          en: "Yet cognitive laboratory experiments reveal that human attention does not snap cleanly from one unfinished task to the next like a light switch.",
          zh: "然而认知实验室研究表明，人类的注意力并不能像电灯开关那样，从一项未完成的任务干脆利落地切换到下一项。"
        },
        {
          id: "s3",
          start: 17,
          end: 26,
          en: "Instead, a portion of mental bandwidth remains stuck pondering the prior interrupted activity, a phenomenon psychologists term attention residue.",
          zh: "相反，一部分大脑带宽仍会滞留在思考前一项被打断的活动上，心理学家将这种现象称为“注意力残留”。"
        },
        {
          id: "s4",
          start: 26,
          end: 35,
          en: "Even a brief thirty-second glance at an unread email during complex problem-solving can impair cognitive performance for over fifteen minutes afterward.",
          zh: "即便在解决复杂问题期间只是花三十秒瞥一眼未读邮件，也会在此后十五分钟以上的时间里削弱认知表现。"
        },
        {
          id: "s5",
          start: 35,
          end: 44,
          en: "Interestingly, researchers found that jotting down a concise next-step plan before pausing an unfinished project substantially reduces this mental drag.",
          zh: "有趣的是，研究人员发现，在暂停未完成项目前写下简明的下一步计划，能大幅减轻这种思维拖累。"
        },
        {
          id: "s6",
          start: 44,
          end: 52,
          en: "Once the brain trusts that pending details are safely recorded on paper, it releases working memory to engage fully with the new task.",
          zh: "一旦大脑确信待办细节已安全记录在纸面上，它就会释放工作记忆，全身心投入到新任务之中。"
        }
      ],
      questions: [
        {
          id: "cet6-ls-02-q1",
          no: 1,
          prompt: "What do psychologists mean by the term 'attention residue'?",
          options: {
            A: "Long-term memory loss caused by insufficient sleep.",
            B: "Mental resources lingering on a previously interrupted task.",
            C: "Visual fatigue triggered by bright computer monitors.",
            D: "Increased creativity after reading diverse emails."
          },
          answer: "B",
          evidenceSentenceId: "s3",
          explanation: "第 3 句定义 attention residue 为：一部分心智带宽仍滞留在思考前一项被打断的任务上。",
          demoAiAnalysis: {
            synonymMap: "原文 a portion of mental bandwidth remains stuck pondering the prior interrupted activity <-> 正确项 B: Mental resources lingering on a previously interrupted task（mental bandwidth = mental resources，remains stuck = lingering）。",
            distractorAnalysis: "D 项与第 4 句查看邮件损害认知表现（impair cognitive performance）正话反说。"
          }
        },
        {
          id: "cet6-ls-02-q2",
          no: 2,
          prompt: "What happens after a brief thirty-second email check during complex work?",
          options: {
            A: "Problem-solving efficiency drops for more than fifteen minutes.",
            B: "Workers complete analytical reports twice as fast.",
            C: "Working memory capacity expands temporarily.",
            D: "Stress hormones disappear within thirty seconds."
          },
          answer: "A",
          evidenceSentenceId: "s4",
          explanation: "第 4 句指出瞥一眼邮件 30 秒，会导致随后逾 15 分钟的认知表现受损。",
          demoAiAnalysis: {
            synonymMap: "原文 impair cognitive performance for over fifteen minutes afterward <-> 正确项 A: efficiency drops for more than fifteen minutes（impair = drops，over = more than）。",
            distractorAnalysis: "D 项借原文 thirty-second 偷换时间对象的因果结论。"
          }
        },
        {
          id: "cet6-ls-02-q3",
          no: 3,
          prompt: "How can workers effectively minimize attention residue before switching tasks?",
          options: {
            A: "By keeping all chat windows open simultaneously.",
            B: "By drinking caffeinated beverages every hour.",
            C: "By writing down a brief next-step note for the paused task.",
            D: "By deleting unfinished documents immediately."
          },
          answer: "C",
          evidenceSentenceId: "s5",
          explanation: "第 5-6 句指出，暂停前在纸上简短记下下一步计划（jotting down a concise next-step plan）能释放工作记忆、显著降低思维拖累。",
          demoAiAnalysis: {
            synonymMap: "原文 jotting down a concise next-step plan before pausing... substantially reduces this mental drag <-> 正确项 C（jotting down = writing down，concise = brief）。",
            distractorAnalysis: "A 项与全文反对碎片化频繁切换的核心主旨完全相悖。"
          }
        }
      ]
    }
  ];

  /* ==================== 扩充题库构建器 (CET-4/CET-6 各 12 篇翻译 + 各 8 套听力) ==================== */
  function buildTrItem(cfg) {
    var reviews = cfg.pairs.map(function (p) {
      return {
        chinese: p[0],
        user_translation: p[1],
        is_good: !!p[2],
        issue_tag: p[3],
        explanation: p[4],
        corrected: p[5]
      };
    });
    return {
      id: cfg.id,
      level: cfg.level,
      no: cfg.no,
      source: cfg.source,
      title: cfg.title,
      chinese: cfg.pairs.map(function (p) { return p[0]; }).join(""),
      hints: cfg.hints.map(function (h) { return { zh: h[0], en: h[1] }; }),
      reference: cfg.pairs.map(function (p) { return p[5]; }).join(" "),
      demoSampleDraft: cfg.pairs.map(function (p) { return p[1]; }).join(" "),
      demoReview: {
        score: cfg.score,
        comment: cfg.comment,
        sentence_reviews: reviews,
        high_score_version: cfg.pairs.map(function (p) { return p[5]; }).join(" "),
        key_phrases: cfg.phrases.map(function (k) { return { en: k[0], zh: k[1], example: k[2] }; })
      }
    };
  }

  function buildLsItem(cfg) {
    var t = 0;
    var transcript = cfg.lines.map(function (line, idx) {
      var dur = line[3] || 6.0;
      var item = {
        id: "s" + (idx + 1),
        start: Number(t.toFixed(1)),
        end: Number((t + dur).toFixed(1)),
        speaker: line[0],
        en: line[1],
        zh: line[2]
      };
      t += dur;
      return item;
    });
    var questions = cfg.qs.map(function (q, idx) {
      return {
        id: cfg.id + "-q" + (idx + 1),
        no: idx + 1,
        prompt: q[0],
        options: { A: q[1][0], B: q[1][1], C: q[1][2], D: q[1][3] },
        answer: q[2],
        evidenceSentenceId: q[3],
        explanation: q[4],
        demoAiAnalysis: { synonymMap: q[5], distractorAnalysis: q[6] }
      };
    });
    return {
      id: cfg.id,
      level: cfg.level,
      no: cfg.no,
      category: cfg.category,
      title: cfg.title,
      audioUrl: "",
      duration: Math.round(t),
      transcript: transcript,
      questions: questions
    };
  }

  var EXTRA_TRANSLATIONS = [
    /* ---------- CET-4 扩充 (04 - 12) ---------- */
    buildTrItem({
      id: "cet4-tr-04", level: "CET-4", no: "04", source: "CET-4 真题精选 // 传统文化", title: "中国茶道与饮茶习惯", score: 12.5,
      comment: "语意传达顺畅，需留意时间状语对应现在完成时以及“不仅……而且……”的平行结构。",
      hints: [["追溯到", "date back to"], ["待客之道", "hospitality"], ["提神醒脑", "refresh the mind"]],
      phrases: [
        ["date back to", "追溯到", "Chinese tea culture dates back to more than four thousand years ago."],
        ["a gesture of hospitality", "待客之礼", "Offering a cup of hot tea is a traditional gesture of hospitality."],
        ["refresh the mind", "提神醒脑", "Drinking green tea in moderation helps refresh the mind."]
      ],
      pairs: [
        ["中国是茶的故乡，饮茶历史可以追溯到四千多年前。", "China is the home of tea, and the history of drinking tea can date back to over 4,000 years ago.", true, "表达自然", "基本正确，改为 the birthplace of tea 更地道。", "China is the birthplace of tea, with a tea-drinking history dating back more than 4,000 years."],
        ["在日常生活中，以茶待客一直是中华民族的传统美德。", "In daily life, serving tea to guests is always a traditional virtue of the Chinese nation.", false, "时态准确度", "“一直是”建议用现在完成时 has long been。", "In daily life, serving tea to guests has long been a traditional virtue of the Chinese nation."],
        ["如今，饮茶不仅有助于提神醒脑，还能让人在忙碌中寻得片刻宁静。", "Today, drinking tea not only helps refresh the mind, also lets people find peace in busy life.", false, "关联词残缺", "not only 需搭配 but also；busy life 前应加冠词或改为 busy schedules。", "Today, drinking tea not only helps refresh the mind, but also allows people to find a moment of peace amid their busy schedules."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-05", level: "CET-4", no: "05", source: "CET-4 真题精选 // 科技发展", title: "中国高铁网络", score: 12.0,
      comment: "整体表达清晰，注意“世界上最长的”最高级结构与被动语态的准确使用。",
      hints: [["高速铁路", "high-speed rail"], ["大幅缩短", "drastically shorten"], ["区域经济一体化", "regional economic integration"]],
      phrases: [
        ["drastically shorten travel time", "大幅缩短出行时间", "High-speed trains have drastically shortened travel time between major cities."],
        ["world-leading", "世界领先的", "China has developed a world-leading high-speed rail network."],
        ["regional economic integration", "区域经济一体化", "Convenient transport accelerates regional economic integration."]
      ],
      pairs: [
        ["过去十几年里，中国建成了世界上里程最长的高速铁路网。", "In the past ten years, China built the longest high-speed rail network in the world.", false, "时态搭配", "In the past decade 通常搭配现在完成时 has built。", "Over the past decade or so, China has built the world's longest high-speed rail network."],
        ["高铁以安全、准点和舒适著称，大幅缩短了城市之间的通行时间。", "High-speed trains are famous for safety, punctuality and comfort, shortening travel time between cities greatly.", true, "句式流畅", "分词短语作结果状语运用较好，drastically 比 greatly 更正式。", "Renowned for safety, punctuality and comfort, high-speed rail has drastically shortened travel time between cities."],
        ["便捷的铁路交通不仅方便了民众出行，也有力促进了区域经济一体化。", "Convenient rail transport not only makes people travel easily, but also strongly promotes regional economic integration.", false, "搭配优化", "makes people travel easily 偏口语，改用 facilitates public travel 更贴合四级高分标准。", "Convenient rail transport not only facilitates public travel, but also strongly promotes regional economic integration."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-06", level: "CET-4", no: "06", source: "CET-4 真题精选 // 社会民生", title: "全民阅读与城市书房", score: 12.5,
      comment: "结构完整，需注意“越来越多的”修饰可数名词的规范表达以及非谓语动词的逻辑主语。",
      hints: [["城市书房", "urban study / community reading room"], ["触手可及", "within easy reach"], ["营造书香氛围", "foster a reading atmosphere"]],
      phrases: [
        ["within easy reach", "触手可及", "Neighborhood libraries bring quality books within easy reach."],
        ["foster a reading atmosphere", "营造阅读氛围", "Schools and communities work together to foster a reading atmosphere."],
        ["public cultural services", "公共文化服务", "Urban reading rooms are an important part of public cultural services."]
      ],
      pairs: [
        ["近年来，越来越多的城市在社区和公园旁建起了免费开放的城市书房。", "In recent years, more and more cities built free urban reading rooms near communities and parks.", false, "时态与语态", "In recent years 应配现在完成时 have built；免费开放可用 open to the public free of charge。", "In recent years, an increasing number of cities have built free urban reading rooms near communities and parks."],
        ["这些设计雅致的空间让优质图书变得触手可及。", "These elegant spaces make quality books within easy reach.", true, "表达精炼", "语义准确，若用 put quality books within easy reach 更地道。", "These tastefully designed spaces put quality books within easy reach of residents."],
        ["城市书房不仅丰富了市民的业余生活，还在全社会营造了浓厚的阅读氛围。", "Urban reading rooms not only enrich citizens' spare time, but also create a strong reading atmosphere in society.", true, "结构工整", "并列谓语工整清晰，create 可升级为 foster。", "Urban reading rooms not only enrich citizens' leisure life, but also foster a strong reading atmosphere across society."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-07", level: "CET-4", no: "07", source: "CET-4 真题精选 // 地理生态", title: "大熊猫保护成效", score: 13.0,
      comment: "核心动词选用准确，仅有个别冠词及“濒危/易危”专业词汇可进一步打磨。",
      hints: [["自然保护区", "nature reserve"], ["受威胁等级", "threat status"], ["生态保护", "ecological conservation"]],
      phrases: [
        ["nature reserve", "自然保护区", "Dozens of nature reserves have been established to protect wild pandas."],
        ["habitat fragmentation", "栖息地碎片化", "Ecological corridors help reduce habitat fragmentation."],
        ["remarkable progress", "显著进展", "The country has made remarkable progress in wildlife protection."]
      ],
      pairs: [
        ["大熊猫是中国特有的珍稀动物，主要栖息在四川、陕西和甘肃的山区。", "The giant panda is a rare animal unique to China, mainly living in mountain areas of Sichuan, Shaanxi and Gansu.", true, "地道准确", "unique to China 与现在分词后置定语运用准确。", "The giant panda is a rare species native to China, mainly inhabiting the mountainous regions of Sichuan, Shaanxi and Gansu."],
        ["通过建立自然保护区和恢复竹林，野生大熊猫的数量稳步增长。", "By building nature reserves and restoring bamboo forests, the number of wild giant pandas increased steadily.", false, "时态连贯", "强调持续至今的成果，建议用现在完成时 has grown steadily。", "By establishing nature reserves and restoring bamboo forests, the population of wild giant pandas has grown steadily."],
        ["这一显著成就充分体现了中国在生态保护方面的长期努力。", "This great achievement fully shows China's long-term efforts in ecological protection.", true, "达意清晰", "shows 可升级为 demonstrates，ecological protection 改为 ecological conservation 更专业。", "This remarkable achievement fully demonstrates China's long-term commitment to ecological conservation."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-08", level: "CET-4", no: "08", source: "CET-4 真题精选 // 传统文化", title: "二十四节气", score: 11.5,
      comment: "信息完整，但需注意“被列入非遗名录”的被动语态及定语从句引导词选择。",
      hints: [["二十四节气", "the 24 Solar Terms"], ["农耕生产", "agricultural production"], ["非物质文化遗产", "intangible cultural heritage"]],
      phrases: [
        ["be inscribed on the UNESCO list", "被列入联合国教科文组织名录", "The 24 Solar Terms were inscribed on the UNESCO heritage list in 2016."],
        ["guide agricultural production", "指导农耕生产", "Ancient farmers relied on solar terms to guide agricultural production."],
        ["harmony between humans and nature", "人与自然和谐共生", "The calendar reflects harmony between humans and nature."]
      ],
      pairs: [
        ["二十四节气是中国古人通过观察太阳运动总结出的时间知识体系。", "The 24 Solar Terms are a time knowledge system summarized by ancient Chinese by watching the sun's movement.", false, "用词升级", "watching 偏口语，观察天体运动应用 observing。", "The 24 Solar Terms form a timekeeping system developed by ancient Chinese through observing the sun's annual motion."],
        ["几千年来，它不仅指导着农耕生产，也深刻影响着人们的饮食起居。", "For thousands of years, it not only guided farming, but also deeply influenced people's daily diet and life.", false, "时态统一", "For thousands of years 宜用现在完成时 has guided and influenced。", "For thousands of years, it has not only guided agricultural production, but also deeply shaped people's daily diet and routines."],
        ["2016年，二十四节气被正式列入联合国教科文组织人类非物质文化遗产名录。", "In 2016, the 24 Solar Terms listed into UNESCO Intangible Cultural Heritage List.", false, "被动语态缺失", "主语与“列入”为被动关系，须用 were officially inscribed on。", "In 2016, the 24 Solar Terms were officially inscribed on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-09", level: "CET-4", no: "09", source: "CET-4 真题精选 // 科技发展", title: "移动支付的普及", score: 12.5,
      comment: "语义明确，注意“无需携带现金”的动名词结构与“遍及城乡”的副词搭配。",
      hints: [["移动支付", "mobile payment"], ["扫描二维码", "scan a QR code"], ["城乡地区", "urban and rural areas"]],
      phrases: [
        ["scan a QR code", "扫描二维码", "Shoppers simply scan a QR code to complete the transaction."],
        ["without carrying cash", "无需携带现金", "Most residents can go out all day without carrying cash."],
        ["digital economy", "数字经济", "Mobile payment has become a pillar of China's digital economy."]
      ],
      pairs: [
        ["如今，移动支付已深入中国城乡居民的日常生活。", "Nowadays, mobile payment has entered the daily life of urban and rural residents in China.", true, "通顺达意", "has entered 可升级为 has become deeply integrated into。", "Nowadays, mobile payment has become deeply integrated into the daily lives of urban and rural residents across China."],
        ["无论是逛菜市场还是乘坐公交，人们只需用手机扫描二维码即可完成付款。", "Whether shopping at a vegetable market or taking a bus, people just scan a QR code by phone to finish payment.", false, "介词搭配", "用手机应用 with their smartphones 而非 by phone（by phone 指打电话）。", "Whether shopping at a wet market or riding a bus, people can complete payments simply by scanning a QR code with their smartphones."],
        ["这种便捷的支付方式不仅节省了时间，还推动了数字经济的快速发展。", "This convenient payment way not only saves time, but also pushes the fast development of digital economy.", false, "搭配自然度", "payment method 比 payment way 更正式，pushes 改用 drives 或 propels。", "This convenient payment method not only saves time, but also drives the rapid growth of the digital economy."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-10", level: "CET-4", no: "10", source: "CET-4 真题精选 // 社会民生", title: "校园体育与青少年健康", score: 12.0,
      comment: "逻辑清楚，需避免中式表达“pay attention to...more and more”，建议用倒装或名词化结构。",
      hints: [["体质健康", "physical fitness"], ["户外锻炼", "outdoor exercise"], ["全面发展", "all-round development"]],
      phrases: [
        ["attach great importance to", "高度重视", "Schools attach great importance to students' physical fitness."],
        ["relieve academic pressure", "缓解学业压力", "Daily jogging helps teenagers relieve academic pressure."],
        ["all-round development", "全面发展", "Physical education is vital to adolescents' all-round development."]
      ],
      pairs: [
        ["近年来，中国学校越来越重视青少年的体质健康。", "In recent years, Chinese schools pay more and more attention to teenagers' physical health.", false, "时态搭配", "In recent years 应搭配现在完成时 have attached increasing importance to。", "In recent years, Chinese schools have attached increasing importance to teenagers' physical fitness."],
        ["许多中小学每天为学生安排至少一小时的户外体育锻炼。", "Many primary and secondary schools arrange at least one hour outdoor exercise for students every day.", false, "介词缺失", "one hour of outdoor exercise 不可漏掉介词 of。", "Many primary and secondary schools schedule at least one hour of outdoor physical exercise for students every day."],
        ["坚持运动不仅有助于缓解学业压力，还能培养团队合作精神。", "Keeping doing sports not only helps relieve study stress, but also develops teamwork spirit.", false, "主语精简", "Keeping doing sports 略显累赘，改为 Regular exercise 更洗练。", "Regular exercise not only helps relieve academic pressure, but also cultivates a spirit of teamwork."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-11", level: "CET-4", no: "11", source: "CET-4 真题精选 // 地理生态", title: "青海湖生态治理", score: 12.0,
      comment: "地理专有名词准确，注意“最大内陆咸水湖”的定语语序及“候鸟栖息地”的复数一致。",
      hints: [["内陆咸水湖", "inland saltwater lake"], ["候鸟", "migratory birds"], ["生态屏障", "ecological barrier"]],
      phrases: [
        ["inland saltwater lake", "内陆咸水湖", "Qinghai Lake is China's largest inland saltwater lake."],
        ["migratory birds", "候鸟", "Thousands of migratory birds stop at the wetland every autumn."],
        ["ecological barrier", "生态屏障", "The basin serves as a crucial ecological barrier on the plateau."]
      ],
      pairs: [
        ["青海湖位于青藏高原东北部，是中国最大的内陆咸水湖。", "Qinghai Lake locates in the northeast of Qinghai-Tibet Plateau, and it is China's largest inland saltwater lake.", false, "动词用法", "locate 表“位于”须用被动 is located in 或过去分词 Located in。", "Located in the northeastern part of the Qinghai-Tibet Plateau, Qinghai Lake is China's largest inland saltwater lake."],
        ["由于持续实施草地修复与禁渔措施，湖区水质逐年改善。", "Because of continuing grassland restoration and fishing bans, the water quality of the lake improved year by year.", false, "分词与时态", "continuing 改用 sustained，且“逐年改善”宜用现在完成时 has improved。", "Thanks to sustained grassland restoration and fishing bans, the lake's water quality has improved year by year."],
        ["如今，这里已成为数十万只候鸟重要的繁衍和停歇地。", "Today, here has become an important breeding and resting place for hundreds of thousands of migratory birds.", false, "主语词性", "副词 here 不可直接作主语，应改为 the area 或 the lake。", "Today, the area has become a vital breeding and stopover habitat for hundreds of thousands of migratory birds."]
      ]
    }),
    buildTrItem({
      id: "cet4-tr-12", level: "CET-4", no: "12", source: "CET-4 真题精选 // 传统文化", title: "中国传统折扇", score: 12.5,
      comment: "画面感较强，注意“既实用又具艺术价值”的句式衔接与“书画”的规范表达。",
      hints: [["折扇", "folding fan"], ["诗书画", "poetry, calligraphy and painting"], ["文化载体", "cultural carrier"]],
      phrases: [
        ["practical and artistic", "实用且具艺术性", "Traditional folding fans are both practical tools and exquisite artworks."],
        ["adorned with", "饰以……", "The fan surface is often adorned with landscape paintings."],
        ["cultural carrier", "文化载体", "Small handicrafts often serve as vivid cultural carriers."]
      ],
      pairs: [
        ["折扇在中国已有上千年的历史，最初主要用于夏日纳凉。", "Folding fans have over a thousand years of history in China, mainly used for cooling in summer at first.", true, "流畅自然", "过去分词短语衔接顺畅，可在 mainly 前补充 and were 使结构更完整。", "Folding fans boast a history of over a thousand years in China and were originally used to keep cool in summer."],
        ["随着工艺的进步，文人雅士开始在扇面上题诗作画，使其成为艺术珍品。", "With the progress of craft, scholars began to write poems and paint on fan surfaces, making them art treasures.", false, "词汇精度", "progress of craft 建议改为 refinement of craftsmanship；题诗作画可用 inscribe poems and paint。", "With the refinement of craftsmanship, literati began to inscribe poems and paint on fan surfaces, turning them into artistic treasures."],
        ["如今，精美的折扇依然作为独特的文化载体深受海内外游客喜爱。", "Today, exquisite folding fans still serve as a unique cultural carrier loved by tourists at home and abroad.", true, "表达地道", "主谓宾紧凑，后置定语 loved by... 自然得体。", "Today, exquisite folding fans still serve as a unique cultural carrier cherished by visitors from home and abroad."]
      ]
    }),

    /* ---------- CET-6 扩充 (04 - 12) ---------- */
    buildTrItem({
      id: "cet6-tr-04", level: "CET-6", no: "04", source: "CET-6 真题精选 // 传统文化", title: "敦煌莫高窟的数字化保护", score: 12.5,
      comment: "专业词汇准确度较高，可在“在……的同时”让步与伴随结构及名词化修辞上进一步提升六级书面语质感。",
      hints: [["丝绸之路枢纽", "hub along the Silk Road"], ["高清数字化扫描", "high-definition digital scanning"], ["永续传承", "perpetual preservation"]],
      phrases: [
        ["withstand the erosion of time", "抵御岁月侵蚀", "Fragile murals struggle to withstand the erosion of time."],
        ["digital archive", "数字档案", "Researchers have built a comprehensive digital archive of the grottoes."],
        ["transcend geographical boundaries", "跨越地域界限", "Virtual exhibitions allow heritage to transcend geographical boundaries."]
      ],
      pairs: [
        ["敦煌莫高窟地处古丝绸之路要冲，保存着跨越千年的精美壁画与彩塑。", "Dunhuang Mogao Grottoes sit at a key point of the ancient Silk Road, preserving exquisite murals and painted sculptures over a thousand years.", false, "介词与精准度", "over a thousand years 修饰名词宜用 spanning a millennium。", "Situated at a strategic hub along the ancient Silk Road, the Mogao Grottoes in Dunhuang preserve exquisite murals and painted sculptures spanning a millennium."],
        ["面对风沙侵蚀与游客增长带来的双重压力，科研人员启动了大规模高清数字化工程。", "Facing double pressure from wind erosion and more tourists, researchers started a large-scale high-definition digital project.", false, "学术书面语", "double pressure 改为 dual pressures，more tourists 改为 surging tourist numbers。", "Confronted with the dual pressures of wind erosion and surging tourist numbers, researchers launched a large-scale high-definition digitization project."],
        ["通过云端数字档案，全球观众得以跨越时空界限近距离欣赏敦煌艺术的瑰丽。", "Through cloud digital archives, global audiences can cross time and space limits to admire the beauty of Dunhuang art closely.", false, "动词升级", "cross...limits 可升级为 transcend geographical and temporal boundaries。", "Through cloud-based digital archives, audiences worldwide can transcend temporal and geographical boundaries to appreciate the splendor of Dunhuang art up close."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-05", level: "CET-6", no: "05", source: "CET-6 真题精选 // 科技发展", title: "中国空间站与载人航天", score: 12.0,
      comment: "句意准确，需注意“独立自主研发”的副词搭配以及定语从句修饰整个主句时的非限制性逗号。",
      hints: [["近地轨道", "low-Earth orbit"], ["自主研发", "independently develop"], ["国际科研合作", "international scientific collaboration"]],
      phrases: [
        ["independently developed", "自主研发的", "Tiangong is an independently developed modular space station."],
        ["microgravity experiments", "微重力实验", "Astronauts conduct dozens of microgravity experiments in orbit."],
        ["open to international collaboration", "向国际合作开放", "The orbital laboratory remains open to international collaboration."]
      ],
      pairs: [
        ["中国空间站是在近地轨道运行、由中国独立自主研制的长期驻留空间实验室。", "The China Space Station is a long-term space lab running in low-Earth orbit and independently developed by China.", true, "结构清晰", "双分词定语准确，operating 比 running 更契合航天语境。", "The China Space Station is a long-term orbital laboratory operating in low-Earth orbit and independently developed by China."],
        ["航天员在轨期间开展了涵盖生命科学、流体物理与新材料等领域的数百项实验。", "During their stay in orbit, astronauts carried out hundreds of experiments covering life sciences, fluid physics and new materials.", true, "专业地道", "covering 引出列举自然严谨，可改 carried out 为 have conducted。", "While in orbit, astronauts have conducted hundreds of experiments spanning life sciences, fluid physics and advanced materials."],
        ["该平台向全球科研机构敞开大门，为人类和平探索太空注入了新的动力。", "This platform opens its door to global research institutions, which injects new energy into human peaceful space exploration.", false, "搭配提升", "injects new energy 可升级为 injects fresh momentum；human peaceful space exploration 改为 humanity's peaceful exploration of outer space。", "Open to research institutions worldwide, the platform injects fresh momentum into humanity's peaceful exploration of outer space."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-06", level: "CET-6", no: "06", source: "CET-6 真题精选 // 社会民生", title: "老龄化社会与社区养老", score: 12.5,
      comment: "句式紧凑，注意“应对人口老龄化”固定动词 address/tackle 以及“居家与社区相结合”的精准表达。",
      hints: [["人口老龄化", "population aging"], ["社区养老服务", "community-based elderly care"], ["适老化改造", "age-friendly renovation"]],
      phrases: [
        ["address population aging", "应对人口老龄化", "Proactive policies are essential to address population aging."],
        ["community-based elderly care", "社区养老", "Community-based elderly care allows seniors to remain in familiar neighborhoods."],
        ["age-friendly facilities", "适老化设施", "Older residential quarters are being upgraded with age-friendly facilities."]
      ],
      pairs: [
        ["随着人口老龄化进程加快，完善多元化养老服务体系已成为社会关注的焦点。", "With population aging speeding up, improving a diverse elderly care system has become a focus of social attention.", true, "达意流畅", "With + 名词 + 分词结构地道，speeding up 可升级为 accelerating。", "With population aging accelerating, improving a diversified elderly care system has become a focal point of public concern."],
        ["相比传统机构养老，社区嵌入式养老能让长者在熟悉环境中获得专业照护。", "Compared with traditional nursing homes, community elderly care lets seniors get professional care in familiar surroundings.", false, "书面语升级", "lets...get 略显口语，改为 enables seniors to receive 更具六级质感。", "Compared with traditional institutional care, community-embedded elderly care enables seniors to receive professional support in familiar surroundings."],
        ["同时，老旧小区的适老化改造与社区食堂建设也显著提升了老年人的幸福感。", "Meanwhile, age-friendly renovation of old communities and community canteens also greatly improved the elderly's sense of well-being.", false, "时态一致", "与前文呼应，应用现在完成时 have significantly enhanced。", "Meanwhile, age-friendly renovations in older neighborhoods and the establishment of community canteens have significantly enhanced seniors' sense of well-being."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-07", level: "CET-6", no: "07", source: "CET-6 真题精选 // 地理生态", title: "三江源国家公园", score: 12.0,
      comment: "整体表达严谨，注意“被誉为中华水塔”的同位语/分词结构及“人与自然和谐共生”的高频政策套句。",
      hints: [["中华水塔", "China's Water Tower"], ["退牧还草", "converting grazing land back to grassland"], ["生物多样性", "biodiversity"]],
      phrases: [
        ["headwaters of major rivers", "大河源头", "The plateau nurtures the headwaters of Asia's major rivers."],
        ["ecological stewardship", "生态管护", "Local herders now participate in ecological stewardship."],
        ["biodiversity restoration", "生物多样性恢复", "Strict zoning has accelerated biodiversity restoration."]
      ],
      pairs: [
        ["三江源地区是长江、黄河和澜沧江的发源地，被誉为“中华水塔”。", "The Sanjiangyuan area is the source of the Yangtze, Yellow and Lancang rivers, and is called 'China's Water Tower'.", true, "准确清晰", "and is called 可精简为 past participle 状语 hailed as。", "As the headwaters of the Yangtze, Yellow and Lancang rivers, the Sanjiangyuan region is hailed as 'China's Water Tower'."],
        ["设立国家公园后，当地牧民转型为生态管护员，共同守护高原脆弱的湿地与草甸。", "After setting up the national park, local herders changed into ecological rangers to guard fragile plateau wetlands and meadows together.", false, "动宾搭配", "changed into 建议用 transitioned into；guard 改用 safeguard。", "Following the establishment of the national park, local herders have transitioned into ecological rangers, jointly safeguarding the plateau's fragile wetlands and meadows."],
        ["藏羚羊等珍稀物种种群数量的持续恢复，印证了生态保护与民生改善可以实现双赢。", "The continuous recovery of rare species like Tibetan antelopes proves that ecological protection and livelihood improvement can achieve win-win.", false, "名词残缺", "win-win 为形容词，后须接名词 a win-win outcome。", "The sustained recovery of rare species such as the Tibetan antelope testifies that ecological conservation and livelihood improvement can achieve a win-win outcome."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-08", level: "CET-6", no: "08", source: "CET-6 真题精选 // 传统文化", title: "景德镇陶瓷与匠心精神", score: 13.0,
      comment: "措辞考究，句间逻辑紧扣，仅第二句“历经数十道工序”建议用经过/涉及动词提升精炼度。",
      hints: [["瓷都", "the Porcelain Capital"], ["精益求精", "strive for perfection"], ["当代设计", "contemporary design"]],
      phrases: [
        ["renowned as", "享有……盛誉", "Jingdezhen has been renowned as the Porcelain Capital for centuries."],
        ["artisan spirit", "匠心精神", "Every glaze formula embodies generations of artisan spirit."],
        ["breathe new life into", "为……注入新活力", "Young designers are breathing new life into traditional kilns."]
      ],
      pairs: [
        ["江西景德镇素有“千年瓷都”之美誉，其青花瓷曾经由海上丝绸之路远销欧亚。", "Jingdezhen in Jiangxi enjoys the reputation of 'Millennium Porcelain Capital', and its blue-and-white porcelain was once sold to Europe and Asia via the Maritime Silk Road.", true, "地道得体", "语义完整，was once sold 可升级为 was exported across。", "Jingdezhen in Jiangxi has long been hailed as the 'Millennium Porcelain Capital', with its blue-and-white porcelain once exported across Eurasia via the Maritime Silk Road."],
        ["一件上乘瓷器的诞生往往需要历经淘泥、拉坯、施釉和窑烧等数十道严苛工序。", "The birth of a fine porcelain piece often needs dozens of strict processes like clay washing, throwing, glazing and kiln firing.", false, "动词精准度", "needs 建议改用 entails 或 undergoes，体现工艺严谨度。", "The creation of a fine porcelain piece typically entails dozens of rigorous procedures, from clay refinement and wheel throwing to glazing and kiln firing."],
        ["如今，大批青年创客汇聚于此，将当代审美融入传统工艺，为古老窑火注入了全新生命力。", "Today, many young makers gather here, integrating contemporary aesthetics into traditional crafts and injecting new vitality into ancient kilns.", true, "高分表达", "现在分词作伴随状语运用纯熟，breath/inject 均极佳。", "Today, swarms of young artisans converge here, weaving contemporary aesthetics into time-honored craftsmanship and breathing new life into ancient kilns."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-09", level: "CET-6", no: "09", source: "CET-6 真题精选 // 科技发展", title: "新能源与特高压输电", score: 12.0,
      comment: "术语掌握良好，注意“资源分布不均”的主语构造及“清洁电力”的搭配自然度。",
      hints: [["风光资源", "wind and solar resources"], ["特高压输电", "ultra-high-voltage transmission"], ["能源转型", "energy transition"]],
      phrases: [
        ["uneven geographical distribution", "地理分布不均", "Grid engineering overcomes the uneven geographical distribution of energy."],
        ["ultra-high-voltage transmission", "特高压输电", "Ultra-high-voltage transmission minimizes power loss over long distances."],
        ["low-carbon transition", "低碳转型", "Clean electricity corridors accelerate the national low-carbon transition."]
      ],
      pairs: [
        ["中国西部风能与太阳能资源极为丰富，而电力消费中心主要集中在东部沿海地区。", "Western China is very rich in wind and solar energy, while power consumption centers are mainly in eastern coastal areas.", true, "对比鲜明", "while 引导对比句准确，可升级为 abounds in 与 concentrated in。", "Western China abounds in wind and solar resources, whereas major power consumption centers are heavily concentrated along the eastern coast."],
        ["为破解这一供需错配难题，中国自主攻克了远距离、低损耗的特高压输电技术。", "To solve this mismatch between supply and demand, China independently mastered long-distance, low-loss ultra-high-voltage transmission technology.", true, "用词准确", "mismatch between supply and demand 地道精准。", "To resolve this geographical mismatch between supply and demand, China independently pioneered long-distance, low-loss ultra-high-voltage transmission technology."],
        ["纵横交错的清洁电力通道正源源不断地将西部绿电送入东部千家万户，有力支撑着国家低碳转型。", "Crisscrossing clean power corridors keep sending western green power to eastern homes, strongly supporting national low-carbon transition.", false, "冠词与表达", "national low-carbon transition 前须加定冠词 the；keep sending 改为 steadily deliver。", "Crisscrossing clean-energy corridors steadily deliver western green electricity to millions of eastern households, firmly underpinning the nation's low-carbon transition."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-10", level: "CET-6", no: "10", source: "CET-6 真题精选 // 社会民生", title: "职业教育与技能型人才", score: 12.5,
      comment: "整体连贯，注意“产教融合”的官方译法以及“同等重要”的句式衔接。",
      hints: [["产教融合", "integration of industry and education"], ["智能制造", "intelligent manufacturing"], ["社会认同度", "social recognition"]],
      phrases: [
        ["vocational education", "职业教育", "Vocational education plays an irreplaceable role in industrial upgrading."],
        ["integration of industry and education", "产教融合", "Schools deepen the integration of industry and education through workshops."],
        ["skilled technicians", "高技能人才", "Advanced manufacturing faces surging demand for skilled technicians."]
      ],
      pairs: [
        ["随着智能制造与现代服务业的快速发展，市场对高素质技术技能人才的需求日益迫切。", "With the rapid growth of intelligent manufacturing and modern services, market demand for skilled technical talents is becoming urgent.", false, "表达升级", "is becoming urgent 可改为 has grown increasingly pressing。", "With the rapid expansion of intelligent manufacturing and modern services, market demand for highly skilled technical talent has grown increasingly pressing."],
        ["近年来，众多职业院校通过深化产教融合，将企业真实项目直接引入课堂实训。", "In recent years, many vocational colleges deepened industry-education integration and brought real company projects into classroom training.", false, "时态搭配", "In recent years 应使用现在完成时 have deepened...and integrated。", "In recent years, numerous vocational colleges have deepened the integration of industry and education, bringing real enterprise projects directly into hands-on training."],
        ["职业教育与普通教育同等重要这一理念正逐步深入人心，为青年成才开辟了多元通道。", "The idea that vocational education is as important as general education is gradually taking root, opening diverse paths for youth growth.", true, "同位语精准", "that 同位语从句与 taking root 搭配非常地道。", "The notion that vocational education is as vital as general education is steadily taking root, opening up diverse pathways for young people to realize their potential."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-11", level: "CET-6", no: "11", source: "CET-6 真题精选 // 地理生态", title: "红树林湿地修复", score: 12.5,
      comment: "生态学术语掌握扎实，注意“消浪护岸”的动词短语与“固碳能力”的精确表达。",
      hints: [["海岸卫士", "coastal guardian"], ["潮间带", "intertidal zone"], ["固碳能力", "carbon sequestration capacity"]],
      phrases: [
        ["buffer storm surges", "缓冲风暴潮", "Dense mangrove roots buffer storm surges along tropical coasts."],
        ["carbon sequestration", "固碳", "Coastal wetlands boast extraordinary carbon sequestration capacity."],
        ["ecological restoration", "生态修复", "Consistent ecological restoration has expanded mangrove acreage."]
      ],
      pairs: [
        ["红树林生长在热带和亚热带潮间带，因能够抵御风浪侵袭而被称作“海岸卫士”。", "Mangroves grow in tropical and subtropical intertidal zones, and are called 'coastal guardians' because they can resist wind and waves.", true, "清晰准确", "可合并为分词短语 Growing in..., mangroves are known as...。", "Thriving in tropical and subtropical intertidal zones, mangroves are hailed as 'coastal guardians' for their ability to buffer storm surges and waves."],
        ["此外，红树林湿地还具有惊人的固碳能力，是应对气候变化的天然宝库。", "Besides, mangrove wetlands also have amazing carbon-fixing ability, making them a natural treasure for fighting climate change.", false, "学术用词", "carbon-fixing ability 改为 carbon sequestration capacity 更贴合六级生态文本。", "Moreover, mangrove wetlands possess remarkable carbon sequestration capacity, serving as a natural asset in combating climate change."],
        ["凭借持续的科学育苗与退塘还湿，中国成为全球少数红树林面积净增长的国家之一。", "With continuous scientific nursing and returning ponds to wetlands, China became one of the few countries with net growth in mangrove area.", false, "时态与词义", "scientific nursing 易歧义，应改为 scientific sapling cultivation；became 改 has become。", "Through sustained scientific sapling cultivation and converting aquaculture ponds back into wetlands, China has become one of the few nations worldwide to achieve a net increase in mangrove coverage."]
      ]
    }),
    buildTrItem({
      id: "cet6-tr-12", level: "CET-6", no: "12", source: "CET-6 真题精选 // 传统文化", title: "中医治未病与当代养生", score: 12.0,
      comment: "文化概念解释清晰，注意“治未病”宜采用直译加阐释策略，并确保主句谓语动词单复数一致。",
      hints: [["治未病", "preventing illness before it arises"], ["辨证施治", "tailored treatment based on diagnosis"], ["顺应四时", "align with seasonal rhythms"]],
      phrases: [
        ["prevent illness before it arises", "治未病", "Traditional Chinese medicine emphasizes preventing illness before it arises."],
        ["holistic balance", "整体平衡", "TCM views health as a dynamic state of holistic balance."],
        ["seasonal rhythms", "四时节律", "Adjusting diet and sleep to seasonal rhythms supports immunity."]
      ],
      pairs: [
        ["“治未病”是中医流传数千年的核心理念，强调在疾病发生前通过调理维持身心平衡。", "'Preventing disease before it occurs' is a core idea of TCM passed down for thousands of years, stressing keeping body and mind balanced before illness comes.", true, "释义准确", "核心概念翻译清晰，keeping 可升级为 maintaining holistic equilibrium。", "'Preventing illness before it arises' is a foundational principle of traditional Chinese medicine handed down for millennia, emphasizing maintaining mind-body equilibrium prior to the onset of disease."],
        ["中医主张顺应四时变化调节作息与饮食，而非等到症状显现后才被动干预。", "TCM suggests adjusting sleep and diet according to seasonal changes, rather than waiting for symptoms to appear before intervening passively.", true, "对比鲜明", "rather than 结构清晰，suggests 可改为 advocates。", "TCM advocates aligning sleep and diet with seasonal rhythms rather than resorting to passive intervention only after symptoms emerge."],
        ["在快节奏的现代生活中，这一预防为主的健康观正受到越来越多年轻人的认同与践行。", "In fast-paced modern life, this prevention-first health view is recognized and practiced by more and more young people.", false, "时态微调", "“正受到……”建议用现在进行被动语态 is being embraced and practiced。", "Amid fast-paced modern life, this prevention-oriented philosophy of health is being increasingly embraced and practiced by younger generations."]
      ]
    })
  ];

  var EXTRA_LISTENINGS = [
    /* ---------- CET-4 扩充 (06 - 08) ---------- */
    buildLsItem({
      id: "cet4-ls-06", level: "CET-4", no: "06", category: "News Report // 短篇新闻", title: "夜间书店与城市阅读空间",
      lines: [
        ["narrator", "A growing number of Chinese cities are keeping public bookstores open past midnight to serve office workers and university students.", "越来越多的中国城市将公共书店营业时间延长至午夜之后，以服务上班族和大学生。", 6.5],
        ["narrator", "In Hangzhou, a twenty-four-hour community bookstore recorded a forty percent jump in evening visitors after adding quiet reading booths and warm lighting.", "在杭州，一家24小时社区书店在增设静音阅读隔间和暖色灯光后，夜间访客量增长了40%。", 7.2],
        ["narrator", "Store managers noted that most late-night readers prefer borrowing paper books or taking handwritten notes rather than shopping online.", "书店负责人指出，大多数深夜读者更喜欢借阅纸质书或做手写笔记，而不是网购。", 6.8],
        ["narrator", "Local cultural authorities plan to subsidize utility bills for twelve more neighborhood bookshops next year.", "当地文化部门计划明年为另外十二家社区书店提供水电费补贴。", 6.0]
      ],
      qs: [
        ["Why are many cities extending bookstore hours past midnight?", ["To host loud weekend concerts.", "To serve office workers and college students.", "To replace local coffee chains.", "To clear out old textbooks."], "B", "s1", "第 1 句明确指出延长至午夜后是为了服务上班族和大学生。", "原文 serve office workers and university students <-> B 项 college students 同义替换。", "A、C、D 均未在新闻中提及。"],
        ["What helped the Hangzhou bookstore increase evening visitors by 40%?", ["Lowering book prices by half.", "Offering free late-night meals.", "Adding quiet reading booths and warm lighting.", "Moving into a subway station."], "C", "s2", "第 2 句指出增设静音阅读隔间与暖色灯光后夜间访客量增长 40%。", "原文 adding quiet reading booths and warm lighting 与 C 项完全吻合。", "A 项半价、B 项免费餐食属无中生有。"],
        ["How do local cultural authorities plan to support more bookshops next year?", ["By subsidizing their utility bills.", "By buying all unsold novels.", "By shortening daytime opening hours.", "By hiring university librarians."], "A", "s4", "第 4 句表明文化部门计划补贴水电费（subsidize utility bills）。", "原文 subsidize utility bills 直接对应 A 项。", "C 项缩短白天营业时间与扩展阅读服务主旨相反。"]
      ]
    }),
    buildLsItem({
      id: "cet4-ls-07", level: "CET-4", no: "07", category: "Long Conversation // 长对话", title: "校园自行车维修志愿角",
      lines: [
        ["female", "Hi Liam, are you heading to the south gate? I noticed you're carrying a whole toolbox.", "嗨，利亚姆，你去南门吗？我注意到你提着一整箱工具。", 5.5],
        ["male", "Yeah, our engineering club runs a free bike repair corner there every Wednesday afternoon.", "是的，我们工程社每周三下午都在那儿办免费的自行车维修角。", 6.0],
        ["female", "That sounds useful! My rear brake has been squeaking since the rain last week.", "听起来太实用了！自从上周下雨后，我的后刹车就一直吱吱作响。", 5.8],
        ["male", "Bring it over around three. Most squeaks just need the brake pads cleaned and aligned, which takes ten minutes.", "三点左右推过来吧。大多数异响只需要清理并校准刹车片，十分钟就搞定。", 6.5],
        ["female", "Do I need to buy replacement parts beforehand?", "我需要提前买替换零件吗？", 4.2],
        ["male", "Not for basic adjustments. We only ask students to cover the cost if a worn cable or inner tube must be swapped out.", "基础调试不用。只有在必须更换磨损的刹车线或内胎时，才请同学自付零件成本费。", 7.0]
      ],
      qs: [
        ["When does the engineering club operate the bike repair corner?", ["Every Monday morning.", "Every Wednesday afternoon.", "Every Friday evening.", "Every Sunday noon."], "B", "s2", "男声第 2 句提到每周三下午（every Wednesday afternoon）开放。", "原文 every Wednesday afternoon 对应 B 项。", "其余时间选项均为常见星期干扰项。"],
        ["What problem does the woman have with her bicycle?", ["A flat front tire.", "A missing chain lock.", "A squeaking rear brake.", "A broken headlamp."], "C", "s3", "女声第 3 句提到上周下雨后后刹车一直吱吱响（rear brake has been squeaking）。", "原文 rear brake has been squeaking <-> C 项 A squeaking rear brake。", "A 项爆胎与原文刹车异响不符。"],
        ["Under what condition do students pay a fee at the repair corner?", ["When they arrive after three o'clock.", "When a worn cable or inner tube needs replacing.", "When they are not club members.", "When basic cleaning takes ten minutes."], "B", "s6", "男声第 6 句指出只有更换磨损拉线或内胎时才需自付零件费。", "原文 swapped out <-> B 项 needs replacing 同义替换。", "D 项基础调试明确说明免费（Not for basic adjustments）。"]
      ]
    }),
    buildLsItem({
      id: "cet4-ls-08", level: "CET-4", no: "08", category: "Passage // 篇章理解", title: "为何步行能激发创造力",
      lines: [
        ["narrator", "Many writers and scientists have long noticed that their sharpest ideas appear during a simple walk rather than at a desk.", "许多作家和科学家早已注意到，他们最敏锐的想法往往出现在简单的散步中，而不是坐在书桌前。", 6.8],
        ["narrator", "A Stanford University study tested this observation by comparing participants who sat indoors with those who walked on a treadmill or outdoors.", "斯坦福大学的一项研究对比了室内静坐者与在跑步机或户外步行者的表现，以验证这一观察。", 7.2],
        ["narrator", "Researchers found that walking boosted creative output by an average of sixty percent, regardless of whether participants walked inside or outside.", "研究人员发现，无论是在室内还是户外步行，都能使创造性产出平均提高60%。", 6.8],
        ["narrator", "However, walking did not significantly improve performance on single-answer logic puzzles that require tight focus.", "然而，步行并未显著提升需要高度专注的单一答案逻辑题表现。", 6.2],
        ["narrator", "Experts therefore recommend taking a fifteen-minute stroll when brainstorming new topics, then returning to a quiet desk to edit details.", "因此，专家建议在头脑风暴新主题时散步十五分钟，再回到安静的书桌前打磨细节。", 7.0]
      ],
      qs: [
        ["What did the Stanford study find about walking and creativity?", ["Only outdoor mountain hikes helped.", "Walking raised creative output by about 60%.", "Sitting at a desk produced twice as many ideas.", "Treadmill walking lowered concentration."], "B", "s3", "第 3 句指出室内外步行均可将创造性产出平均提升 60%。", "原文 boosted creative output by an average of sixty percent <-> B 项 raised...by about 60%。", "A 项与原文 regardless of inside or outside 矛盾。"],
        ["On which kind of task did walking show little advantage?", ["Brainstorming essay themes.", "Memorizing foreign vocabulary.", "Single-answer logic puzzles.", "Drafting casual letters."], "C", "s4", "第 4 句转折指出步行对需要严密专注的单一答案逻辑题没有显著帮助。", "原文 single-answer logic puzzles 直接对应 C 项。", "A 项头脑风暴正是步行最擅长的任务。"],
        ["What practical workflow do experts suggest?", ["Editing essays while jogging rapidly.", "Strolling briefly to brainstorm, then editing at a desk.", "Replacing all desk work with outdoor meetings.", "Walking for two hours before every exam."], "B", "s5", "第 5 句建议先散步 15 分钟头脑风暴，再回书桌精修细节。", "原文 taking a fifteen-minute stroll when brainstorming... returning to a quiet desk to edit <-> B 项。", "C、D 项过度绝对化。"]
      ]
    }),

    /* ---------- CET-6 扩充 (03 - 08) ---------- */
    buildLsItem({
      id: "cet6-ls-03", level: "CET-6", no: "03", category: "Long Conversation // 长对话", title: "学术论文同行评审与返修",
      lines: [
        ["female", "Professor Carter, I just received the peer-review report on my climate modeling manuscript. Honestly, the second reviewer's comments look pretty harsh.", "卡特教授，我刚收到气候建模稿件的同行评审报告。说实话，第二位审稿人的意见看起来相当严厉。", 7.2],
        ["male", "Take a breath, Maya. A 'major revision' decision actually means the editor sees real value in your core findings.", "深吸一口气，玛雅。“大修”决定其实说明编辑认可你核心发现的真正价值。", 6.5],
        ["female", "The reviewer questioned why we excluded winter satellite readings from 2019 and asked for an additional sensitivity check.", "审稿人质疑我们为何排除了2019年冬季的卫星数据，并要求补充一次敏感性检验。", 6.8],
        ["male", "That's a constructive point. We dropped those weeks because heavy cloud cover corrupted the infrared sensor, so we should explain that criterion explicitly in the methods section.", "这是个建设性意见。我们剔除那几周是因为厚云层干扰了红外传感器，所以应该在方法部分明确说明这一筛选标准。", 8.2],
        ["female", "Should I also rerun the model with imputed winter figures to show the overall trend holds?", "我是不是还应该用插补后的冬季数据重跑模型，证明总体趋势依然成立？", 6.0],
        ["male", "Yes, attach that check as a supplementary table and draft a polite, point-by-point response letter within four weeks.", "是的，把检验结果作为补充表格附上，并在四周内起草一封礼貌的逐条回复信。", 6.8]
      ],
      qs: [
        ["How does Professor Carter interpret the 'major revision' decision?", ["As an indirect rejection of the paper.", "As evidence that the editor values the core findings.", "As a sign that the journal lost the dataset.", "As a request to change the research topic."], "B", "s2", "教授第 2 句安慰学生：大修意味着编辑看到了核心发现的价值。", "原文 editor sees real value in your core findings <-> B 项 values the core findings。", "A 项将大修曲解为变相拒稿。"],
        ["Why were the 2019 winter satellite readings originally excluded?", ["Funding ran out before winter.", "Heavy cloud cover disrupted the infrared sensor.", "The satellite drifted out of orbit.", "Another lab owned the winter copyright."], "B", "s4", "第 4 句说明厚云层损坏/干扰了红外传感器读数。", "原文 heavy cloud cover corrupted the infrared sensor <-> B 项 disrupted。", "A、C、D 均为常见学术干扰项。"],
        ["What does the professor advise Maya to include in her resubmission?", ["A supplementary table and a point-by-point response letter.", "A formal complaint against the second reviewer.", "A completely rewritten literature review.", "Raw sensor logs from the past twenty years."], "A", "s6", "第 6 句建议附上补充表格，并撰写礼貌的逐条回复信。", "原文 supplementary table and... point-by-point response letter 直接对应 A 项。", "B 项投诉审稿人与 polite response 相反。"]
      ]
    }),
    buildLsItem({
      id: "cet6-ls-04", level: "CET-6", no: "04", category: "Passage // 学术短文", title: "城市热岛效应与透水路面",
      lines: [
        ["narrator", "Dense metropolitan centers routinely record nighttime temperatures three to five degrees Celsius higher than surrounding rural fields, a phenomenon termed the urban heat island effect.", "密集的大都市中心夜间气温通常比周边农田高出三到五摄氏度，这一现象被称为城市热岛效应。", 8.0],
        ["narrator", "Conventional dark asphalt absorbs intense solar radiation throughout the afternoon and releases that trapped warmth slowly after sunset.", "传统的深色沥青在整个下午吸收强烈太阳辐射，并在日落后缓慢释放蓄积的热量。", 7.2],
        ["narrator", "To counteract this buildup, municipal engineers are piloting porous pavements paired with reflective mineral coatings.", "为抵消这种热量积聚，市政工程师正在试点将透水路面与反射矿物涂层结合使用。", 6.8],
        ["narrator", "Because rainwater infiltrates the porous base instead of running off immediately, gradual evaporation cools the street surface during hot afternoons.", "由于雨水会渗入透水基层而不是立刻排走，炎热午后的缓慢蒸发能够有效降低街道表面温度。", 7.6],
        ["narrator", "Field measurements in Lyon showed that combining shade trees with permeable lanes reduced peak sidewalk temperatures by nearly six degrees.", "里昂的实地测量显示，将行道树遮荫与透水步道结合，可使人行道峰值温度降低近六度。", 7.4]
      ],
      qs: [
        ["Why does conventional asphalt worsen nighttime urban heat?", ["It reflects sunlight into nearby apartments.", "It absorbs daytime heat and releases it slowly after sunset.", "It blocks underground subway ventilation.", "It prevents winter snow from melting."], "B", "s2", "第 2 句指出深色沥青白天吸热、日落后缓慢释放热量。", "原文 absorbs intense solar radiation... releases that trapped warmth slowly <-> B 项。", "A 项把吸收（absorbs）偷换为反射（reflects）。"],
        ["How do porous pavements help cool city streets?", ["By pumping chilled river water beneath roads.", "By allowing stored rainwater to evaporate gradually.", "By generating electricity from foot traffic.", "By sealing cracks with black rubber."], "B", "s4", "第 4 句解释雨水渗入基层后通过缓慢蒸发带走热量。", "原文 gradual evaporation cools the street surface <-> B 项 evaporate gradually。", "A、C 项属于过度科幻臆测。"],
        ["What result was observed in the Lyon field trial?", ["Sidewalk construction costs fell by sixty percent.", "Peak sidewalk temperatures dropped by nearly six degrees.", "Traffic congestion decreased during rainstorms.", "Tree roots damaged the mineral coating."], "B", "s5", "第 5 句指出遮荫树与透水步道结合使人行道峰值温度降低近六度。", "原文 reduced peak sidewalk temperatures by nearly six degrees <-> B 项。", "A 项将 6 度偷换为成本降 60%。"]
      ]
    }),
    buildLsItem({
      id: "cet6-ls-05", level: "CET-6", no: "05", category: "Lecture // 学术讲座", title: "双语大脑的认知储备效应",
      lines: [
        ["narrator", "For much of the twentieth century, educators worried that raising children with two languages might confuse their vocabulary development.", "在二十世纪的大部分时间里，教育者曾担心让孩子掌握双语会混淆其词汇发展。", 6.8],
        ["narrator", "Modern neuroimaging, however, has overturned that assumption by revealing how continuously managing two linguistic systems strengthens executive control.", "然而，现代神经影像学推翻了这一假设，揭示出持续管理两套语言系统如何增强执行控制能力。", 7.8],
        ["narrator", "Whenever a bilingual speaker speaks one language, the other language remains subtly active in the background, requiring the prefrontal cortex to suppress interference.", "每当双语者使用一种语言时，另一种语言仍在后台隐约活跃，这就要求前额叶皮层抑制干扰。", 8.0],
        ["narrator", "Over decades, this daily mental workout builds what neuroscientists call cognitive reserve—extra resilience that helps the aging brain compensate for structural wear.", "数十年来，这种日常脑力锻炼构建了神经科学家所说的“认知储备”——一种帮助衰老大脑代偿结构损耗的额外韧性。", 8.2],
        ["narrator", "Clinical studies indicate that lifelong bilinguals show symptoms of age-related memory decline an average of four years later than monolinguals with comparable health.", "临床研究表明，在健康状况相当的前提下，终身双语者出现年龄相关记忆衰退症状的时间平均比单语者晚四年。", 8.0]
      ],
      qs: [
        ["What did twentieth-century educators mistakenly fear about bilingualism?", ["It would cause permanent hearing loss.", "It might confuse children's vocabulary growth.", "It would prevent adults from learning mathematics.", "It might shorten children's attention span in sports."], "B", "s1", "第 1 句指出过去教育者担心双语会混淆儿童的词汇发展。", "原文 confuse their vocabulary development <-> B 项 confuse children's vocabulary growth。", "A、C、D 均未提及。"],
        ["Why does speaking one language still exercise a bilingual's brain?", ["Because the second language stays active and must be suppressed.", "Because bilinguals translate every sentence aloud twice.", "Because both languages use identical grammar rules.", "Because speech slows down blood flow to the cortex."], "A", "s3", "第 3 句说明另一种语言在后台仍保持活跃，需要前额叶持续抑制干扰。", "原文 remains subtly active... suppress interference <-> A 项 stays active and must be suppressed。", "B 项朗读两遍曲解了后台机制。"],
        ["What benefit of cognitive reserve do clinical studies suggest?", ["Lifelong bilinguals never experience fatigue.", "Age-related memory symptoms appear about four years later on average.", "Monolinguals recover faster from mild concussions.", "Children memorize historical dates twice as fast."], "B", "s5", "第 5 句指出终身双语者出现记忆衰退症状平均延迟四年。", "原文 show symptoms... an average of four years later <-> B 项。", "A 项 never 过于绝对。"]
      ]
    }),
    buildLsItem({
      id: "cet6-ls-06", level: "CET-6", no: "06", category: "Long Conversation // 长对话", title: "博物馆无障碍触觉展品设计",
      lines: [
        ["male", "Elena, our curatorial team is redesigning the bronze gallery so visually impaired visitors can engage with the artifacts directly.", "埃琳娜，我们的策展团队正在重新设计青铜器展厅，让视障观众能够直接接触感受文物。", 7.2],
        ["female", "That's overdue. Obviously we can't let visitors handle fragile three-thousand-year-old vessels, so are you commissioning 3D-printed replicas?", "这早就该做了。显然我们不能让观众直接触碰脆弱的三千年前器皿，所以你们打算定制3D打印复制品吗？", 7.4],
        ["male", "Exactly. We're scanning six signature vessels at sub-millimeter precision and casting tactile models in resin mixed with bronze powder so they even match the cool metallic weight.", "没错。我们正以亚毫米级精度扫描六件代表性器皿，并用混入青铜粉的树脂浇铸触觉模型，连冰凉的金属重量都能还原。", 8.4],
        ["female", "Smart touch. Pair each model with concise audio descriptions that guide fingers along the inscription bands rather than just reciting historical dates.", "很巧妙的细节。给每件模型配上简洁的音频导览，引导手指沿着铭文带触摸，而不要只是背诵历史年份。", 7.8],
        ["male", "Agreed. We also invited three blind accessibility consultants to test the gallery layout next Tuesday before we finalize the stands.", "赞同。我们还邀请了三位盲人无障碍顾问下周二来实地测试展厅布局，之后再敲定展台方案。", 7.2]
      ],
      qs: [
        ["Why is the resin mixed with bronze powder for the tactile replicas?", ["To lower printing expenses.", "To replicate the cool weight of real metal.", "To make the models glow in dim galleries.", "To prevent dust from sticking to glass cases."], "B", "s3", "第 3 句指出混入青铜粉是为了还原真实青铜冰凉的金属质感与重量。", "原文 match the cool metallic weight <-> B 项 replicate the cool weight of real metal。", "A 项降低成本与精细工艺相反。"],
        ["What does Elena recommend for the audio descriptions?", ["Reciting every dynasty's complete timeline.", "Guiding visitors' fingers along key decorative features.", "Playing ancient bell music continuously.", "Translating labels into twelve languages."], "B", "s4", "第 4 句建议音频引导手指沿铭文带触摸，而不是干巴巴地念年份。", "原文 guide fingers along the inscription bands <-> B 项。", "A 项正是 Elena 明确反对的（rather than just reciting historical dates）。"],
        ["What will happen next Tuesday in the gallery?", ["The bronze gallery will open to the public.", "Three blind consultants will evaluate the layout.", "Original vessels will be shipped overseas.", "Students will paint the exhibition stands."], "B", "s5", "第 5 句说明下周二邀请了三位盲人无障碍顾问测试展厅布局。", "原文 test the gallery layout <-> B 项 evaluate the layout。", "A 项展厅尚未敲定展台，并未正式开放。"]
      ]
    }),
    buildLsItem({
      id: "cet6-ls-07", level: "CET-6", no: "07", category: "Passage // 学术短文", title: "深海热液喷口与化能合成",
      lines: [
        ["narrator", "Until the late 1970s, marine biologists assumed that virtually all complex food webs on Earth depended directly or indirectly on sunlight.", "直到二十世纪七十年代末，海洋生物学家一直以为地球上几乎所有复杂食物网都直接或间接依赖阳光。", 7.6],
        ["narrator", "That paradigm collapsed when the submersible Alvin discovered thriving ecosystems around volcanic hydrothermal vents more than two kilometers beneath the Pacific surface.", "当潜水器“阿尔文号”在太平洋水面下两公里多处的火山热液喷口周围发现生机勃勃的生态系统时，这一范式彻底瓦解。", 8.2],
        ["narrator", "In total darkness and crushing pressure, specialized bacteria convert hydrogen sulfide gushing from the seafloor into organic nutrients through chemosynthesis.", "在完全黑暗和巨大水压下，特化细菌通过化能合成将海底喷出的硫化氢转化为有机养分。", 7.8],
        ["narrator", "Giant tube worms lacking both mouths and stomachs house billions of these microbes inside their tissues, forming a remarkably efficient symbiotic partnership.", "既无口又无胃的巨型管虫体内寄居着数十亿此类微生物，形成了极其高效的共生伙伴关系。", 7.8],
        ["narrator", "The discovery has also reshaped astrobiology, prompting scientists to search for similar chemical life beneath the icy crusts of Jupiter's moon Europa.", "这一发现也重塑了天体生物学，促使科学家在木卫二冰层之下寻找类似的化能生命。", 7.4]
      ],
      qs: [
        ["What long-held biological assumption did the 1970s expedition overturn?", ["That volcanic eruptions never occur underwater.", "That nearly all complex food webs rely on sunlight.", "That bacteria cannot survive near the surface.", "That Pacific waters are too warm for worms."], "B", "s1", "第 1-2 句指出“几乎所有复杂食物网依赖阳光”的传统认知被热液喷口生态推翻。", "原文 depended...on sunlight / That paradigm collapsed <-> B 项。", "A、C、D 均非原文核心假设。"],
        ["How do giant tube worms obtain nourishment near hydrothermal vents?", ["By hunting small deep-sea fish.", "By absorbing falling seaweed from the surface.", "Through symbiotic bacteria living inside their tissues.", "By filtering salt crystals through their mouths."], "C", "s4", "第 4 句指出巨型管虫没有口和胃，全靠体内共生的化能细菌提供营养。", "原文 house billions of these microbes... symbiotic partnership <-> C 项。", "D 项与 lacking both mouths and stomachs 直接矛盾。"],
        ["Why does this finding interest astrobiologists?", ["It suggests chemical life could exist beneath icy moons like Europa.", "It proves Mars once had dense tropical forests.", "It explains how asteroids generate solar radiation.", "It helps astronauts grow vegetables in zero gravity."], "A", "s5", "第 5 句指出该发现促使科学家探索木卫二冰壳下是否存在类似化能生命。", "原文 search for similar chemical life beneath the icy crusts of... Europa <-> A 项。", "B、C、D 均属无关航天干扰项。"]
      ]
    }),
    buildLsItem({
      id: "cet6-ls-08", level: "CET-6", no: "08", category: "Lecture // 学术讲座", title: "档案纸张酸化与现代保存",
      lines: [
        ["narrator", "If you open a book printed in 1650 alongside a paperback from 1950 in a university archive, you may be startled to find the older volume far sturdier.", "如果你在大学档案馆同时翻开一本1650年印刷的书和一本1950年的平装书，可能会惊讶地发现更古老的那本反而结实得多。", 7.8],
        ["narrator", "Before the mid-nineteenth century, European papermakers relied on recycled linen and cotton rags, whose long cellulose fibers remain chemically stable for centuries.", "十九世纪中叶以前，欧洲造纸工依赖回收的亚麻和棉布碎料，其长纤维素纤维可保持数百年化学稳定。", 7.8],
        ["narrator", "Industrial mass printing shifted to cheap wood pulp treated with acidic sizing agents to stop ink from feathering across the page.", "工业大规模印刷转向廉价木浆，并用酸性施胶剂处理以防油墨在纸面晕染。", 7.4],
        ["narrator", "Unfortunately, that residual acid gradually breaks down paper fibers from within, turning twentieth-century volumes yellow and brittle within mere decades.", "不幸的是，残留的酸性物质会从内部逐步分解纸张纤维，使二十世纪的书籍短短数十年便泛黄发脆。", 7.8],
        ["narrator", "Today, libraries combat this 'slow fire' through mass deacidification chambers and strict alkaline-paper standards for newly published academic monographs.", "如今，图书馆通过批量脱酸舱以及对新出版学术专著执行严格的碱性纸标准来对抗这场“慢火”。", 7.8]
      ],
      qs: [
        ["Why are seventeenth-century books often sturdier than mid-twentieth-century paperbacks?", ["They were stored in vacuum-sealed vaults.", "They were made from durable linen and cotton rag fibers.", "They used synthetic plastic covers.", "They were never borrowed by readers."], "B", "s2", "第 2 句指出早期书籍采用化学性质稳定的亚麻与棉布长纤维制成。", "原文 linen and cotton rags, whose long cellulose fibers remain chemically stable <-> B 项。", "A、C、D 均未提及。"],
        ["Why were acidic sizing agents originally added to wood-pulp paper?", ["To give pages an antique yellow tint.", "To keep printing ink from spreading.", "To repel library insects.", "To reduce shipping weight."], "B", "s3", "第 3 句说明加入酸性施胶剂是为了防止油墨晕染（stop ink from feathering）。", "原文 stop ink from feathering <-> B 项 keep printing ink from spreading 同义替换。", "A 项泛黄是酸化的不良后果而非初衷。"],
        ["How do modern libraries protect newly published scholarly books from paper decay?", ["By laminating every single page.", "By requiring strict alkaline-paper standards.", "By printing exclusively with pencil lead.", "By freezing bookshelves below zero degrees."], "B", "s5", "第 5 句指出对新出版学术专著执行严格的碱性纸标准（strict alkaline-paper standards）。", "原文 strict alkaline-paper standards 直接对应 B 项。", "A、C、D 均为夸张干扰项。"]
      ]
    })
  ];

  TRANSLATIONS = TRANSLATIONS.concat(EXTRA_TRANSLATIONS);
  LISTENINGS = LISTENINGS.concat(EXTRA_LISTENINGS);

  /* ==================== 补齐 24 篇翻译真题至每篇 4~5 个核心难词提示 ==================== */
  var EXTRA_TR_HINTS = {
    "cet4-tr-01": [{ zh: "四季常青", en: "evergreen" }, { zh: "国内外消费者", en: "consumers at home and abroad" }],
    "cet4-tr-02": [{ zh: "倒映在水中", en: "be reflected in the water" }, { zh: "水墨画", en: "ink-wash painting" }],
    "cet4-tr-03": [{ zh: "通行时间", en: "travel time" }, { zh: "沿线城市", en: "cities along the routes" }],
    "cet6-tr-01": [{ zh: "巧夺天工", en: "exquisite craftsmanship" }, { zh: "移步换景", en: "shifting views at every step" }],
    "cet6-tr-02": [{ zh: "海上丝绸之路", en: "Maritime Silk Road" }, { zh: "审美情趣", en: "aesthetic sensibility" }],
    "cet6-tr-03": [{ zh: "高原湿地", en: "plateau wetland" }, { zh: "生态补偿机制", en: "ecological compensation mechanism" }],
    "cet4-tr-04": [{ zh: "传统美德", en: "traditional virtue" }, { zh: "片刻宁静", en: "a moment of peace" }],
    "cet4-tr-05": [{ zh: "准点与舒适", en: "punctuality and comfort" }, { zh: "促进出行", en: "facilitate public travel" }],
    "cet4-tr-06": [{ zh: "设计雅致", en: "tastefully designed" }, { zh: "业余生活", en: "leisure life" }],
    "cet4-tr-07": [{ zh: "特有珍稀物种", en: "rare native species" }, { zh: "稳步增长", en: "grow steadily" }],
    "cet4-tr-08": [{ zh: "太阳运动", en: "annual motion of the sun" }, { zh: "饮食起居", en: "daily diet and routines" }],
    "cet4-tr-09": [{ zh: "完成付款", en: "complete transactions" }, { zh: "数字经济", en: "digital economy" }],
    "cet4-tr-10": [{ zh: "缓解学业压力", en: "relieve academic pressure" }, { zh: "团队合作精神", en: "spirit of teamwork" }],
    "cet4-tr-11": [{ zh: "草地修复", en: "grassland restoration" }, { zh: "繁衍和停歇地", en: "breeding and stopover habitat" }],
    "cet4-tr-12": [{ zh: "夏日纳凉", en: "keep cool in summer" }, { zh: "题诗作画", en: "inscribe poems and paint" }],
    "cet6-tr-04": [{ zh: "风沙侵蚀", en: "wind erosion" }, { zh: "跨越时空界限", en: "transcend temporal and geographical boundaries" }],
    "cet6-tr-05": [{ zh: "生命科学", en: "life sciences" }, { zh: "注入新动力", en: "inject fresh momentum" }],
    "cet6-tr-06": [{ zh: "嵌入式养老", en: "community-embedded care" }, { zh: "幸福感", en: "sense of well-being" }],
    "cet6-tr-07": [{ zh: "生态管护员", en: "ecological ranger" }, { zh: "双赢局面", en: "win-win outcome" }],
    "cet6-tr-08": [{ zh: "严苛工序", en: "rigorous procedures" }, { zh: "注入全新生命力", en: "breathe new life into" }],
    "cet6-tr-09": [{ zh: "供需错配", en: "mismatch between supply and demand" }, { zh: "清洁电力通道", en: "clean-energy corridor" }],
    "cet6-tr-10": [{ zh: "课堂实训", en: "hands-on training" }, { zh: "深入人心", en: "take root" }],
    "cet6-tr-11": [{ zh: "消浪护岸", en: "buffer storm surges" }, { zh: "退塘还湿", en: "convert ponds back into wetlands" }],
    "cet6-tr-12": [{ zh: "身心平衡", en: "mind-body equilibrium" }, { zh: "被动干预", en: "passive intervention" }]
  };

  for (var thIdx = 0; thIdx < TRANSLATIONS.length; thIdx++) {
    var trItem = TRANSLATIONS[thIdx];
    var addHints = EXTRA_TR_HINTS[trItem.id];
    if (addHints && Array.isArray(trItem.hints)) {
      trItem.hints = trItem.hints.concat(addHints);
    }
  }

  /* ==================== 内置 CET-4 / CET-6 命题写作（作文）题库 (各 6 篇，含议论文 / 书信 / 图表题) ==================== */
  function buildWrItem(cfg) {
    var reviews = cfg.pairs.map(function (p) {
      return {
        chinese: p[0],
        user_translation: p[1],
        is_good: !!p[2],
        issue_tag: p[3],
        explanation: p[4],
        corrected: p[5]
      };
    });
    return {
      id: cfg.id,
      level: cfg.level,
      no: cfg.no,
      genre: cfg.genre,
      source: cfg.source,
      title: cfg.title,
      chinese: cfg.directionsZh,
      promptEn: cfg.directionsEn,
      hints: cfg.hints.map(function (h) { return { zh: h[0], en: h[1] }; }),
      reference: cfg.reference,
      demoSampleDraft: cfg.pairs.map(function (p) { return p[1]; }).join(" "),
      demoReview: {
        score: cfg.score,
        comment: cfg.comment,
        sentence_reviews: reviews,
        high_score_version: cfg.reference,
        key_phrases: cfg.phrases.map(function (k) { return { en: k[0], zh: k[1], example: k[2] }; })
      }
    };
  }

  var WRITINGS = [
    /* ---------- CET-4 命题写作 (01 - 06) ---------- */
    buildWrItem({
      id: "cet4-wr-01", level: "CET-4", no: "01", genre: "议论文", source: "CET-4 写作精选 // 议论文",
      title: "人工智能辅助大学学习的利与弊", score: 12.5,
      directionsZh: "题目要求（议论文 · 120-180 词）：如今越来越多大学生借助生成式 AI 工具完成资料检索与写作润色。请阐述你对“在大学学习中使用 AI 工具”的看法，需包含：1) 现象与便利；2) 潜在隐忧；3) 你的理性使用建议。",
      directionsEn: "Directions: For this part, you are allowed 30 minutes to write an essay on the use of AI tools in university study. You should write at least 120 words but no more than 180 words.",
      hints: [["生成式人工智能", "generative AI"], ["独立思考能力", "independent thinking"], ["学术诚信", "academic integrity"], ["合理界限", "reasonable boundaries"], ["辅助而非替代", "assist rather than replace"]],
      reference: "In recent years, generative AI tools have become increasingly common on university campuses. While some worry about over-reliance, I believe these tools can significantly benefit college learning if used responsibly.\n\nOn the one hand, AI acts as a tireless study assistant. It helps students summarize lengthy academic articles, polish grammar in English essays, and clarify difficult concepts late at night. On the other hand, blindly copying AI-generated answers undermines independent thinking and violates academic integrity. Once students stop struggling with complex problems themselves, real intellectual growth stalls.\n\nTherefore, universities and students should establish clear boundaries. We ought to treat AI as a starting point for brainstorming and feedback rather than a shortcut to finish assignments. Only by combining technological efficiency with human curiosity can we truly master knowledge in the digital age.",
      comment: "三段式结构清晰，字数落在四级 120-180 词黄金区间；注意避免中式口语“more and more popular”重复使用，并修正情态动词搭配与主谓一致。",
      phrases: [
        ["a tireless study assistant", "不知疲倦的学习助手", "Used wisely, AI serves as a tireless study assistant."],
        ["undermine independent thinking", "削弱独立思考能力", "Over-reliance on shortcuts will inevitably undermine independent thinking."],
        ["establish clear boundaries", "划定清晰界限", "Universities should establish clear boundaries for AI-assisted coursework."]
      ],
      pairs: [
        ["首段：引出 AI 在校园普及现象并亮明立场", "Nowadays, AI tools become very popular in college. I think they are useful if we use them in a right way.", false, "时态与书面语", "Nowadays 引出持续趋势宜用现在完成时 have become；in a right way 改为 responsibly 更凝练。", "In recent years, generative AI tools have become increasingly common on university campuses, and they can greatly benefit learning if used responsibly."],
        ["主体段：对比效率优势与过度依赖风险", "On one hand, AI helps students check grammar and search materials fast. On the other hand, copy answers directly from AI will hurt our thinking ability.", false, "非谓语主语", "动词原形 copy 不可直接作主语，应改为动名词 copying；On the one hand 不可漏定冠词 the。", "On the one hand, AI helps students polish grammar and clarify concepts; on the other hand, blindly copying AI outputs undermines independent thinking."],
        ["尾段：给出理性边界与总结", "In conclusion, students should use AI to assist study instead of replacing our own effort.", true, "立场明确", "收尾自然清晰，可将 instead of replacing 升级为 as a supplement rather than a substitute。", "Therefore, we should treat AI as an aid for brainstorming rather than a shortcut to replace our own effort."]
      ]
    }),
    buildWrItem({
      id: "cet4-wr-02", level: "CET-4", no: "02", genre: "书信", source: "CET-4 写作精选 // 应用书信",
      title: "致图书馆的延长开放时间建议信", score: 13.0,
      directionsZh: "题目要求（建议信 · 120-180 词）：假设你是一名在校大学生，临近期末考试，图书馆自习座位紧张且闭馆较早。请给图书馆馆长写一封英文建议信，说明现状、提出 2 条具体改善建议并表达感谢。",
      directionsEn: "Directions: Write a letter to the university librarian suggesting extending the library's opening hours during the final exam period. Write 120-180 words.",
      hints: [["期末复习周", "final exam period"], ["自习座位紧张", "shortage of study seats"], ["延长开放时间", "extend opening hours"], ["错峰预约", "seat reservation system"], ["期待回复", "look forward to your reply"]],
      reference: "Dear Librarian,\n\nI am writing as a sophomore to offer two practical suggestions regarding our library's service during the upcoming final exam period.\n\nWith exams approaching, an increasing number of students rely on the library for quiet revision, leading to an acute shortage of study seats. Moreover, the current 10:00 p.m. closing time interrupts many students' evening review schedules. To address this, I would suggest extending the opening hours of the first-floor reading room until midnight over the next three weeks. Additionally, launching a simple online seat-reservation system could prevent seats from being left unoccupied by belongings.\n\nThank you for your continuous dedication to supporting students. I would greatly appreciate it if you could consider these proposals and look forward to your favorable reply.\n\nYours sincerely,\nLi Ming",
      comment: "书信称呼、目的句与落款格式规范；主体两条建议具象可行，可进一步优化礼貌建议句型（would appreciate it if...）。",
      phrases: [
        ["an acute shortage of", "……的严重短缺", "During exam weeks, there is an acute shortage of quiet study seats."],
        ["extend the opening hours", "延长开放时间", "Students hope the library will extend its opening hours until midnight."],
        ["I would greatly appreciate it if...", "若您能……我将不胜感激", "I would greatly appreciate it if you could take my suggestions into account."]
      ],
      pairs: [
        ["首段：表明身份与写信目的", "Dear Librarian, I am a student writing to give some advices about library hours before final exams.", false, "不可数名词", "advice 为不可数名词，不可加 -s，应改用 suggestions 或 pieces of advice。", "Dear Librarian, I am writing as a sophomore to offer two practical suggestions regarding the library's opening hours during the final exam period."],
        ["主体段：指出座位与闭馆痛点并提议", "Now seats are very few and closing at 10 p.m. is too early. I suggest to keep the first floor open until 12 p.m.", false, "动词搭配", "suggest 后不接不定式 to do，应接动名词 extending/keeping；午夜应为 midnight (12:00 a.m.) 而非 12 p.m.。", "Due to the shortage of seats and the 10:00 p.m. closing time, I suggest extending the first-floor reading room hours until midnight."],
        ["尾段：礼貌致谢与期待回复", "Thanks for your hard work and I look forward to your reply.", true, "得体简明", "书信收尾自然，若改用 Thank you for your dedication 语体更正式。", "Thank you for your continuous dedication, and I look forward to your favorable reply."]
      ]
    }),
    buildWrItem({
      id: "cet4-wr-03", level: "CET-4", no: "03", genre: "图表题", source: "CET-4 写作精选 // 图表题",
      title: "大学生课外阅读媒介变化趋势（2018-2025）", score: 12.0,
      directionsZh: "题目要求（图表作文 · 120-180 词）：某高校抽样调查显示，2018 至 2025 年间，大学生纸质书阅读比例由 62% 降至 34%，电子书阅读由 28% 升至 41%，有声书由 10% 升至 25%。请描述数据变化、分析原因并给出你的看法。",
      directionsEn: "Directions: Based on the survey data (2018–2025: print books 62%→34%, e-books 28%→41%, audiobooks 10%→25%), write an essay describing the trend, explaining the causes, and giving your opinion (120-180 words).",
      hints: [["显著下降", "decline noticeably"], ["稳步攀升", "climb steadily"], ["碎片化时间", "fragmented time"], ["沉浸式阅读", "immersive reading"], ["互补共存", "complement each other"]],
      reference: "The survey clearly illustrates a notable shift in college students' extracurricular reading media between 2018 and 2025. While the share of print book readers declined sharply from 62% to 34%, e-book usage rose steadily from 28% to 41%, and audiobooks more than doubled from 10% to 25%.\n\nTwo primary factors account for this transformation. First, smartphones and e-readers allow students to carry entire libraries effortlessly and utilize fragmented time during commutes. Second, audiobooks relieve eye strain after long hours of staring at classroom screens, making listening an attractive alternative.\n\nIn my view, digital and print reading should complement rather than replace each other. Digital formats excel in convenience, whereas paper books still foster deeper concentration. Choosing the right medium for different texts is the smartest approach.",
      comment: "数据概括准确无遗漏，原因分析贴合校园生活；注意图表描述中“从……增长到……”的介词搭配（from...to...）与倍增表达。",
      phrases: [
        ["illustrate a notable shift", "展示出显著转变", "The chart illustrates a notable shift in campus reading habits."],
        ["account for this transformation", "解释这一转变的原因", "Two primary factors account for this transformation."],
        ["utilize fragmented time", "利用碎片化时间", "Audiobooks help commuters utilize fragmented time effectively."]
      ],
      pairs: [
        ["首段：准确描述三组数据变化", "From the chart, print books dropped from 62% to 34%, while e-books grew to 41% and audiobooks rose from 10% to 25%.", true, "数据清晰", "三组趋势准确，可增加时间跨度 between 2018 and 2025 及 more than doubled 丰富句式。", "Between 2018 and 2025, print book readership dropped from 62% to 34%, while e-books climbed to 41% and audiobooks more than doubled to 25%."],
        ["主体段：分析便携性与护眼原因", "The main reason is that phones are convenient for students using spare time, and audiobooks can protect eyes.", false, "句式精炼", "convenient for students using 宜改为 allow students to utilize fragmented time；protect eyes 可升级为 relieve eye strain。", "Smartphones allow students to utilize fragmented time effortlessly, while audiobooks help relieve eye strain after long screen sessions."],
        ["尾段：平衡看待纸电共存", "Personally, paper books and digital books can exist together because each has its own advantage.", true, "观点辩证", "逻辑稳妥，可升级为 complement rather than replace each other。", "In my view, digital and print reading should complement each other, as each medium serves distinct reading purposes."]
      ]
    }),
    buildWrItem({
      id: "cet4-wr-04", level: "CET-4", no: "04", genre: "议论文", source: "CET-4 写作精选 // 议论文",
      title: "跨学科选修课对大学生的价值", score: 12.5,
      directionsZh: "题目要求（议论文 · 120-180 词）：不少高校鼓励理工科学生选修人文课程，同时鼓励文科生学习基础编程或数据分析。请谈谈跨学科学习的必要性与益处。",
      directionsEn: "Directions: Write an essay discussing why university students should take interdisciplinary elective courses beyond their own majors (120-180 words).",
      hints: [["跨学科视野", "interdisciplinary perspective"], ["拓宽知识面", "broaden one's horizons"], ["解决复杂问题", "tackle complex problems"], ["职业竞争力", "career competitiveness"], ["全面发展", "well-rounded development"]],
      reference: "Today, an increasing number of universities encourage students to take elective courses outside their primary majors. Far from being a distraction, interdisciplinary study has become essential for modern college education.\n\nFirst, crossing academic boundaries broadens students' perspectives and sparks creativity. When engineering majors study history or ethics, they learn to weigh the social impact of technology; likewise, humanities students who grasp basic data analysis gain sharper tools for empirical research. Second, real-world challenges—from climate change to public health—rarely fit neatly inside a single discipline. Graduates who can communicate across fields enjoy stronger adaptability and career competitiveness.\n\nIn short, mastering one specialty remains vital, yet pairing deep expertise with broad curiosity prepares students far better for a rapidly changing world.",
      comment: "论点明确、正反举例对称，句间过渡流畅；注意 avoid “learn many knowledges”（knowledge 不可数）。",
      phrases: [
        ["cross academic boundaries", "跨越学科边界", "Encouraging students to cross academic boundaries sparks fresh insights."],
        ["broaden one's perspective", "拓宽视野", "Humanities electives broaden engineering students' perspectives."],
        ["deep expertise with broad curiosity", "深厚专长与广博好奇心", "Universities aim to pair deep expertise with broad curiosity."]
      ],
      pairs: [
        ["首段：引入跨学科选课趋势", "Nowadays, many universities encourage students to choose courses outside their majors, which is very important.", true, "切题清晰", "可用 Far from being a distraction, interdisciplinary study... 增强立论张力。", "Today, more universities encourage students to take electives outside their majors, and such interdisciplinary study is vital for modern education."],
        ["主体段：说明双向赋能与就业优势", "Science students can learn human knowledges, and art students can study coding to find better jobs.", false, "不可数名词", "knowledge 为不可数名词不可加 -s；art students 指艺术生，文科生应用 humanities students。", "Engineering students gain ethical awareness from humanities, while humanities students who learn basic coding strengthen their career competitiveness."],
        ["尾段：总结专精与广博结合", "All in all, interdisciplinary learning helps us become well-rounded graduates.", true, "收束有力", "表达简洁准确。", "In short, pairing specialized mastery with interdisciplinary curiosity prepares us to become well-rounded graduates."]
      ]
    }),
    buildWrItem({
      id: "cet4-wr-05", level: "CET-4", no: "05", genre: "书信", source: "CET-4 写作精选 // 应用书信",
      title: "邀请外教参加校园传统文化节", score: 12.5,
      directionsZh: "题目要求（邀请信 · 120-180 词）：你所在的学生社团将于下周六下午在学生活动中心举办“冬日传统文化节”（含书法体验、民乐演奏与茶艺展示）。请给外教 Professor Brown 写一封邀请信，介绍时间地点、活动亮点并询问是否方便出席。",
      directionsEn: "Directions: Write an invitation letter to your foreign teacher, Professor Brown, inviting him to a Campus Traditional Culture Festival next Saturday afternoon (120-180 words).",
      hints: [["诚挚邀请", "cordially invite"], ["书法体验", "calligraphy workshop"], ["民乐演奏", "traditional folk music performance"], ["文化交流", "cultural exchange"], ["确认出席", "confirm your attendance"]],
      reference: "Dear Professor Brown,\n\nOn behalf of the Campus Culture Society, I am writing to cordially invite you to our Winter Traditional Culture Festival, which will be held next Saturday, December 20, from 2:00 to 5:00 p.m. in the Student Activity Center.\n\nThe festival aims to promote cross-cultural exchange and showcase timeless Chinese crafts. Highlights include a hands-on calligraphy workshop, a live traditional folk music performance on the guzheng and erhu, and a classic tea-brewing demonstration where guests can sample winter oolong tea. Knowing your keen interest in Chinese history, we believe you will find the afternoon both relaxing and inspiring.\n\nCould you please let us know by Wednesday if you are able to attend? We sincerely look forward to welcoming you there.\n\nYours sincerely,\nWang Lin",
      comment: "信息要素（时间、地点、三大亮点、回复截止时间）完整无缺，语气礼貌自然。",
      phrases: [
        ["on behalf of", "代表……", "On behalf of our club, I warmly invite you to the opening ceremony."],
        ["cordially invite you to", "诚挚邀请您参加", "We cordially invite you to join our campus cultural festival."],
        ["hands-on workshop", "亲手体验工坊", "Visitors can join a hands-on calligraphy workshop."]
      ],
      pairs: [
        ["首段：交代邀请主题与时间地点", "Dear Professor Brown, I want to invite you to our Traditional Culture Festival at Student Center next Saturday afternoon.", false, "礼貌语体", "I want to 偏生硬，邀请师长宜用 I am writing to cordially invite you to...；Student Activity Center 前须加定冠词 the。", "Dear Professor Brown, I am writing to cordially invite you to our Winter Traditional Culture Festival next Saturday afternoon in the Student Activity Center."],
        ["主体段：列举书法、民乐与茶艺亮点", "There will be calligraphy practice, folk music show and tea tasting, which you will surely enjoy.", true, "要点齐全", "清晰自然，可升级为 hands-on calligraphy workshop 与 live performance。", "Highlights include a hands-on calligraphy workshop, a live folk music performance, and a tea-brewing demonstration."],
        ["尾段：礼貌确认回复", "Please tell me if you can come before Wednesday. Looking forward to seeing you!", false, "措辞正式度", "tell me 偏口语，改为 let us know；Looking forward 前补齐主语 We。", "Could you please let us know by Wednesday if you can attend? We sincerely look forward to welcoming you."]
      ]
    }),
    buildWrItem({
      id: "cet4-wr-06", level: "CET-4", no: "06", genre: "图表题", source: "CET-4 写作精选 // 图表题",
      title: "高校毕业生就业去向偏好调查", score: 12.0,
      directionsZh: "题目要求（图表作文 · 120-180 词）：某调查统计了 2025 届本科毕业生的毕业意向：直接就业占 46%，国内考研占 32%，出国深造占 12%，自主创业或间隔年占 10%。请描述分布、剖析背后考量并表达个人规划。",
      directionsEn: "Directions: Based on the 2025 graduate survey (46% direct employment, 32% domestic postgraduate study, 12% overseas study, 10% entrepreneurship/gap year), describe the distribution, analyze the motivations, and share your plan (120-180 words).",
      hints: [["占据最大比例", "account for the largest share"], ["进一步深造", "pursue further education"], ["就业市场竞争", "job market competition"], ["多元职业路径", "diverse career paths"], ["结合自身兴趣", "align with one's strengths"]],
      reference: "The survey presents a clear picture of 2025 college graduates' post-graduation plans. Direct employment accounts for the largest share at 46%, followed by domestic postgraduate study at 32%. Meanwhile, 12% intend to study abroad, and the remaining 10% opt for entrepreneurship or a gap year.\n\nThis distribution reflects both practical ambition and growing diversity in career values. Nearly half of graduates choose to enter the workforce early to gain hands-on experience and financial independence. At the same time, fierce job market competition motivates about a third to pursue master's degrees for specialized credentials. The smaller group choosing startups or gap years highlights young people's willingness to explore unconventional paths.\n\nAs for me, I plan to seek an internship before deciding whether to work directly or apply for graduate school, ensuring my choice aligns with my long-term strengths.",
      comment: "数据层次分明（主次顺序合理），分析兼顾现实考量与多元趋势，结尾落回个人规划自然得体。",
      phrases: [
        ["account for the largest share", "占据最大比重", "Direct employment accounts for the largest share at 46%."],
        ["enter the workforce", "步入职场", "Many graduates prefer to enter the workforce to gain practical skills."],
        ["explore unconventional paths", "探索非传统路径", "A growing minority are brave enough to explore unconventional paths."]
      ],
      pairs: [
        ["首段：按占比高低梳理四项数据", "According to the survey, 46% graduates want to work directly, 32% take postgraduate exams, 12% go abroad and 10% start business.", false, "百分比搭配", "46% 后须加 of（46% of graduates）；start business 应为 start a business 或 opt for entrepreneurship。", "According to the survey, 46% of graduates plan to seek direct employment, 32% pursue domestic postgraduate study, 12% study abroad, and 10% opt for entrepreneurship or a gap year."],
        ["主体段：剖析直接就业与考研动因", "Working early brings income and experience, while taking a master degree helps face fierce job competition.", false, "动宾搭配", "攻读硕士学位应用 pursuing a master's degree，不宜用 taking a master degree。", "Entering the workforce early brings financial independence, while pursuing a master's degree equips students for fierce job market competition."],
        ["尾段：说明个人理性规划", "For myself, I will do an internship first to understand what suits me best.", true, "务实自然", "表达地道，For myself 可简写为 Personally 或 As for me。", "As for me, I plan to complete an internship first to clarify which path best aligns with my strengths."]
      ]
    }),

    /* ---------- CET-6 命题写作 (01 - 06) ---------- */
    buildWrItem({
      id: "cet6-wr-01", level: "CET-6", no: "01", genre: "议论文", source: "CET-6 写作精选 // 深度议论文",
      title: "数字时代的“深度专注”为何愈发稀缺", score: 13.0,
      directionsZh: "题目要求（深度议论文 · 150-200 词）：在即时通讯与短视频算法盛行的时代，能够不受干扰地进行长时间“深度专注（Deep Focus）”已成为稀缺能力。请结合当代大学生活与未来职业发展，剖析注意力碎片化的成因，并阐述培养深度专注的现实意义与可行策略。",
      directionsEn: "Directions: For this part, you are allowed 30 minutes to write an essay on why deep focus has become a scarce yet vital ability in the digital age. Write at least 150 words but no more than 200 words.",
      hints: [["注意力碎片化", "fragmented attention"], ["算法推送", "algorithmic feeds"], ["延迟满足", "delayed gratification"], ["深度认知产出", "deep cognitive output"], ["数字极简", "digital minimalism"]],
      reference: "In an era dominated by push notifications and algorithmic short-video feeds, the capacity for sustained, distraction-free deep focus has quietly become one of the rarest assets in both university study and professional life.\n\nThe erosion of concentration stems largely from an attention economy engineered to reward instant stimulation. Every brief glance at a message alert fractures working memory, leaving learners trapped in shallow multitasking rather than genuine comprehension. Yet the most valuable intellectual achievements—whether mastering a complex discipline, drafting an original thesis, or solving unstructured workplace problems—demand uninterrupted cognitive immersion that fragmented scrolling can never produce.\n\nReclaiming deep focus requires deliberate structural habits rather than willpower alone. Setting fixed phone-free study blocks, disabling non-essential notifications, and practicing daily long-form reading gradually rebuild mental stamina. Ultimately, in a world saturated with noise, those who guard their attention will not merely work more efficiently; they will retain the clarity to think independently.",
      comment: "立意深远，用词具六级学术质感（erosion of concentration / cognitive immersion），因果递进严谨；注意区分专注力受损的动词搭配。",
      phrases: [
        ["the erosion of concentration", "专注力的侵蚀", "Constant alerts accelerate the erosion of concentration."],
        ["uninterrupted cognitive immersion", "不受打断的深度认知投入", "Original research demands uninterrupted cognitive immersion."],
        ["reclaim deep focus", "重拾深度专注", "Structured study blocks help students reclaim deep focus."]
      ],
      pairs: [
        ["首段：点出算法时代深度专注的稀缺性", "With short videos and messages everywhere, keeping deep focus for a long time has become very hard and rare today.", false, "学术书面语", "very hard and rare 偏平淡，六级宜用 sustained deep focus has become an increasingly scarce asset。", "In an era dominated by push notifications and algorithmic feeds, sustained deep focus has become an increasingly scarce asset."],
        ["主体段：剖析注意力经济与浅层多任务危害", "Apps are designed to catch our eyes, so checking phones often breaks our memory and stops deep thinking.", false, "动词精准度", "catch our eyes / breaks our memory 可升级为 engineered to reward instant stimulation / fractures working memory。", "Engineered to reward instant stimulation, digital platforms fracture working memory and trap learners in shallow multitasking."],
        ["尾段：提出结构化习惯而非纯靠意志力", "To rebuild focus, we should turn off useless alerts and keep phone-free study hours every day.", true, "对策务实", "句意清晰，可补充 rather than relying on willpower alone 增强论证深度。", "Reclaiming focus requires deliberate habits—such as disabling non-essential alerts and protecting phone-free study blocks—rather than willpower alone."]
      ]
    }),
    buildWrItem({
      id: "cet6-wr-02", level: "CET-6", no: "02", genre: "书信", source: "CET-6 写作精选 // 倡议与建议信",
      title: "致校园餐饮中心的减少食物浪费倡议信", score: 12.5,
      directionsZh: "题目要求（倡议/建议信 · 150-200 词）：你注意到学校食堂午晚餐高峰期存在较严重的剩菜浪费现象。请以学生代表身份给后勤餐饮中心主任写一封正式建议信，分析现象诱因并提出 2–3 项兼顾学生体验与成本控制的改进方案。",
      directionsEn: "Directions: Write a formal letter to the Director of Campus Dining Services proposing practical measures to curb food waste in university cafeterias (150-200 words).",
      hints: [["遏制食物浪费", "curb food waste"], ["小份菜选项", "half-portion options"], ["按需打餐", "portion flexibility"], ["动态备餐", "demand-based meal prep"], ["可持续发展校园", "sustainable campus"]],
      reference: "Dear Director of Campus Dining Services,\n\nI am writing on behalf of the Student Sustainability Council to share several constructive proposals for curbing food waste across our campus cafeterias.\n\nRecent observations during peak lunch and dinner hours indicate that substantial amounts of edible food are discarded daily, largely due to standardized single-size portions that exceed many students' appetites and limited visibility of dish ingredients. Rather than relying solely on reminder posters, we believe operational adjustments can yield immediate results. First, introducing half-portion rice and side-dish options at proportionally reduced prices would accommodate diverse appetites while saving students money. Second, displaying clear flavor labels and daily sample trays at counters helps diners avoid ordering dishes they later abandon. Finally, tracking peak-hour dish turnover digitally enables kitchens to prepare batches dynamically and minimize unsold leftovers.\n\nWe sincerely appreciate your team's daily efforts to serve thousands of students and would welcome an opportunity to discuss these measures further.\n\nYours faithfully,\nChen Yu",
      comment: "公函格式考究，方案兼具可操作性与双赢视角（学生省钱+食堂降耗），句式长短错落有致。",
      phrases: [
        ["curb food waste", "遏制食物浪费", "Flexible portion sizes can significantly curb food waste."],
        ["yield immediate results", "产生立竿见影的效果", "Operational adjustments often yield immediate results."],
        ["accommodate diverse appetites", "满足不同食量需求", "Half-portion dishes accommodate diverse appetites fairly."]
      ],
      pairs: [
        ["首段：正式表明身份与倡议目的", "Dear Director, I write this letter to give suggestions on stopping food waste in school canteens.", false, "公函语态", "建议用 I am writing on behalf of... to share constructive proposals for curbing food waste。", "Dear Director, I am writing on behalf of the Student Sustainability Council to share constructive proposals for curbing food waste across campus cafeterias."],
        ["主体段：提出小份菜与透明标示方案", "First, canteens can sell half-size dishes with lower price so students with small appetite won't waste food.", false, "冠词与搭配", "lower price 前须加冠词或改为 at proportionally reduced prices；small appetite 改为 diverse appetites。", "First, introducing half-portion dishes at proportionally reduced prices would accommodate diverse appetites while reducing leftovers."],
        ["尾段：致谢并表达进一步沟通意愿", "Thank you for serving students every day, and we hope to talk with you about these ideas soon.", true, "语气得体", "语义礼貌，talk with 可升级为 discuss these measures further。", "We sincerely appreciate your team's daily service and would welcome an opportunity to discuss these measures further."]
      ]
    }),
    buildWrItem({
      id: "cet6-wr-03", level: "CET-6", no: "03", genre: "图表题", source: "CET-6 写作精选 // 图表题",
      title: "中国新能源汽车销量占比与充电桩同步增长", score: 12.5,
      directionsZh: "题目要求（图表作文 · 150-200 词）：数据显示，2020 至 2025 年间，中国新能源汽车在新车销量中的占比从 5.4% 跃升至 45% 以上，同期全国公共与私人充电桩总量增长逾六倍。请概述双指标联动趋势，阐释背后驱动力并展望绿色出行前景。",
      directionsEn: "Directions: Based on the 2020–2025 data (NEV share of new car sales surging from 5.4% to over 45%, alongside a sixfold expansion of charging piles), summarize the trend, explain its drivers, and comment on the outlook for green mobility (150-200 words).",
      hints: [["呈指数级跃升", "surge dramatically"], ["基础设施配套", "supporting infrastructure"], ["里程焦虑", "range anxiety"], ["电池技术突破", "breakthroughs in battery technology"], ["碳中和目标", "carbon neutrality goals"]],
      reference: "The statistics highlight a remarkable structural shift in China's automotive landscape between 2020 and 2025. Over this five-year span, new energy vehicles expanded from a niche 5.4% of new car sales to over 45%, accompanied by a more than sixfold surge in charging piles nationwide.\n\nThis parallel expansion is no coincidence; rather, it illustrates a virtuous cycle between technological innovation and infrastructure investment. On the supply side, breakthroughs in battery energy density and fast-charging systems have steadily lowered purchase costs while extending driving range. Simultaneously, the rapid rollout of public and residential charging networks has alleviated consumers' long-standing range anxiety. Combined with supportive low-carbon policies, electric mobility has shifted from an experimental choice to a mainstream preference.\n\nLooking ahead, as renewable power grids integrate more closely with smart charging stations, green transportation will not only cut urban emissions but also anchor the broader transition toward carbon neutrality.",
      comment: "精准捕捉“销量与基建正向循环”核心逻辑，学术连接词（rather / Simultaneously / Looking ahead）运用娴熟。",
      phrases: [
        ["a virtuous cycle between", "……之间的良性循环", "Tech breakthroughs and charging networks have formed a virtuous cycle."],
        ["alleviate range anxiety", "缓解里程焦虑", "Highway fast-charging stations effectively alleviate range anxiety."],
        ["anchor the broader transition", "夯实更广泛的转型", "Clean mobility helps anchor the broader transition toward low-carbon growth."]
      ],
      pairs: [
        ["首段：点出双指标同步跃升趋势", "Between 2020 and 2025, new energy cars rose from 5.4% to over 45% of sales, and charging piles increased over six times.", true, "信息完整", "数据准确，可将 increased over six times 升级为 a more than sixfold surge。", "Between 2020 and 2025, new energy vehicles surged from 5.4% to over 45% of new car sales, accompanied by a more than sixfold expansion in charging piles."],
        ["主体段：阐述电池突破与消除里程焦虑", "Better batteries make cars cheaper and run farther, while more charging piles solve people's worry about running out of power.", false, "术语升级", "worry about running out of power 建议替换为专业高频词 range anxiety；solve 改为 alleviate。", "Breakthroughs in battery technology have lowered costs and extended range, while denser charging networks have alleviated consumers' range anxiety."],
        ["尾段：展望绿电融合与低碳未来", "In the future, green cars will reduce city pollution and support carbon neutrality.", true, "立意准确", "简洁明快，可结合智能电网（renewable power grids）提升六级格局。", "Looking ahead, integrating renewable grids with smart charging will cut urban emissions and anchor the transition toward carbon neutrality."]
      ]
    }),
    buildWrItem({
      id: "cet6-wr-04", level: "CET-6", no: "04", genre: "议论文", source: "CET-6 写作精选 // 深度议论文",
      title: "终身学习：应对职业技能加速迭代的底气", score: 13.0,
      directionsZh: "题目要求（深度议论文 · 150-200 词）：随着自动化与产业结构演变，大学文凭不再是“一劳永逸”的职业通行证。请论述为何“终身学习（Lifelong Learning）”已成为职场人的核心竞争力，并说明青年一代应如何构建可持续的知识更新体系。",
      directionsEn: "Directions: Write an essay on why lifelong learning is indispensable in an era of rapid technological change, and how young adults can build a sustainable learning habit (150-200 words).",
      hints: [["一劳永逸", "once and for all"], ["技能折旧", "skill obsolescence"], ["知识更新", "continuous upskilling"], ["元学习能力", "ability to learn how to learn"], ["职业韧性", "career resilience"]],
      reference: "For generations, a university diploma served as a reliable passport to a stable, lifelong profession. Today, however, accelerating automation and shifting industrial structures have shortened the half-life of technical skills, making lifelong learning indispensable rather than optional.\n\nRelying solely on knowledge acquired in one's early twenties exposes workers to rapid skill obsolescence. As routine procedures are increasingly automated, employers place a growing premium on adaptability, cross-functional problem solving, and continuous upskilling. Equally important, ongoing study nurtures intellectual humility and career resilience: individuals who treat change as a curriculum rather than a threat are far better positioned to pivot when industries evolve.\n\nCultivating lifelong learning does not require returning to formal classrooms every few years. Instead, young professionals should combine deliberate reading, project-based experimentation, and peer feedback into a steady weekly rhythm. Ultimately, the true value of higher education lies not in the facts memorized before graduation, but in the enduring discipline to keep learning long afterward.",
      comment: "隐喻精当（half-life of technical skills / treat change as a curriculum），思辨层次高于四级，语言洗练。",
      phrases: [
        ["the half-life of technical skills", "技术技能的半衰期", "Rapid innovation has drastically shortened the half-life of technical skills."],
        ["place a growing premium on", "愈发看重……", "Modern employers place a growing premium on adaptability."],
        ["career resilience", "职业韧性", "Continuous upskilling is the cornerstone of long-term career resilience."]
      ],
      pairs: [
        ["首段：对比昔日文凭保障与今日技能迭代", "In the past, a college degree guaranteed a stable job, but now skills change too fast so lifelong learning is necessary.", true, "对比鲜明", "句意清晰，可将 necessary 升级为 indispensable rather than optional。", "While a university diploma once ensured a stable career, rapid technological shifts have made lifelong learning indispensable rather than optional."],
        ["主体段：论述技能折旧与职场适应力", "If people only use what they learned in college, their skills become old soon and companies prefer people who can keep learning.", false, "书面语表达", "skills become old soon 可升级为 face rapid skill obsolescence；companies prefer 改为 employers place a growing premium on。", "Relying solely on college knowledge leads to rapid skill obsolescence, whereas employers place a growing premium on adaptability and continuous upskilling."],
        ["尾段：强调日常节奏与教育真谛", "Therefore, young people should build a weekly habit of reading and practice to stay competitive.", true, "落脚扎实", "表达自然稳健。", "Therefore, young adults should weave deliberate reading and project-based practice into a steady weekly rhythm."]
      ]
    }),
    buildWrItem({
      id: "cet6-wr-05", level: "CET-6", no: "05", genre: "书信", source: "CET-6 写作精选 // 申请与自荐信",
      title: "申请国际学术会议学生志愿者自荐信", score: 12.5,
      directionsZh: "题目要求（申请信 · 150-200 词）：某国际绿色建筑学术研讨会将于下月在你所在城市召开并招募大学生双语志愿者。请给组委会写一封英文申请信，说明申请意向、个人语言与组织优势，以及你希望从中收获的成长。",
      directionsEn: "Directions: Write an application letter to the Organizing Committee of the International Green Architecture Symposium applying for a bilingual student volunteer position (150-200 words).",
      hints: [["组委会", "Organizing Committee"], ["双语沟通能力", "bilingual communication skills"], ["活动协调经验", "event coordination experience"], ["绿色建筑领域", "sustainable architecture"], ["随信附上简历", "resume attached"]],
      reference: "Dear Organizing Committee,\n\nI am writing to apply for a bilingual student volunteer position at the upcoming International Green Architecture Symposium. As a junior majoring in Environmental Engineering with a strong passion for sustainable urban design, I would be honored to contribute to this prestigious gathering.\n\nTwo qualifications make me well suited for this role. First, having passed CET-6 with high marks and served as an interpreter for visiting exchange scholars, I can facilitate smooth English-Chinese communication during registration and panel Q&A sessions. Second, as vice president of my department's student union, I have coordinated three campus academic forums with over 300 attendees, developing composure under tight schedules and keen attention to logistical details.\n\nVolunteering at the symposium would not only allow me to support international delegates efficiently, but also broaden my academic vision through exposure to pioneering low-carbon design research. My resume is attached for your review, and I look forward to the possibility of an interview.\n\nYours faithfully,\nLin Hao",
      comment: "申请信结构标准，将语言能力与具体组织数据（300+ attendees）结合，说服力强。",
      phrases: [
        ["well suited for this role", "非常适合这一岗位", "My bilingual training and forum experience make me well suited for this role."],
        ["composure under tight schedules", "紧凑日程下的沉着应变", "Organizing large conferences requires composure under tight schedules."],
        ["exposure to pioneering research", "接触前沿研究", "Volunteering offers valuable exposure to pioneering low-carbon research."]
      ],
      pairs: [
        ["首段：说明申请岗位与专业契合度", "Dear Committee, I want to be a volunteer in your Green Architecture meeting because I study Environmental Engineering.", false, "正式度不足", "I want to be / meeting 偏口语，应用 I am writing to apply for a bilingual volunteer position at the International Green Architecture Symposium。", "Dear Organizing Committee, I am writing to apply for a bilingual student volunteer position at the upcoming International Green Architecture Symposium."],
        ["主体段：量化呈现语言与组织经验", "I passed CET-6 with good scores and organized three college forums for over 300 people, so I am careful and reliable.", true, "论据充分", "具体数据加分，careful and reliable 可升级为 composure under tight schedules and attention to logistical details。", "Having excelled in CET-6 and coordinated three campus forums for over 300 attendees, I bring strong bilingual fluency and attention to logistical details."],
        ["尾段：提及简历附件与面试期待", "I attach my resume and hope you can give me an interview chance.", false, "礼貌收尾", "hope you can give me 偏直白，宜改为 My resume is attached for your review, and I look forward to the possibility of an interview。", "My resume is attached for your review, and I look forward to the possibility of an interview."]
      ]
    }),
    buildWrItem({
      id: "cet6-wr-06", level: "CET-6", no: "06", genre: "图表题", source: "CET-6 写作精选 // 图表与数据评论",
      title: "城市青年“微度假”与本地户外休闲兴起", score: 12.5,
      directionsZh: "题目要求（图表作文 · 150-200 词）：一项针对一二线城市青年的周末休闲调查显示，近五年间“本地徒步、骑行与城市公园露营”偏好度由 19% 攀升至 53%，“跨省长途赶场游”由 48% 降至 26%，“居家刷屏”由 33% 降至 21%。请概括趋势、分析心理与社会动因并加以评述。",
      directionsEn: "Directions: Based on the urban youth leisure survey over the past five years (local hiking/cycling/park camping 19%→53%, rushed long-distance trips 48%→26%, staying indoors on screens 33%→21%), analyze the trend and comment on its significance (150-200 words).",
      hints: [["近郊微度假", "local micro-vacations"], ["情绪修复", "emotional restoration"], ["高性价比", "cost-effective"], ["城市绿道", "urban greenways"], ["松弛感", "unhurried pace"]],
      reference: "The five-year survey reveals a pronounced realignment in how urban young adults spend their weekends. Preference for local outdoor pursuits—such as hiking, cycling, and park camping—has nearly tripled from 19% to 53%, while rushed interprovincial trips fell sharply from 48% to 26%, and screen-bound indoor leisure declined from 33% to 21%.\n\nThis shift reflects both upgraded urban infrastructure and evolving attitudes toward rest. On one hand, municipal investments in riverside greenways and pocket parks have made nature accessible within a short subway ride. On the other hand, fatigued by fast-paced weekday routines and rigid sightseeing itineraries, young people increasingly seek cost-effective emotional restoration rather than exhausting checklist tourism. Stepping outdoors locally delivers genuine refreshment without draining either savings or energy.\n\nIn my assessment, the rise of micro-vacations signals a healthier, more sustainable lifestyle—one that values presence and physical vitality over distant spectacle.",
      comment: "数据对比精准，对“打卡式旅游（checklist tourism）”与“情绪修复”的洞察非常贴合六级社会现象评述题型。",
      phrases: [
        ["a pronounced realignment in", "……方面的显著转向", "The data reveal a pronounced realignment in weekend leisure preferences."],
        ["exhausting checklist tourism", "令人疲惫的打卡式旅游", "Many young travelers are turning away from exhausting checklist tourism."],
        ["cost-effective emotional restoration", "高性价比的情绪修复", "Park walks offer cost-effective emotional restoration after busy weeks."]
      ],
      pairs: [
        ["首段：概括三类周末方式的变化", "In the past five years, local outdoor activities rose from 19% to 53%, while long trips fell to 26% and staying home dropped to 21%.", true, "趋势准确", "逻辑清楚，rose from 19% to 53% 可升级为 nearly tripled from 19% to 53%。", "Over the past five years, local outdoor pursuits nearly tripled from 19% to 53%, whereas rushed long-distance trips fell to 26% and indoor screen leisure dropped to 21%."],
        ["主体段：剖析绿道建设与反打卡心理", "Cities built more parks and young people feel too tired after work, so they don't want rushing trips anymore.", false, "语法与搭配", "rushing trips 语法欠妥，应改为 rushed itineraries 或 exhausting checklist tourism。", "Expanded urban greenways have made nature accessible, while work-weary youth prefer cost-effective emotional restoration over exhausting checklist tourism."],
        ["尾段：肯定微度假的健康生活方式", "Overall, this trend shows young people care more about real relaxation and health.", true, "收尾清晰", "表达稳妥，可升级为 signals a healthier, more sustainable lifestyle。", "Overall, the rise of local micro-vacations signals a healthier, more sustainable lifestyle that values genuine vitality."]
      ]
    })
  ];

  window.CET_DATA = {
    translations: TRANSLATIONS,
    writings: WRITINGS,
    listenings: LISTENINGS
  };
})();
