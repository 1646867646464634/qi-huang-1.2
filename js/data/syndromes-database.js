// ===== 岐黄·辅助诊疗系统 - 辨证知识库 =====
const syndromesDatabase = [
    // === 八纲辨证 ===
    {
        id: "syn_001", name: "风寒表实证", category: "八纲辨证", pattern: "表寒实证",
        symptoms: ["恶寒重", "发热轻", "无汗", "头痛", "身痛", "鼻塞", "流清涕", "咳嗽", "痰白清稀", "口不渴"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔薄白而润" },
        pulseCondition: "脉浮紧",
        etiology: "外感风寒之邪，侵袭肌表，卫阳被郁，营阴郁滞",
        pathogenesis: "风寒束表，卫阳被郁，营阴郁滞，肺气失宣",
        treatmentPrinciple: "辛温解表，宣肺散寒",
        treatmentMethod: "发汗解表，宣肺散寒",
        recommendedFormulas: [
            { id: "formula_001", name: "麻黄汤", matchScore: 95 },
            { id: "formula_002", name: "桂枝汤", matchScore: 85 },
            { id: "formula_004", name: "九味羌活汤", matchScore: 80 }
        ],
        relatedConstitutions: ["平和质"]
    },
    {
        id: "syn_002", name: "风热表证", category: "八纲辨证", pattern: "表热证",
        symptoms: ["发热重", "恶寒轻", "有汗", "头痛", "咽痛", "口渴", "咳嗽", "痰黄黏稠", "鼻塞", "流浊涕"],
        tongueAppearance: { tongueBody: "边尖红", tongueCoating: "苔薄白而干或薄黄" },
        pulseCondition: "脉浮数",
        etiology: "外感风热之邪，侵袭肺卫",
        pathogenesis: "风热袭表，卫气被郁，肺失清肃",
        treatmentPrinciple: "辛凉解表，清热解毒",
        treatmentMethod: "辛凉透表，清热解毒",
        recommendedFormulas: [
            { id: "formula_005", name: "银翘散", matchScore: 95 },
            { id: "formula_006", name: "桑菊饮", matchScore: 85 }
        ],
        relatedConstitutions: ["平和质"]
    },
    {
        id: "syn_003", name: "实热证", category: "八纲辨证", pattern: "里实热证",
        symptoms: ["高热", "烦躁", "口渴喜冷饮", "面红目赤", "大便秘结", "小便黄赤", "舌红苔黄"],
        tongueAppearance: { tongueBody: "红或绛红", tongueCoating: "苔黄燥或灰黑起刺" },
        pulseCondition: "脉洪数或滑数",
        etiology: "外邪入里化热，或脏腑功能失调，阳热亢盛",
        pathogenesis: "热邪炽盛，充斥内外，耗伤津液",
        treatmentPrinciple: "清热泻火，凉血解毒",
        treatmentMethod: "清气分热，或清营凉血",
        recommendedFormulas: [
            { id: "formula_017", name: "白虎汤", matchScore: 95 },
            { id: "formula_021", name: "黄连解毒汤", matchScore: 85 }
        ],
        relatedConstitutions: ["湿热质"]
    },
    {
        id: "syn_004", name: "虚寒证", category: "八纲辨证", pattern: "里虚寒证",
        symptoms: ["畏寒怕冷", "四肢不温", "面色苍白", "神疲乏力", "小便清长", "大便溏薄", "口淡不渴"],
        tongueAppearance: { tongueBody: "淡胖或有齿痕", tongueCoating: "苔白滑" },
        pulseCondition: "脉沉迟无力",
        etiology: "先天禀赋不足，或久病耗伤阳气",
        pathogenesis: "阳气虚衰，温煦失职，气化无力",
        treatmentPrinciple: "温阳散寒，补火助阳",
        treatmentMethod: "温补阳气，散寒通脉",
        recommendedFormulas: [
            { id: "formula_025", name: "理中丸", matchScore: 85 },
            { id: "formula_027", name: "四逆汤", matchScore: 80 }
        ],
        relatedConstitutions: ["阳虚质"]
    },
    
    // === 脏腑辨证 - 心 ===
    {
        id: "syn_010", name: "心血虚证", category: "脏腑辨证", organ: "心", pattern: "血虚证",
        symptoms: ["心悸", "失眠", "多梦", "健忘", "头晕", "面色淡白或萎黄", "唇舌色淡"],
        tongueAppearance: { tongueBody: "淡白", tongueCoating: "苔薄白" },
        pulseCondition: "脉细弱",
        etiology: "失血过多，或脾胃虚弱，生化不足，或思虑过度暗耗心血",
        pathogenesis: "心血不足，心神失养",
        treatmentPrinciple: "养血安神",
        treatmentMethod: "补血养心，安神定志",
        recommendedFormulas: [
            { id: "formula_078", name: "归脾汤", matchScore: 90 },
            { id: "formula_041", name: "酸枣仁汤", matchScore: 80 }
        ],
        relatedConstitutions: ["气虚质", "阴虚质"]
    },
    {
        id: "syn_011", name: "心阴虚证", category: "脏腑辨证", organ: "心", pattern: "阴虚证",
        symptoms: ["心悸", "心烦", "失眠", "多梦", "五心烦热", "潮热盗汗", "口燥咽干", "舌红少津"],
        tongueAppearance: { tongueBody: "红少津", tongueCoating: "少苔或无苔" },
        pulseCondition: "脉细数",
        etiology: "思虑过度，耗伤阴血，或热病后期，阴液亏虚",
        pathogenesis: "心阴不足，虚热内扰，心神不宁",
        treatmentPrinciple: "滋阴养血，宁心安神",
        treatmentMethod: "滋阴降火，养心安神",
        recommendedFormulas: [
            { id: "formula_042", name: "天王补心丹", matchScore: 95 },
            { id: "formula_040", name: "朱砂安神丸", matchScore: 75 }
        ],
        relatedConstitutions: ["阴虚质"]
    },
    
    // === 脏腑辨证 - 肝 ===
    {
        id: "syn_020", name: "肝气郁结证", category: "脏腑辨证", organ: "肝", pattern: "气滞证",
        symptoms: ["胸胁胀痛", "情绪抑郁", "善太息", "乳房胀痛", "月经不调", "嗳气", "脘腹胀满"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔薄白" },
        pulseCondition: "脉弦",
        etiology: "情志不遂，郁怒伤肝，或突然精神刺激",
        pathogenesis: "肝失疏泄，气机郁滞",
        treatmentPrinciple: "疏肝解郁，理气止痛",
        treatmentMethod: "疏肝理气，解郁散结",
        recommendedFormulas: [
            { id: "formula_102", name: "柴胡疏肝散", matchScore: 95 },
            { id: "formula_014", name: "逍遥散", matchScore: 90 },
            { id: "formula_046", name: "越鞠丸", matchScore: 80 }
        ],
        relatedConstitutions: ["气郁质"]
    },
    {
        id: "syn_021", name: "肝火上炎证", category: "脏腑辨证", organ: "肝", pattern: "实热证",
        symptoms: ["头痛眩晕", "面红目赤", "口苦咽干", "急躁易怒", "耳鸣耳聋", "胁肋灼痛", "失眠多梦", "小便黄赤", "大便秘结"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄" },
        pulseCondition: "脉弦数",
        etiology: "情志不遂，肝气郁结，久郁化火；或过食辛辣温热之品",
        pathogenesis: "肝火炽盛，气火上逆",
        treatmentPrinciple: "清肝泻火",
        treatmentMethod: "清泻肝火，降逆止痛",
        recommendedFormulas: [
            { id: "formula_023", name: "龙胆泻肝汤", matchScore: 95 },
            { id: "formula_103", name: "左金丸", matchScore: 75 }
        ],
        relatedConstitutions: ["湿热质", "气郁质"]
    },
    {
        id: "syn_022", name: "肝阳上亢证", category: "脏腑辨证", organ: "肝", pattern: "上实下虚证",
        symptoms: ["眩晕耳鸣", "头目胀痛", "面红目赤", "急躁易怒", "失眠多梦", "腰膝酸软", "头重脚轻"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄或少苔" },
        pulseCondition: "脉弦有力或弦细数",
        etiology: "肝阴不足，阴不制阳，肝阳亢逆于上",
        pathogenesis: "肝肾阴虚，阴不制阳，肝阳上亢",
        treatmentPrinciple: "平肝潜阳，滋阴降火",
        treatmentMethod: "平肝潜阳，滋养肝肾",
        recommendedFormulas: [
            { id: "formula_085", name: "天麻钩藤饮", matchScore: 95 },
            { id: "formula_058", name: "镇肝熄风汤", matchScore: 85 }
        ],
        relatedConstitutions: ["阴虚质", "气郁质"]
    },
    {
        id: "syn_023", name: "肝血虚证", category: "脏腑辨证", organ: "肝", pattern: "血虚证",
        symptoms: ["头晕目眩", "面色无华", "爪甲不荣", "视物模糊", "肢体麻木", "筋脉拘急", "月经量少色淡", "失眠多梦"],
        tongueAppearance: { tongueBody: "淡白", tongueCoating: "苔薄白" },
        pulseCondition: "脉弦细",
        etiology: "脾肾亏虚，生化不足；或失血过多；或久病耗伤肝血",
        pathogenesis: "肝血不足，筋脉失养，头目失荣",
        treatmentPrinciple: "补血养肝",
        treatmentMethod: "养血柔肝，舒筋明目",
        recommendedFormulas: [
            { id: "formula_031", name: "四物汤", matchScore: 95 },
            { id: "formula_032", name: "当归补血汤", matchScore: 80 }
        ],
        relatedConstitutions: ["血瘀质", "阴虚质"]
    },
    {
        id: "syn_024", name: "肝胆湿热证", category: "脏腑辨证", organ: "肝胆", pattern: "湿热证",
        symptoms: ["胁肋胀痛", "口苦", "纳呆", "恶心呕吐", "小便黄赤", "或身目发黄", "带下黄臭", "阴囊湿疹"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄腻" },
        pulseCondition: "脉弦滑数",
        etiology: "湿热之邪侵袭肝胆，或嗜食肥甘厚味，湿热内生",
        pathogenesis: "湿热蕴结肝胆，疏泄失常",
        treatmentPrinciple: "清热利湿，疏肝利胆",
        treatmentMethod: "清利肝胆湿热",
        recommendedFormulas: [
            { id: "formula_023", name: "龙胆泻肝汤", matchScore: 95 },
            { id: "formula_063", name: "茵陈蒿汤", matchScore: 85 }
        ],
        relatedConstitutions: ["湿热质"]
    },
    
    // === 脏腑辨证 - 脾 ===
    {
        id: "syn_030", name: "脾气虚证", category: "脏腑辨证", organ: "脾", pattern: "气虚证",
        symptoms: ["食欲不振", "腹胀", "食后胀甚", "大便溏薄", "肢体倦怠", "神疲乏力", "少气懒言", "形体消瘦", "面色萎黄", "浮肿"],
        tongueAppearance: { tongueBody: "淡胖或有齿痕", tongueCoating: "苔薄白" },
        pulseCondition: "脉缓弱",
        etiology: "饮食不节，劳倦过度，思虑伤脾，久病耗伤脾气",
        pathogenesis: "脾胃气虚，运化无权，升降失常，气血生化不足",
        treatmentPrinciple: "健脾益气",
        treatmentMethod: "益气健脾，助运化湿",
        recommendedFormulas: [
            { id: "formula_029", name: "四君子汤", matchScore: 95 },
            { id: "formula_030", name: "补中益气汤", matchScore: 85 },
            { id: "formula_077", name: "参苓白术散", matchScore: 85 }
        ],
        relatedConstitutions: ["气虚质"]
    },
    {
        id: "syn_031", name: "脾阳虚证", category: "脏腑辨证", organ: "脾", pattern: "阳虚证",
        symptoms: ["腹胀纳少", "腹痛喜温喜按", "大便溏薄清稀", "四肢不温", "肢体困重", "或肢体浮肿", "小便不利", "带下清稀量多"],
        tongueAppearance: { tongueBody: "淡胖有齿痕", tongueCoating: "苔白滑" },
        pulseCondition: "脉沉迟无力",
        etiology: "脾气虚进一步发展，或过食生冷，或肾阳虚不能温煦脾阳",
        pathogenesis: "脾阳虚衰，温煦失职，运化无权，水湿内停",
        treatmentPrinciple: "温中健脾",
        treatmentMethod: "温补脾阳，散寒除湿",
        recommendedFormulas: [
            { id: "formula_025", name: "理中丸", matchScore: 95 },
            { id: "formula_026", name: "小建中汤", matchScore: 80 }
        ],
        relatedConstitutions: ["阳虚质"]
    },
    {
        id: "syn_032", name: "寒湿困脾证", category: "脏腑辨证", organ: "脾", pattern: "寒湿证",
        symptoms: ["脘腹痞闷", "腹痛便溏", "口腻纳呆", "泛恶欲吐", "头身困重", "面色晦黄", "肢体浮肿", "小便短少"],
        tongueAppearance: { tongueBody: "淡胖", tongueCoating: "苔白腻" },
        pulseCondition: "脉濡缓",
        etiology: "外感寒湿，或过食生冷，寒湿内停，损伤脾阳",
        pathogenesis: "寒湿内盛，困阻脾阳，运化失职",
        treatmentPrinciple: "温中散寒，燥湿健脾",
        treatmentMethod: "温化寒湿，健脾和胃",
        recommendedFormulas: [
            { id: "formula_090", name: "平胃散", matchScore: 90 },
            { id: "formula_062", name: "藿香正气散", matchScore: 85 }
        ],
        relatedConstitutions: ["痰湿质", "阳虚质"]
    },
    {
        id: "syn_033", name: "脾胃湿热证", category: "脏腑辨证", organ: "脾胃", pattern: "湿热证",
        symptoms: ["脘腹痞满", "纳呆呕恶", "口黏而甜", "肢体困重", "大便溏泄不爽", "小便黄赤", "身热不扬", "汗出不解"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄腻" },
        pulseCondition: "脉濡数或滑数",
        etiology: "外感湿热，或过食肥甘厚味，湿热内生",
        pathogenesis: "湿热蕴结脾胃，气机阻滞，升降失常",
        treatmentPrinciple: "清热化湿，理气和胃",
        treatmentMethod: "清热利湿，健脾和胃",
        recommendedFormulas: [
            { id: "formula_091", name: "三仁汤", matchScore: 85 },
            { id: "formula_062", name: "藿香正气散", matchScore: 75 }
        ],
        relatedConstitutions: ["湿热质"]
    },
    
    // === 脏腑辨证 - 肺 ===
    {
        id: "syn_040", name: "肺气虚证", category: "脏腑辨证", organ: "肺", pattern: "气虚证",
        symptoms: ["咳嗽无力", "气短而喘", "痰液清稀", "声低懒言", "神疲乏力", "自汗畏风", "面色淡白", "易感冒"],
        tongueAppearance: { tongueBody: "淡", tongueCoating: "苔薄白" },
        pulseCondition: "脉虚弱",
        etiology: "久咳伤肺，或脾虚土不生金，或先天禀赋不足",
        pathogenesis: "肺气虚弱，宣降失职，卫外不固",
        treatmentPrinciple: "补益肺气",
        treatmentMethod: "补肺益气，固表止汗",
        recommendedFormulas: [
            { id: "formula_037", name: "玉屏风散", matchScore: 90 },
            { id: "formula_030", name: "补中益气汤", matchScore: 80 }
        ],
        relatedConstitutions: ["气虚质"]
    },
    {
        id: "syn_041", name: "肺阴虚证", category: "脏腑辨证", organ: "肺", pattern: "阴虚证",
        symptoms: ["干咳无痰", "或痰少而黏", "口燥咽干", "声音嘶哑", "形体消瘦", "五心烦热", "潮热盗汗", "颧红"],
        tongueAppearance: { tongueBody: "红少津", tongueCoating: "少苔或无苔" },
        pulseCondition: "脉细数",
        etiology: "燥热伤肺，或痨虫袭肺，或汗下伤阴",
        pathogenesis: "肺阴不足，虚热内生，肺失滋润",
        treatmentPrinciple: "滋阴润肺",
        treatmentMethod: "养阴清肺，润燥止咳",
        recommendedFormulas: [
            { id: "formula_089", name: "百合固金汤", matchScore: 95 },
            { id: "formula_087", name: "麦门冬汤", matchScore: 85 }
        ],
        relatedConstitutions: ["阴虚质"]
    },
    {
        id: "syn_042", name: "风寒犯肺证", category: "脏腑辨证", organ: "肺", pattern: "风寒证",
        symptoms: ["咳嗽声重", "痰白清稀", "鼻塞流清涕", "恶寒发热", "无汗", "头痛身痛", "咽痒"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔薄白" },
        pulseCondition: "脉浮紧",
        etiology: "外感风寒，侵袭肺卫",
        pathogenesis: "风寒束肺，肺气失宣",
        treatmentPrinciple: "疏风散寒，宣肺止咳",
        treatmentMethod: "辛温解表，宣肺止咳化痰",
        recommendedFormulas: [
            { id: "formula_003", name: "小青龙汤", matchScore: 85 },
            { id: "formula_101", name: "止嗽散", matchScore: 90 }
        ],
        relatedConstitutions: ["平和质"]
    },
    {
        id: "syn_043", name: "痰热壅肺证", category: "脏腑辨证", organ: "肺", pattern: "痰热证",
        symptoms: ["咳嗽", "痰黄稠", "或脓血腥臭", "胸痛", "气喘", "发热口渴", "烦躁不安", "小便黄赤", "大便干结"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄腻" },
        pulseCondition: "脉滑数",
        etiology: "外感风热，或风寒入里化热，炼液为痰",
        pathogenesis: "痰热壅肺，肺失清肃",
        treatmentPrinciple: "清热化痰，宣肺平喘",
        treatmentMethod: "清肺化痰，降气平喘",
        recommendedFormulas: [
            { id: "formula_007", name: "麻黄杏仁甘草石膏汤", matchScore: 90 },
            { id: "formula_098", name: "清气化痰丸", matchScore: 85 }
        ],
        relatedConstitutions: ["湿热质"]
    },
    
    // === 脏腑辨证 - 肾 ===
    {
        id: "syn_050", name: "肾阴虚证", category: "脏腑辨证", organ: "肾", pattern: "阴虚证",
        symptoms: ["腰膝酸软", "眩晕耳鸣", "失眠多梦", "五心烦热", "潮热盗汗", "咽干颧红", "男子遗精", "女子经少经闭"],
        tongueAppearance: { tongueBody: "红少津", tongueCoating: "少苔" },
        pulseCondition: "脉细数",
        etiology: "久病伤肾，或先天不足，或房劳过度，或过服温燥之品",
        pathogenesis: "肾阴不足，虚火内生，髓海失养",
        treatmentPrinciple: "滋补肾阴",
        treatmentMethod: "滋阴补肾，降火潜阳",
        recommendedFormulas: [
            { id: "formula_034", name: "六味地黄丸", matchScore: 95 },
            { id: "formula_104", name: "左归丸", matchScore: 90 }
        ],
        relatedConstitutions: ["阴虚质"]
    },
    {
        id: "syn_051", name: "肾阳虚证", category: "脏腑辨证", organ: "肾", pattern: "阳虚证",
        symptoms: ["腰膝酸冷", "畏寒肢冷", "下肢尤甚", "面色苍白或黧黑", "神疲乏力", "性欲减退", "男子阳痿", "女子宫寒不孕", "小便清长", "夜尿频多"],
        tongueAppearance: { tongueBody: "淡胖有齿痕", tongueCoating: "苔白滑" },
        pulseCondition: "脉沉迟无力，尺部尤甚",
        etiology: "先天不足，或年老体衰，或久病耗伤肾阳",
        pathogenesis: "肾阳虚衰，温煦失职，气化无权",
        treatmentPrinciple: "温补肾阳",
        treatmentMethod: "温肾助阳，填精补髓",
        recommendedFormulas: [
            { id: "formula_035", name: "肾气丸（即金匮肾气丸）", matchScore: 95 },
            { id: "formula_105", name: "右归丸", matchScore: 90 }
        ],
        relatedConstitutions: ["阳虚质"]
    },
    {
        id: "syn_052", name: "肾精不足证", category: "脏腑辨证", organ: "肾", pattern: "精亏证",
        symptoms: ["小儿发育迟缓", "成人早衰", "腰膝酸软", "发脱齿摇", "耳鸣耳聋", "健忘恍惚", "动作迟缓", "足痿无力"],
        tongueAppearance: { tongueBody: "瘦薄", tongueCoating: "苔少" },
        pulseCondition: "脉细弱",
        etiology: "先天不足，或后天失养，或久病耗伤肾精",
        pathogenesis: "肾精亏虚，髓海不足，生长发育迟缓",
        treatmentPrinciple: "补肾填精",
        treatmentMethod: "益精填髓，强壮筋骨",
        recommendedFormulas: [
            { id: "formula_104", name: "左归丸", matchScore: 85 },
            { id: "formula_105", name: "右归丸", matchScore: 80 }
        ],
        relatedConstitutions: ["特禀质"]
    },
    {
        id: "syn_053", name: "肾气不固证", category: "脏腑辨证", organ: "肾", pattern: "气虚不固",
        symptoms: ["腰膝酸软", "神疲乏力", "小便频数而清", "夜尿频多", "尿后余沥不尽", "遗尿", "男子滑精早泄", "女子带下清稀", "胎动易滑"],
        tongueAppearance: { tongueBody: "淡", tongueCoating: "苔白" },
        pulseCondition: "脉沉弱",
        etiology: "年老体弱，或久病耗伤肾气",
        pathogenesis: "肾气亏虚，固摄无权",
        treatmentPrinciple: "补肾固摄",
        treatmentMethod: "补益肾气，固精缩尿",
        recommendedFormulas: [
            { id: "formula_035", name: "肾气丸（即金匮肾气丸）", matchScore: 80 },
            { id: "formula_039", name: "金锁固精丸", matchScore: 85 }
        ],
        relatedConstitutions: ["气虚质", "阳虚质"]
    },
    
    // === 脏腑辨证 - 胃 ===
    {
        id: "syn_060", name: "胃阴虚证", category: "脏腑辨证", organ: "胃", pattern: "阴虚证",
        symptoms: ["胃脘嘈杂", "饥不欲食", "口燥咽干", "大便干结", "脘痞不舒", "干呕呃逆", "舌红少津"],
        tongueAppearance: { tongueBody: "红少津", tongueCoating: "少苔或无苔" },
        pulseCondition: "脉细数",
        etiology: "热病伤阴，或过食辛辣，或情志化火伤胃阴",
        pathogenesis: "胃阴不足，胃失濡养",
        treatmentPrinciple: "养阴益胃",
        treatmentMethod: "滋阴养胃，和中降逆",
        recommendedFormulas: [
            { id: "formula_061", name: "增液汤", matchScore: 80 },
            { id: "formula_073", name: "玉女煎", matchScore: 75 }
        ],
        relatedConstitutions: ["阴虚质"]
    },
    {
        id: "syn_061", name: "胃热炽盛证", category: "脏腑辨证", organ: "胃", pattern: "实热证",
        symptoms: ["胃脘灼痛", "渴喜冷饮", "消谷善饥", "口臭", "牙龈肿痛", "大便秘结", "小便短赤"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄" },
        pulseCondition: "脉滑数",
        etiology: "过食辛辣温热之品，或情志化火犯胃",
        pathogenesis: "胃热炽盛，灼伤胃络",
        treatmentPrinciple: "清胃泻火",
        treatmentMethod: "清胃凉血，泻火止痛",
        recommendedFormulas: [
            { id: "formula_072", name: "清胃散", matchScore: 95 },
            { id: "formula_073", name: "玉女煎", matchScore: 85 }
        ],
        relatedConstitutions: ["湿热质"]
    },
    {
        id: "syn_062", name: "食滞胃脘证", category: "脏腑辨证", organ: "胃", pattern: "食积证",
        symptoms: ["脘腹胀满疼痛", "嗳腐吞酸", "厌食呕恶", "大便不爽", "矢气酸臭"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔厚腻" },
        pulseCondition: "脉滑",
        etiology: "饮食不节，暴饮暴食，损伤脾胃",
        pathogenesis: "食积停滞，胃失和降",
        treatmentPrinciple: "消食导滞，和胃降逆",
        treatmentMethod: "消食化积，理气和胃",
        recommendedFormulas: [
            { id: "formula_067", name: "保和丸", matchScore: 95 },
            { id: "formula_100", name: "枳实导滞丸", matchScore: 85 }
        ],
        relatedConstitutions: ["痰湿质"]
    },
    
    // === 气血津液辨证 ===
    {
        id: "syn_070", name: "气虚证", category: "气血津液辨证", pattern: "气虚",
        symptoms: ["少气懒言", "神疲乏力", "头晕目眩", "自汗", "活动时诸症加剧", "面色淡白", "舌淡苔白"],
        tongueAppearance: { tongueBody: "淡", tongueCoating: "苔薄白" },
        pulseCondition: "脉虚无力",
        etiology: "先天不足，或后天失养，或劳倦过度，或久病耗气",
        pathogenesis: "元气不足，脏腑功能减退",
        treatmentPrinciple: "补气益气",
        treatmentMethod: "培补元气，益气健脾",
        recommendedFormulas: [
            { id: "formula_029", name: "四君子汤", matchScore: 90 },
            { id: "formula_030", name: "补中益气汤", matchScore: 85 }
        ],
        relatedConstitutions: ["气虚质"]
    },
    {
        id: "syn_071", name: "血虚证", category: "气血津液辨证", pattern: "血虚",
        symptoms: ["面色淡白或萎黄", "头晕眼花", "心悸失眠", "手足发麻", "妇女月经量少色淡", "唇舌爪甲色淡"],
        tongueAppearance: { tongueBody: "淡白", tongueCoating: "苔薄白" },
        pulseCondition: "脉细无力",
        etiology: "失血过多，或脾胃虚弱生化不足，或久病耗伤阴血",
        pathogenesis: "血液亏虚，脏腑组织失于濡养",
        treatmentPrinciple: "养血补血",
        treatmentMethod: "补血养血，调经止痛",
        recommendedFormulas: [
            { id: "formula_031", name: "四物汤", matchScore: 95 },
            { id: "formula_033", name: "八珍汤", matchScore: 85 }
        ],
        relatedConstitutions: ["气虚质", "阴虚质"]
    },
    {
        id: "syn_072", name: "气滞血瘀证", category: "气血津液辨证", pattern: "气滞血瘀",
        symptoms: ["胸胁胀闷疼痛", "刺痛拒按", "痛处固定不移", "面色晦暗", "肌肤甲错", "舌质紫暗或有瘀斑"],
        tongueAppearance: { tongueBody: "暗紫或有瘀斑瘀点", tongueCoating: "苔薄" },
        pulseCondition: "脉涩或弦涩",
        etiology: "情志不遂，气机郁滞，日久致瘀；或外伤致瘀，影响气机运行",
        pathogenesis: "气滞导致血瘀，瘀血又加重气滞，相互影响",
        treatmentPrinciple: "理气活血，化瘀止痛",
        treatmentMethod: "行气活血，通络止痛",
        recommendedFormulas: [
            { id: "formula_050", name: "血府逐瘀汤", matchScore: 95 },
            { id: "formula_051", name: "补阳还五汤", matchScore: 80 }
        ],
        relatedConstitutions: ["血瘀质", "气郁质"]
    },
    {
        id: "syn_073", name: "气血两虚证", category: "气血津液辨证", pattern: "气血双亏",
        symptoms: ["面色淡白或萎黄", "少气懒言", "神疲乏力", "头晕目眩", "心悸失眠", "唇舌爪甲色淡", "形体消瘦"],
        tongueAppearance: { tongueBody: "淡白嫩", tongueCoating: "苔薄白" },
        pulseCondition: "脉细弱",
        etiology: "久病耗伤气血，或脾胃虚弱生化不足，或失血过多兼气虚",
        pathogenesis: "气虚与血虚并存，脏腑组织失于濡养温煦",
        treatmentPrinciple: "气血双补",
        treatmentMethod: "益气养血，健脾和胃",
        recommendedFormulas: [
            { id: "formula_033", name: "八珍汤", matchScore: 95 },
            { id: "formula_029", name: "四君子汤", matchScore: 75 },
            { id: "formula_031", name: "四物汤", matchScore: 75 }
        ],
        relatedConstitutions: ["气虚质"]
    },
    {
        id: "syn_074", name: "痰湿内阻证", category: "气血津液辨证", pattern: "痰湿证",
        symptoms: ["咳嗽痰多", "胸闷", "恶心呕吐", "头晕目眩", "肢体困重", "形体肥胖", "口中黏腻"],
        tongueAppearance: { tongueBody: "淡胖", tongueCoating: "苔白腻" },
        pulseCondition: "脉滑或濡缓",
        etiology: "脾虚运化失职，水湿内停，聚湿生痰",
        pathogenesis: "痰湿内盛，阻滞气机，蒙蔽清阳",
        treatmentPrinciple: "燥湿化痰，理气和中",
        treatmentMethod: "健脾燥湿，化痰降逆",
        recommendedFormulas: [
            { id: "formula_066", name: "二陈汤", matchScore: 95 },
            { id: "formula_097", name: "温胆汤", matchScore: 85 },
            { id: "formula_099", name: "半夏白术天麻汤", matchScore: 80 }
        ],
        relatedConstitutions: ["痰湿质"]
    },
    {
        id: "syn_075", name: "津液亏虚证", category: "气血津液辨证", pattern: "津亏证",
        symptoms: ["口燥咽干", "唇焦舌燥", "皮肤干枯", "小便短少", "大便干结", "口渴欲饮"],
        tongueAppearance: { tongueBody: "红干瘦", tongueCoating: "少津或干燥无苔" },
        pulseCondition: "脉细数",
        etiology: "汗吐下太过，或热病伤津，或久病耗伤津液",
        pathogenesis: "津液亏虚，脏腑组织失于濡润",
        treatmentPrinciple: "生津润燥",
        treatmentMethod: "滋阴增液，润燥生津",
        recommendedFormulas: [
            { id: "formula_061", name: "增液汤", matchScore: 90 },
            { id: "formula_087", name: "麦门冬汤", matchScore: 80 }
        ],
        relatedConstitutions: ["阴虚质"]
    },
    
    // === 六经辨证 ===
    {
        id: "syn_080", name: "太阳中风证", category: "六经辨证", pattern: "表虚证",
        symptoms: ["发热", "恶风", "汗出", "头痛", "鼻鸣", "干呕", "脉浮缓"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔薄白" },
        pulseCondition: "脉浮缓",
        etiology: "外感风邪，营卫不和",
        pathogenesis: "风邪袭表，卫外不固，营阴外泄",
        treatmentPrinciple: "解肌祛风，调和营卫",
        treatmentMethod: "解肌发表，调和营卫",
        recommendedFormulas: [
            { id: "formula_002", name: "桂枝汤", matchScore: 95 }
        ],
        relatedConstitutions: ["平和质"]
    },
    {
        id: "syn_081", name: "少阳病证", category: "六经辨证", pattern: "半表半里证",
        symptoms: ["往来寒热", "胸胁苦满", "默默不欲饮食", "心烦喜呕", "口苦", "咽干", "目眩"],
        tongueAppearance: { tongueBody: "淡红", tongueCoating: "苔薄白或薄黄" },
        pulseCondition: "脉弦",
        etiology: "邪入少阳，枢机不利",
        pathogenesis: "邪在半表半里，正邪分争，胆火内郁",
        treatmentPrinciple: "和解少阳",
        treatmentMethod: "和解少阳，调达枢机",
        recommendedFormulas: [
            { id: "formula_012", name: "小柴胡汤", matchScore: 95 }
        ],
        relatedConstitutions: ["气郁质"]
    },
    
    // === 卫气营血辨证 ===
    {
        id: "syn_090", name: "气分热盛证", category: "卫气营血辨证", pattern: "气分证",
        symptoms: ["壮热", "烦渴", "大汗出", "面赤", "脉洪大", "舌红苔黄"],
        tongueAppearance: { tongueBody: "红", tongueCoating: "苔黄燥" },
        pulseCondition: "脉洪大有力",
        etiology: "温邪入里，或寒邪入里化热，传入气分",
        pathogenesis: "热邪炽盛于气分，正邪剧争",
        treatmentPrinciple: "清气分热",
        treatmentMethod: "辛寒清气，生津除烦",
        recommendedFormulas: [
            { id: "formula_017", name: "白虎汤", matchScore: 95 },
            { id: "formula_018", name: "竹叶石膏汤", matchScore: 80 }
        ],
        relatedConstitutions: ["平和质"]
    }
];

// 挂载到全局
if (typeof window !== 'undefined') {
    window.syndromesDatabase = syndromesDatabase;
}
// Node 导出（供校验/测试脚本使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { syndromesDatabase };
}
