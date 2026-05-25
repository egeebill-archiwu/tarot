// 塔羅牌資料庫 - 包含 78 張牌的完整資訊
// 22 張大阿爾克那 (Major Arcana) 與 56 張小阿爾克那 (Minor Arcana)

const tarotCards = [
  // --- 大阿爾克那 (Major Arcana) 0 - 21 ---
  {
    id: 0,
    name: "愚者",
    englishName: "The Fool",
    number: "0",
    romanNumber: "0",
    type: "major",
    suit: "none",
    element: "air",
    astrology: "天王星",
    uprightKeywords: ["冒險", "新開始", "自由", "無限可能", "純真"],
    reversedKeywords: ["魯莽", "混亂", "缺乏計劃", "遲疑", "逃避責任"],
    uprightMeaning: "愚者代表一個嶄新的開始。他懷著純真與信任，無所畏懼地踏上旅程。這是一張象徵無限可能、自由與冒險的牌，鼓勵你聽從內心的直覺，勇敢踏出第一步，即使未來尚未明朗。在事業或感情上，都預示著一個充滿生機的新起點。",
    reversedMeaning: "逆位的愚者警示著盲目的冒險與缺乏責任感。你可能在沒有做好足夠準備的情況下就衝動行事，或者面臨方向的混亂。這時需要停下腳步，冷靜評估風險，避免因一時的任性或魯莽而導致失敗。也可能代表你對即將到來的改變感到恐懼和抗拒。"
  },
  {
    id: 1,
    name: "魔術師",
    englishName: "The Magician",
    number: "1",
    romanNumber: "I",
    type: "major",
    suit: "none",
    element: "air",
    astrology: "水星",
    uprightKeywords: ["創造力", "專注", "行動力", "意志力", "資源豐富"],
    reversedKeywords: ["幻覺", "欺騙", "能力未發揮", "缺乏方向", "心懷不軌"],
    uprightMeaning: "魔術師代表溝通、創造與實現夢想的能力。他連結天與地，桌上擺放著象徵四元素的法器，暗示你此時擁有足夠的資源、技術與意志力去達成目標。這是採取行動的絕佳時刻，展現你的專注與自信，化想法為現實。",
    reversedMeaning: "逆位的魔術師暗示著能量被誤用或天賦被浪費。這可能表現為欺騙、操縱他人，或者自己正陷入不切實際的幻想中。此時需要檢視自己的動機，注意身邊是否有小人作祟，並重新對焦學習與基礎能力的鍛鍊，避免投機取巧。"
  },
  {
    id: 2,
    name: "女祭司",
    englishName: "The High Priestess",
    number: "2",
    romanNumber: "II",
    type: "major",
    suit: "none",
    element: "water",
    astrology: "月亮",
    uprightKeywords: ["直覺", "潛意識", "智慧", "靜止", "內省"],
    reversedKeywords: ["被動", "忽視直覺", "表面化", "壓抑情感", "秘密洩漏"],
    uprightMeaning: "女祭司靜坐在聖殿前，手持卷軸，象徵隱藏的知識與潛意識的智慧。這張牌建議你此時不宜急於行動，而應退回內心，傾聽直覺與內在的聲音。相信自己的夢境與第一直覺，學會等待，事情的真相會在合適的時候浮現。",
    reversedMeaning: "逆位的女祭司意味著你可能忽視了內在的直覺，過度依賴理智，或是被外界的喧囂所干擾。這也可能代表你過於冷漠、孤立自己，或者在感情中壓抑了真實的情緒。需要重新與內在連結，停止逃避情感體驗。"
  },
  {
    id: 3,
    name: "皇后",
    englishName: "The Empress",
    number: "3",
    romanNumber: "III",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "金星",
    uprightKeywords: ["豐盛", "孕育", "自然", "母愛", "藝術與美"],
    reversedKeywords: ["缺乏安全感", "過度保護", "創造力受阻", "浪費", "關係緊張"],
    uprightMeaning: "皇后坐在舒適的寶座上，四周是金黃的麥田與茂密的森林，代表大自然的豐饒與母性的孕育力。這是一張象徵愛、美、豐盛與創造力的牌。在感情上預示著甜蜜與和諧，在事業上代表專案正蓬勃發展，是收穫與享受物質生活的好時機。",
    reversedMeaning: "逆位的皇后可能暗示著過度掌控、溺愛或感情中的窒息感。在生活上，可能代表創造力的停滯、物慾過度膨脹導致的財務混亂，或是對自己身體和心靈缺乏照料。此時應學會放手，重拾與大自然的連結，尋回無條件的自愛。"
  },
  {
    id: 4,
    name: "皇帝",
    englishName: "The Emperor",
    number: "4",
    romanNumber: "IV",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "白羊座",
    uprightKeywords: ["權威", "秩序", "控制", "保護", "組織力"],
    reversedKeywords: ["專制", "缺乏自控", "無能", "冷酷", "阻礙成長"],
    uprightMeaning: "皇帝端坐在石製寶座上，神情嚴肅，象徵父親、權威、秩序與社會結構。這張牌帶來穩定與組織的力量。它告訴你此時需要建立清晰的界線，運用理智與紀律管理生活，採取有系統的步驟來守護和拓展你的領地，是擔當領導重任的象徵。",
    reversedMeaning: "逆位的皇帝暗示著權力的失衡。可能表現為過度專橫、暴躁、掌控慾過強而導致人際關係破裂；或者相反地，代表缺乏自律、優柔寡斷、無力應對目前的混亂。需要反思權力的定義，學會在紀律中融入慈悲與彈性。"
  },
  {
    id: 5,
    name: "教皇",
    englishName: "The Hierophant",
    number: "5",
    romanNumber: "V",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "金牛座",
    uprightKeywords: ["傳統", "信仰", "教育", "導師", "社會規範"],
    reversedKeywords: ["叛逆", "打破常規", "教條主義", "不盲從", "思想轉變"],
    uprightMeaning: "教皇代表精神的引導、社會規範、道德體制與傳統智慧。這張牌出現在占卜中，常表示你此時能獲得貴人或導師的指引，或是適合參與團體、遵循傳統模式前進。它也象徵婚禮、學習合約等具有社會約束力的關係。",
    reversedMeaning: "逆位的教皇代表對傳統的質疑與打破常規。你可能感到目前的體制、教條束縛了你的自由，並渴望尋求自己獨特的精神道路。但也需注意，這時是否因為過度叛逆而流於盲目對抗，或是受到不正當觀念的誤導。"
  },
  {
    id: 6,
    name: "戀人",
    englishName: "The Lovers",
    number: "6",
    romanNumber: "VI",
    type: "major",
    suit: "none",
    element: "air",
    astrology: "雙子座",
    uprightKeywords: ["愛情", "和諧", "選擇", "契合", "價值觀一致"],
    reversedKeywords: ["不和諧", "錯誤選擇", "溝通不良", "逃避承諾", "多角關係"],
    uprightMeaning: "戀人牌象徵親密的結合、心靈的契合與和諧的伴侶關係。除了甜蜜的愛情，它更核心的意義在於「重大的選擇」。它促使你思考自己的價值觀，並基於愛與真誠做出承諾。這是一張帶來祝福的牌，象徵合作無間與良性的溝通。",
    reversedMeaning: "逆位的戀人牌代表關係中的失衡與衝突。雙方可能在價值觀上產生分歧，或是出現了錯誤、輕率的決策。有時暗示著對關係的承諾感到恐懼、缺乏責任感，或是面臨誘惑。需要重新審視自我內在的衝突，做出對自己誠實的決定。"
  },
  {
    id: 7,
    name: "戰車",
    englishName: "The Chariot",
    number: "7",
    romanNumber: "VII",
    type: "major",
    suit: "none",
    element: "water",
    astrology: "巨蟹座",
    uprightKeywords: ["意志力", "勝利", "克服障礙", "掌控", "堅定不移"],
    reversedKeywords: ["失控", "方向迷失", "挫敗", "過度好勝", "侵略性"],
    uprightMeaning: "戰車上的戰士手握雙輪，控制著黑白兩隻人面獅身獸，象徵用意志力駕馭內在的衝突與本能。這是一張代表勝利、決心與快速前進的牌。它激勵你此時要保持專注，克服路途中的一切挑戰與障礙，只要方向明確，必能取得成功。",
    reversedMeaning: "逆位的戰車暗示著失控或前進受阻。你可能因為方向不對、野心過大或是缺乏計劃而面臨嚴重的挫敗。這也代表你內在的矛盾正在撕扯你，導致精疲力竭。此時不宜強求前進，應先拉緊繮繩，重新調整方向，尋回內心的平靜。"
  },
  {
    id: 8,
    name: "力量",
    englishName: "Strength",
    number: "8",
    romanNumber: "VIII",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "獅子座",
    uprightKeywords: ["勇氣", "內在力量", "耐心", "溫柔的掌控", "寬容"],
    reversedKeywords: ["軟弱", "恐懼", "情緒失控", "濫用權力", "自我懷疑"],
    uprightMeaning: "一位溫柔的女子正輕撫著一頭威猛的獅子，頭頂懸浮著無限大符號，象徵著「柔能克剛」的偉大力量。這張牌顯示，真正的力量非源自於暴力或強權，而是內心的堅韌、勇氣、耐心與悲憫心。它鼓勵你以溫和而堅定的態度去面對生活中的野獸（挑戰或負面情緒）。",
    reversedMeaning: "逆位的力量牌暗示著自我懷疑與內在的軟弱。你可能感到被環境或情緒所擊敗，無法控制心中的憤怒或恐懼。有時它代表試圖以強硬暴力、高壓手段去掌控局面，卻適得其反。需要重新找回溫柔耐心的自己，撫平心中的焦慮。"
  },
  {
    id: 9,
    name: "隱士",
    englishName: "The Hermit",
    number: "9",
    romanNumber: "IX",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "處女座",
    uprightKeywords: ["孤獨", "尋求真理", "內省", "智慧導引", "低調"],
    reversedKeywords: ["孤立", "寂寞", "偏執", "拒絕指引", "回到社交"],
    uprightMeaning: "隱士獨自站在冰雪覆蓋的山巔，手提一盞內藏六角星的燈籠，照亮腳下的路。這是一張象徵孤獨、沉思與內在探索的牌。它建議你暫時遠離塵囂，花時間單獨與自己相處，反思過去的經歷，尋求內在的智慧與真理。此時，靜默比行動更有力量。",
    reversedMeaning: "逆位的隱士可能代表你正陷入過度孤立與封閉的狀態，這會演變成寂寞與偏執。也可能暗示著你拒絕聆聽良言，或是逃避反思。此時應嘗試走出自我的象牙塔，接受外界的光芒與幫助，重拾與社會的健康互動。"
  },
  {
    id: 10,
    name: "命運之輪",
    englishName: "Wheel of Fortune",
    number: "10",
    romanNumber: "X",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "木星",
    uprightKeywords: ["運氣", "轉折點", "改變", "宿命", "新的機會"],
    reversedKeywords: ["厄運", "抗拒改變", "壞循環", "不可控的外部力量", "暫時停滯"],
    uprightMeaning: "命運之輪在星空中旋轉，四周圍繞著神聖生物，象徵宇宙萬物永無止境的變化。這張牌預示著一個重大的轉折點即將到來。好運正在降臨，環境將發生對你有利的轉變。它提醒你，改變是生命的常態，順應天命、把握良機，一切都是最好的安排。",
    reversedMeaning: "逆位的命運之輪通常帶來不順遂的體驗，或代表你正身處低谷。然而，這也可能是命運在提醒你，有些外部因素是無法掌控的。若你執意抗拒這些不可避免的改變，只會帶來痛苦。此時應學會接受，打破舊有的惡性循環，耐心等待輪子再度轉動。"
  },
  {
    id: 11,
    name: "正義",
    englishName: "Justice",
    number: "11",
    romanNumber: "XI",
    type: "major",
    suit: "none",
    element: "air",
    astrology: "天秤座",
    uprightKeywords: ["公正", "誠實", "因果業力", "抉擇", "法律事務"],
    reversedKeywords: ["不公正", "逃避責任", "偏見", "不誠實", "裁決不公"],
    uprightMeaning: "正義女神一手持天平，一手握寶劍，神情肅穆。天平象徵客觀的衡量，寶劍代表理性的裁決。這張牌顯示了因果報應的法則——你的努力將獲得公正的回報，而你的錯誤也必須承擔後果。它鼓勵你保持誠實、理智與平衡，客觀分析事物，做出最無愧於心的決策。",
    reversedMeaning: "逆位的正義牌暗示著不公的待遇、不誠實的行為或試圖逃避自己的責任。你可能正處在失衡的狀態，或是感情/法律爭議中遭受了偏頗。也代表你不願承認自己的錯誤，因而指責他人。需要重新找回誠實面對自己的勇氣。"
  },
  {
    id: 12,
    name: "吊人",
    englishName: "The Hanged Man",
    number: "12",
    romanNumber: "XII",
    type: "major",
    suit: "none",
    element: "water",
    astrology: "海王星",
    uprightKeywords: ["換個角度", "犧牲", "等待", "奉獻", "新體悟"],
    reversedKeywords: ["掙扎", "無謂的犧牲", "拖延", "停滯不前", "維持舊觀點"],
    uprightMeaning: "吊人倒掛在生命之木上，但神情平靜，頭部散發出智慧的光芒。這張牌象徵著自願的犧牲與轉換視角。此時你可能感到行動受阻，但這並非壞事。它建議你停下無謂的抗爭，以全新的角度看待當前的困境。通過靜止、等待與放下掌控，你將獲得精神上的解脫與大智慧。",
    reversedMeaning: "逆位的吊人代表不願放手、無謂的掙扎，或是出於恐懼而做出的無益犧牲。你可能感覺自己卡在一個毫無進展的局勢中，不斷拖延。此時需要檢視你是否在做無用功，打破一成不變的舊思維，主動做出調整，重新取回生命的主導權。"
  },
  {
    id: 13,
    name: "死亡",
    englishName: "Death",
    number: "13",
    romanNumber: "XIII",
    type: "major",
    suit: "none",
    element: "water",
    astrology: "天蠍座",
    uprightKeywords: ["結束", "轉變", "放手", "新生", "不可避免的變革"],
    reversedKeywords: ["抗拒改變", "拖延痛苦", "死灰復燃", "恐懼結束", "轉機"],
    uprightMeaning: "死神騎著白馬緩步而來，所到之處國王與平民皆倒下，象徵世俗一切的終結，但遠方正升起旭日。這張牌絕非字面上的肉體死亡，而是代表一個「徹底的結束與新生」。某些舊有的模式、關係或習慣必須被清理，如此才能為新的美好事物騰出空間。接受結束，才能迎來重生。",
    reversedMeaning: "逆位的死亡牌代表你正頑強地抗拒著已經發生的結束，這只會拖延並加深痛苦。你可能緊抓著名存實亡的感情或無益的工作不放。然而，逆位有時也預示著最艱難的時刻即將過去，微弱的新生曙光正在浮現，只要你願意放手，轉機就在眼前。"
  },
  {
    id: 14,
    name: "節制",
    englishName: "Temperance",
    number: "14",
    romanNumber: "XIV",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "人馬座",
    uprightKeywords: ["平衡", "和諧", "融合", "自制", "療癒"],
    reversedKeywords: ["失衡", "過度", "缺乏協調", "衝突", "資源浪費"],
    uprightMeaning: "天使站在水陸交界處，將生命之水在兩個金杯中流暢地傾倒，象徵能量的融合與平衡。這張牌代表煉金術般的調和力。它建議你在生活中尋求中庸之道，將不同的想法或資源完美地融合。在健康上，代表療癒與元氣的恢復；在人際關係上，象徵和諧、順暢的溝通與理解。",
    reversedMeaning: "逆位的節制牌代表生活失去了平衡，可能表現為過度消費、作息混亂或極端的情緒波動。在合作或感情中，則代表溝通不良、無法妥協而產生衝突。你需要停下來檢視是哪個環節失調，重新調整步伐，找回平靜的節奏。"
  },
  {
    id: 15,
    name: "惡魔",
    englishName: "The Devil",
    number: "15",
    romanNumber: "XV",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "摩羯座",
    uprightKeywords: ["束縛", "慾望", "物質主義", "成癮", "影子自我"],
    reversedKeywords: ["解脫", "自省", "擺脫束縛", "重獲自由", "面對心魔"],
    uprightMeaning: "惡魔高高在上，底下有一對男女被鎖鏈鬆鬆地套著，象徵著對物質、慾望、感情或不良習慣的過度執著。這張牌是一面鏡子，照出你內在的恐懼與「影子自我」。鎖鏈其實很鬆，只要你願意，隨時可以掙脫。它提醒你檢視自己是否成為了慾望或某種強迫性關係的奴隸。",
    reversedMeaning: "逆位的惡魔牌帶來令人振奮的訊息——解脫與重獲自由。你開始意識到束縛自己的原因，並下定決心打破壞習慣、離開有毒的關係或戒除成癮。這是一段面對心魔並戰勝內在黑暗的療癒期，重新掌控自己的生命軌跡。"
  },
  {
    id: 16,
    name: "高塔",
    englishName: "The Tower",
    number: "16",
    romanNumber: "XVI",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "火星",
    uprightKeywords: ["驟變", "崩潰", "啟示", "幻滅", "破壞後重建"],
    reversedKeywords: ["躲過一劫", "抗拒崩解", "局勢僵持", "陣痛期延長", "緩慢釋放"],
    uprightMeaning: "高塔被突如其來的雷電擊中，冠冕掉落，人們從塔上墜下。這張牌象徵著突如其來的巨變與舊體制的瓦解。這通常伴隨著震驚與痛苦，但它破壞的其實是建基於虛假幻想之上的「空中樓閣」。唯有當虛假的結構崩塌後，你才有機會在真實、穩固的基石上重新建造人生。",
    reversedMeaning: "逆位的高塔可能暗示著你預感到危機並試圖拖延它，或是在一場災難中勉強躲過一劫。然而，如果舊的結構已經腐朽，抗拒它的崩解只會延長痛苦的陣痛期。這也可能代表變革是以較為溫和、緩慢的方式在進行，雖然痛苦較小，但也需要更長的時間去適應。"
  },
  {
    id: 17,
    name: "星星",
    englishName: "The Star",
    number: "17",
    romanNumber: "XVII",
    type: "major",
    suit: "none",
    element: "air",
    astrology: "寶瓶座",
    uprightKeywords: ["希望", "信心", "寧靜", "靈感", "宇宙的祝福"],
    reversedKeywords: ["失望", "缺乏信心", "迷失方向", "悲觀", "靈感枯竭"],
    uprightMeaning: "夜幕下，一位赤裸的女子一腳踏在水中，一腳在陸地上，將源源不絕的生命之水倒向水面與大地，頭頂上閃爍著巨大的八角星。星星牌在經歷高塔的風暴後降臨，帶來無比的平靜、希望與心靈的療癒。它告訴你：要保持信心，宇宙的祝福與指引一直都在，未來將是一片光明。",
    reversedMeaning: "逆位的星星代表你此時感到失望、悲觀與灰心喪志。你可能失去了對未來的信心，覺得希望渺茫。然而，天上的星星並未消失，只是暫時被烏雲遮蔽。這時最需要的是自我慈悲，洗滌疲憊的心靈，重拾對生命與宇宙的信任。"
  },
  {
    id: 18,
    name: "月亮",
    englishName: "The Moon",
    number: "18",
    romanNumber: "XVIII",
    type: "major",
    suit: "none",
    element: "water",
    astrology: "雙魚座",
    uprightKeywords: ["恐懼", "焦慮", "幻覺", "欺騙", "未知的旅程"],
    reversedKeywords: ["真相大白", "恐懼消散", "克服焦慮", "直覺恢復", "謊言被戳破"],
    uprightMeaning: "朦朧的月光下，龍蝦從水中爬出，一隻狼與一隻狗對月長嚎，兩座高塔暗示著通往未知的通道。月亮牌代表潛意識的恐懼、焦慮與迷惑。目前的局勢可能晦暗不明，容易產生誤判或受到他人欺騙。它提醒你，此時不要盲信眼睛所見，而要穿越幻象，正視內在的陰影。",
    reversedMeaning: "逆位的月亮代表迷霧正逐漸散去，曙光初露。你心中的恐懼與焦慮開始減少，原本晦暗不明的局勢變得清晰，謊言或秘密將會被揭穿，讓你得以真相大白。這是一個恢復理性、找回清晰直覺並重新出發的轉折時刻。"
  },
  {
    id: 19,
    name: "太陽",
    englishName: "The Sun",
    number: "19",
    romanNumber: "XIX",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "太陽",
    uprightKeywords: ["成功", "快樂", "活力", "真理", "自我實現"],
    reversedKeywords: ["短暫受挫", "缺乏活力", "過度自信", "虛榮", "推遲成功"],
    uprightMeaning: "燦爛的陽光照耀著大地，一個赤裸的孩童騎在白馬上，手揮舞著紅色旗幟，身後開滿了向日葵。太陽是整幅塔羅牌中最具正能量的牌，代表無上的成功、喜悅、生命力與清晰。它預示著你正處在光芒四射的巔峰狀態，內心充滿溫暖與純真，一切努力都將開花結果。",
    reversedMeaning: "逆位的太陽並非代表徹底的失敗，而可能是陽光暫時被飄過的微雲遮擋。可能意味著你的成功稍微延遲了，或是此時感到有些缺乏活力與熱情。此外，也需警惕過度自負、虛榮或傲慢所帶來的盲點。保持謙遜，陽光很快會再度普照。"
  },
  {
    id: 20,
    name: "審判",
    englishName: "Judgement",
    number: "20",
    romanNumber: "XX",
    type: "major",
    suit: "none",
    element: "fire",
    astrology: "冥王星",
    uprightKeywords: ["覺醒", "召喚", "重大決定", "業力清算", "重生"],
    reversedKeywords: ["遲疑不決", "拒絕召喚", "自我懷疑", "錯失良機", "重蹈覆轍"],
    uprightMeaning: "大天使在雲端吹響金色號角，人們從棺木中站起，雙手張開迎接神聖的宣告。審判牌代表命運的「召喚」與靈魂的「覺醒」。你來到了一個重大的十字路口，需要對過去的所作所為做一次總結，並基於更高的自我意識做出改變命運的抉擇。這是重生的契機，聽從召喚吧！",
    reversedMeaning: "逆位的審判牌暗示著你正處於遲疑不決的糾結中。命運的號角已經響起，但你可能因為恐懼而捂住耳朵，拒絕接受改變，或一再錯失良機。這也可能代表你仍被過去的內疚或失敗所綑綁。是時候放下過去，勇敢面對真相，做該做的決定了。"
  },
  {
    id: 21,
    name: "世界",
    englishName: "The World",
    number: "21",
    romanNumber: "XXI",
    type: "major",
    suit: "none",
    element: "earth",
    astrology: "土星",
    uprightKeywords: ["圓滿", "完成", "旅行", "統合", "自由自在"],
    reversedKeywords: ["未竟之業", "延遲完成", "目標偏差", "停滯不前", "缺乏成就感"],
    uprightMeaning: "舞者在綠色月桂花環中央輕盈舞動，四個角落圍繞著四大元素的象徵，代表旅程的終點與完美的和諧。世界牌象徵著一個週期的「圓滿結束與成功」。你已經達成了階段性的目標，內心感到無比的充實、完整與自由。這也預示著順遂的旅行，或事業與生活的全方位提升。",
    reversedMeaning: "逆的世界牌代表你距離成功僅剩最後一步，卻因某種原因而卡住，留下了「未竟之業」。這可能意味著你雖然付出了極大努力，卻因為目標設定偏差、缺乏最後臨門一腳的決心，而感到美中不足。此時應重新審視，將未完成的細節補齊，圓滿謝幕。"
  },

  // --- 小阿爾克那 (Minor Arcana) 22 - 77 ---
  // 小阿爾克那在程式內提供精準的關鍵字與簡短牌意，並用四大元素渲染出對應的高質感外觀
];

// 動態生成 56 張小阿爾克那 (Minor Arcana) 的數據，確保資料庫完整
const suits = [
  { id: "wands", name: "權杖", element: "fire", astrology: "白羊/獅子/射手" },
  { id: "cups", name: "聖杯", element: "water", astrology: "巨蟹/天蠍/雙魚" },
  { id: "swords", name: "寶劍", element: "air", astrology: "雙子/天秤/水瓶" },
  { id: "pentacles", name: "錢幣", element: "earth", astrology: "金牛/處女/摩羯" }
];

const ranks = [
  { val: 1, name: "王牌", eng: "Ace", roman: "Ace" },
  { val: 2, name: "二", eng: "Two", roman: "II" },
  { val: 3, name: "三", eng: "Three", roman: "III" },
  { val: 4, name: "四", eng: "Four", roman: "IV" },
  { val: 5, name: "五", eng: "Five", roman: "V" },
  { val: 6, name: "六", eng: "Six", roman: "VI" },
  { val: 7, name: "七", eng: "Seven", roman: "VII" },
  { val: 8, name: "八", eng: "Eight", roman: "VIII" },
  { val: 9, name: "九", eng: "Nine", roman: "IX" },
  { val: 10, name: "十", eng: "Ten", roman: "X" },
  { val: 11, name: "侍從", eng: "Page", roman: "Page" },
  { val: 12, name: "騎士", eng: "Knight", roman: "Knight" },
  { val: 13, name: "女王", eng: "Queen", roman: "Queen" },
  { val: 14, name: "國王", eng: "King", roman: "King" }
];

// 小阿爾克那的牌意生成庫
const minorMeanings = {
  wands: {
    elementName: "火元素",
    up: ["行動力", "熱情", "創造力", "新計畫", "冒險性"],
    rev: ["延遲", "缺乏動力", "衝突", "分心", "能量枯竭"],
    rankMeanings: {
      1: "象徵熱情的新起點，充滿創造力與無限衝勁。此時適合開始新計畫，拿出冒險精神往前衝。",
      2: "站在高處規劃未來，掌握部分成果。你正站在決策的十字路口，規劃下一步藍圖。",
      3: "計畫已經啟動，船隻已出海。代表拓展、期待與遠見，此時事業已跨出成功的初步階段。",
      4: "安穩與慶祝，建立穩固的基業。代表家庭和諧、婚禮或階段性的圓滿，氛圍和樂。",
      5: "衝突與競爭，意見分歧。身邊充滿雜音與競爭對手，需要協調並在混亂中尋求出路。",
      6: "勝利與榮耀，獲得大眾認可。努力得到回報，獲得好消息與眾人的支持，自信昂揚。",
      7: "面臨挑戰，堅守立場。你處於優勢卻需防守，要展現勇氣，捍衛自己的成果與信念。",
      8: "快速進展，好消息傳來。事情進展神速，障礙排除，阻礙消失，是積極行動的黃金期。",
      9: "防備與堅持，最後的考驗。雖然身心俱疲但不能放棄，需要堅持到底，勝利近在咫尺。",
      10: "負擔沉重，壓力過載。一個人承擔過多責任，此時需要學會分擔，避免過度勞累。",
      11: "充滿活力與好奇心的年輕人。帶來令人興奮的新消息或新點子，象徵學習的起點。",
      12: "雷厲風行、勇往直前的行動者。熱情奔放但缺乏耐性，做事有些衝動，代表進展迅速。",
      13: "自信、熱情、充滿魅力的領導女性。具備強大的社交能力與溫暖人心的力量，熱愛生活。",
      14: "有遠見、成熟、充滿領袖風範的決策者。擁有強烈意志力與開創精神，是可靠的指引者。"
    }
  },
  cups: {
    elementName: "水元素",
    up: ["情感和諧", "直覺力", "人際關係", "愛與關懷", "藝術感性"],
    rev: ["情感壓抑", "人際不和", "情緒化", "幻滅", "缺乏回報"],
    rankMeanings: {
      1: "情感與愛的源頭滿溢，象徵新戀情、新友誼的萌芽，或是心靈療癒與幸福感的起點。",
      2: "平等且契合的兩性關係或合作關係。象徵彼此信任、良性溝通與情感上的互相吸引。",
      3: "豐盛、慶祝與歡樂的社交圈。代表與好友聚會、共享成果或在團隊中感受到溫暖支持。",
      4: "感到無聊、疲憊或拒絕眼前的機會。你可能沉溺在過去，而忽視了宇宙遞給你的新契機。",
      5: "沉浸在失去的悲傷中，忽視了身後還擁有的資源。需要從失落中走出來，重新振作。",
      6: "思鄉、回憶與單純的善意。可能與舊友重逢，或是重溫童年美好，代表無條件的分享。",
      7: "選擇過多，充滿不切實際的幻想。此時需要看清虛幻，腳踏實地做出對自己有益的決定。",
      8: "主動轉身離開已經不再能滿足精神需求的現狀，踏上尋求更高精神價值的道路。",
      9: "願望成真，物質與情感皆感到極大的滿足。也被稱為「許願牌」，代表個人的快樂與驕傲。",
      10: "完美的家庭與情感和諧。代表長久的幸福、情感歸屬，生活在充滿愛與祝福的環境中。",
      11: "感性、溫柔且富有同理心的訊息傳遞者。帶來關於藝術、愛情或直覺的溫暖啟示。",
      12: "追求浪漫、風度翩翩的情感追求者。行事充滿詩意與理想主義，但也容易顯得情緒化。",
      13: "溫柔、直覺敏銳、母愛洋溢的女性。她是傾聽者，擁有強大的療癒力與藝術天賦。",
      14: "情感成熟、冷靜而包容的領導者。他能完美平衡理智與情感，是值得信賴的心靈導師。"
    }
  },
  swords: {
    elementName: "風元素",
    up: ["理性思考", "正義", "決定", "智慧", "破除幻象"],
    rev: ["混亂", "精神緊繃", "衝突", "溝通障礙", "冷酷無情"],
    rankMeanings: {
      1: "智慧的突破，釐清混亂，象徵強大的意志力與理性的勝利。這是做出重大決策的時刻。",
      2: "陷入兩難的抉擇，封閉雙眼與情感。這是一張僵局牌，代表逃避抉擇或理智與情感的拉扯。",
      3: "心碎、背叛與情感上的痛苦。傷痛已經發生，此時需要釋放淚水，接受現實並進行療癒。",
      4: "暫時退隱與休息。在經歷風雨後，大腦與身體需要修復，這是一張養精蓄銳、以靜制動的牌。",
      5: "贏了面子輸了裡子，不名譽的勝利。代表爭吵、自私的競爭，雖然獲勝但付出了人際代價。",
      6: "度過難關，走向療癒的彼岸。雖然帶著傷痛，但情況正在慢慢好轉，旅程正平穩前進。",
      7: "欺騙、隱瞞或尋求捷徑。你可能試圖避開衝突，或是有人在暗中進行不誠實的勾當，需防範。",
      8: "自我設限，感到孤立無援。實際上周圍的劍並未完全困住你，解開眼罩即可重獲自由。",
      9: "過度焦慮、失眠與噩夢。這張牌反映出內心巨大的壓力與恐懼，很多時候是自己嚇自己。",
      10: "慘痛的結束，跌落谷底。雖然局勢崩潰，但也意味著最壞的時刻已過，新的轉機即將開始。",
      11: "聰明、敏銳且充滿好奇心的思考者。喜愛分析與討論，但也可能說話過於直接而傷人。",
      12: "雷厲風行、思維敏捷的挑戰者。行動迅速且極具批判力，但需注意可能流於急躁與冷酷。",
      13: "獨立、理性、言詞犀利且公正的女性。她經歷風霜，不隨情感起舞，堅持真理與界線。",
      14: "理智、權威、思維縝密的專業決策者。擁有最高超的分析能力與法律正義感，冷靜客觀。"
    }
  },
  pentacles: {
    elementName: "地元素",
    up: ["物質穩定", "財富", "實踐", "技能發展", "自然健康"],
    rev: ["財務混亂", "貪婪", "進度受阻", "浪費", "缺乏根基"],
    rankMeanings: {
      1: "新物質機會的降臨，例如金錢、新工作、新房屋或健康的開始。代表腳踏實地的成功基石。",
      2: "在變動的局勢中尋求平衡。你正同時處理多項事物（如工作與生活），需保持靈活彈性。",
      3: "團隊合作，展現專業技能。你的才華受到肯定，與專業人士協同工作，打造堅實成果。",
      4: "緊抓物質與金錢不放，缺乏安全感。這象徵守財奴心態，但也代表對現狀的穩固掌控。",
      5: "財務困境或精神上的貧瘠。此時感到孤立無援，但要記住，救援的光芒（教堂窗口）就在身旁。",
      6: "慈善、分享與慷慨。代表資源的流動，可能是你獲得資助，或是你有能力去幫助他人。",
      7: "耕耘後的等待與評估。看著成果，思考是否要改變策略，這是一張反思回報率的牌。",
      8: "專注於打磨技能，重複而認真的工作。代表匠人精神、自我提升、辛勤工作帶來回報。",
      9: "物質獨立與享受精緻生活。你透過個人努力獲得了财务自由與高品質的獨處時光。",
      10: "家族繁榮、遺產繼承與物質生活的極致圓滿。代表長久的穩定、安全感與世代傳承。",
      11: "踏實、勤奮且專注於物質目標的年輕人。他認真學習，注重實用性，帶來可靠的消息。",
      12: "最務實、可靠且堅忍不拔的實踐者。雖然前進緩慢，但腳踏實地，絕不半途而廢。",
      13: "慷慨、溫暖、實際且懂得照顧人的女性。她是家庭的守護者，也是理財與生活的專家。",
      14: "成功、富有、掌握龐大資源與權力的實踐者。他白手起家，建立了商業帝國，熱愛物質享受。"
    }
  }
};

// 循環生成 56 張小阿爾克那，並推入主 tarotCards 陣列
let minorId = 22;
suits.forEach(suit => {
  const meaningData = minorMeanings[suit.id];
  ranks.forEach(rank => {
    const isCourt = rank.val >= 11;
    let cardName = "";
    let englishCardName = "";
    let descriptionText = meaningData.rankMeanings[rank.val];

    if (rank.val === 1) {
      cardName = `${suit.name}首牌`;
      englishCardName = `Ace of ${suit.id.charAt(0).toUpperCase() + suit.id.slice(1)}`;
    } else if (isCourt) {
      cardName = `${suit.name}${rank.name}`;
      englishCardName = `${rank.eng} of ${suit.id.charAt(0).toUpperCase() + suit.id.slice(1)}`;
    } else {
      cardName = `${suit.name}${rank.name}`;
      englishCardName = `${rank.eng} of ${suit.id.charAt(0).toUpperCase() + suit.id.slice(1)}`;
    }

    // 建立小阿爾克那的正位與逆位解析
    const uprightMeaning = `${cardName}代表${suit.name}所帶來的${meaningData.elementName}力量在「${rank.name}」階段的展現。${descriptionText}`;
    const reversedMeaning = `逆位的${cardName}暗示著${suit.name}所象徵的能量在此時出現失衡。可能表現為：${meaningData.rev.slice(0, 3).join('、')}。建議您重新檢視目前的進度，避免盲目行事或過度執著於物質/情感的表象，調整生活節奏。`;

    tarotCards.push({
      id: minorId,
      name: cardName,
      englishName: englishCardName,
      number: rank.val.toString(),
      romanNumber: rank.roman,
      type: "minor",
      suit: suit.id,
      element: suit.element,
      astrology: suit.astrology,
      uprightKeywords: meaningData.up.slice(0, 4),
      reversedKeywords: meaningData.rev.slice(0, 4),
      uprightMeaning: uprightMeaning,
      reversedMeaning: reversedMeaning
    });
    minorId++;
  });
});

// 將資料庫導出，使其可在本機的 html/js 中引用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = tarotCards;
} else {
  window.tarotCards = tarotCards;
}
