// ===== 岐黄·辅助诊疗系统 - 中药影像资料（全量 160 味）=====
// 数据结构：herbId -> { originalUrl(原貌图), yinpianUrl(饮片图), note }
//
// ⚠️ 版权与来源说明：
//  1. 前 5 条（麻黄/桂枝/大黄/黄芪/当归）文件名已经 Wikimedia Commons API 实际查询验证存在，
//     但**许可证仍需人工复核**（Own work/CC BY-SA 各有要求），正式发布前请逐张打开确认。
//  2. 其余 155 味 originalUrl/yinpianUrl 为空，运行 node scripts/fetch-herb-images.js 可自动
//     按拉丁学名在 Wikimedia Commons 搜索并填充真实原貌图 URL（饮片图资源稀缺，脚本会尽力搜索，
//     找不到则留空并在 note 注明，前端自动显示"图片待补充"占位）。
//  3. 手动补充：填 originalUrl / yinpianUrl 即可，无需改动任何代码。
const herbImages = {
    "herb_001": { // 麻黄（Ephedra sinica Stapf）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Ephedra_sinica_kz01.jpg",
        yinpianUrl: "",
        note: "原貌图：柏林植物园实拍（Own work）"
    },
    "herb_002": { // 桂枝（Cinnamomum cassia Presl）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Cinnamomum_cassia_Leaf.jpg",
        yinpianUrl: "",
        note: "原貌图：桂枝叶（作者自摄）"
    },
    "herb_003": { // 紫苏叶（Perilla frutescens (L.) Britt.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：Commons 未搜到「Perilla frutescens (L.) Britt.」图片"
    },
    "herb_004": { // 生姜（Zingiber officinale Rosc.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Naturalis_Biodiversity_Center_-_L.0939338_-_Bernecker%2C_A._-_zingiber_officinale_Roscoe_-_Artwork.jpeg",
        yinpianUrl: "",
        note: "原貌图：Naturalis Biodiversity Center - L.0939338 - Bernecker, A. - zingiber officinale Roscoe - Artwork.jpeg"
    },
    "herb_005": { // 防风（Saposhnikovia divaricata (Turcz.) Schischk.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3e/%E9%98%B2%E9%A3%8E.JPG",
        yinpianUrl: "",
        note: "原貌图：防风.JPG"
    },
    "herb_006": { // 白芷（Angelica dahurica (Fisch. ex Hoffm.) Benth. et Hook.f.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：Commons 未搜到「Angelica dahurica」图片"
    },
    "herb_007": { // 荆芥（Schizonepeta tenuifolia Briq.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：Commons 未搜到「Schizonepeta tenuifolia Briq.」图片"
    },
    "herb_008": { // 薄荷（Mentha haplocalyx Briq.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Mentha_canadensis_var._piperascens_%27Aomori%27_%28Malinv._ex_Holmes%29_H.Hara_in_Enum._Spermatophytarum_Japon._1-_213_%281948%29_20260716_065510.jpg",
        yinpianUrl: "",
        note: "原貌图：Mentha canadensis var. piperascens 'Aomori' (Malinv. ex Holmes) H.Hara in Enum. Spermatophytarum Japon. 1- 213 (1948) 20260716 065510.jpg"
    },
    "herb_009": { // 牛蒡子（Arctium lappa L.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/30/Arctium_lappa_MHNT.BOT.2004.0.16.jpg",
        yinpianUrl: "",
        note: "原貌图：Arctium lappa MHNT.BOT.2004.0.16.jpg"
    },
    "herb_010": { // 菊花（Chrysanthemum morifolium Ramat.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/30/Chrysanthemum_morifolium_%282%29.JPG",
        yinpianUrl: "",
        note: "原貌图：Chrysanthemum morifolium (2).JPG"
    },
    "herb_011": { // 柴胡（Bupleurum chinense DC.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：Commons 未搜到「Bupleurum chinense DC.」图片"
    },
    "herb_012": { // 石膏（Gypsum Fibrosum）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：Commons 未搜到「Gypsum Fibrosum」图片"
    },
    "herb_013": { // 知母（Anemarrhena asphodeloides Bge.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Anemarrhena asphodeloides Bge."
    },
    "herb_014": { // 栀子（Gardenia jasminoides Ellis）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Gardenia jasminoides Ellis"
    },
    "herb_015": { // 夏枯草（Prunella vulgaris L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Prunella vulgaris L."
    },
    "herb_016": { // 黄芩（Scutellaria baicalensis Georgi）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Scutellaria baicalensis Georgi"
    },
    "herb_017": { // 黄连（Coptis chinensis Franch.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Coptis chinensis Franch."
    },
    "herb_018": { // 黄柏（Phellodendron chinense Schneid.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Phellodendron chinense Schneid."
    },
    "herb_019": { // 金银花（Lonicera japonica Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Lonicera japonica Thunb."
    },
    "herb_020": { // 连翘（Forsythia suspensa (Thunb.) Vahl）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Forsythia suspensa (Thunb.) Vahl"
    },
    "herb_021": { // 板蓝根（Isatis indigotica Fort.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Isatis indigotica Fort."
    },
    "herb_022": { // 蒲公英（Taraxacum mongolicum Hand.-Mazz.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Taraxacum mongolicum Hand.-Mazz."
    },
    "herb_023": { // 鱼腥草（Houttuynia cordata Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Houttuynia cordata Thunb."
    },
    "herb_024": { // 生地黄（Rehmannia glutinosa Libosch.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Rehmannia glutinosa Libosch."
    },
    "herb_025": { // 玄参（Scrophularia ningpoensis Hemsl.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Scrophularia ningpoensis Hemsl."
    },
    "herb_026": { // 牡丹皮（Paeonia suffruticosa Andr.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Paeonia suffruticosa Andr."
    },
    "herb_027": { // 大黄（Rheum palmatum L.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Rheum_officinale_kz01.jpg",
        yinpianUrl: "",
        note: "原貌图：药用大黄（CC BY-SA 4.0）"
    },
    "herb_028": { // 芒硝（Natrii Sulfas）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Natrii Sulfas"
    },
    "herb_029": { // 火麻仁（Cannabis sativa L. fructus）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cannabis sativa L. fructus"
    },
    "herb_030": { // 郁李仁（Prunus japonica Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Prunus japonica Thunb."
    },
    "herb_031": { // 甘遂（Euphorbia kansui T.N.Liou ex T.P.Wang）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Euphorbia kansui T.N.Liou ex T.P.Wang"
    },
    "herb_032": { // 独活（Angelica pubescens Maxim.f. biserrata Shan et Yuan）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Angelica pubescens Maxim.f. biserrata Shan et Yuan"
    },
    "herb_033": { // 威灵仙（Clematis chinensis Osbeck）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Clematis chinensis Osbeck"
    },
    "herb_034": { // 秦艽（Gentiana macrophylla Pall.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Gentiana macrophylla Pall."
    },
    "herb_035": { // 防己（Stephania tetrandra S.Moore）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Stephania tetrandra S.Moore"
    },
    "herb_036": { // 桑寄生（Taxillus chinensis (DC.) Danser）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Taxillus chinensis (DC.) Danser"
    },
    "herb_037": { // 藿香（Pogostemon cablin (Blanco) Benth.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Pogostemon cablin (Blanco) Benth."
    },
    "herb_038": { // 苍术（Atractylodes lancea (Thunb.) DC.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Atractylodes lancea (Thunb.) DC."
    },
    "herb_039": { // 厚朴（Magnolia officinalis Rehd. et Wils.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Magnolia officinalis Rehd. et Wils."
    },
    "herb_040": { // 砂仁（Amomum villosum Lour.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Amomum villosum Lour."
    },
    "herb_041": { // 茯苓（Poria cocos (Schw.) Wolf）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Poria cocos (Schw.) Wolf"
    },
    "herb_042": { // 猪苓（Polyporus umbellatus (Pers.) Fries）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Polyporus umbellatus (Pers.) Fries"
    },
    "herb_043": { // 泽泻（Alisma orientalis (Sam.) Juzep.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Alisma orientalis (Sam.) Juzep."
    },
    "herb_044": { // 车前子（Plantago asiatica L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Plantago asiatica L."
    },
    "herb_045": { // 滑石（Talcum）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Talcum"
    },
    "herb_046": { // 茵陈（Artemisia scoparia Waldst. et Kit.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Artemisia scoparia Waldst. et Kit."
    },
    "herb_047": { // 金钱草（Lysimachia christinae Hance）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Lysimachia christinae Hance"
    },
    "herb_048": { // 附子（Aconitum carmichaelii Debx.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Aconitum carmichaelii Debx."
    },
    "herb_049": { // 干姜（Zingiber officinale Rosc.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Zingiber officinale Rosc."
    },
    "herb_050": { // 肉桂（Cinnamomum cassia Presl）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cinnamomum cassia Presl"
    },
    "herb_051": { // 陈皮（Citrus reticulata Blanco）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Citrus reticulata Blanco"
    },
    "herb_052": { // 枳实（Citrus aurantium L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Citrus aurantium L."
    },
    "herb_053": { // 木香（Aucklandia lappa Decne.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Aucklandia lappa Decne."
    },
    "herb_054": { // 香附（Cyperus rotundus L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cyperus rotundus L."
    },
    "herb_055": { // 薤白（Allium macrostemon Bge.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Allium macrostemon Bge."
    },
    "herb_056": { // 山楂（Crataegus pinnatifida Bge.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Crataegus pinnatifida Bge."
    },
    "herb_057": { // 神曲（Massa Medicata Fermentata）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Massa Medicata Fermentata"
    },
    "herb_058": { // 麦芽（Hordeum vulgare L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Hordeum vulgare L."
    },
    "herb_059": { // 使君子（Quisqualis indica L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Quisqualis indica L."
    },
    "herb_060": { // 小蓟（Cirsium setosum (Willd.) MB.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cirsium setosum (Willd.) MB."
    },
    "herb_061": { // 地榆（Sanguisorba officinalis L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Sanguisorba officinalis L."
    },
    "herb_062": { // 白茅根（Imperata cylindrica Beauv. var. major (Nees) C.E.Hubb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Imperata cylindrica Beauv. var. major (Nees) C.E.Hubb."
    },
    "herb_063": { // 三七（Panax notoginseng (Burk.) F.H.Chen）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Panax notoginseng (Burk.) F.H.Chen"
    },
    "herb_064": { // 蒲黄（Typha angustifolia L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Typha angustifolia L."
    },
    "herb_065": { // 白及（Bletilla striata (Thunb.) Reichb.f.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Bletilla striata (Thunb.) Reichb.f."
    },
    "herb_066": { // 仙鹤草（Agrimonia pilosa Ledeb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Agrimonia pilosa Ledeb."
    },
    "herb_067": { // 艾叶（Artemisia argyi Levl. et Vant.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Artemisia argyi Levl. et Vant."
    },
    "herb_068": { // 川芎（Ligusticum chuanxiong Hort.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ligusticum chuanxiong Hort."
    },
    "herb_069": { // 延胡索（Corydalis yanhusuo W.T.Wang）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Corydalis yanhusuo W.T.Wang"
    },
    "herb_070": { // 郁金（Curcuma wenyujin Y.H.Chen et C.Ling）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Curcuma wenyujin Y.H.Chen et C.Ling"
    },
    "herb_071": { // 丹参（Salvia miltiorrhiza Bge.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Salvia miltiorrhiza Bge."
    },
    "herb_072": { // 红花（Carthamus tinctorius L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Carthamus tinctorius L."
    },
    "herb_073": { // 桃仁（Prunus persica (L.) Batsch）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Prunus persica (L.) Batsch"
    },
    "herb_074": { // 益母草（Leonurus japonicus Houtt.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Leonurus japonicus Houtt."
    },
    "herb_075": { // 骨碎补（Drynaria fortunei (Kunze) J.Sm.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Drynaria fortunei (Kunze) J.Sm."
    },
    "herb_076": { // 莪术（Curcuma zedoaria (Christm.) Rosc.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Curcuma zedoaria (Christm.) Rosc."
    },
    "herb_077": { // 半夏（Pinellia ternata (Thunb.) Breit.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Pinellia ternata (Thunb.) Breit."
    },
    "herb_078": { // 天南星（Arisaema erubescens (Wall.) Schott）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Arisaema erubescens (Wall.) Schott"
    },
    "herb_079": { // 白芥子（Sinapis alba L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Sinapis alba L."
    },
    "herb_080": { // 川贝母（Fritillaria cirrhosa D.Don）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Fritillaria cirrhosa D.Don"
    },
    "herb_081": { // 瓜蒌（Trichosanthes kirilowii Maxim.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Trichosanthes kirilowii Maxim."
    },
    "herb_082": { // 竹茹（Bambusa tuldoides Munro）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Bambusa tuldoides Munro"
    },
    "herb_083": { // 苦杏仁（Prunus armeniaca L. var. ansu Maxim.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Prunus armeniaca L. var. ansu Maxim."
    },
    "herb_084": { // 百部（Stemona sessilifolia (Miq.) Miq.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Stemona sessilifolia (Miq.) Miq."
    },
    "herb_085": { // 桑白皮（Morus alba L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Morus alba L."
    },
    "herb_086": { // 朱砂（Cinnabaris）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cinnabaris"
    },
    "herb_087": { // 龙骨（Os Draconis）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Os Draconis"
    },
    "herb_088": { // 酸枣仁（Ziziphus jujuba Mill. var. spinosa (Bunge) Hu ex H.F.Chou）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ziziphus jujuba Mill. var. spinosa (Bunge) Hu ex H.F.Chou"
    },
    "herb_089": { // 远志（Polygala tenuifolia Willd.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Polygala tenuifolia Willd."
    },
    "herb_090": { // 合欢皮（Albizia julibrissin Durazz.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Albizia julibrissin Durazz."
    },
    "herb_091": { // 石决明（Haliotis diversicolor Reeve）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Haliotis diversicolor Reeve"
    },
    "herb_092": { // 牡蛎（Ostrea gigas Thunberg）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ostrea gigas Thunberg"
    },
    "herb_093": { // 代赭石（Haematitum）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Haematitum"
    },
    "herb_094": { // 天麻（Gastrodia elata Bl.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Gastrodia elata Bl."
    },
    "herb_095": { // 钩藤（Uncaria rhynchophylla (Miq.) Miq. ex Havil.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Uncaria rhynchophylla (Miq.) Miq. ex Havil."
    },
    "herb_096": { // 全蝎（Buthus martensii Karsch）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Buthus martensii Karsch"
    },
    "herb_097": { // 麝香（Moschus berezovskii Flerov）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Moschus berezovskii Flerov"
    },
    "herb_098": { // 冰片（Borneolum Syntheticum）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Borneolum Syntheticum"
    },
    "herb_099": { // 人参（Panax ginseng C.A.Mey.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Panax ginseng C.A.Mey."
    },
    "herb_100": { // 黄芪（Astragalus membranaceus (Fisch.) Bge.）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Astragalus_membranaceus.jpg",
        yinpianUrl: "",
        note: "原貌图：膜荚黄芪（Own work）"
    },
    "herb_101": { // 白术（Atractylodes macrocephala Koidz.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Atractylodes macrocephala Koidz."
    },
    "herb_102": { // 甘草（Glycyrrhiza uralensis Fisch.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Glycyrrhiza uralensis Fisch."
    },
    "herb_103": { // 当归（Angelica sinensis (Oliv.) Diels）
        originalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/57/Angelica_sinensis_%287%29.jpg",
        yinpianUrl: "",
        note: "原貌图：Angelica sinensis (Flickr 2024)；饮片图待补充"
    },
    "herb_104": { // 熟地黄（Rehmannia glutinosa Libosch.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Rehmannia glutinosa Libosch."
    },
    "herb_105": { // 白芍（Paeonia lactiflora Pall.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Paeonia lactiflora Pall."
    },
    "herb_106": { // 北沙参（Glehnia littoralis Fr.Schmidt ex Miq.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Glehnia littoralis Fr.Schmidt ex Miq."
    },
    "herb_107": { // 麦冬（Ophiopogon japonicus (L.f) Ker-Gawl.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ophiopogon japonicus (L.f) Ker-Gawl."
    },
    "herb_108": { // 枸杞子（Lycium barbarum L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Lycium barbarum L."
    },
    "herb_109": { // 龟甲（Chinemys reevesii (Gray)）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Chinemys reevesii (Gray)"
    },
    "herb_110": { // 鹿茸（Cervus nippon Temminck）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cervus nippon Temminck"
    },
    "herb_111": { // 杜仲（Eucommia ulmoides Oliv.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Eucommia ulmoides Oliv."
    },
    "herb_112": { // 补骨脂（Psoralea corylifolia L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Psoralea corylifolia L."
    },
    "herb_113": { // 麻黄根（Ephedra sinica Stapf）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ephedra sinica Stapf"
    },
    "herb_114": { // 五味子（Schisandra chinensis (Turcz.) Baill.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Schisandra chinensis (Turcz.) Baill."
    },
    "herb_115": { // 乌梅（Prunus mume (Sieb.) Sieb. et Zucc.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Prunus mume (Sieb.) Sieb. et Zucc."
    },
    "herb_116": { // 山茱萸（Cornus officinalis Sieb. et Zucc.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cornus officinalis Sieb. et Zucc."
    },
    "herb_117": { // 金樱子（Rosa laevigata Michx.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Rosa laevigata Michx."
    },
    "herb_118": { // 常山（Dichroa febrifuga Lour.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Dichroa febrifuga Lour."
    },
    "herb_119": { // 雄黄（Realgar）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Realgar"
    },
    "herb_120": { // 蛇床子（Cnidium monnieri (L.) Cuss.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cnidium monnieri (L.) Cuss."
    },
    "herb_121": { // 葛根（Pueraria lobata (Willd.) Ohwi）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Pueraria lobata (Willd.) Ohwi"
    },
    "herb_122": { // 升麻（Cimicifuga foetida L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cimicifuga foetida L."
    },
    "herb_123": { // 桑叶（Morus alba L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Morus alba L."
    },
    "herb_124": { // 细辛（Asarum heterotropoides Fr. Schmidt var. mandshuricum (Maxim.) Kitag.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Asarum heterotropoides Fr. Schmidt var. mandshuricum (Maxim.) Kitag."
    },
    "herb_125": { // 芦根（Phragmites communis Trin.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Phragmites communis Trin."
    },
    "herb_126": { // 天花粉（Trichosanthes kirilowii Maxim.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Trichosanthes kirilowii Maxim."
    },
    "herb_127": { // 赤芍（Paeonia lactiflora Pall.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Paeonia lactiflora Pall."
    },
    "herb_128": { // 青蒿（Artemisia annua L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Artemisia annua L."
    },
    "herb_129": { // 地骨皮（Lycium chinense Mill.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Lycium chinense Mill."
    },
    "herb_130": { // 白头翁（Pulsatilla chinensis (Bge.) Regel）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Pulsatilla chinensis (Bge.) Regel"
    },
    "herb_131": { // 秦皮（Fraxinus rhynchophylla Hance）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Fraxinus rhynchophylla Hance"
    },
    "herb_132": { // 木瓜（Chaenomeles speciosa (Sweet) Nakai）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Chaenomeles speciosa (Sweet) Nakai"
    },
    "herb_133": { // 佩兰（Eupatorium fortunei Turcz.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Eupatorium fortunei Turcz."
    },
    "herb_134": { // 薏苡仁（Coix lacryma-jobi L. var. ma-yuen (Roman.) Stapf）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Coix lacryma-jobi L. var. ma-yuen (Roman.) Stapf"
    },
    "herb_135": { // 瞿麦（Dianthus superbus L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Dianthus superbus L."
    },
    "herb_136": { // 吴茱萸（Euodia rutaecarpa (Juss.) Benth.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Euodia rutaecarpa (Juss.) Benth."
    },
    "herb_137": { // 川楝子（Melia toosendan Sieb. et Zucc.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Melia toosendan Sieb. et Zucc."
    },
    "herb_138": { // 莱菔子（Raphanus sativus L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Raphanus sativus L."
    },
    "herb_139": { // 大蓟（Cirsium japonicum Fisch. ex DC.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cirsium japonicum Fisch. ex DC."
    },
    "herb_140": { // 牛膝（Achyranthes bidentata Bl.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Achyranthes bidentata Bl."
    },
    "herb_141": { // 鸡血藤（Spatholobus suberectus Dunn）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Spatholobus suberectus Dunn"
    },
    "herb_142": { // 桔梗（Platycodon grandiflorum (Jacq.) A. DC.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Platycodon grandiflorum (Jacq.) A. DC."
    },
    "herb_143": { // 旋覆花（Inula japonica Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Inula japonica Thunb."
    },
    "herb_144": { // 紫菀（Aster tataricus L. f.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Aster tataricus L. f."
    },
    "herb_145": { // 款冬花（Tussilago farfara L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Tussilago farfara L."
    },
    "herb_146": { // 浙贝母（Fritillaria thunbergii Miq.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Fritillaria thunbergii Miq."
    },
    "herb_147": { // 柏子仁（Platycladus orientalis (L.) Franco）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Platycladus orientalis (L.) Franco"
    },
    "herb_148": { // 僵蚕（Bombyx mori Linnaeus (4-5龄幼虫感染白僵菌而致死的干燥体)）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Bombyx mori Linnaeus (4-5龄幼虫感染白僵菌而致死的干燥体)"
    },
    "herb_149": { // 地龙（Pheretima aspergillum (E. Perrier)）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Pheretima aspergillum (E. Perrier)"
    },
    "herb_150": { // 石菖蒲（Acorus tatarinowii Schott）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Acorus tatarinowii Schott"
    },
    "herb_151": { // 山药（Dioscorea opposita Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Dioscorea opposita Thunb."
    },
    "herb_152": { // 白扁豆（Dolichos lablab L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Dolichos lablab L."
    },
    "herb_153": { // 龙眼肉（Dimocarpus longan Lour.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Dimocarpus longan Lour."
    },
    "herb_154": { // 阿胶（Equus asinus L. (驴皮经煎煮浓缩制成的固体胶)）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Equus asinus L. (驴皮经煎煮浓缩制成的固体胶)"
    },
    "herb_155": { // 何首乌（Polygonum multiflorum Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Polygonum multiflorum Thunb."
    },
    "herb_156": { // 女贞子（Ligustrum lucidum Ait.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Ligustrum lucidum Ait."
    },
    "herb_157": { // 墨旱莲（Eclipta prostrata L.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Eclipta prostrata L."
    },
    "herb_158": { // 百合（Lilium lancifolium Thunb.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Lilium lancifolium Thunb."
    },
    "herb_159": { // 鳖甲（Trionyx sinensis Wiegmann (鳖科动物鳖的背甲)）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Trionyx sinensis Wiegmann (鳖科动物鳖的背甲)"
    },
    "herb_160": { // 菟丝子（Cuscuta chinensis Lam.）
        originalUrl: "",
        yinpianUrl: "",
        note: "待补充：学名 Cuscuta chinensis Lam."
    },
};

// 按 herbId 取影像（无则返回 null）
herbImages.get = function (herbId) {
    return herbImages[herbId] || null;
};

if (typeof window !== 'undefined') {
    window.herbImages = herbImages;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { herbImages };
}
