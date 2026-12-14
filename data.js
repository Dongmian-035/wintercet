/* ==========================================================================
   data.js // 内置 CET-4 / CET-6 翻译真题（各 3 道）与听力模拟套题（各 2 篇）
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

  /* ==================== CET-4 / CET-6 听力模拟套题 (共 4 篇) ==================== */
  var LISTENINGS = [
    {
      id: "cet4-ls-01",
      level: "CET-4",
      no: "01",
      type: "NEWS REPORT // 新闻报道",
      title: "北极全球种子库地下扩建工程",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          start: 0,
          end: 7,
          en: "Engineers in Norway have completed a major underground expansion of the Svalbard Global Seed Vault deep inside the Arctic Circle.",
          zh: "挪威工程师已完成位于北极圈深处的斯瓦尔巴全球种子库的一项重大地下扩建工程。"
        },
        {
          id: "s2",
          start: 7,
          end: 15,
          en: "Built into a frozen mountainside, the vault serves as an emergency backup for global agriculture against climate catastrophes and plant diseases.",
          zh: "该种子库建于冰封的山体内部，作为全球农业应对气候灾难和植物病害的应急备份库。"
        },
        {
          id: "s3",
          start: 15,
          end: 23,
          en: "Unusually warm Arctic summers in recent years caused melting snow to enter the outer access tunnel, prompting authorities to reinforce its waterproof structure.",
          zh: "近年来异常温暖的北极夏季导致融雪渗入外部通道，促使管理机构加固其防水结构。"
        },
        {
          id: "s4",
          start: 23,
          end: 31,
          en: "The newly upgraded facility adds two cooling chambers capable of maintaining a constant temperature of minus eighteen degrees Celsius.",
          zh: "新升级的设施增加了两个冷却舱，能够维持零下 18 摄氏度的恒定低温。"
        },
        {
          id: "s5",
          start: 31,
          end: 39,
          en: "Last week, over thirty thousand new seed samples from twenty-three research institutes arrived, including drought-tolerant wheat and wild rice varieties.",
          zh: "上周，来自 23 家研究机构的超过三万份新种子样本运抵此处，其中包括耐旱小麦和野生稻品种。"
        },
        {
          id: "s6",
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
            synonymMap: "原文 serves as an emergency backup for global agriculture against climate catastrophes <-> 正确项 B: safeguard backup crop seeds against global crises（emergency backup 同义替换为 backup；catastrophes 概括为 global crises）。",
            distractorAnalysis: "A 项 commercial fertilizers 无中生有；C 项 export 偷换概念（实为接收各机构寄存样本）；D 项借首句 Engineers 制造表层词汇干扰。"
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
            synonymMap: "原文 melting snow to enter the outer access tunnel <-> 正确项 C: Melting snow seeped in（enter 同义替换为 seeped in）。",
            distractorAnalysis: "D 项借第 4 句 cooling chambers 嫁接因果，原文并未提及耗电量过大；A、B 均属未提及干扰。"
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
            distractorAnalysis: "B 项故意提取原文数字 Twenty-three 偷换修饰对象（原文修饰 research institutes 而非 robots），属典型数字张冠李戴陷阱。"
          }
        }
      ]
    },
    {
      id: "cet4-ls-02",
      level: "CET-4",
      no: "02",
      type: "CONVERSATION // 长对话",
      title: "城市社区夜间静音图书馆试点",
      audioUrl: "",
      transcript: [
        {
          id: "s1",
          start: 0,
          end: 7,
          en: "Woman: Have you noticed that the municipal library branch near the subway station stays lit until midnight now?",
          zh: "女：你注意到地铁站附近的市图书馆分馆现在一直亮灯到午夜了吗？"
        },
        {
          id: "s2",
          start: 7,
          end: 15,
          en: "Man: Yes, I went there on Tuesday evening. It is part of a three-month pilot program offering quiet study desks for commuters and young professionals.",
          zh: "男：注意到了，我周二晚上刚去过。那是一项为期三个月的试点计划，专门为通勤族和年轻职场人提供安静的自习桌。"
        },
        {
          id: "s3",
          start: 15,
          end: 22,
          en: "Woman: Does it require an annual membership fee to reserve a seat after eight p.m.?",
          zh: "女：晚上八点以后预约座位需要交年度会员费吗？"
        },
        {
          id: "s4",
          start: 22,
          end: 30,
          en: "Man: Not at all. Admission is completely free, though visitors must scan their digital reader card and book a desk two hours in advance.",
          zh: "男：完全不用。入场完全免费，不过读者需要扫描电子借阅证并提前两小时预约书桌。"
        },
        {
          id: "s5",
          start: 30,
          end: 38,
          en: "Woman: That sounds practical. Studying at home can be distracting, while coffee shops are often too noisy and expensive in the evening.",
          zh: "女：听起来很实用。在家学习容易分心，而咖啡馆晚上往往又吵又贵。"
        },
        {
          id: "s6",
          start: 38,
          end: 46,
          en: "Man: Exactly. To keep operating costs low, late-night borrowing counters are closed, and automated self-service kiosks handle book returns.",
          zh: "男：确实如此。为了控制运营成本，夜间人工借阅台不开放，改由自助终端机处理还书。"
        }
      ],
      questions: [
        {
          id: "cet4-ls-02-q1",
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
          id: "cet4-ls-02-q2",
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
            distractorAnalysis: "A 项利用女士提问中的 membership fee 设陷，被男士用 Not at all. Admission is completely free 直接否定。"
          }
        },
        {
          id: "cet4-ls-02-q3",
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
            synonymMap: "原文 late-night borrowing counters are closed, and automated self-service kiosks handle book returns <-> 正确项 C（expenses 同义替换 costs）。",
            distractorAnalysis: "A、B、D 均为主观臆测的省钱方式，原文未提及。"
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

  window.CET_DATA = {
    translations: TRANSLATIONS,
    listenings: LISTENINGS
  };
})();
