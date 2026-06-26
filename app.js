const beasts = [
  {
    id: "BEAST-SHJ-CANON-025",
    name: "䑏疏",
    pinyin: "quán shū（亦读 huān shū）",
    category: "走兽",
    source: "中山经",
    morphology: "马形，一角，错牙。",
    effect: "可辟火、御火类传说。",
    image: "./images/BEAST-SHJ-CANON-025_qinshu.webp",
    description:
      "䑏疏为马形异兽，一角，错牙。图像以全身马形为主体，突出额上单角与参差交错的牙齿，保留古卷矿物颜料质感和简洁山地背景。"
  },
  {
    id: "BEAST-SHJ-CANON-016",
    name: "举父",
    pinyin: "jǔ fù",
    category: "走兽",
    source: "西山经",
    morphology: "猿猴类，有纹臂，豹虎类尾。",
    effect: "山中怪兽。",
    image: "./images/BEAST-SHJ-CANON-016_jufu.webp",
    description:
      "举父为猿猴类异兽，有纹臂，豹虎类尾。图像以长臂猿猴体态为主，强化双臂纹饰和带斑纹的豹虎状尾巴，使其与普通猿猴区分。"
  },
  {
    id: "BEAST-SHJ-CANON-005",
    name: "九尾狐",
    pinyin: "jiǔ wěi hú",
    category: "走兽",
    source: "南山经 / 大荒东经",
    morphology: "狐形九尾。",
    effect: "食者不蛊、食之不蛊及妖狐源头等说明。",
    image: "./images/BEAST-SHJ-CANON-005_jiuweihu.webp",
    description:
      "九尾狐为狐形九尾。图像以清晰狐形全身像为主体，将九条尾巴作为核心识别特征展开，并保持古卷博物图鉴式的安静构图。"
  },
  {
    id: "BEAST-SHJ-CANON-014",
    name: "土蝼",
    pinyin: "tǔ lóu",
    category: "走兽",
    source: "西山经",
    morphology: "羊形四角。",
    effect: "昆仑凶兽，属于守昆仑凶兽生态。",
    image: "./images/BEAST-SHJ-CANON-014_tulou.webp",
    description:
      "土蝼为羊形四角。图像以羊形山兽为主体，头部明确表现四角，配合高山岩地背景，突出昆仑凶兽的粗粝质感。"
  },
  {
    id: "BEAST-SHJ-CANON-015",
    name: "天马",
    pinyin: "tiān mǎ",
    category: "走兽",
    source: "西山经",
    morphology: "白犬/马类异形，黑头。",
    effect: "天马神兽。",
    image: "./images/BEAST-SHJ-CANON-015_tianma.webp",
    description:
      "天马为白犬/马类异形，黑头。图像以白色犬马混合体态表现，保留马形站姿与犬类头部气质，并明确呈现黑头。"
  },
  {
    id: "BEAST-SHJ-CANON-026",
    name: "夫诸",
    pinyin: "fū zhū",
    category: "走兽",
    source: "中山经",
    morphology: "白鹿形，四角；白鹿四角。",
    effect: "见则其邑大水；见则邑大水。",
    image: "./images/BEAST-SHJ-CANON-026_fuzhu.webp",
    description:
      "夫诸为白鹿形，四角。图像以白鹿全身像为主体，明确呈现头上四角，并以水岸山谷作为简洁环境暗示，对应其见则邑大水的征兆。"
  },
  {
    id: "BEAST-SHJ-CANON-018",
    name: "孟极",
    pinyin: "mèng jí",
    category: "走兽",
    source: "北山经",
    morphology: "豹类异兽，白身。",
    effect: "潜行异兽。",
    image: "./images/BEAST-SHJ-CANON-018_mengji.webp",
    description:
      "孟极为豹类异兽，白身。图像以低伏潜行的白色豹形兽表现，保留浅色斑纹与山地背景，使其潜行特征与白身特征同时可辨。"
  },
  {
    id: "BEAST-SHJ-CANON-017",
    name: "孟槐",
    pinyin: "mèng huái",
    category: "走兽",
    source: "北山经",
    morphology: "豪猪类异兽，赤豪。",
    effect: "可御凶。",
    image: "./images/BEAST-SHJ-CANON-017_menghuai.webp",
    description:
      "孟槐为豪猪类异兽，赤豪。图像以豪猪形山兽为主体，背部密集长刺与红色鬣毛是主要识别点。"
  },
  {
    id: "BEAST-SHJ-CANON-027",
    name: "山膏",
    pinyin: "shān gāo",
    category: "走兽",
    source: "中山经",
    morphology: "猪形，赤如丹火。",
    effect: "山中异兽。",
    image: "./images/BEAST-SHJ-CANON-027_shangao.webp",
    description:
      "山膏为猪形，赤如丹火。图像以猪形山兽为主体，身体呈丹火般赤色，背景保持简洁山地环境，突出其颜色特征。"
  },
  {
    id: "BEAST-SHJ-CANON-030",
    name: "当康",
    pinyin: "dāng kāng",
    category: "走兽",
    source: "海内经",
    morphology: "猪形有牙；豕形有牙。",
    effect: "见则天下大穰。",
    image: "./images/BEAST-SHJ-CANON-030_dangkang.webp",
    description:
      "当康为猪形有牙，或豕形有牙。图像以结实的猪/野猪形态表现，突出外露大牙，并以谷物草地暗示其见则天下大穰的征兆。"
  },
  {
    id: "BEAST-SHJ-CANON-008",
    name: "朱厌",
    pinyin: "zhū yàn",
    category: "走兽",
    source: "西山经",
    morphology: "猿形，白头红足；白头红足之猿形兽。",
    effect: "见则大兵。",
    image: "./images/BEAST-SHJ-CANON-008_zhuyan.webp",
    description:
      "朱厌为猿形，白头红足。图像以猿猴类山兽为主体，突出白色头部和红色足部，使其与普通猿兽区分。"
  },
  {
    id: "BEAST-SHJ-CANON-029",
    name: "朱獳",
    pinyin: "zhū rú（獳亦读 nòu）",
    category: "走兽",
    source: "东山经",
    morphology: "狐形，鱼翼。",
    effect: "见则国有恐。",
    image: "./images/BEAST-SHJ-CANON-029_zhurou.webp",
    description:
      "朱獳为狐形，鱼翼。图像以狐形全身像为主体，在肩背处呈现鱼鳍般膜翼，避免画成鸟翼。"
  },
  {
    id: "BEAST-SHJ-CANON-001",
    name: "狌狌",
    pinyin: "xīng xīng",
    category: "走兽",
    source: "南山经",
    morphology: "像猿猴，白耳，伏行人走。",
    effect: "增强奔走能力。",
    image: "./images/BEAST-SHJ-CANON-001_xingxing.webp",
    description:
      "狌狌像猿猴，白耳，伏行人走。图像以猿猴类异兽低伏行走的姿态呈现，白耳作为核心识别点，并保留近似人面的细节但不画成人物。"
  },
  {
    id: "BEAST-SHJ-CANON-022",
    name: "狍鸮",
    pinyin: "páo xiāo",
    category: "走兽",
    source: "北山经",
    morphology: "羊身人面，目在腋下，虎齿人爪。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-022_paoxiao.webp",
    description:
      "狍鸮为羊身人面，目在腋下，虎齿人爪。图像以羊形身躯承载人面、腋下眼、虎齿与人爪，使几项关键异形特征同时可辨。"
  },
  {
    id: "BEAST-SHJ-CANON-009",
    name: "狰",
    pinyin: "zhēng",
    category: "走兽",
    source: "西山经",
    morphology: "豹形，红身五尾，一角。",
    effect: "凶猛山兽。",
    image: "./images/BEAST-SHJ-CANON-009_zheng.webp",
    description:
      "狰为豹形，红身五尾，一角。图像以红色豹形异兽为主体，额上单角明确，五条尾巴分开呈现，便于清点。"
  },
  {
    id: "BEAST-SHJ-CANON-007",
    name: "狸力",
    pinyin: "lí lì",
    category: "走兽",
    source: "南山经",
    morphology: "形似猪，有距。",
    effect: "见则其县多土功。",
    image: "./images/BEAST-SHJ-CANON-007_lili.webp",
    description:
      "狸力形似猪，有距。图像以猪形山兽为主体，在足部呈现距状突起，强化其与普通野猪的差异。"
  },
  {
    id: "BEAST-SHJ-CANON-004",
    name: "猼訑",
    pinyin: "bó yí",
    category: "走兽",
    source: "南山经",
    morphology: "羊身，人面，目在腋下，虎齿人爪。",
    effect: "佩其皮不畏。",
    image: "./images/BEAST-SHJ-CANON-004_boyi.webp",
    description:
      "猼訑为羊身，人面，目在腋下，虎齿人爪。图像以羊形身躯承载人面、腋下眼、虎齿与人爪，使各项关键异形特征同时可辨。"
  },
  {
    id: "BEAST-SHJ-CANON-013",
    name: "穷奇",
    pinyin: "qióng qí",
    category: "走兽",
    source: "西山经",
    morphology: "牛形，猬毛；牛形猬毛。",
    effect: "食人，凶兽代表；食人凶兽。",
    image: "./images/BEAST-SHJ-CANON-013_qiongqi.webp",
    description:
      "穷奇为牛形，猬毛。图像以牛形异兽为主体，通身呈现密集硬刺般鬃毛，突出“猬毛”特征。"
  },
  {
    id: "BEAST-SHJ-CANON-003",
    name: "类",
    pinyin: "lèi",
    category: "走兽",
    source: "南山经",
    morphology: "像狸，有髦，自为牝牡。",
    effect: "食之不妒。",
    image: "./images/BEAST-SHJ-CANON-003_lei.webp",
    description:
      "类像狸，有髦，自为牝牡。图像以狸类或狸猫类体态为主体，颈胸部表现长髦，使其区别于普通小兽。"
  },
  {
    id: "BEAST-SHJ-CANON-019",
    name: "耳鼠",
    pinyin: "ěr shǔ",
    category: "走兽",
    source: "北山经",
    morphology: "鼠形，兔首麋鹿身，以尾飞。",
    effect: "食之不采/御百毒。",
    image: "./images/BEAST-SHJ-CANON-019_ershu.webp",
    description:
      "耳鼠为鼠形，兔首麋鹿身，以尾飞。图像以小型鼠兽体态为基础，结合兔首、麋鹿身形和上扬长尾，表现其以尾飞行的特征。"
  },
  {
    id: "BEAST-SHJ-CANON-024",
    name: "蠪侄",
    pinyin: "lóng zhí",
    category: "走兽",
    source: "东山经",
    morphology: "狐形九尾九首，虎爪。",
    effect: "食人，声如婴儿。",
    image: "./images/BEAST-SHJ-CANON-024_longzhi.webp",
    description:
      "蠪侄为狐形异兽，九尾九首，虎爪。图像以单一狐身为主体，将九个狐首集中呈冠状排列，九条尾巴在身后扇形展开，并在四足处强化虎爪特征。"
  },
  {
    id: "BEAST-SHJ-CANON-010",
    name: "讙",
    pinyin: "huān",
    category: "走兽",
    source: "西山经",
    morphology: "一目三尾，形似狸。",
    effect: "可御凶邪、百毒类叙述。",
    image: "./images/BEAST-SHJ-CANON-010_huan.webp",
    description:
      "讙为形似狸的异兽，一目三尾。图像以狸猫类小兽为主体，面部只保留一只居中的眼睛，三条尾巴在身后分开，便于辨认。"
  },
  {
    id: "BEAST-SHJ-CANON-020",
    name: "诸怀",
    pinyin: "zhū huái",
    category: "走兽",
    source: "北山经",
    morphology: "牛形四角，人目，猪耳。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-020_zhuhuai.webp",
    description:
      "诸怀为牛形异兽，四角，人目，猪耳。图像以牛身为主体，头部呈现四只角，眼部近似人眼，耳朵处理为猪耳状。"
  },
  {
    id: "BEAST-SHJ-CANON-021",
    name: "诸犍",
    pinyin: "zhū jiān",
    category: "走兽",
    source: "北山经",
    morphology: "豹形，长尾，人首牛耳，一目。",
    effect: "善叱，凶兽。",
    image: "./images/BEAST-SHJ-CANON-021_zhujian.webp",
    description:
      "诸犍为豹形异兽，长尾，人首牛耳，一目。图像以豹形斑纹身躯为主体，配以人面化头部、牛耳、一只居中的眼睛和细长豹尾。"
  },
  {
    id: "BEAST-SHJ-CANON-011",
    name: "豪彘",
    pinyin: "háo zhì",
    category: "走兽",
    source: "西山经",
    morphology: "像猪，白毛，毛大如笄，黑端。",
    effect: "异形豪猪类山兽。",
    image: "./images/BEAST-SHJ-CANON-011_haozhi.webp",
    description:
      "豪彘像猪，白毛，毛大如笄，末端为黑色。图像以野猪体态为主体，背部布满粗长白色硬毛，毛尖呈黑色。"
  },
  {
    id: "BEAST-SHJ-CANON-006",
    name: "长右",
    pinyin: "cháng yòu",
    category: "走兽",
    source: "南山经",
    morphology: "长耳/四耳形象。",
    effect: "见则郡县大水。",
    image: "./images/BEAST-SHJ-CANON-006_changyou.webp",
    description:
      "长右为猿猴类异兽，长耳或四耳形象。图像以猿猴类山兽为主体，突出四只长耳和伏蹲的野兽姿态。"
  },
  {
    id: "BEAST-SHJ-CANON-028",
    name: "雍和",
    pinyin: "yōng hé",
    category: "走兽",
    source: "中山经",
    morphology: "猿猴类兽。",
    effect: "见则国有恐或大恐。",
    image: "./images/BEAST-SHJ-CANON-028_yonghe.webp",
    description:
      "雍和为猿猴类兽。图像以强壮猿猴类山兽为主体，保留动物性体态和阴郁的凶兆气质。"
  },
  {
    id: "BEAST-SHJ-CANON-023",
    name: "马腹",
    pinyin: "mǎ fù",
    category: "走兽",
    source: "北山经",
    morphology: "虎形人面。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-023_mafu.webp",
    description:
      "马腹为虎形人面。图像以虎身和虎纹为主体，头面呈人面化处理，使虎形与人面同时可辨。"
  },
  {
    id: "BEAST-SHJ-CANON-012",
    name: "驳",
    pinyin: "bó",
    category: "走兽",
    source: "西山经",
    morphology: "马形，白身黑尾，一角，虎牙爪。",
    effect: "食虎豹，可御兵。",
    image: "./images/BEAST-SHJ-CANON-012_bo.webp",
    description:
      "驳为马形，白身黑尾，一角，虎牙爪。图像以白色马形为主体，额上单角、黑色尾巴、虎牙与虎爪作为关键识别点。"
  },
  {
    id: "BEAST-SHJ-CANON-002",
    name: "鹿蜀",
    pinyin: "lù shǔ",
    category: "走兽",
    source: "南山经",
    morphology: "马身白头，虎纹红尾。",
    effect: "佩其皮宜子孙。",
    image: "./images/BEAST-SHJ-CANON-002_lushu.webp",
    description:
      "鹿蜀为马身白头，虎纹红尾。图像以马形身体为主体，白色头部、虎纹身躯和红色尾巴清晰呈现。"
  },
  {
    id: "BEAST-SHJ-CANON-075",
    name: "䍶䍶",
    pinyin: "dōng dōng",
    category: "走兽",
    source: "北山经",
    morphology: "像羊，一角一目，目在耳后。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-075_dongdong.webp",
    description:
      "䍶䍶像羊，一角一目，目在耳后。图像以羊形为主体，表现单角和单目，并将单目安排在侧脸靠近耳后的区域。"
  },
  {
    id: "BEAST-SHJ-CANON-076",
    name: "䍺",
    pinyin: "huàn",
    category: "走兽",
    source: "南山经",
    morphology: "像羊，无口。",
    effect: "不可杀。",
    image: "./images/BEAST-SHJ-CANON-076_huan.webp",
    description:
      "䍺像羊，无口。图像以羊形为主体，面部不画口、唇线或牙齿，突出封闭无口的异形特征。"
  },
  {
    id: "BEAST-SHJ-CANON-077",
    name: "䮝",
    pinyin: "hún",
    category: "走兽",
    source: "北山经",
    morphology: "像羚羊，四角，马尾，有距。",
    effect: "无明确记录，善还。",
    image: "./images/BEAST-SHJ-CANON-077_hun.webp",
    description:
      "䮝像羚羊，四角，马尾，有距。图像以羚羊类山兽为主体，头上四角、马尾和足后距状突起作为关键识别点。"
  },
  {
    id: "BEAST-SHJ-CANON-078",
    name: "从从",
    pinyin: "cóng cóng",
    category: "走兽",
    source: "东山经",
    morphology: "像犬，六足。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-078_congcong.webp",
    description:
      "从从像犬，六足。图像以犬形为主体，采用侧面构图让六条腿分开排列并可清点。"
  },
  {
    id: "BEAST-SHJ-CANON-079",
    name: "合窳",
    pinyin: "hé yǔ",
    category: "走兽",
    source: "东山经",
    morphology: "像猪，人面，黄身，红尾。",
    effect: "见则天下大水；食人。",
    image: "./images/BEAST-SHJ-CANON-079_heyu.webp",
    description:
      "合窳像猪，人面，黄身，红尾。图像以猪形身体为主体，配以人面化头部、黄色身躯和红色尾巴。"
  },
  {
    id: "BEAST-SHJ-CANON-080",
    name: "嚣（兽形）",
    pinyin: "xiāo",
    category: "走兽",
    source: "西山经",
    morphology: "像猿猴，长臂。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-080_xiao_shouxing.webp",
    description:
      "嚣（兽形）像猿猴，长臂，善投。图像以猿猴类山兽为主体，突出长臂和强健肩臂。"
  },
  {
    id: "BEAST-SHJ-CANON-081",
    name: "妴胡",
    pinyin: "yuān hú",
    category: "走兽",
    source: "东山经",
    morphology: "像麋鹿，鱼目。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-081_yuanhu.webp",
    description:
      "妴胡像麋鹿，鱼目。图像以麋鹿类体态为主体，眼部呈鱼眼般圆大、侧向、湿润的形态。"
  },
  {
    id: "BEAST-SHJ-CANON-082",
    name: "孰湖",
    pinyin: "shú hú",
    category: "走兽",
    source: "西山经",
    morphology: "马身，鸟翼，人面蛇尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-082_shuhu.webp",
    description:
      "孰湖为马身，鸟翼，人面，蛇尾。图像以马身为主体，肩背生鸟翼，头面人面化，尾部处理为蛇尾。"
  },
  {
    id: "BEAST-SHJ-CANON-083",
    name: "居暨",
    pinyin: "jū jì",
    category: "走兽",
    source: "北山经",
    morphology: "像彙，赤毛。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-083_juji.webp",
    description:
      "居暨像彙，赤毛。图像以刺猬或豪猪类低矮体态为主体，表现红色毛刺和山兽质感。"
  },
  {
    id: "BEAST-SHJ-CANON-084",
    name: "山𤟤",
    pinyin: "shān huī",
    category: "走兽",
    source: "北山经",
    morphology: "像犬，人面。",
    effect: "见则天下大风。",
    image: "./images/BEAST-SHJ-CANON-084_shanhui.webp",
    description:
      "山𤟤像犬，人面，善投，见人则笑，行如风。图像以犬形身躯为主体，配以人面化头部和带笑意的表情。"
  },
  {
    id: "BEAST-SHJ-CANON-085",
    name: "峳峳",
    pinyin: "yóu yóu",
    category: "走兽",
    source: "东山经",
    morphology: "像马，羊目四角牛尾。",
    effect: "见则其国多狡客。",
    image: "./images/BEAST-SHJ-CANON-085_youyou.webp",
    description:
      "峳峳像马，羊目，四角，牛尾。图像以马形为主体，呈现羊眼、四只角和牛尾。"
  },
  {
    id: "BEAST-SHJ-CANON-086",
    name: "彘",
    pinyin: "zhì",
    category: "走兽",
    source: "南山经",
    morphology: "像虎，牛尾。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-086_zhi.webp",
    description:
      "彘像虎，牛尾。图像以虎形身体和虎纹为主体，尾部表现为牛尾。"
  },
  {
    id: "BEAST-SHJ-CANON-087",
    name: "水马",
    pinyin: "shuǐ mǎ",
    category: "走兽",
    source: "北山经",
    morphology: "像马，有纹臂牛尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-087_shuima.webp",
    description:
      "水马像马，有纹臂，牛尾。图像以水边马形为主体，前肢呈纹样，并将尾部处理为牛尾。"
  },
  {
    id: "BEAST-SHJ-CANON-088",
    name: "犰狳",
    pinyin: "qiú yú",
    category: "走兽",
    source: "东山经",
    morphology: "像兔子，有鸟喙、鸱鸮一样的眼睛和蛇尾。",
    effect: "见则螽蝗为败。",
    image: "./images/BEAST-SHJ-CANON-088_qiuyu.webp",
    description:
      "犰狳像兔子，有鸟喙、鸱鸮一样的眼睛和蛇尾。图像以兔形为主体，配鸟喙、圆大鸱鸮眼和蛇形尾巴。"
  },
  {
    id: "BEAST-SHJ-CANON-089",
    name: "犲山兽",
    pinyin: "chái shān shòu",
    category: "走兽",
    source: "东山经",
    morphology: "像夸父一类高大人形或巨人，身上有猪毛。",
    effect: "见则天下大水。",
    image: "./images/BEAST-SHJ-CANON-089_chaishanshou.webp",
    description:
      "犲山兽像夸父一类高大人形或巨人，身上有猪毛。图像以高大人形山兽为主体，身体覆盖粗硬猪毛。"
  },
  {
    id: "BEAST-SHJ-CANON-090",
    name: "狡",
    pinyin: "jiǎo",
    category: "走兽",
    source: "西山经",
    morphology: "像犬，有豹纹，角像牛角。",
    effect: "见则其国大穰。",
    image: "./images/BEAST-SHJ-CANON-090_jiao.webp",
    description:
      "狡像犬，有豹纹，角像牛角。图像以犬形为主体，身上呈豹纹，头部生牛角。"
  },
  {
    id: "BEAST-SHJ-CANON-091",
    name: "狪狪",
    pinyin: "tóng tóng",
    category: "走兽",
    source: "东山经",
    morphology: "像猪，有珠。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-091_tongtong.webp",
    description:
      "狪狪像猪，有珠。图像以猪形山兽为主体，在头部或身上表现一枚圆珠。"
  },
  {
    id: "BEAST-SHJ-CANON-092",
    name: "独𤞞",
    pinyin: "dú huī",
    category: "走兽",
    source: "北山经",
    morphology: "像虎，白身犬首，马尾猪鬣。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-092_duhui.webp",
    description:
      "独𤞞像虎，白身犬首，马尾，猪鬣。图像以白色虎形身躯为主体，头部呈犬首，尾为马尾，背部生猪鬣。"
  },
  {
    id: "BEAST-SHJ-CANON-093",
    name: "猲狙",
    pinyin: "xiē jū",
    category: "走兽",
    source: "东山经",
    morphology: "像狼，红头鼠目。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-093_xieju.webp",
    description:
      "猲狙像狼，红头鼠目。图像以狼形为主体，头部呈红色，眼睛细小如鼠目。"
  },
  {
    id: "BEAST-SHJ-CANON-094",
    name: "猾褢",
    pinyin: "huá huái",
    category: "走兽",
    source: "南山经",
    morphology: "像人，猪鬣，其穴居，冬蛰。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-094_huaihuai.webp",
    description:
      "猾褢像人，猪鬣，其穴居，冬蛰。图像以人形山兽为主体，身上和背部生粗硬猪鬣，并置于洞穴环境。"
  },
  {
    id: "BEAST-SHJ-CANON-095",
    name: "獂",
    pinyin: "yuán",
    category: "走兽",
    source: "北山经",
    morphology: "像牛，三足。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-095_yuan.webp",
    description:
      "獂像牛，三足。图像以牛形为主体，三条腿分明可数。"
  },
  {
    id: "BEAST-SHJ-CANON-096",
    name: "獙獙",
    pinyin: "bì bì",
    category: "走兽",
    source: "东山经",
    morphology: "像狐，有翼。",
    effect: "见则天下大旱。",
    image: "./images/BEAST-SHJ-CANON-096_bibi.webp",
    description:
      "獙獙像狐，有翼。图像以狐形为主体，在肩背处表现一对羽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-097",
    name: "白猿",
    pinyin: "bái yuán",
    category: "走兽",
    source: "南山经",
    morphology: "白色猿猴。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-097_baiyuan.webp",
    description:
      "白猿为白色猿猴。图像以白毛猿猴为主体，呈山中自然兽态。"
  },
  {
    id: "BEAST-SHJ-CANON-098",
    name: "精精",
    pinyin: "jīng jīng",
    category: "走兽",
    source: "东山经",
    morphology: "像牛，马尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-098_jingjing.webp",
    description:
      "精精像牛，马尾。图像以牛形身躯为主体，将尾部处理为马尾。"
  },
  {
    id: "BEAST-SHJ-CANON-099",
    name: "罴",
    pinyin: "pí",
    category: "走兽",
    source: "北山经",
    morphology: "像麋鹿，尾部上方有川状特征。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-099_pi.webp",
    description:
      "罴像麋鹿，尾部上方有川状特征。图像以麋鹿类体态为主体，在尾上方绘出三道分开的河流状纹。"
  },
  {
    id: "BEAST-SHJ-CANON-100",
    name: "羬羊",
    pinyin: "xián yáng",
    category: "走兽",
    source: "西山经",
    morphology: "像羊，马尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-100_xianyang.webp",
    description:
      "羬羊像羊，马尾。图像以羊形为主体，并将尾部处理为较长的马尾。"
  },
  {
    id: "BEAST-SHJ-CANON-101",
    name: "葱聋",
    pinyin: "cōng lóng",
    category: "走兽",
    source: "西山经",
    morphology: "像羊，赤鬣。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-101_conglong.webp",
    description:
      "葱聋像羊，赤鬣。图像以羊形为主体，在颈背处表现明显赤色鬣毛。"
  },
  {
    id: "BEAST-SHJ-CANON-102",
    name: "谿边",
    pinyin: "xī biān",
    category: "走兽",
    source: "西山经",
    morphology: "像狗。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-102_xibian.webp",
    description:
      "谿边像狗。图像保持犬类头部、耳、身躯和尾部比例。"
  },
  {
    id: "BEAST-SHJ-CANON-103",
    name: "足訾",
    pinyin: "zú zī",
    category: "走兽",
    source: "北山经",
    morphology: "像猿猴，有鬣，牛尾有纹臂马蹄。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-103_zuzi.webp",
    description:
      "足訾像猿猴，有鬣，牛尾有纹臂马蹄。图像表现猿猴形体、颈背鬣毛、纹臂、牛尾和马蹄。"
  },
  {
    id: "BEAST-SHJ-CANON-104",
    name: "軨軨",
    pinyin: "líng líng",
    category: "走兽",
    source: "东山经",
    morphology: "像牛，虎纹。",
    effect: "见则天下大水。",
    image: "./images/BEAST-SHJ-CANON-104_lingling.webp",
    description:
      "軨軨像牛，虎纹。图像以牛形为主体，在体表绘出虎纹。"
  },
  {
    id: "BEAST-SHJ-CANON-105",
    name: "那父",
    pinyin: "nà fù",
    category: "走兽",
    source: "北山经",
    morphology: "像牛，白尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-105_nafu.webp",
    description:
      "那父像牛，白尾。图像以牛形为主体，尾部用白色强调。"
  },
  {
    id: "BEAST-SHJ-CANON-106",
    name: "领胡",
    pinyin: "lǐng hú",
    category: "走兽",
    source: "北山经",
    morphology: "像牛，红尾。",
    effect: "食之已狂。",
    image: "./images/BEAST-SHJ-CANON-106_linghu.webp",
    description:
      "领胡像牛，红尾。图像以牛形为主体，尾部表现为红色。"
  },
  {
    id: "BEAST-SHJ-CANON-107",
    name: "飞鼠",
    pinyin: "fēi shǔ",
    category: "走兽",
    source: "北山经",
    morphology: "像兔，鼠首，以其背飞。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-107_feishu.webp",
    description:
      "飞鼠像兔，鼠首，以其背飞。图像以兔形身躯和鼠形头部为基础，在背部表现飞行结构。"
  },
  {
    id: "BEAST-SHJ-CANON-046",
    name: "三青鸟",
    pinyin: "sān qīng niǎo",
    category: "鸟禽",
    source: "海内北经 / 大荒西经",
    morphology: "三只或三类青色神鸟。",
    effect: "神使。",
    image: "./images/BEAST-SHJ-CANON-046_sanqingniao.webp",
    description:
      "三青鸟为三只或三类青色神鸟。图像表现三只青色神鸟同画，突出神使气质。"
  },
  {
    id: "BEAST-SHJ-CANON-039",
    name: "凤凰",
    pinyin: "fèng huáng",
    category: "鸟禽",
    source: "南山经 / 大荒经；山海经多处",
    morphology: "五采神鸟。",
    effect: "祥瑞、王德象征；祥瑞。",
    image: "./images/BEAST-SHJ-CANON-039_fenghuang.webp",
    description:
      "凤凰为五采神鸟。图像以单只五彩凤鸟为主体，表现冠羽和长尾羽。"
  },
  {
    id: "BEAST-SHJ-CANON-050",
    name: "大风",
    pinyin: "dà fēng",
    category: "鸟禽",
    source: "大荒经",
    morphology: "巨鸟类怪物。",
    effect: "为害，后被羿射杀类叙述。",
    image: "./images/BEAST-SHJ-CANON-050_dafeng.webp",
    description:
      "大风为巨鸟类怪物。图像以庞大的鸟身、翼、喙和爪表现其大荒异鸟形象。"
  },
  {
    id: "BEAST-SHJ-CANON-041",
    name: "天狗",
    pinyin: "tiān gǒu",
    category: "走兽",
    source: "西山经",
    morphology: "狸形白头。",
    effect: "可以御凶。",
    image: "./images/BEAST-SHJ-CANON-041_tiangou.webp",
    description:
      "天狗狸形白头。图像以狸形走兽为主体，突出白色头部。"
  },
  {
    id: "BEAST-SHJ-CANON-035",
    name: "毕方",
    pinyin: "bì fāng",
    category: "鸟禽",
    source: "西山经",
    morphology: "鹤形，一足，青文赤文白喙；一足鹤形火鸟。",
    effect: "见则有讹火/火灾；见则有讹火。",
    image: "./images/BEAST-SHJ-CANON-035_bifang.webp",
    description:
      "毕方为一足鹤形火鸟。图像表现鹤形、一足、青赤纹羽和白喙。"
  },
  {
    id: "BEAST-SHJ-CANON-033",
    name: "灌灌",
    pinyin: "guàn guàn",
    category: "鸟禽",
    source: "南山经",
    morphology: "像鸠。",
    effect: "佩之不惑。",
    image: "./images/BEAST-SHJ-CANON-033_guanguan.webp",
    description:
      "灌灌像鸠。图像以鸠类鸟形为主体，表现圆润鸟身、小喙和自然羽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-048",
    name: "精卫",
    pinyin: "jīng wèi",
    category: "鸟禽",
    source: "北山经",
    morphology: "像乌鸦，花纹头，白喙，红足。",
    effect: "填海神鸟。",
    image: "./images/BEAST-SHJ-CANON-048_jingwei.webp",
    description:
      "精卫像乌鸦，花纹头，白喙，红足。图像以乌形鸟为主体，突出花纹头、白喙和红足。"
  },
  {
    id: "BEAST-SHJ-CANON-042",
    name: "肥遗鸟",
    pinyin: "féi yí niǎo",
    category: "鸟禽",
    source: "西山经",
    morphology: "鹑类一首三身。",
    effect: "见则其国大旱。",
    image: "./images/BEAST-SHJ-CANON-042_feiyiniao.webp",
    description:
      "肥遗鸟为鹑类一首三身。图像表现一个鸟头连接三具鸟身。"
  },
  {
    id: "BEAST-SHJ-CANON-036",
    name: "胜遇",
    pinyin: "shèng yù",
    category: "鸟禽",
    source: "西山经",
    morphology: "像翟，赤。",
    effect: "见则其国大水；见则国大水。",
    image: "./images/BEAST-SHJ-CANON-036_shengyu.webp",
    description:
      "胜遇像翟，赤。图像以赤色雉类长尾鸟形为主体。"
  },
  {
    id: "BEAST-SHJ-CANON-037",
    name: "蛮蛮",
    pinyin: "mán mán",
    category: "鸟禽",
    source: "西山经",
    morphology: "一目一翼，两鸟相得乃飞。",
    effect: "见则天下大水。",
    image: "./images/BEAST-SHJ-CANON-037_manman.webp",
    description:
      "蛮蛮一目一翼，两鸟相得乃飞。图像表现两只配对异鸟，各有一目一翼。"
  },
  {
    id: "BEAST-SHJ-CANON-034",
    name: "鴸",
    pinyin: "zhū",
    category: "鸟禽",
    source: "南山经",
    morphology: "鸱鸟形，人手。",
    effect: "见则其县多放士。",
    image: "./images/BEAST-SHJ-CANON-034_zhu.webp",
    description:
      "鴸为鸱鸟形，人手。图像以鸮类猛禽形为主体，在前肢位置表现人手。"
  },
  {
    id: "BEAST-SHJ-CANON-040",
    name: "鵸鵌",
    pinyin: "qí tú",
    category: "鸟禽",
    source: "南山经",
    morphology: "乌形三首六尾。",
    effect: "食之使人不厌。",
    image: "./images/BEAST-SHJ-CANON-040_qitu.webp",
    description:
      "鵸鵌乌形三首六尾。图像以乌鸦类鸟形为基础，表现三首和六尾。"
  },
  {
    id: "BEAST-SHJ-CANON-047",
    name: "黄鸟",
    pinyin: "huáng niǎo",
    category: "鸟禽",
    source: "海内西经",
    morphology: "像枭鸟，白头。",
    effect: "守药/守护。",
    image: "./images/BEAST-SHJ-CANON-047_huangniao.webp",
    description:
      "黄鸟像枭鸟，白头。图像以枭鸟形为主体，突出白色头部。"
  },
  {
    id: "BEAST-SHJ-CANON-111",
    name: "䖪鼠",
    pinyin: "zī shǔ",
    category: "鸟禽",
    source: "东山经",
    morphology: "像鸡，鼠毛。",
    effect: "见则其邑大旱。",
    image: "./images/BEAST-SHJ-CANON-111_zishu.webp",
    description:
      "䖪鼠像鸡，鼠毛。图像保留鸡形，同时将体表处理为鼠类绒毛质感。"
  },
  {
    id: "BEAST-SHJ-CANON-112",
    name: "䳋渠",
    pinyin: "tú qú",
    category: "鸟禽",
    source: "西山经",
    morphology: "像山鸡，黑身红足。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-112_tuqu.webp",
    description:
      "䳋渠像山鸡，黑身红足。图像以山鸡形为主体，表现黑色身躯和红足。"
  },
  {
    id: "BEAST-SHJ-CANON-113",
    name: "䴅",
    pinyin: "bēn",
    category: "鸟禽",
    source: "北山经",
    morphology: "像鹊，白身红尾六足。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-113_ben.webp",
    description:
      "䴅像鹊，白身红尾六足。图像表现鹊类鸟形、白身、红尾和六足。"
  },
  {
    id: "BEAST-SHJ-CANON-114",
    name: "凫徯",
    pinyin: "fú xī",
    category: "鸟禽",
    source: "西山经",
    morphology: "像雄鸡，人面。",
    effect: "见则有兵。",
    image: "./images/BEAST-SHJ-CANON-114_fuxi.webp",
    description:
      "凫徯像雄鸡，人面。图像以雄鸡身体为主体，将头面处理为人面。"
  },
  {
    id: "BEAST-SHJ-CANON-115",
    name: "嚣（鸟禽）",
    pinyin: "xiāo",
    category: "鸟禽",
    source: "北山经",
    morphology: "像夸父，四翼一目犬尾。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-115_xiao_niaoqin.webp",
    description:
      "嚣（鸟禽）像夸父，四翼一目犬尾。图像表现高大鸟形异兽、四翼、一目和犬尾。"
  },
  {
    id: "BEAST-SHJ-CANON-116",
    name: "大鹗",
    pinyin: "dà è",
    category: "鸟禽",
    source: "西山经",
    morphology: "大型鹗鸟。",
    effect: "见则有大兵。",
    image: "./images/BEAST-SHJ-CANON-116_dae.webp",
    description:
      "大鹗为大型鹗鸟。图像以大型猛禽形为主体，突出钩喙、利爪和宽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-117",
    name: "孟鸟",
    pinyin: "mèng niǎo",
    category: "鸟禽",
    source: "海內北經",
    morphology: "鸟身有赤、黄、青三色纹彩。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-117_mengniao.webp",
    description:
      "孟鸟鸟身有赤、黄、青三色纹彩。图像以自然鸟形为主体，突出三色纹羽。"
  },
  {
    id: "BEAST-SHJ-CANON-118",
    name: "寓",
    pinyin: "yù",
    category: "鸟禽",
    source: "北山经",
    morphology: "像鼠，鸟翼。",
    effect: "可以御兵。",
    image: "./images/BEAST-SHJ-CANON-118_yu.webp",
    description:
      "寓像鼠，鸟翼。图像以鼠形为主体，在肩背处表现羽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-119",
    name: "崦嵫旱鸟",
    pinyin: "yān zī hàn niǎo",
    category: "鸟禽",
    source: "西山经",
    morphology: "像鸮鸟，人面，蜼身犬尾。",
    effect: "见则其邑大旱。",
    image: "./images/BEAST-SHJ-CANON-119_yanzihanniao.webp",
    description:
      "崦嵫旱鸟像鸮鸟，人面，蜼身犬尾。图像融合鸮鸟轮廓、人面、兽身和犬尾。"
  },
  {
    id: "BEAST-SHJ-CANON-120",
    name: "幽鴳",
    pinyin: "yōu yàn",
    category: "鸟禽",
    source: "北山经",
    morphology: "像猿猴，有纹身。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-120_youyan.webp",
    description:
      "幽鴳像猿猴，有纹身。图像以猿猴类形体为主体，在身体和四肢上表现纹样。"
  },
  {
    id: "BEAST-SHJ-CANON-121",
    name: "当扈",
    pinyin: "dāng hù",
    category: "鸟禽",
    source: "西山经",
    morphology: "像雉鸡，以其髯飞。",
    effect: "食之不眴目。",
    image: "./images/BEAST-SHJ-CANON-121_danghu.webp",
    description:
      "当扈像雉鸡，以其髯飞。图像以雉鸡形为主体，突出喉下展开的髯羽。"
  },
  {
    id: "BEAST-SHJ-CANON-123",
    name: "数斯",
    pinyin: "shù sī",
    category: "鸟禽",
    source: "西山经",
    morphology: "像鸱鸟，人足。",
    effect: "食之已瘿。",
    image: "./images/BEAST-SHJ-CANON-123_shusi.webp",
    description:
      "数斯像鸱鸟，人足。图像以鸮类猛禽形为主体，将足部表现为人足。"
  },
  {
    id: "BEAST-SHJ-CANON-124",
    name: "树鸟",
    pinyin: "shù niǎo",
    category: "鸟禽",
    source: "海內西經",
    morphology: "树栖鸟，六首。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-124_shuniao.webp",
    description:
      "树鸟为树栖鸟，六首。图像表现一个鸟身连接六个鸟首，并栖于树枝间。"
  },
  {
    id: "BEAST-SHJ-CANON-127",
    name: "犀牛",
    pinyin: "xī niú",
    category: "走兽",
    source: "南山经；北山经；中山经；海內南經",
    morphology: "像牛，黑色；兕为苍黑色、一角的犀牛类。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-127_xiniu.webp",
    description:
      "犀牛像牛，黑色；兕为苍黑色、一角的犀牛类。图像表现深色一角的牛犀类重兽。"
  },
  {
    id: "BEAST-SHJ-CANON-128",
    name: "白鵺",
    pinyin: "bái yè",
    category: "鸟禽",
    source: "北山经",
    morphology: "像雉鸡，文首白翼黄足。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-128_baiye.webp",
    description:
      "白鵺像雉鸡，文首白翼黄足。图像表现有纹样的头部、白翼和黄足。"
  },
  {
    id: "BEAST-SHJ-CANON-129",
    name: "瞿如",
    pinyin: "qú rú",
    category: "鸟禽",
    source: "南山经",
    morphology: "像鵁，白头，三足人面。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-129_quru.webp",
    description:
      "瞿如像鵁，白头，三足人面。图像以水鸟形为主体，表现白头、人面和三足。"
  },
  {
    id: "BEAST-SHJ-CANON-131",
    name: "竦斯",
    pinyin: "sǒng sī",
    category: "鸟禽",
    source: "北山经",
    morphology: "像雌雉鸡，人面。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-131_songsi.webp",
    description:
      "竦斯像雌雉鸡，人面。图像以雌雉鸡身体为主体，并将面部处理为人面。"
  },
  {
    id: "BEAST-SHJ-CANON-132",
    name: "絜钩",
    pinyin: "xié gōu",
    category: "鸟禽",
    source: "东山经",
    morphology: "像凫，鼠尾。",
    effect: "见则其国多疫。",
    image: "./images/BEAST-SHJ-CANON-132_xiegou.webp",
    description:
      "絜钩像凫，鼠尾。图像以凫类水鸟为主体，并在尾后表现细长鼠尾。"
  },
  {
    id: "BEAST-SHJ-CANON-134",
    name: "罗罗（青兽）",
    pinyin: "luó luó",
    category: "走兽",
    source: "海外北經",
    morphology: "青色兽，形状像虎。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-134_luoluo.webp",
    description:
      "罗罗（青兽）为青色兽，形状像虎。图像以青绿色虎形四足兽为主体。"
  },
  {
    id: "BEAST-SHJ-CANON-135",
    name: "蜼",
    pinyin: "wěi",
    category: "走兽",
    source: "海內西經",
    morphology: "猿猴类兽。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-135_wei.webp",
    description:
      "蜼为猿猴类兽。图像以猿猴类山兽为主体，表现长臂、手足、毛发和山林兽态。"
  },
  {
    id: "BEAST-SHJ-CANON-137",
    name: "豹",
    pinyin: "bào",
    category: "走兽",
    source: "海內西經；中山经",
    morphology: "豹形兽；玄豹为黑色豹。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-137_bao.webp",
    description:
      "豹为豹形兽，玄豹为黑色豹。图像以黑色豹类四足兽为主体，保留暗色斑纹和猫科体态。"
  },
  {
    id: "BEAST-SHJ-CANON-138",
    name: "赤鷩",
    pinyin: "chì bì",
    category: "鸟禽",
    source: "西山经",
    morphology: "赤色鷩鸟。",
    effect: "可以御火。",
    image: "./images/BEAST-SHJ-CANON-138_chibi.webp",
    description:
      "赤鷩为赤色鷩鸟。图像以赤色雉类鸟形为主体，表现红色羽衣、鸟喙、足和尾羽。"
  },
  {
    id: "BEAST-SHJ-CANON-139",
    name: "酸与",
    pinyin: "suān yǔ",
    category: "鸟禽",
    source: "北山经",
    morphology: "像蛇，四翼六目三足。",
    effect: "见则其邑有恐。",
    image: "./images/BEAST-SHJ-CANON-139_suanyu.webp",
    description:
      "酸与像蛇，四翼六目三足。图像以蛇形身体为主体，表现四翼、六目和三足。"
  },
  {
    id: "BEAST-SHJ-CANON-140",
    name: "青马",
    pinyin: "qīng mǎ",
    category: "走兽",
    source: "海外東經",
    morphology: "青色马。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-140_qingma.webp",
    description:
      "青马为青色马。图像以完整马形为主体，表现青绿色毛色、鬃毛、尾和蹄。"
  },
  {
    id: "BEAST-SHJ-CANON-141",
    name: "顒",
    pinyin: "yóng",
    category: "鸟禽",
    source: "南山经",
    morphology: "像枭鸟，人面四目，有耳。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-141_yong.webp",
    description:
      "顒像枭鸟，人面四目，有耳。图像以枭鸟形为主体，表现人面、四目和耳部。"
  },
  {
    id: "BEAST-SHJ-CANON-142",
    name: "鬿雀",
    pinyin: "qí què",
    category: "鸟禽",
    source: "东山经",
    morphology: "像鸡，白头，鼠足，虎爪。",
    effect: "食人。",
    image: "./images/BEAST-SHJ-CANON-142_qique.webp",
    description:
      "鬿雀像鸡，白头，鼠足，虎爪。图像以鸡形为主体，突出白头、鼠足和虎爪。"
  },
  {
    id: "BEAST-SHJ-CANON-143",
    name: "鴖",
    pinyin: "mín",
    category: "鸟禽",
    source: "西山经",
    morphology: "像翠，赤喙。",
    effect: "可以御火。",
    image: "./images/BEAST-SHJ-CANON-143_min.webp",
    description:
      "鴖像翠，赤喙。图像以翠鸟类小鸟为主体，表现青绿色羽色和赤色鸟喙。"
  },
  {
    id: "BEAST-SHJ-CANON-145",
    name: "鵁",
    pinyin: "jiāo",
    category: "鸟禽",
    source: "北山经",
    morphology: "羽毛像雌雉鸡。",
    effect: "食之已风。",
    image: "./images/BEAST-SHJ-CANON-145_jiao.webp",
    description:
      "鵁的羽毛像雌雉鸡。图像以鸟形为主体，羽色呈雌雉鸡般的褐棕斑纹。"
  },
  {
    id: "BEAST-SHJ-CANON-147",
    name: "鵷雏",
    pinyin: "yuān chú",
    category: "鸟禽",
    source: "南山经",
    morphology: "多黄色羽毛。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-147_yuanchu.webp",
    description:
      "鵷雏多黄色羽毛。图像以黄色祥瑞神鸟为主体，表现冠羽、翼和长尾。"
  },
  {
    id: "BEAST-SHJ-CANON-148",
    name: "鵹鹕",
    pinyin: "lí hú",
    category: "鸟禽",
    source: "东山经",
    morphology: "像鸳鸯，人足。",
    effect: "见则其国多土功。",
    image: "./images/BEAST-SHJ-CANON-148_lihu.webp",
    description:
      "鵹鹕像鸳鸯，人足。图像以鸳鸯类水鸟为主体，保留羽翼、鸟喙和尾部，并将足部处理为人足。"
  },
  {
    id: "BEAST-SHJ-CANON-149",
    name: "鶌鶋",
    pinyin: "qū jū",
    category: "鸟禽",
    source: "北山经",
    morphology: "像乌，白头，青身，黄足。",
    effect: "食之不饥，可以已寓；可以已寓。",
    image: "./images/BEAST-SHJ-CANON-149_quju.webp",
    description:
      "鶌鶋像乌，白头、青身、黄足。图像以乌鸦类鸟形为主体，突出白色头部、青蓝羽身与黄色鸟足。"
  },
  {
    id: "BEAST-SHJ-CANON-150",
    name: "鶽",
    pinyin: "sǔn",
    category: "鸟禽",
    source: "海內西經",
    morphology: "隼类猛禽。",
    effect: "无明确记录。",
    image: "./images/BEAST-SHJ-CANON-150_sun.webp",
    description:
      "鶽为隼类猛禽。图像以锐喙、利爪、强健翼羽和警觉姿态表现猛禽特征。"
  },
  {
    id: "BEAST-SHJ-CANON-151",
    name: "鸓",
    pinyin: "lěi",
    category: "鸟禽",
    source: "西山经",
    morphology: "像鹊，赤黑，西首四足。",
    effect: "可以御火。",
    image: "./images/BEAST-SHJ-CANON-151_lei.webp",
    description:
      "鸓像鹊，赤黑，西首四足。图像以鹊形鸟身为基础，羽色红黑相间，并明确表现四足。"
  },
  {
    id: "BEAST-SHJ-CANON-152",
    name: "鹑鸟",
    pinyin: "chún niǎo",
    category: "鸟禽",
    source: "西山经",
    morphology: "鹑鸟形神职鸟。",
    effect: "司帝之百服。",
    image: "./images/BEAST-SHJ-CANON-152_chunniao.webp",
    description:
      "鹑鸟为鹑鸟形神职鸟。图像以鹌鹑类鸟形为主体，表现短圆身形、细密斑纹和肃穆神鸟气质。"
  },
  {
    id: "BEAST-SHJ-CANON-063",
    name: "人鱼",
    pinyin: "rén yú",
    category: "水族",
    source: "海内经 / 山经",
    morphology: "人面鱼身或水族人形。",
    effect: "水族异兽。",
    image: "./images/BEAST-SHJ-CANON-063_renyu.webp",
    description:
      "人鱼为人面鱼身或水族人形。图像以鱼身为主体，仅在头面保留近似人面的轮廓，避免人形躯干。"
  },
  {
    id: "BEAST-SHJ-CANON-056",
    name: "何罗鱼",
    pinyin: "hé luó yú",
    category: "水族",
    source: "北山经",
    morphology: "一首十身。",
    effect: "食之已痈。",
    image: "./images/BEAST-SHJ-CANON-056_heluoyu.webp",
    description:
      "何罗鱼一首十身。图像以一个共同鱼首连接十条鱼身与尾部，强调同首多身的奇异结构。"
  },
  {
    id: "BEAST-SHJ-CANON-055",
    name: "冉遗鱼",
    pinyin: "rǎn yí yú",
    category: "水族",
    source: "西山经",
    morphology: "蛇首六足，目如马耳。",
    effect: "食之使人不眯，可御凶。",
    image: "./images/BEAST-SHJ-CANON-055_ranyiyu.webp",
    description:
      "冉遗鱼蛇首六足，目如马耳。图像以鱼身接蛇形头颈，腹下有六足，并以马耳状眼部轮廓作为识别点。"
  },
  {
    id: "BEAST-SHJ-CANON-054",
    name: "文鳐鱼",
    pinyin: "wén yáo yú",
    category: "水族",
    source: "西山经",
    morphology: "鱼身鸟翼，苍文白头赤喙，常夜飞。",
    effect: "见则天下大穰。",
    image: "./images/BEAST-SHJ-CANON-054_wenyaoyu.webp",
    description:
      "文鳐鱼鱼身鸟翼，苍文白头赤喙，常夜飞。图像以带鸟翼的鱼为主体，加入青苍花纹、白头和赤色鸟喙。"
  },
  {
    id: "BEAST-SHJ-CANON-051",
    name: "旋龟",
    pinyin: "xuán guī",
    category: "水族",
    source: "南山经",
    morphology: "鸟首鳖尾。",
    effect: "佩之不聋，可治足胝。",
    image: "./images/BEAST-SHJ-CANON-051_xuangui.webp",
    description:
      "旋龟鸟首鳖尾。图像以龟甲和龟身为主体，换作鸟首，并在身后表现鳖类尾部。"
  },
  {
    id: "BEAST-SHJ-CANON-064",
    name: "珠蟞鱼",
    pinyin: "zhū biē yú",
    category: "水族",
    source: "山经",
    morphology: "像肺叶或肉块，有眼睛，六足，身上有珠。",
    effect: "食疗/物产类",
    image: "./images/BEAST-SHJ-CANON-064_zhubieyu.webp",
    description:
      "珠蟞鱼像肺叶或肉块，有眼睛，六足，身上有珠。图像以肉质叶片状水族异兽为主体，突出双眼、六足和身体上的珠状结构。"
  },
  {
    id: "BEAST-SHJ-CANON-059",
    name: "虎蛟",
    pinyin: "hǔ jiāo",
    category: "水族",
    source: "南山经",
    morphology: "鱼身蛇尾。",
    effect: "食者不肿，可御痔",
    image: "./images/BEAST-SHJ-CANON-059_hujiao.webp",
    description:
      "虎蛟为鱼身蛇尾。图像以鱼类鳞身和鱼头为主体，尾部处理成长而柔韧的蛇尾。"
  },
  {
    id: "BEAST-SHJ-CANON-060",
    name: "蠃鱼",
    pinyin: "luǒ yú",
    category: "水族",
    source: "西山经",
    morphology: "鱼身鸟翼。",
    effect: "见则邑大水",
    image: "./images/BEAST-SHJ-CANON-060_luoyu.webp",
    description:
      "蠃鱼为鱼身鸟翼。图像保持鱼身、鱼鳞、鱼尾，并在身体两侧加入清晰羽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-053",
    name: "赤鱬",
    pinyin: "chì rú",
    category: "水族",
    source: "南山经",
    morphology: "人面鱼身。",
    effect: "食之不疥",
    image: "./images/BEAST-SHJ-CANON-053_chiru.webp",
    description:
      "赤鱬为人面鱼身。图像以完整鱼身为主体，只在鱼头位置融合近似人面的轮廓。"
  },
  {
    id: "BEAST-SHJ-CANON-062",
    name: "陵鱼",
    pinyin: "líng yú",
    category: "水族",
    source: "海内经",
    morphology: "人面、手足、鱼身之类形态。",
    effect: "水族异兽",
    image: "./images/BEAST-SHJ-CANON-062_lingyu.webp",
    description:
      "陵鱼具有人面、手足、鱼身之类形态。图像以鱼身为主体，加入人面与小型手足，使其仍保持水族异兽的轮廓。"
  },
  {
    id: "BEAST-SHJ-CANON-058",
    name: "飞鱼",
    pinyin: "fēi yú",
    category: "水族",
    source: "山经多处",
    morphology: "鱼形有翼。",
    effect: "多与水灾、旱涝征兆相关",
    image: "./images/BEAST-SHJ-CANON-058_feiyu.webp",
    description:
      "飞鱼为鱼形有翼。图像以鱼类身体为主体，表现可用于飞翔的翼状结构。"
  },
  {
    id: "BEAST-SHJ-CANON-052",
    name: "鯥",
    pinyin: "lù",
    category: "水族",
    source: "南山经",
    morphology: "鱼形却居陵上，像牛，蛇尾，有翼。",
    effect: "食之不肿疾",
    image: "./images/BEAST-SHJ-CANON-052_lu.webp",
    description:
      "鯥鱼形却居陵上，像牛，蛇尾，有翼。图像将鳞身、牛形体态、蛇尾和双翼组合，并置于山陵环境中。"
  },
  {
    id: "BEAST-SHJ-CANON-065",
    name: "鲛人",
    pinyin: "jiāo rén",
    category: "水族",
    source: "海经系统",
    morphology: "水中人形族类。",
    effect: "水族势力/异兽边界",
    image: "./images/BEAST-SHJ-CANON-065_jiaoren.webp",
    description:
      "鲛人为水中人形族类。图像以单个水族人形为代表，保留人形上身与鱼鳞、鱼尾等水生特征。"
  },
  {
    id: "BEAST-SHJ-CANON-061",
    name: "鳛鳛鱼",
    pinyin: "xí xí yú",
    category: "水族",
    source: "北山经",
    morphology: "鱼形有翼。",
    effect: "食用/征兆类",
    image: "./images/BEAST-SHJ-CANON-061_xixiyu.webp",
    description:
      "鳛鳛鱼为鱼形有翼。图像以鱼身、鱼鳞和尾鳍为基础，加入一对羽翼。"
  },
  {
    id: "BEAST-SHJ-CANON-155",
    name: "䰷鱼",
    pinyin: "bàng yú",
    category: "水族",
    source: "西山经",
    morphology: "像鳖。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-155_bangyu.webp",
    description:
      "䰷鱼像鳖。图像以鳖类水族为主体，表现扁平甲身、长颈、尖吻和水生足部。"
  },
  {
    id: "BEAST-SHJ-CANON-158",
    name: "䱻鱼",
    pinyin: "huá yú",
    category: "水族",
    source: "东山经",
    morphology: "像鱼，鸟翼。",
    effect: "见则天下大旱",
    image: "./images/BEAST-SHJ-CANON-158_huayu.webp",
    description:
      "䱻鱼像鱼，鸟翼。图像以鱼身为主体，加入羽翼，并以微光呼应其出入有光的记载。"
  },
  {
    id: "BEAST-SHJ-CANON-159",
    name: "䲃鱼",
    pinyin: "zǎo yú",
    category: "水族",
    source: "北山经",
    morphology: "像鲤，鸡足。",
    effect: "食之已疣",
    image: "./images/BEAST-SHJ-CANON-159_zaoyu.webp",
    description:
      "䲃鱼像鲤，鸡足。图像保留鲤鱼鳞身、鱼鳍和鱼尾，并在腹下表现鸡足。"
  },
  {
    id: "BEAST-SHJ-CANON-160",
    name: "儵鱼",
    pinyin: "shū yú",
    category: "水族",
    source: "北山经",
    morphology: "像鸡，赤毛，三尾六足四首。",
    effect: "食之可以已忧；可以已忧",
    image: "./images/BEAST-SHJ-CANON-160_shuyu.webp",
    description:
      "儵鱼像鸡，赤毛，三尾六足四首。图像以红色鸡形异兽为主体，清晰表现四个头、六足和三条尾。"
  },
  {
    id: "BEAST-SHJ-CANON-162",
    name: "大蟹",
    pinyin: "dà xiè",
    category: "水族",
    source: "海內東經",
    morphology: "大型蟹类。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-162_daxie.webp",
    description:
      "大蟹为大型蟹类。图像以巨大的蟹形水族为主体，表现宽阔甲壳、步足和大螯。"
  },
  {
    id: "BEAST-SHJ-CANON-163",
    name: "大鯾",
    pinyin: "dà biān",
    category: "水族",
    source: "海內東經",
    morphology: "大型鯾鱼类。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-163_dabian.webp",
    description:
      "大鯾为大型鯾鱼类。图像以巨大的侧扁鱼类为主体，突出宽厚鱼身、鳞片、背鳍和尾鳍。"
  },
  {
    id: "BEAST-SHJ-CANON-168",
    name: "滑鱼",
    pinyin: "huá yú",
    category: "水族",
    source: "北山经；西山经",
    morphology: "像蛇，四足。",
    effect: "食之已疣",
    image: "./images/BEAST-SHJ-CANON-168_huayu.webp",
    description:
      "滑鱼像蛇，四足。图像以蛇形水族身体为主体，明确表现四只足。"
  },
  {
    id: "BEAST-SHJ-CANON-169",
    name: "箴鱼",
    pinyin: "zhēn yú",
    category: "水族",
    source: "东山经",
    morphology: "像儵，其喙如箴。",
    effect: "食之无疫疾",
    image: "./images/BEAST-SHJ-CANON-169_zhenyu.webp",
    description:
      "箴鱼像儵，其喙如箴。图像沿用儵鱼的多首、六足、三尾鸡形结构，并把喙处理为针状。"
  },
  {
    id: "BEAST-SHJ-CANON-171",
    name: "茈鱼",
    pinyin: "zǐ yú",
    category: "水族",
    source: "东山经",
    morphology: "像鲫鱼，一首十身。",
    effect: "食之不䊧",
    image: "./images/BEAST-SHJ-CANON-171_ziyu.webp",
    description:
      "茈鱼像鲫鱼，一首十身。图像以一个共同鱼首连接十条鱼身和尾部，突出一首多身的结构。"
  },
  {
    id: "BEAST-SHJ-CANON-173",
    name: "薄鱼",
    pinyin: "bó yú",
    category: "水族",
    source: "东山经",
    morphology: "像鳣鱼，一目。",
    effect: "见则天下大旱",
    image: "./images/BEAST-SHJ-CANON-173_boyu.webp",
    description:
      "薄鱼像鳣鱼，一目。图像以鳣鱼类长身为主体，头部只保留一个明显眼睛。"
  },
  {
    id: "BEAST-SHJ-CANON-174",
    name: "蛟",
    pinyin: "jiāo",
    category: "水族",
    source: "海內西經",
    morphology: "蛟龙类水兽。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-174_jiao.webp",
    description:
      "蛟为蛟龙类水兽。图像以鳞甲、长身和水中盘旋姿态表现蛟龙类水兽特征。"
  },
  {
    id: "BEAST-SHJ-CANON-176",
    name: "蠵龟",
    pinyin: "xī guī",
    category: "水族",
    source: "东山经",
    morphology: "大型龟类。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-176_xigui.webp",
    description:
      "蠵龟为大型龟类。图像以深泽中的巨龟为主体，强化厚重龟甲、粗壮四肢和水泽山地环境，使其与普通小型龟鳖区分。"
  },
  {
    id: "BEAST-SHJ-CANON-178",
    name: "鮆鱼",
    pinyin: "cǐ yú",
    category: "水族",
    source: "北山经；南山经",
    morphology: "像鯈，赤鳞。",
    effect: "食之不骄",
    image: "./images/BEAST-SHJ-CANON-178_ciyu.webp",
    description:
      "鮆鱼为像鯈的鱼类，赤鳞。图像以细长溪鱼形态为基础，满身红色鳞片，保留水中游动姿态，不添加四足、鸟翼或其他复合结构。"
  },
  {
    id: "BEAST-SHJ-CANON-179",
    name: "鮯鮯之鱼",
    pinyin: "gé gé zhī yú",
    category: "水族",
    source: "东山经",
    morphology: "像鲤，六足鸟尾。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-179_gegezhiyu.webp",
    description:
      "鮯鮯之鱼为鲤形异鱼，六足鸟尾。图像以鲤鱼身躯和鳞片为主体，腹下清楚表现六足，尾部改为羽毛状鸟尾。"
  },
  {
    id: "BEAST-SHJ-CANON-180",
    name: "鰠鱼",
    pinyin: "sāo yú",
    category: "水族",
    source: "西山经",
    morphology: "像鳣鱼。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-180_saoyu.webp",
    description:
      "鰠鱼为鳣鱼形水族。图像以长身、尖吻、骨板鳞甲和大河环境表现鳣鱼类特征，不添加足、翼或多首结构。"
  },
  {
    id: "BEAST-SHJ-CANON-181",
    name: "鰼鰼之鱼",
    pinyin: "xí xí zhī yú",
    category: "水族",
    source: "北山经",
    morphology: "像鹊，十翼，鳞皆在羽端。",
    effect: "食之不瘅；可以御火，食之不瘅",
    image: "./images/BEAST-SHJ-CANON-181_xixizhiyu.webp",
    description:
      "鰼鰼之鱼为鹊形异鱼，有十翼，鳞在羽端。图像以鹊形身体为中心展开十只羽翼，并在各翼端绘出鱼鳞状片纹，便于辨认其核心特征。"
  },
  {
    id: "BEAST-SHJ-CANON-183",
    name: "鱄鱼",
    pinyin: "zhuān yú",
    category: "水族",
    source: "南山经",
    morphology: "像鲫鱼，猪毛。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-183_zhuanyu.webp",
    description:
      "鱄鱼为鲫鱼形异鱼，带猪毛。图像以鲫鱼圆厚身形为主体，在背部和侧线绘出粗硬猪鬃状毛刺，与普通鱼鳍区分。"
  },
  {
    id: "BEAST-SHJ-CANON-184",
    name: "鱅鱅之鱼",
    pinyin: "yōng yōng zhī yú",
    category: "水族",
    source: "东山经",
    morphology: "像梨牛。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-184_yongyongzhiyu.webp",
    description:
      "鱅鱅之鱼为像梨牛的水族。图像以牛形水兽为主体，保留牛首、角、重躯和蹄足，并用湿润鳞片与侧鳍暗示其水族属性。"
  },
  {
    id: "BEAST-SHJ-CANON-187",
    name: "鲜鱼",
    pinyin: "xiān yú",
    category: "水族",
    source: "北山经",
    morphology: "鱼身，犬首。",
    effect: "食之已狂",
    image: "./images/BEAST-SHJ-CANON-187_xianyu.webp",
    description:
      "鲜鱼为鱼身犬首。图像以完整鱼身、鳞片、鱼鳍和尾鳍为主体，头部明确改为犬首，突出吻部、耳和犬类面部特征。"
  },
  {
    id: "BEAST-SHJ-CANON-189",
    name: "龙龟",
    pinyin: "lóng guī",
    category: "水族",
    source: "北山经",
    morphology: "龟类。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-189_longgui.webp",
    description:
      "龙龟为龟类水族。图像以龟甲和四肢为主体，头部带少量龙形须角特征，但整体仍保持龟类轮廓。"
  },
  {
    id: "BEAST-SHJ-CANON-067",
    name: "化蛇",
    pinyin: "huà shé",
    category: "蛇虫",
    source: "中山经",
    morphology: "人面豺身，鸟翼，蛇行。",
    effect: "见则大水",
    image: "./images/BEAST-SHJ-CANON-067_huashe.webp",
    description:
      "化蛇为人面豺身、鸟翼、蛇行的复合异兽。图像以豺形兽身和四足为基础，头部呈人面，肩背生鸟翼，后身拖出蛇形曲线以表现蛇行与大水征兆。"
  },
  {
    id: "BEAST-SHJ-CANON-032",
    name: "巴蛇",
    pinyin: "bā shé",
    category: "蛇虫",
    source: "海内南经",
    morphology: "巨蛇，颜色有青、黄、赤、黑；一说黑蛇青首。",
    effect: "食之已心腹之疾；食其骨可治心腹疾",
    image: "./images/BEAST-SHJ-CANON-032_bashe.webp",
    description:
      "巴蛇为巨蛇，传说能吞象。图像以山泽间盘绕的巨大蛇身为主体，蛇鳞呈青、黄、赤、黑相间色段，并以青首黑身的异文特征作补充。"
  },
  {
    id: "BEAST-SHJ-CANON-069",
    name: "玄蛇",
    pinyin: "xuán shé",
    category: "蛇虫",
    source: "海内西经",
    morphology: "蛇形，食麈。",
    effect: "药区守护/危险蛇",
    image: "./images/BEAST-SHJ-CANON-069_xuanshe.webp",
    description:
      "玄蛇为蛇形异物。图像以黑色蛇身、深山药草和阴暗溪谷表现其危险与药区守护属性，不添加足、翼或多首结构。"
  },
  {
    id: "BEAST-SHJ-CANON-066",
    name: "肥遗蛇",
    pinyin: "féi yí shé",
    category: "蛇虫",
    source: "北山经 / 西山经",
    morphology: "一首两身。",
    effect: "见则其国大旱",
    image: "./images/BEAST-SHJ-CANON-066_feiyishe.webp",
    description:
      "肥遗蛇为一首两身的异蛇。图像只保留一个蛇首，蛇颈之后分出两条长身和两条尾部，突出其一首两身的可数结构。"
  },
  {
    id: "BEAST-SHJ-CANON-071",
    name: "蜚",
    pinyin: "fēi",
    category: "蛇虫",
    source: "东山经",
    morphology: "牛形，白头一目，蛇尾。",
    effect: "行水则竭，行草则死，见则大疫",
    image: "./images/BEAST-SHJ-CANON-071_fei.webp",
    description:
      "蜚为牛形异兽，白头一目，蛇尾。图像以牛形躯干和四蹄为主体，头部呈白色且只有一只中央眼，尾部转为长蛇形。"
  },
  {
    id: "BEAST-SHJ-CANON-072",
    name: "蜮",
    pinyin: "yù",
    category: "蛇虫",
    source: "大荒南经",
    morphology: "水虫类。",
    effect: "害人/射蜮",
    image: "./images/BEAST-SHJ-CANON-072_yu.webp",
    description:
      "蜮为水虫类异物。图像以浅水中的甲壳状水虫为主体，表现分节躯体、细足、触须和利口，避免鱼形或蛇形化。"
  },
  {
    id: "BEAST-SHJ-CANON-073",
    name: "螟蛉类异虫",
    pinyin: "míng líng lèi yì chóng",
    category: "蛇虫",
    source: "山经",
    morphology: "异虫类。",
    effect: "虫害/药用/征兆",
    image: "./images/BEAST-SHJ-CANON-073_minglingleiyichong.webp",
    description:
      "螟蛉类异虫为异虫类。图像以分节虫身、短足、触角和未全展开的薄翼表现山海经虫类异物的古怪形态。"
  },
  {
    id: "BEAST-SHJ-CANON-070",
    name: "蠕蛇",
    pinyin: "rú shé",
    category: "蛇虫",
    source: "山经",
    morphology: "蛇形。",
    effect: "异蛇",
    image: "./images/BEAST-SHJ-CANON-070_rushe.webp",
    description:
      "蠕蛇为蛇形异物。图像以湿地中蜿蜒爬行的长蛇为主体，强调柔软蠕动的姿态与细密鳞片，不添加足翼。"
  },
  {
    id: "BEAST-SHJ-CANON-044",
    name: "钦原",
    pinyin: "qīn yuán",
    category: "蛇虫",
    source: "西山经",
    morphology: "蜂鸟或毒蜂类异物。",
    effect: "螫鸟兽皆死，螫木则枯；螫鸟兽死，螫木枯",
    image: "./images/BEAST-SHJ-CANON-044_qinyuan.webp",
    description:
      "钦原为蜂鸟或毒蜂类异物。图像以悬停的小型毒物为主体，兼具蜂鸟长喙、毒蜂腹部条纹、透明翼和尾针，突出其剧毒属性。"
  },
  {
    id: "BEAST-SHJ-CANON-068",
    name: "长蛇",
    pinyin: "cháng shé",
    category: "蛇虫",
    source: "北山经",
    morphology: "毛如猪豪。",
    effect: "大型蛇怪",
    image: "./images/BEAST-SHJ-CANON-068_changshe.webp",
    description:
      "长蛇为大型蛇怪，毛如猪豪。图像以长蛇身为主体，沿背部和两侧生出粗硬猪鬃状毛刺，使其区别于普通蛇。"
  },
  {
    id: "BEAST-SHJ-CANON-043",
    name: "鸣蛇",
    pinyin: "míng shé",
    category: "蛇虫",
    source: "西山经 / 中山经",
    morphology: "蛇身四翼。",
    effect: "见则其邑大旱；见则大旱",
    image: "./images/BEAST-SHJ-CANON-043_mingshe.webp",
    description:
      "鸣蛇为蛇身四翼的异蛇。图像以长蛇身为基础，在上身两侧展开四只可数羽翼，表现其鸣声与旱灾征兆。"
  },
  {
    id: "BEAST-SHJ-CANON-190",
    name: "众蛇",
    pinyin: "zhòng shé",
    category: "蛇虫",
    source: "西山经",
    morphology: "蛇群。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-190_zhongshe.webp",
    description:
      "众蛇为蛇群。图像以荒山石谷中盘绕交错的多条蛇为主体，表现“鸟兽莫居，是多众蛇”的环境感，不添加足、翼或人面。"
  },
  {
    id: "BEAST-SHJ-CANON-191",
    name: "大蛇",
    pinyin: "dà shé",
    category: "蛇虫",
    source: "北山经；南山经",
    morphology: "大型蛇，红头白身。",
    effect: "见则其邑大旱",
    image: "./images/BEAST-SHJ-CANON-191_dashe.webp",
    description:
      "大蛇为大型蛇，红头白身。图像以一条巨蛇盘踞旱谷为主体，头部赤红，蛇身苍白，突出其旱灾征兆。"
  },
  {
    id: "BEAST-SHJ-CANON-192",
    name: "大蠭、朱蛾",
    pinyin: "dà fēng, zhū é",
    category: "蛇虫",
    source: "海內北經",
    morphology: "大蠭像螽斯；朱蛾像蛾。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-192_dafeng_zhue.webp",
    description:
      "大蠭、朱蛾为同条目中的两类异虫。图像以大型螽斯状蜂虫和红色蛾类并列呈现，保留昆虫形态，不混入鸟兽或蛇形结构。"
  },
  {
    id: "BEAST-SHJ-CANON-196",
    name: "蛇",
    pinyin: "shé",
    category: "蛇虫",
    source: "海內西經",
    morphology: "蛇形。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-196_she.webp",
    description:
      "蛇为蛇形异物。图像以昆仑树木水泽旁的单条蛇为主体，保持自然蛇身、鳞片和吐信姿态，不添加其他复合特征。"
  },
  {
    id: "BEAST-SHJ-CANON-197",
    name: "蛊雕",
    pinyin: "gǔ diāo",
    category: "鸟禽",
    source: "南山经",
    morphology: "像雕，有角。",
    effect: "是食人；食人",
    image: "./images/BEAST-SHJ-CANON-197_gudiao.webp",
    description:
      "蛊雕为雕形有角的食人异鸟。图像以猛禽雕身为主体，保留钩喙、利爪和宽翼，并在头部明确绘出双角。"
  },
  {
    id: "BEAST-SHJ-CANON-198",
    name: "蝮",
    pinyin: "fù",
    category: "蛇虫",
    source: "海內西經",
    morphology: "蝮蛇形。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-198_fu.webp",
    description:
      "蝮为蝮蛇形。图像以粗短警觉的蝮蛇为主体，突出三角头、盘曲身姿和斑纹鳞片，避免添加翼、足或多首。"
  },
  {
    id: "BEAST-SHJ-CANON-200",
    name: "象蛇",
    pinyin: "xiàng shé",
    category: "蛇虫",
    source: "北山经",
    morphology: "像雌雉鸡，有五彩花纹，自为牝牡。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-200_xiangshe.webp",
    description:
      "象蛇虽名为蛇，形态依据为像雌雉鸡，有五彩花纹。图像以雌雉鸡形神鸟为主体，羽色呈五彩，并带少量雌雄兼具的饰羽。"
  },
  {
    id: "BEAST-SHJ-CANON-031",
    name: "乘黄",
    pinyin: "chéng huáng",
    category: "特殊归类",
    source: "海外西经",
    morphology: "狐类/乘骑神兽，背有角。",
    effect: "乘之寿二千岁",
    image: "./images/BEAST-SHJ-CANON-031_chenghuang.webp",
    description:
      "乘黄为狐类乘骑神兽，背有角。图像以可乘骑的狐形四足兽为主体，突出狐耳、长尾和背部单角，不绘骑乘者或鞍具。"
  },
  {
    id: "BEAST-SHJ-CANON-049",
    name: "九凤",
    pinyin: "jiǔ fèng",
    category: "特殊归类",
    source: "大荒北经",
    morphology: "九首人面鸟身。",
    effect: "北荒神兽",
    image: "./images/BEAST-SHJ-CANON-049_jiufeng.webp",
    description:
      "九凤为九首人面鸟身的北荒神兽。图像以一具鸟身和九个可数人面鸟首为主体，九首呈扇形展开，便于核对数量。"
  },
  {
    id: "BEAST-SHJ-CANON-074",
    name: "开明兽",
    pinyin: "kāi míng shòu",
    category: "特殊归类",
    source: "海内西经",
    morphology: "九首人面，守昆仑九门。",
    effect: "昆仑守门",
    image: "./images/BEAST-SHJ-CANON-074_kaimingshou.webp",
    description:
      "开明兽为昆仑守门神兽，九首人面。图像以守门四足兽为主体，九个人面兽首按三行三列排布，突出昆仑九门守护者身份；本图因首数不清重做一次。"
  },
  {
    id: "BEAST-SHJ-CANON-045",
    name: "鶉鸟",
    pinyin: "chún niǎo",
    category: "特殊归类",
    source: "西山经",
    morphology: "鹑鸟形神职鸟。",
    effect: "掌帝服饰",
    image: "./images/BEAST-SHJ-CANON-045_chunniao.webp",
    description:
      "鶉鸟为鹑鸟形神职鸟，掌帝服饰。图像以单体鹑鸟状神鸟为主体，保留短喙、圆身、短足和细密羽纹，突出其神职鸟身份。"
  },
  {
    id: "BEAST-SHJ-CANON-202",
    name: "吉量",
    pinyin: "jí liàng",
    category: "特殊归类",
    source: "海內北經",
    morphology: "有纹彩的马，白身，红鬣，眼睛像黄金。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-202_jiliang.webp",
    description:
      "吉量为有纹彩的神马，白身、红鬣，眼睛像黄金。图像以单体白马为主体，鬃毛呈红色，双眼呈金色，并在身上表现彩纹。"
  },
  {
    id: "BEAST-SHJ-CANON-203",
    name: "环狗",
    pinyin: "huán gǒu",
    category: "特殊归类",
    source: "海內北經",
    morphology: "兽首人身；一说像猬、形如狗，黄色。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-203_huangou.webp",
    description:
      "环狗有兽首人身之说，又有像猬、形如狗、黄色的异文。图像以犬类兽首和人形躯干为主体，身体呈黄色，背肩带有猬状刺毛。"
  },
  {
    id: "BEAST-SHJ-CANON-205",
    name: "窫窳",
    pinyin: "yà yǔ",
    category: "特殊归类",
    source: "北山经；海內南經",
    morphology: "牛形，红身，人面，马足；另有蛇身人面的异文。",
    effect: "是食人；食人",
    image: "./images/BEAST-SHJ-CANON-205_yayu.webp",
    description:
      "窫窳主形态为牛形、红身、人面、马足。图像以赤色牛形异兽为主体，面部呈人面，四足向马足靠拢，不采用蛇身异文；本图因初版足部更接近牛蹄而重做一次。"
  },
  {
    id: "BEAST-SHJ-CANON-206",
    name: "蛩蛩",
    pinyin: "qióng qióng",
    category: "特殊归类",
    source: "海外北經",
    morphology: "素色兽，形状像马。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-206_qiongqiong.webp",
    description:
      "蛩蛩为素色马形兽。图像以单体浅色马形异兽为主体，保持马形轮廓和素色皮毛，不加入角、翼、鳞片或彩纹。"
  },
  {
    id: "BEAST-SHJ-CANON-207",
    name: "蟜",
    pinyin: "jiǎo",
    category: "特殊归类",
    source: "海內北經",
    morphology: "人形，有虎纹，胫部有异形特征。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-207_jiao.webp",
    description:
      "蟜为人形异物，有虎纹，胫部有异形特征。图像以单体人形异兽为主体，体表呈虎纹，胫部拉长并带兽化毛发和足爪。"
  },
  {
    id: "BEAST-SHJ-CANON-208",
    name: "视肉",
    pinyin: "shì ròu",
    category: "特殊归类",
    source: "海內西經；海外北經；海外東經",
    morphology: "肉块状神性资源生物。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-208_shirou.webp",
    description:
      "视肉为肉块状神性资源生物。图像以单体肉块状活物为主体，表现柔软褶皱、微光和根须状触地结构，保持非血腥的神性资源感。"
  },
  {
    id: "BEAST-SHJ-CANON-209",
    name: "闒非",
    pinyin: "tà fēi",
    category: "特殊归类",
    source: "海內北經",
    morphology: "人面兽身，青色。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-209_tafei.webp",
    description:
      "闒非为青色人面兽身异兽。图像以四足青色兽身为主体，头部呈人面，突出青色皮毛和兽身结构，不加入角、翼或多首。"
  },
  {
    id: "BEAST-SHJ-CANON-210",
    name: "騊駼",
    pinyin: "táo tú",
    category: "特殊归类",
    source: "海外北經",
    morphology: "形状像马。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-210_taotu.webp",
    description:
      "騊駼为马形异兽。图像以单体野性马形兽为主体，保留马身、马鬃、马尾和马蹄，不添加角、翼、鳞或骑乘器具。"
  },
  {
    id: "BEAST-SHJ-CANON-211",
    name: "驺吾",
    pinyin: "zōu wú",
    category: "特殊归类",
    source: "海內北經",
    morphology: "大小像虎，五色俱全，尾巴比身体长。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-211_zouwu.webp",
    description:
      "驺吾为大小像虎的珍兽，五色俱全，尾巴长于身体。图像以虎形大型兽为主体，体表呈白、黑、赤、青、黄五色，长尾完整可见并明显超过身长。"
  },
  {
    id: "BEAST-SHJ-CANON-212",
    name: "比翼鸟",
    pinyin: "bǐ yì niǎo",
    category: "鸟禽",
    source: "海外南經",
    morphology: "两鸟并翼而飞，一鸟青色，一鸟赤色。",
    effect: "无明确记录",
    image: "./images/BEAST-SHJ-CANON-212_biyiniao.webp",
    description:
      "比翼鸟为两鸟并翼而飞，一鸟青色，一鸟赤色。图像以青赤两只鸟并翼飞行为主体，保留两鸟各自完整形体，不合并为一体。"
  },
  {
    id: "BEAST-SHJ-CANON-213",
    name: "白泽",
    pinyin: "bái zé",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "白色瑞兽，能言，通晓万物精怪。",
    effect: "可作为知识、图鉴、占验与妖怪识别体系锚点。",
    image: "./images/BEAST-SHJ-CANON-213_baize.webp",
    description:
      "白泽为白色瑞兽，能言，通晓万物精怪。图像以单体白色瑞兽为主体，表现温和而有智慧的神态，不加入文字、卷轴或说明性符号。"
  },
  {
    id: "BEAST-SHJ-CANON-214",
    name: "麒麟",
    pinyin: "qí lín",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "鹿类瑞兽形，一角，鳞身，牛尾，蹄足。",
    effect: "可作为仁德、祥瑞、王道秩序的瑞兽锚点。",
    image: "./images/BEAST-SHJ-CANON-214_qilin.webp",
    description:
      "麒麟为鹿类瑞兽形，一角，鳞身，牛尾，蹄足。图像以传统东方麒麟为主体，鹿形身躯、独角、鳞片、牛尾和蹄足均可辨认。"
  },
  {
    id: "BEAST-SHJ-CANON-215",
    name: "苍龙/青龙",
    pinyin: "cāng lóng / qīng lóng",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "青色或苍色龙形神兽。",
    effect: "可作为东方、春季、木性与天象秩序的神兽锚点。",
    image: "./images/BEAST-SHJ-CANON-215_canglong_qinglong.webp",
    description:
      "苍龙/青龙为青色或苍色龙形神兽。图像以完整青苍色东方龙为主体，长身、鳞片、角、须和爪清晰可见，体现东方与春木之象。"
  },
  {
    id: "BEAST-SHJ-CANON-216",
    name: "白虎",
    pinyin: "bái hǔ",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "白色虎形神兽。",
    effect: "可作为西方、秋季、金性与兵伐肃杀的神兽锚点。",
    image: "./images/BEAST-SHJ-CANON-216_baihu.webp",
    description:
      "白虎为白色虎形神兽。图像以完整白虎为主体，保留虎身、虎纹、利爪和长尾，表现西方神兽的肃杀守护感。"
  },
  {
    id: "BEAST-SHJ-CANON-217",
    name: "玄武",
    pinyin: "xuán wǔ",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "龟蛇相缠的玄色神兽。",
    effect: "可作为北方、冬季、水性、防御与幽冥边界的神兽锚点。",
    image: "./images/BEAST-SHJ-CANON-217_xuanwu.webp",
    description:
      "玄武为龟蛇相缠的玄色神兽。图像以深色巨龟和缠绕其身的黑蛇为主体，龟壳、龟足、蛇身和蛇首均清晰可辨。"
  },
  {
    id: "BEAST-SHJ-CANON-218",
    name: "朱雀",
    pinyin: "zhū què",
    category: "特殊归类",
    source: "中国神话资料补入；非山海经源表",
    morphology: "赤色神鸟。",
    effect: "可作为南方、夏季、火性与礼序光明的神兽锚点。",
    image: "./images/BEAST-SHJ-CANON-218_zhuque.webp",
    description:
      "朱雀为赤色神鸟。图像以单体红色神鸟为主体，羽色赤红，长尾和展开双翼完整可见，表现南方火性与礼序光明之象。"
  }
];

const pendingBeasts = [
  {
    code: "BEAST-SHJ-CANON-108",
    nameParts: [{ codepoint: "U+2255F" }, { codepoint: "U+224E8" }],
    reading: "待校字",
    category: "走兽",
    source: "西山经",
    morphology: "像牛，白身四角，其毫如披蓑。",
    effect: "是食人；食人",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像牛，白身四角，其毫如披蓑。"
  },
  {
    code: "BEAST-SHJ-CANON-109",
    nameParts: [{ codepoint: "U+248CE" }, "如"],
    reading: "待校字",
    category: "走兽",
    source: "西山经",
    morphology: "像鹿，白尾，马足人手，四角。",
    effect: "无明确记录",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像鹿，白尾，马足人手，四角。"
  },
  {
    code: "BEAST-SHJ-CANON-110",
    nameParts: [{ codepoint: "U+298E1" }, "马"],
    reading: "待校字",
    category: "走兽",
    source: "北山经",
    morphology: "牛尾，白身，一角。",
    effect: "无明确记录",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：牛尾，白身，一角。"
  },
  {
    code: "BEAST-SHJ-CANON-125",
    nameParts: ["橐", { codepoint: "U+291EF" }],
    reading: "待校字",
    category: "鸟禽",
    source: "西山经",
    morphology: "像枭鸟，人面，一足。",
    effect: "无明确记录",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像枭鸟，人面，一足。"
  },
  {
    code: "BEAST-SHJ-CANON-144",
    nameParts: ["鴣", { codepoint: "U+2A136" }],
    reading: "待校字",
    category: "鸟禽",
    source: "北山经",
    morphology: "像乌，白纹。",
    effect: "食之不灂",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像乌，白纹。"
  },
  {
    code: "BEAST-SHJ-CANON-153",
    nameParts: [{ codepoint: "U+2A07A" }, { codepoint: "U+29FE7" }],
    reading: "待校字",
    category: "鸟禽",
    source: "南山经",
    morphology: "三首六目六足三翼。",
    effect: "无明确记录",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：三首六目六足三翼。"
  },
  {
    code: "BEAST-SHJ-CANON-154",
    nameParts: [{ codepoint: "U+2A100" }, { codepoint: "U+2A0D1" }],
    reading: "待校字",
    category: "鸟禽",
    source: "北山经",
    morphology: "像乌，人面。",
    effect: "食之已暍",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像乌，人面。"
  },
  {
    code: "BEAST-SHJ-CANON-194",
    nameParts: ["肥", { codepoint: "U+27525" }],
    reading: "待校字",
    category: "蛇虫",
    source: "西山经",
    morphology: "六足四翼。",
    effect: "见则天下大旱",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：六足四翼。"
  },
  {
    code: "BEAST-SHJ-CANON-201",
    nameParts: [{ codepoint: "U+27301" }, "䗤"],
    reading: "待校字",
    category: "蛇虫",
    source: "东山经",
    morphology: "像黄蛇，鱼翼。",
    effect: "见则其邑大旱",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：像黄蛇，鱼翼。"
  },
  {
    code: "BEAST-SHJ-CANON-204",
    nameParts: ["神", { codepoint: "U+29CC1" }],
    reading: "待校字",
    category: "特殊归类",
    source: "西山经",
    morphology: "人面兽身，一足一手。",
    effect: "无明确记录",
    image: "",
    description:
      "该条目名称仍含 Unicode 码位占位，图片暂缓生成。已保留外貌依据：人面兽身，一足一手。"
  }
];

function formatPendingName(parts) {
  return parts.map((part) => (typeof part === "string" ? part : `[${part.codepoint}]`)).join("");
}

const atlasItems = [
  ...beasts.map((beast, index) => ({
    ...beast,
    status: "generated",
    statusLabel: "已生成",
    imageState: "PNG 位图",
    imageNote: "无文字、水印、标签",
    sortIndex: index + 1
  })),
  ...pendingBeasts.map((beast, index) => ({
    ...beast,
    id: beast.code,
    name: formatPendingName(beast.nameParts),
    pinyin: beast.reading,
    status: "pending",
    statusLabel: "待校字",
    imageState: "待生成",
    imageNote: "名称校定后生成",
    sortIndex: beasts.length + index + 1
  }))
];

const cardRoot = document.querySelector("#beastCards");
const detailPanel = document.querySelector("#detailPanel");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const statusFilter = document.querySelector("#statusFilter");
const resultCount = document.querySelector("#resultCount");
const statGenerated = document.querySelector("#statGenerated");
const statPending = document.querySelector("#statPending");
const statShown = document.querySelector("#statShown");
const shownMeta = document.querySelector("#shownMeta");
const randomButton = document.querySelector("#randomButton");
const clearButton = document.querySelector("#clearButton");
const toast = document.querySelector("#toast");

const escapeMap = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;"
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => escapeMap[character]);
}

function readHashId() {
  try {
    return decodeURIComponent(window.location.hash.replace(/^#/, ""));
  } catch {
    return "";
  }
}

const initialHashId = readHashId();
let selectedId = atlasItems.some((beast) => beast.id === initialHashId) ? initialHashId : atlasItems[0].id;

function updateHash(id) {
  if (!id || !window.history?.replaceState) {
    return;
  }

  const baseUrl = window.location.href.split("#")[0];
  window.history.replaceState(null, "", `${baseUrl}#${encodeURIComponent(id)}`);
}

function selectBeast(id, shouldUpdateHash = true) {
  selectedId = id;

  if (shouldUpdateHash) {
    updateHash(id);
  }
}

function matchesQuery(beast, query, category, status) {
  const text = [beast.name, beast.pinyin, beast.id, beast.category, beast.source, beast.morphology, beast.effect, beast.description]
    .join(" ")
    .toLowerCase();
  const categoryMatched = category === "all" || beast.category === category;
  const statusMatched = status === "all" || beast.status === status;
  return categoryMatched && statusMatched && text.includes(query.trim().toLowerCase());
}

function filteredBeasts() {
  return atlasItems.filter((beast) => matchesQuery(beast, searchInput.value, categoryFilter.value, statusFilter.value));
}

function updateStats(list) {
  const generatedCount = atlasItems.filter((beast) => beast.status === "generated").length;
  const pendingCount = atlasItems.filter((beast) => beast.status === "pending").length;
  statGenerated.textContent = String(generatedCount);
  statPending.textContent = String(pendingCount);
  statShown.textContent = String(list.length);
  shownMeta.textContent =
    searchInput.value || categoryFilter.value !== "all" || statusFilter.value !== "all" ? "筛选结果" : "全部条目";
}

function renderThumb(beast) {
  if (beast.status === "generated" && beast.image) {
    return `
      <span class="thumb">
        <img src="${escapeHtml(beast.image)}" alt="${escapeHtml(beast.name)}异兽图" loading="lazy" decoding="async">
      </span>
    `;
  }

  return `
    <span class="thumb thumb-placeholder" aria-label="${escapeHtml(beast.name)}图片待生成">
      <span class="seal-mark">待校</span>
    </span>
  `;
}

function renderEmptyState(message) {
  cardRoot.innerHTML = "";
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button class="tool-button" type="button">清除筛选</button>
  `;
  empty.querySelector("button").addEventListener("click", clearFilters);
  cardRoot.append(empty);
}

function renderImageStage(beast) {
  if (beast.status === "generated" && beast.image) {
    return `
      <figure class="image-stage">
        <img src="${escapeHtml(beast.image)}" alt="${escapeHtml(beast.name)}完整异兽图" loading="eager" decoding="async">
      </figure>
    `;
  }

  return `
    <figure class="image-stage is-placeholder">
      <div class="pending-plate">
        <p class="pending-kicker">${escapeHtml(beast.statusLabel)}</p>
        <h3>${escapeHtml(beast.id)}</h3>
        <p>${escapeHtml(beast.morphology)}</p>
      </div>
    </figure>
  `;
}

function showToast(message) {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function copyCurrentLink() {
  const link = window.location.href;

  if (!navigator.clipboard?.writeText) {
    showToast("当前浏览器未开放复制权限");
    return;
  }

  navigator.clipboard
    .writeText(link)
    .then(() => showToast("已复制当前条目链接"))
    .catch(() => showToast("当前浏览器未开放复制权限"));
}

function clearFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  statusFilter.value = "all";
  selectBeast(atlasItems[0].id);
  renderCards();
  searchInput.focus();
}

function renderCards() {
  const list = filteredBeasts();
  updateStats(list);
  resultCount.textContent = String(list.length);

  if (!list.some((beast) => beast.id === selectedId) && list[0]) {
    selectBeast(list[0].id);
  }

  cardRoot.innerHTML = "";

  if (list.length === 0) {
    renderEmptyState("未找到匹配的异兽");
    renderDetail(null);
    return;
  }

  list.forEach((beast) => {
    const button = document.createElement("button");
    button.className = `beast-card${beast.id === selectedId ? " is-active" : ""}${beast.status === "pending" ? " is-pending" : ""}`;
    button.type = "button";
    button.setAttribute("aria-pressed", beast.id === selectedId ? "true" : "false");
    button.setAttribute("aria-label", `${beast.name}，${beast.statusLabel}`);
    button.innerHTML = `
      ${renderThumb(beast)}
      <span class="card-copy">
        <span class="card-title">
          <h2>${escapeHtml(beast.name)}</h2>
          <span class="status-pill${beast.status === "pending" ? " is-pending" : ""}">${escapeHtml(beast.statusLabel)}</span>
        </span>
        <p class="pinyin">${escapeHtml(beast.pinyin)}</p>
        <p>${escapeHtml(beast.morphology)}</p>
        <span class="meta-row">
          <span>${escapeHtml(beast.category)}</span>
          <span>${escapeHtml(beast.source)}</span>
        </span>
      </span>
    `;
    button.addEventListener("click", () => {
      selectBeast(beast.id);
      renderCards();
    });
    cardRoot.append(button);
  });

  renderDetail(atlasItems.find((beast) => beast.id === selectedId) ?? list[0]);
}

function renderDetail(beast) {
  if (!beast) {
    detailPanel.innerHTML = '<div class="empty-state">没有可展示的条目</div>';
    return;
  }

  detailPanel.innerHTML = `
    <div class="detail-grid">
      ${renderImageStage(beast)}
      <div class="detail-copy">
        <div class="detail-head">
          <h2 class="${beast.status === "pending" ? "is-code-title" : ""}">${escapeHtml(beast.name)}</h2>
          <button id="copyLinkButton" class="copy-link" type="button">复制链接</button>
        </div>
        <p class="detail-pinyin">${escapeHtml(beast.pinyin)}</p>
        <div class="detail-subtitle">
          <span>${escapeHtml(beast.id)}</span>
          <span>${escapeHtml(beast.category)}</span>
          <span>${escapeHtml(beast.source)}</span>
          <span>${escapeHtml(beast.statusLabel)}</span>
        </div>
        <section class="intro-block">
          <h3>外貌依据</h3>
          <p>${escapeHtml(beast.description)}</p>
        </section>
        <section class="intro-block">
          <h3>作用/征兆/效用</h3>
          <p>${escapeHtml(beast.effect)}</p>
        </section>
        <div class="fact-strip" aria-label="生成信息">
          <div class="fact">
            <span>图像状态</span>
            <strong>${escapeHtml(beast.imageState)}</strong>
          </div>
          <div class="fact">
            <span>画面文字</span>
            <strong>${escapeHtml(beast.imageNote)}</strong>
          </div>
          <div class="fact">
            <span>馆藏序号</span>
            <strong>${String(beast.sortIndex).padStart(3, "0")}</strong>
          </div>
        </div>
      </div>
    </div>
  `;

  detailPanel.querySelector("#copyLinkButton")?.addEventListener("click", copyCurrentLink);
}

searchInput.addEventListener("input", renderCards);
categoryFilter.addEventListener("change", renderCards);
statusFilter.addEventListener("change", renderCards);
randomButton.addEventListener("click", () => {
  const list = filteredBeasts();

  if (list.length === 0) {
    showToast("当前筛选下没有可随机的条目");
    return;
  }

  const next = list[Math.floor(Math.random() * list.length)];
  selectBeast(next.id);
  renderCards();
});
clearButton.addEventListener("click", clearFilters);
window.addEventListener("hashchange", () => {
  const hashId = readHashId();

  if (atlasItems.some((beast) => beast.id === hashId)) {
    selectedId = hashId;
    renderCards();
  }
});

renderCards();
