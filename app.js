const categoryNames = {
  greeting: "迎宾",
  preference: "询问口味",
  recommendation: "推荐",
  service: "服务确认",
  problem: "问题处理",
  safety: "安全提醒"
};

const terms = [
  ["Welcome in. What can I get started for you?", "欢迎光临。您想先来点什么？", "迎宾开场，适合客人刚坐下。", "Welcome in. What can I get started for you tonight?", "greeting"],
  ["Hi there. Are you looking at the menu, or would you like a recommendation?", "您好。您想先看菜单，还是需要我推荐？", "比直接问“喝什么”更自然。", "Are you looking at the menu, or would you like a recommendation?", "greeting"],
  ["Take your time. Let me know if you have any questions.", "您慢慢看，有问题随时叫我。", "欧美客人常见服务语气，礼貌不催促。", "Take your time. Let me know if you have any questions about the cocktails.", "greeting"],
  ["Are you in the mood for something refreshing or spirit-forward?", "您想喝清爽一点的，还是酒感强一点的？", "spirit-forward 指基酒存在感明显。", "Are you in the mood for something refreshing or spirit-forward?", "preference"],
  ["Do you prefer sweet, sour, bitter, herbal, smoky, or fruity flavors?", "您偏好甜、酸、苦、草本、烟熏还是果味？", "用于快速判断风味方向。", "Do you prefer sweet, sour, bitter, herbal, smoky, or fruity flavors?", "preference"],
  ["Do you prefer gin, rum, tequila, whisky, vodka, or something non-alcoholic?", "您喜欢金酒、朗姆、龙舌兰、威士忌、伏特加，还是无酒精？", "询问基酒，顺便照顾不饮酒客人。", "Do you prefer gin or tequila as the base?", "preference"],
  ["Would you like it light, medium, or strong?", "您想要轻一点、中等，还是酒感强一点？", "避免只问 strong，给客人选择范围。", "Would you like it light, medium, or strong?", "preference"],
  ["Do you like your drinks more dry or more sweet?", "您喜欢偏干一点，还是偏甜一点？", "dry 在酒里通常表示不甜、清爽或酒感更明显。", "Do you like your Martini more dry or more balanced?", "preference"],
  ["I recommend a Mojito if you like mint, lime, and something refreshing.", "如果您喜欢薄荷、青柠和清爽口感，我推荐 Mojito。", "按客人口味推荐，比背配方更有用。", "I recommend a Mojito if you like mint and lime.", "recommendation"],
  ["A Daiquiri is bright, simple, and balanced: rum, lime, and sugar.", "Daiquiri 明亮、简单、平衡：朗姆、青柠和糖。", "经典酸甜平衡，适合解释给欧美客人。", "A Daiquiri is bright, simple, and balanced.", "recommendation"],
  ["If you enjoy bitter flavors, a Negroni is a classic choice.", "如果您喜欢苦味，Negroni 是经典选择。", "Negroni 通常可描述为 bitter, herbal, slightly sweet。", "If you enjoy bitter flavors, a Negroni is a classic choice.", "recommendation"],
  ["An Old Fashioned is whisky-forward, slightly sweet, and aromatic.", "Old Fashioned 威士忌酒感明显、微甜、香气足。", "适合威士忌客人。", "An Old Fashioned is whisky-forward, slightly sweet, and aromatic.", "recommendation"],
  ["A Margarita is citrusy, lightly sweet, and a little salty if you choose a salt rim.", "Margarita 有柑橘酸香、微甜，如果盐边会带一点咸感。", "解释盐边和口味。", "A Margarita is citrusy, lightly sweet, and a little salty.", "recommendation"],
  ["This cocktail is balanced: a little sweet, a little sour, and very fresh.", "这杯酒很平衡：一点甜、一点酸，非常清新。", "balance 是描述鸡尾酒的重要词。", "This cocktail is balanced and very fresh.", "recommendation"],
  ["This one is dry, clean, and very spirit-forward.", "这杯偏干、干净，酒感很明显。", "适合 Martini、Manhattan 等。", "This Martini is dry, clean, and spirit-forward.", "recommendation"],
  ["Would you like that up or on the rocks?", "您想要不加冰倒入杯中，还是加冰饮用？", "up 是杯中不带冰，on the rocks 是加冰。", "Would you like your Margarita up or on the rocks?", "service"],
  ["Would you like a salt rim, a sugar rim, or no rim?", "您要盐边、糖边，还是不要杯口装饰？", "Margarita 等常用。", "Would you like a salt rim or no rim?", "service"],
  ["Would you like it shaken or stirred?", "您想摇合还是搅拌？", "Martini 风格常问。", "Would you like your Martini shaken or stirred?", "service"],
  ["I can make it less sweet if you prefer.", "如果您愿意，我可以做得不那么甜。", "亚洲门店服务欧美客人很常用。", "I can make it less sweet and more citrusy.", "service"],
  ["I can make it a little lighter.", "我可以把酒感做轻一点。", "客人怕烈时使用。", "I can make it a little lighter with more soda.", "service"],
  ["Would you like a lemon twist, lime wheel, mint sprig, or olives?", "您想要柠檬皮卷、青柠片、薄荷枝还是橄榄？", "装饰物确认。", "Would you like a lemon twist or olives?", "service"],
  ["It will take about five minutes. Thank you for waiting.", "大概需要五分钟，谢谢您稍等。", "忙碌时给预期。", "It will take about five minutes. Thank you for waiting.", "service"],
  ["Would you like to start a tab or pay now?", "您想开个账单，还是现在付款？", "欧美酒吧常见结账表达。", "Would you like to start a tab or pay now?", "service"],
  ["Can I get you another round?", "还需要再来一轮吗？", "续杯或第二轮常用。", "Can I get you another round of the same drinks?", "service"],
  ["Any allergies or ingredients you avoid?", "您有任何过敏或忌口原料吗？", "涉及蛋清、坚果、奶制品、柑橘等必须会问。", "Before I make that, any allergies or ingredients you avoid?", "safety"],
  ["This cocktail contains egg white. Is that okay for you?", "这杯含蛋清。您可以接受吗？", "严谨提示过敏和饮食限制。", "This cocktail contains egg white. Is that okay for you?", "safety"],
  ["We can make a non-alcoholic version.", "我们可以做无酒精版本。", "mocktail / non-alcoholic cocktail 都可用。", "We can make a non-alcoholic version with citrus and soda.", "safety"],
  ["For your safety, I cannot serve another alcoholic drink right now.", "为了您的安全，我现在不能再给您提供含酒精饮品。", "处理明显醉酒客人，语气要坚定礼貌。", "For your safety, I cannot serve another alcoholic drink right now.", "safety"],
  ["I can offer you water or a non-alcoholic drink instead.", "我可以给您水或无酒精饮品。", "拒绝继续供酒后给替代方案。", "I can offer you water or a non-alcoholic drink instead.", "safety"],
  ["I'm sorry about that. Let me fix it for you.", "不好意思，我来帮您处理。", "客诉第一句，先道歉和解决。", "I'm sorry about that. Let me fix it for you.", "problem"],
  ["Is it too sweet, too sour, too bitter, or too strong?", "是太甜、太酸、太苦，还是太烈？", "把客诉转成可调整信息。", "Is it too sweet, too sour, too bitter, or too strong?", "problem"],
  ["Let me remake that for you.", "我帮您重新做一杯。", "客人不满意时的专业表达。", "Let me remake that for you with less sugar.", "problem"],
  ["Thank you for letting me know.", "谢谢您告诉我。", "客诉时比辩解更专业。", "Thank you for letting me know. I'll adjust it.", "problem"],
  ["I apologize for the wait.", "让您久等了，非常抱歉。", "等太久时使用。", "I apologize for the wait. Your drinks are coming up.", "problem"],
  ["The kitchen/bar is backed up, but your order is next.", "现在出品有点忙，但您的单马上就到。", "忙碌时安抚客人。", "The bar is backed up, but your order is next.", "problem"],
  ["Could you say that again, please?", "可以麻烦您再说一遍吗？", "听不懂时礼貌请求重复。", "Could you say that again, please?", "service"],
  ["Just to confirm, you would like it less sweet and on the rocks, right?", "我确认一下：您要少糖、加冰，对吗？", "复述确认，减少出错。", "Just to confirm, less sweet and on the rocks, right?", "service"],
  ["May I see your ID, please?", "可以看一下您的证件吗？", "年龄核验表达，按当地规定使用。", "May I see your ID, please?", "safety"],
  ["The last call is in ten minutes.", "十分钟后停止点单。", "last call 是停止点酒前最后提醒。", "The last call is in ten minutes.", "service"]
].map(([word, cn, definition, example, category]) => ({ word, cn, definition, example, category, phonetic: "" }));

const recipes = [
  {
    name: "客人想喝清爽的",
    method: "先问偏好，再推荐",
    tags: ["refreshing", "citrus", "light"],
    choices: ["Mojito: mint, lime, rum, soda", "Daiquiri: rum, lime, sugar", "Tom Collins: gin, lemon, soda", "Paloma: tequila, grapefruit, soda"],
    lines: [
      "Would you like something minty, citrusy, or fruity?",
      "If you like mint and lime, I recommend a Mojito.",
      "If you want something classic and clean, a Daiquiri is a great choice.",
      "I can make it less sweet if you prefer."
    ]
  },
  {
    name: "客人想喝酒感强的",
    method: "解释 spirit-forward",
    tags: ["strong", "dry", "stirred"],
    choices: ["Old Fashioned: whisky, bitters, sugar", "Negroni: gin, Campari-style bitter aperitif, vermouth", "Martini: gin or vodka, dry vermouth", "Manhattan: whisky, sweet vermouth, bitters"],
    lines: [
      "Would you like whisky, gin, or tequila as the base?",
      "An Old Fashioned is whisky-forward, slightly sweet, and aromatic.",
      "A Negroni is bitter, herbal, and spirit-forward.",
      "These drinks are usually stirred, not shaken."
    ]
  },
  {
    name: "客人不知道点什么",
    method: "四步推荐法",
    tags: ["ask", "confirm", "recommend"],
    choices: ["1. 问风味", "2. 问基酒", "3. 问强度", "4. 给一个明确推荐"],
    lines: [
      "What kind of flavor do you usually enjoy?",
      "Do you prefer gin, rum, tequila, whisky, vodka, or something non-alcoholic?",
      "Would you like something refreshing or spirit-forward?",
      "Based on that, I recommend this cocktail."
    ]
  },
  {
    name: "客人要求少糖/少酸",
    method: "确认可调整项",
    tags: ["less sweet", "less sour", "customize"],
    choices: ["Less sweet: 少糖", "More citrusy: 酸感更明显", "Lighter: 酒感轻一点", "Balanced: 平衡"],
    lines: [
      "No problem. I can make it less sweet.",
      "Would you like it more citrusy or more balanced?",
      "Just to confirm, less sweet and on the rocks, right?",
      "I'll adjust the syrup and keep it fresh."
    ]
  },
  {
    name: "客人有过敏/忌口",
    method: "先确认，再替代",
    tags: ["allergy", "egg white", "nuts", "dairy"],
    choices: ["Egg white: 蛋清", "Dairy: 奶制品", "Nuts: 坚果", "Citrus: 柑橘"],
    lines: [
      "Any allergies or ingredients you avoid?",
      "This cocktail contains egg white. Is that okay for you?",
      "I can also make it without egg white.",
      "Would you like me to make the safer version?"
    ]
  },
  {
    name: "客人投诉不好喝",
    method: "道歉、定位、解决",
    tags: ["complaint", "remake", "adjust"],
    choices: ["Too sweet: 太甜", "Too sour: 太酸", "Too bitter: 太苦", "Too strong: 太烈"],
    lines: [
      "I'm sorry about that. Let me fix it for you.",
      "Is it too sweet, too sour, too bitter, or too strong?",
      "I can adjust it or remake it for you.",
      "Thank you for letting me know."
    ]
  },
  {
    name: "客人已经明显喝多",
    method: "礼貌但坚定",
    tags: ["responsible service", "water", "safety"],
    choices: ["Offer water", "Offer food if available", "Call a friend/taxi", "Do not argue"],
    lines: [
      "For your safety, I cannot serve another alcoholic drink right now.",
      "I can offer you water or a non-alcoholic drink instead.",
      "Would you like me to help you call a taxi or contact a friend?",
      "Thank you for understanding."
    ]
  },
  {
    name: "结账与续杯",
    method: "自然收尾",
    tags: ["tab", "bill", "round"],
    choices: ["Start a tab: 开账单", "Close the tab: 结账", "Another round: 再来一轮", "Split the bill: 分开付款"],
    lines: [
      "Would you like to start a tab or pay now?",
      "Can I get you another round?",
      "Would you like to close the tab?",
      "Would you like to split the bill?"
    ]
  }
];

const curriculum = [
  ["基础", "第 1 周：迎宾与第一句话", "目标：客人坐下 10 秒内自然开口。", ["Welcome in. What can I get started for you?", "Take your time.", "Let me know if you have any questions."], "每天练 10 次开场，录音检查语速。"],
  ["基础", "第 2 周：听不懂时怎么办", "目标：不会因为听不懂而慌。", ["Could you say that again, please?", "Sorry, did you say gin or ginger?", "Just to confirm..."], "练习复述客人需求：少糖、加冰、不要盐边。"],
  ["基础", "第 3 周：风味词 1 - 酸甜清爽", "目标：能解释 refreshing, citrusy, balanced。", ["It is bright and refreshing.", "It is citrusy and lightly sweet.", "This cocktail is balanced."], "用 3 句话分别解释 Mojito、Daiquiri、Margarita。"],
  ["基础", "第 4 周：风味词 2 - 苦、干、草本", "目标：能解释 Negroni、Martini 类酒。", ["It is bitter and herbal.", "It is dry and clean.", "It is spirit-forward."], "把 bitter 和 dry 区分开，各造 5 句。"],
  ["基础", "第 5 周：基酒英文", "目标：熟练问客人基酒偏好。", ["Do you prefer gin, rum, tequila, whisky, or vodka?", "What base spirit do you like?", "Would you like something non-alcoholic?"], "每天随机抽 5 个基酒做推荐。"],
  ["基础", "第 6 周：杯型、冰块、出品方式", "目标：会问 up / on the rocks / no ice。", ["Would you like that up or on the rocks?", "Would you like fresh ice?", "Would you like it in a rocks glass?"], "把 8 个客人要求翻译成英文确认句。"],
  ["推荐", "第 7 周：四步推荐法", "目标：先问再推荐，不盲推。", ["What kind of flavor do you usually enjoy?", "Would you like something refreshing or strong?", "Based on that, I recommend..."], "每晚用四步法模拟 5 个客人。"],
  ["推荐", "第 8 周：推荐清爽型鸡尾酒", "目标：推荐 Mojito、Daiquiri、Tom Collins、Paloma。", ["If you like mint and lime, try a Mojito.", "A Daiquiri is simple and balanced.", "A Paloma is fruity and refreshing."], "给每杯酒写 2 句推荐话术。"],
  ["推荐", "第 9 周：推荐酒感强的经典酒", "目标：推荐 Old Fashioned、Negroni、Martini、Manhattan。", ["An Old Fashioned is whisky-forward.", "A Negroni is bitter and herbal.", "A Martini is dry and clean."], "把 spirit-forward 练到能自然说出口。"],
  ["推荐", "第 10 周：给不懂鸡尾酒的客人解释", "目标：不用专业术语吓到客人。", ["It is like a fresh lime rum cocktail.", "It is strong but smooth.", "It is not very sweet."], "把 6 个专业词改成客人听得懂的话。"],
  ["推荐", "第 11 周：客人说 surprise me", "目标：安全地做惊喜推荐。", ["Any flavors you dislike?", "Any allergies?", "Do you want something light or strong?"], "练习 surprise me 前必须问的 3 个问题。"],
  ["推荐", "第 12 周：无酒精与低酒精推荐", "目标：不饮酒客人也能被照顾。", ["We have non-alcoholic options.", "I can make a lighter version.", "Would you like citrus, tea, or soda?"], "设计 4 句 mocktail 推荐。"],
  ["服务", "第 13 周：少糖、少酸、少烈调整", "目标：听懂并复述客人调整需求。", ["I can make it less sweet.", "I can make it a little lighter.", "I can add more citrus."], "练习 12 个调整句：less/more/light/strong。"],
  ["服务", "第 14 周：盐边、糖边、装饰物", "目标：能确认 rim 和 garnish。", ["Salt rim, sugar rim, or no rim?", "Would you like a lemon twist?", "I'll garnish it with mint."], "把常见 garnish 写成中英对照卡。"],
  ["服务", "第 15 周：等待、忙碌、延迟", "目标：忙的时候也能稳住客人。", ["I apologize for the wait.", "It will take about five minutes.", "Your order is next."], "模拟高峰期 5 组安抚话术。"],
  ["服务", "第 16 周：续杯、结账、分账", "目标：自然处理付款流程。", ["Another round?", "Would you like to close the tab?", "Would you like to split the bill?"], "练习 tab / bill / receipt / tip 的区别。"],
  ["服务", "第 17 周：投诉处理", "目标：不争辩，定位问题并解决。", ["I'm sorry about that.", "Is it too sweet, too sour, or too strong?", "Let me remake that for you."], "把 6 个投诉场景按 SOP 说一遍。"],
  ["服务", "第 18 周：过敏和忌口", "目标：会问 allergy / avoid / contain。", ["Any allergies or ingredients you avoid?", "This contains egg white.", "I can make it without dairy."], "背熟九大常见过敏原的英文。"],
  ["进阶", "第 19 周：负责任酒精服务", "目标：能礼貌拒绝继续供酒。", ["For your safety, I cannot serve another alcoholic drink right now.", "I can offer you water instead.", "Would you like help getting a taxi?"], "练习坚定但不冒犯的语气。"],
  ["进阶", "第 20 周：欧美客人口音与快语速", "目标：抓关键词，不逐字听。", ["Did you say less sweet?", "Just to confirm, no ice?", "Sorry, one more time please."], "看 10 分钟英文酒吧视频，只记关键词。"],
  ["进阶", "第 21 周：讲故事式推荐", "目标：让推荐更有高级感。", ["This is a classic from...", "It is simple, elegant, and balanced.", "It is one of our most popular drinks."], "为 5 杯店内招牌写英文故事。"],
  ["进阶", "第 22 周：处理多人点单", "目标：多人同时点单不乱。", ["Let me repeat the order.", "One Mojito, two Margaritas, and one Negroni.", "Is that all for now?"], "模拟 4 人桌点单复述。"],
  ["进阶", "第 23 周：个性化推荐", "目标：根据年龄、场景、餐食、天气推荐。", ["For a hot day, I recommend...", "With spicy food, this works well.", "For a first cocktail, I suggest..."], "每天写 3 个场景推荐。"],
  ["进阶", "第 24 周：综合实战周", "目标：完成 20 个真实吧台场景。", ["Ask, confirm, recommend, serve, solve.", "Thank you for waiting.", "Enjoy your drink."], "把 20 个场景录音，自评自然度、准确度、礼貌度。"]
].map(([phase, title, goal, phrases, homework], index) => ({ week: index + 1, phase, title, goal, phrases, homework }));

const phrases = terms.map((term) => ({ text: term.word, meaning: term.cn }));

const questions = [
  ["迎宾", "客人刚坐下，最自然的一句是？", "Welcome in. What can I get started for you?", ["Welcome in. What can I get started for you?", "You drink what?", "Give me money first.", "This is cocktail."]],
  ["询问口味", "如何问客人想喝清爽还是酒感强？", "Are you in the mood for something refreshing or spirit-forward?", ["Are you in the mood for something refreshing or spirit-forward?", "Do you hate strong drinks?", "What alcohol number?", "You want expensive one?"]],
  ["推荐", "客人喜欢薄荷和青柠，你推荐什么更合理？", "I recommend a Mojito.", ["I recommend a Mojito.", "I recommend a Martini.", "I recommend neat whisky.", "I recommend absinthe."]],
  ["服务确认", "on the rocks 的意思是？", "served over ice", ["served over ice", "served without ice", "served hot", "served with salt only"]],
  ["服务确认", "up 在鸡尾酒服务里通常表示？", "served chilled without ice in the glass", ["served chilled without ice in the glass", "served with crushed ice", "served in a beer glass", "served sweeter"]],
  ["问题处理", "客人说太甜，专业回应是？", "I can adjust it or remake it for you.", ["I can adjust it or remake it for you.", "No, it is correct.", "You ordered it.", "Drink water."]],
  ["安全", "哪一句能礼貌确认过敏？", "Any allergies or ingredients you avoid?", ["Any allergies or ingredients you avoid?", "Are you sick?", "You cannot drink egg?", "Why are you allergic?"]],
  ["安全", "明显醉酒客人还要酒，较专业的说法是？", "For your safety, I cannot serve another alcoholic drink right now.", ["For your safety, I cannot serve another alcoholic drink right now.", "You are drunk, go away.", "No more because I say so.", "Pay first then maybe."]],
  ["推荐", "spirit-forward 更接近中文哪个意思？", "酒感明显", ["酒感明显", "完全无酒精", "特别甜", "带奶油味"]],
  ["风味", "dry 在鸡尾酒描述里通常不是“干燥”，而是？", "不甜或偏干", ["不甜或偏干", "加很多冰", "必须加盐", "颜色很深"]]
].map(([tag, question, answer, options]) => ({ tag, question, answer, options }));

const scenarios = [
  ["客人不知道点什么", "Guest: I don't know what to drink. Can you recommend something?", ["Of course. What kind of flavor do you usually enjoy?", "Do you prefer gin, rum, tequila, whisky, vodka, or something non-alcoholic?", "Would you like something refreshing or spirit-forward?", "Based on that, I recommend a Daiquiri. It is bright, balanced, and refreshing."]],
  ["客人要求少糖", "Guest: I like Margaritas, but not too sweet.", ["No problem. I can make it less sweet.", "Would you like it with salt on the rim?", "Would you like it up or on the rocks?", "Great. I'll make it fresh with more lime and less syrup."]],
  ["客人投诉太烈", "Guest: Sorry, this is too strong for me.", ["I'm sorry about that.", "I can adjust it and make it lighter for you.", "Would you prefer something longer with soda or juice?", "Let me remake that for you."]],
  ["确认蛋清过敏", "Guest orders a cocktail with egg white.", ["This cocktail contains egg white.", "Any allergies or ingredients you avoid?", "I can also make it without egg white.", "Would you like me to make the safer version?"]],
  ["拒绝继续供酒", "Guest appears intoxicated and asks for another shot.", ["For your safety, I cannot serve another alcoholic drink right now.", "I can offer you water or a non-alcoholic drink instead.", "Would you like help getting a taxi or contacting a friend?", "Thank you for understanding."]],
  ["多人点单复述", "Four guests order quickly at the same time.", ["Let me repeat the order to make sure I got it right.", "One Mojito, two Margaritas, and one Negroni.", "One Margarita is less sweet and on the rocks, right?", "Great. I'll get those started for you."]]
].map(([name, prompt, lines]) => ({ name, prompt, lines }));

const state = {
  view: "course",
  category: "all",
  phase: "all",
  recipeIndex: 0,
  quizIndex: 0,
  quizCorrect: 0,
  quizAnswered: 0,
  streak: 0,
  selectedSteps: [],
  known: new Set(JSON.parse(localStorage.getItem("cocktailKnownTerms") || "[]"))
};

const views = {
  course: document.querySelector("#courseView"),
  cards: document.querySelector("#cardsView"),
  recipes: document.querySelector("#recipesView"),
  quiz: document.querySelector("#quizView"),
  practice: document.querySelector("#practiceView")
};

function saveKnown() {
  localStorage.setItem("cocktailKnownTerms", JSON.stringify([...state.known]));
}

function updateProgress() {
  const percent = Math.round((state.known.size / terms.length) * 100);
  document.querySelector("#progressText").textContent = `${percent}%`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
  document.querySelector("#knownCount").textContent = state.known.size;
  document.querySelector("#quizScore").textContent = `${state.quizCorrect}/${state.quizAnswered}`;
  document.querySelector("#streakCount").textContent = state.streak;
}

function setView(view) {
  state.view = view;
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  Object.entries(views).forEach(([name, element]) => {
    element.classList.toggle("active", name === view);
  });
}

function renderCourse() {
  const query = document.querySelector("#courseSearch").value.trim().toLowerCase();
  const filtered = curriculum.filter((item) => {
    const inPhase = state.phase === "all" || item.phase === state.phase;
    const text = [item.title, item.goal, item.phrases.join(" "), item.homework].join(" ").toLowerCase();
    return inPhase && text.includes(query);
  });

  document.querySelector("#courseGrid").innerHTML = filtered.map((item) => `
    <article class="course-card">
      <div class="term-topline">
        <span class="badge">${item.phase}</span>
        <strong>第 ${item.week} 周</strong>
      </div>
      <h2>${item.title}</h2>
      <p class="definition">${item.goal}</p>
      <h3>本周核心句</h3>
      <ul>${item.phrases.map((phrase) => `<li>${phrase}</li>`).join("")}</ul>
      <h3>练习任务</h3>
      <p class="example">${item.homework}</p>
    </article>
  `).join("");
}

function renderTerms() {
  const query = document.querySelector("#termSearch").value.trim().toLowerCase();
  const filtered = terms.filter((term) => {
    const inCategory = state.category === "all" || term.category === state.category;
    const inSearch = [term.word, term.cn, term.definition, term.example].join(" ").toLowerCase().includes(query);
    return inCategory && inSearch;
  });

  document.querySelector("#termGrid").innerHTML = filtered.map((term) => `
    <article class="term-card">
      <div class="term-topline">
        <span class="badge">${categoryNames[term.category]}</span>
        <button class="known-toggle ${state.known.has(term.word) ? "active" : ""}" data-known="${term.word}" aria-label="标记为掌握">✓</button>
      </div>
      <div>
        <h2>${term.word}</h2>
        <div class="phonetic">${term.cn}</div>
      </div>
      <p class="definition">${term.definition}</p>
      <p class="example">${term.example}</p>
    </article>
  `).join("");
}

function renderRecipes() {
  const list = document.querySelector("#recipeList");
  list.innerHTML = recipes.map((recipe, index) => `
    <button class="${index === state.recipeIndex ? "active" : ""}" data-recipe="${index}">${recipe.name}</button>
  `).join("");

  const recipe = recipes[state.recipeIndex];
  document.querySelector("#recipeDetail").innerHTML = `
    <h2>${recipe.name}</h2>
    <div class="recipe-meta">
      <span>${recipe.method}</span>
      ${recipe.tags.map((item) => `<span>${item}</span>`).join("")}
    </div>
    <h3>可推荐选项</h3>
    <ul>${recipe.choices.map((item) => `<li>${item}</li>`).join("")}</ul>
    <h3>可直接说的英文</h3>
    <ol>${recipe.lines.map((line) => `<li>${line}</li>`).join("")}</ol>
  `;
}

function renderQuiz() {
  const current = questions[state.quizIndex % questions.length];
  document.querySelector("#quizTag").textContent = current.tag;
  document.querySelector("#quizProgress").textContent = `第 ${(state.quizIndex % questions.length) + 1} 题 / 共 ${questions.length} 题`;
  document.querySelector("#quizQuestion").textContent = current.question;
  document.querySelector("#quizFeedback").textContent = "";
  document.querySelector("#quizOptions").innerHTML = current.options.map((option) => `
    <button data-answer="${option}">${option}</button>
  `).join("");
}

function answerQuiz(answer, button) {
  const current = questions[state.quizIndex % questions.length];
  const isCorrect = answer === current.answer;
  state.quizAnswered += 1;
  state.quizCorrect += isCorrect ? 1 : 0;
  state.streak = isCorrect ? state.streak + 1 : 0;

  document.querySelectorAll("#quizOptions button").forEach((optionButton) => {
    optionButton.disabled = true;
    if (optionButton.dataset.answer === current.answer) optionButton.classList.add("correct");
  });
  if (!isCorrect) button.classList.add("wrong");
  document.querySelector("#quizFeedback").textContent = isCorrect ? "答对了。这句话在吧台上自然、礼貌。" : `不太对。建议说：${current.answer}`;
  updateProgress();
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function renderPractice() {
  const scenario = scenarios[state.recipeIndex % scenarios.length];
  document.querySelector("#practiceName").textContent = scenario.name;
  document.querySelector("#practicePrompt").textContent = scenario.prompt;
  document.querySelector("#stepBank").innerHTML = shuffle(scenario.lines).map((step) => `
    <button data-step="${step}">${step}</button>
  `).join("");
  renderSelectedSteps();
  renderPhrase();
}

function renderSelectedSteps() {
  document.querySelector("#dropZone").innerHTML = state.selectedSteps.map((step) => `<li>${step}</li>`).join("");
}

function renderPhrase() {
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  document.querySelector("#phraseText").textContent = phrase.text;
  document.querySelector("#phraseMeaning").textContent = phrase.meaning;
}

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll("[data-phase]").forEach((button) => {
  button.addEventListener("click", () => {
    state.phase = button.dataset.phase;
    document.querySelectorAll("[data-phase]").forEach((item) => item.classList.toggle("active", item === button));
    renderCourse();
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach((item) => item.classList.toggle("active", item === button));
    renderTerms();
  });
});

document.querySelector("#courseSearch").addEventListener("input", renderCourse);
document.querySelector("#termSearch").addEventListener("input", renderTerms);

document.querySelector("#termGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-known]");
  if (!button) return;
  const word = button.dataset.known;
  if (state.known.has(word)) state.known.delete(word);
  else state.known.add(word);
  saveKnown();
  renderTerms();
  updateProgress();
});

document.querySelector("#recipeList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-recipe]");
  if (!button) return;
  state.recipeIndex = Number(button.dataset.recipe);
  state.selectedSteps = [];
  renderRecipes();
  renderPractice();
});

document.querySelector("#quizOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-answer]");
  if (!button || button.disabled) return;
  answerQuiz(button.dataset.answer, button);
});

document.querySelector("#nextQuestion").addEventListener("click", () => {
  state.quizIndex += 1;
  renderQuiz();
});

document.querySelector("#stepBank").addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  state.selectedSteps.push(button.dataset.step);
  button.remove();
  renderSelectedSteps();
});

document.querySelector("#clearSteps").addEventListener("click", () => {
  state.selectedSteps = [];
  document.querySelector("#practiceFeedback").textContent = "";
  renderPractice();
});

document.querySelector("#checkSteps").addEventListener("click", () => {
  const expected = scenarios[state.recipeIndex % scenarios.length].lines;
  const correct = expected.length === state.selectedSteps.length && expected.every((step, index) => step === state.selectedSteps[index]);
  document.querySelector("#practiceFeedback").textContent = correct ? "顺序正确：先理解客人，再确认细节，最后推荐或解决。" : "再试一次：通常先问/确认，再说明，再给选择或解决方案。";
});

document.querySelector("#newPhrase").addEventListener("click", renderPhrase);

document.querySelector("#resetProgress").addEventListener("click", () => {
  state.known.clear();
  state.quizCorrect = 0;
  state.quizAnswered = 0;
  state.streak = 0;
  saveKnown();
  renderTerms();
  updateProgress();
});

renderCourse();
renderTerms();
renderRecipes();
renderQuiz();
renderPractice();
updateProgress();
