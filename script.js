const DEV_ACCESS_KEY = "nova-dev";
const LANG_STORAGE_KEY = "nova_restaurant_lang_v1";
const DEV_SESSION_KEY = "nova_restaurant_dev_unlocked_v1";
const EMBED_STORAGE_KEY = "nova_restaurant_custom_html_v1";
const PUBLISHED_HTML_KEY = "nova_restaurant_published_html_v1";
const PUBLISHED_SCRIPTS_KEY = "nova_restaurant_published_scripts_v1";
const PUBLISHED_MODE_KEY = "nova_restaurant_published_mode_v1";
const EMBED_MODE_KEY = "nova_restaurant_embed_mode_v1";
const HIDE_BOOKING_KEY = "nova_restaurant_hide_booking_v1";
const THEME_STORAGE_KEY = "nova_restaurant_theme_v1";
const FULL_SANDBOX_FLAGS = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox";

const I18N = {
  en: {
    docTitle: "NOVA | Modern Japanese Cuisine & Omakase",
    skipLink: "Skip to main content",
    brandSub: "ノヴァ・現代日本料理",
    navPhilosophy: "Philosophy",
    navMenu: "Menu",
    navAtmosphere: "Atmosphere",
    navEmbed: "HTML Embed",
    navVisit: "Visit",
    navReserveBtn: "Reserve a Seat",
    langLabel: "Language",

    heroImgAlt: "Nova Restaurant hinoki cypress omakase counter with handmade stoneware and seasonal Japanese plates",
    heroSeal: "旬の味・和食",
    heroKicker: "Contemporary Japanese Dining & Omakase",
    heroTitle: "Where Quiet Fire<br />Meets Seasonal Craft.",
    heroLead:
      "At <strong>Nova Restaurant</strong>, classical Edomae technique and Kyoto <em>kaiseki</em> sensibility meet white-oak <em>binchotan</em> hearth cooking—celebrating peak-season seafood, aged dashi, and thoughtful hospitality.",
    heroCtaBook: "Book Omakase",
    heroCtaMenu: "Explore the Menu",
    heroCtaEmbed: "Open HTML Embed",
    factSeatingsLabel: "Seatings",
    factSeatingsVal: "Tue–Sun · 5:30 PM & 8:15 PM",
    factExperienceLabel: "Experience",
    factExperienceVal: "10-Seat Hinoki Counter & Dining Room",
    factAddressLabel: "Address",
    factAddressVal: "418 Mercer Alley, Arts District",

    philImgAlt: "Close-up of Edomae otoro and Hokkaido uni nigiri on dark kintsugi ceramic",
    philCaptionTitle: "Edomae Progression",
    philCaptionSub: "Dry-aged Hon-Maguro & Bafun Uni",
    philEyebrow: "01 · Culinary Philosophy · 料理哲学",
    philTitle: "Guided by <em>Shun</em>—the fleeting peak of each season.",
    philP1:
      "Every evening at Nova begins before dawn at coastal fish auctions and local heirloom farms. Rather than heavy sauces, we rely on aged red vinegar <em>akazu</em> shari, slow-steeped Rishiri kombu dashi, and patient dry-aging to coax quiet depth from pure ingredients.",
    philP2:
      "Our dining room pairs charred cedar and pale hinoki wood with handcrafted Bizen and Shigaraki ceramics, creating a calm sanctuary where guests watch each course come together inches from the hearth.",
    pillar1Title: "旬 · Shun",
    pillar1Desc: "Micro-seasonal menus shifting every three weeks with wild line-caught fish and mountain sansai.",
    pillar2Title: "備長炭 · Binchotan",
    pillar2Desc: "Smokeless Kishu white oak charcoal sears A5 Miyazaki wagyu and black cod to crisp delicacy.",
    pillar3Title: "江戸前 · Edomae",
    pillar3Desc: "Traditional kombu-jime curing and temperature-calibrated shari served piece by piece.",

    menuEyebrow: "02 · Seasonal Offerings · お品書き",
    menuTitle: "The Evening Menu",
    menuNote:
      "Choose the twelve-course counter omakase or compose an evening from our sushi bar, binchotan robata, and artisanal sake cellar.",
    tabOmakase: "Omakase Tasting",
    tabSushi: "Edomae Nigiri & Sashimi",
    tabRobata: "Robata & Kaiseki",
    tabDrinks: "Sake & Uji Tea",

    atmEyebrow: "03 · Space & Hospitality · 空間",
    atmTitle: "Intimate Spaces Shaped by Shadow & Warm Timber.",
    atmLead:
      "Designed around Japanese principles of <em>ma</em> (intentional negative space), Nova seats forty guests across three distinct settings—each tuned for unhurried conversation and sensory focus.",
    space1Title: "The Hinoki Counter",
    space1Desc: "10 seats · Chef-guided 12-course omakase progression",
    space2Title: "Main Dining Hall",
    space2Desc: "22 seats · À la carte kaiseki, robata & sommelier pairings",
    space3Title: "Kiri Private Salon",
    space3Desc: "Up to 8 guests · Acoustic cedar screens & bespoke tasting menu",
    atmImgAlt: "Minimalist contemporary Japanese dining room with slatted wood, paper lantern glow, and ikebana",
    atmCaptionTitle: "Main Dining Room",
    atmCaptionSub: "Shoji light, charred cedar & seasonal ikebana",

    embedEyebrow: "04 · Developer Workspace · 開発者ツール",
    devBadge: "Developer Only",
    embedTitle: "Embed Custom HTML & Share Nova Anywhere",
    embedNote:
      "Paste custom HTML/CSS—such as a reservation widget, interactive map, chef announcement, or promo card—to render it live inside Nova's sandboxed embed frame, or copy Nova's standalone HTML widget.",
    exitDevBtn: "Lock Developer Mode",
    editorTitle: "HTML Embed Input",
    editorAriaLabel: "HTML code to embed",
    presetKaiseki: "Seasonal Banner",
    presetHours: "Chef Note & Hours",
    presetWidget: "External Widget",
    presetBlank: "Blank",
    allowScriptsLabel: "Allow scripts inside sandbox",
    directModeLabel: "Direct widget mode (for external <script> embeds)",
    resetBtn: "Reset",
    saveBtn: "Save",
    renderBtn: "Render HTML",
    previewTitle: "Live Embedded Output",
    widthFull: "Full",
    widthCard: "Card",
    portableEyebrow: "Portable HTML Snippet",
    portableTitle: "Embed Nova Restaurant on Another Website",
    portableDesc:
      "Copy this self-contained HTML block to embed a styled Nova Restaurant introduction card (with Japanese cuisine highlights, hours, and booking link) onto any blog, portfolio, or CMS page.",
    copyEmbedBtn: "Copy Embed HTML",
    copiedEmbedBtn: "Copied HTML!",
    loadEmbedBtn: "Test in Live Studio Above",

    resEyebrow: "04 · Reservations & Hours · ご予約",
    resTitle: "Reserve Your Evening at Nova.",
    resLead:
      "Omakase counter seatings open on the first of each month at 10:00 AM. Walk-ins are warmly welcomed at our six-seat sake bar as space permits.",
    hoursHeading: "Hours",
    hoursBody: 'Tuesday – Sunday<br />5:30 PM – 10:30 PM<br /><span class="muted">Closed Mondays</span>',
    locationHeading: "Location",
    locationBody: '418 Mercer Alley<br />Arts District<br /><span class="muted">Valet behind cedar courtyard</span>',
    contactHeading: "Contact",
    contactBody: 'concierge@novajapanese.example<br />(555) 248-9014<br /><span class="muted">Private events up to 8 guests</span>',
    formTitle: "Request a Table",
    labelName: "Full Name",
    placeholderName: "Kenji Takahashi",
    labelEmail: "Email",
    placeholderEmail: "you@example.com",
    labelDate: "Date",
    labelTime: "Seating",
    labelGuests: "Guests",
    guestOpt1: "1 Guest",
    guestOpt2: "2 Guests",
    guestOpt4: "4 Guests",
    guestOpt6: "6 Guests",
    guestOpt8: "8 Guests (Private)",
    labelExperience: "Dining Experience",
    expOptOmakase: "12-Course Hinoki Omakase (¥28,000 / guest)",
    expOptAlaCarte: "Main Dining Room · Kaiseki & Robata",
    expOptPrivate: "Kiri Private Salon (6–8 Guests)",
    labelNotes: "Dietary Notes or Occasion",
    placeholderNotes: "Allergies, shellfish restrictions, or celebration details...",
    submitBtn: "Request Reservation",
    formError: "Please provide your name, a valid email address, and preferred date.",
    formSuccess: "Arigato gozaimasu, {name}. Your inquiry for {guests} guest(s) on {date} at {time} ({experience}) has been recorded.",

    devModalEyebrow: "Developer Access",
    devModalTitle: "Unlock HTML Embed Studio",
    devModalDesc:
      "The HTML Embed Studio is restricted to developers. Enter the developer access key to unlock custom HTML embedding and portable widget export.",
    devKeyLabel: "Developer Key",
    devKeyHint: "Default key: nova-dev (or open with ?dev=1)",
    devInvalidKey: "Incorrect developer key. Please try again.",
    cancelBtn: "Cancel",
    unlockBtn: "Unlock Studio",
    devTriggerLocked: "Developer Mode",
    devTriggerUnlocked: "Developer Mode: Active (Lock)",

    footerBrand: "NOVA RESTAURANT",
    footerTagline: "Contemporary Japanese Cuisine · Edomae Omakase · Binchotan",
    footerResLink: "Reservations",
    footerCopy: "Nova Restaurant. Crafted with omotenashi.",

    statusReady: "Ready — live preview updates as you edit or click Render HTML.",
    statusSavedLoaded: "Loaded your saved custom HTML from browser storage.",
    statusLiveUpdated: "Live preview updated.",
    statusRendered: "Rendered HTML inside sandboxed preview.",
    statusScriptsOn: "Scripts enabled inside isolated iframe sandbox.",
    statusScriptsOff: "Strict sandbox active (scripts disabled).",
    statusSaved: "Saved custom HTML locally in this browser.",
    statusReset: "Reset to default Seasonal Banner HTML.",
    statusPresetLoaded: 'Loaded "{name}" template.',
    statusClipboardFail: "Clipboard unavailable — select and copy the snippet manually.",
    statusPortableLoaded: "Loaded Nova's portable card HTML into the live preview.",
    siteSlotEyebrow: "Live Embedded Section on Website",
    editSlotBtn: "Edit in HTML Studio",
    unpublishBtn: "Remove from Website",
    publishBtn: "Embed on Website",
    statusPublished: "Embedded HTML into the live Nova Restaurant website above.",
    statusUnpublished: "Removed custom HTML embed from the public website.",
    statusDirectMode: "Direct widget mode active — external <script> tags execute natively.",
    statusAutoDirect: "Detected external <script src>; switched to Direct widget mode.",
    hideBookingLabel: "Hide built-in booking function",
    baseThemeLabel: "Base Colour",
    themeLightBtn: "Light (Washi)",
    themeDarkBtn: "Dark (Sumi)",
    visitOnlyEyebrow: "04 · Hours & Location · 店舗案内",
    visitOnlyTitle: "Visit Nova Restaurant.",
    visitOnlyLead: "Join us in the Arts District for seasonal Edomae omakase, kaiseki, and binchotan dining.",
    charsUnit: "chars"
  },

  zh: {
    docTitle: "NOVA | 现代日本料理与板前 Omakase",
    skipLink: "跳至主要内容",
    brandSub: "ノヴァ・现代日本料理",
    navPhilosophy: "料理哲学",
    navMenu: "季节菜单",
    navAtmosphere: "空间氛围",
    navEmbed: "HTML 嵌入",
    navVisit: "预订信息",
    navReserveBtn: "预订席位",
    langLabel: "语言",

    heroImgAlt: "Nova 餐厅桧木板前吧台与手工陶器及应季日本料理",
    heroSeal: "旬の味・和食",
    heroKicker: "当代日本料理 · 板前 Omakase",
    heroTitle: "静谧炭火间，<br />尽显旬味匠心。",
    heroLead:
      "在 <strong>Nova 餐厅</strong>，传统江户前寿司技法、京都<em>怀石</em>美学与纪州<em>备长炭</em>炙烤相融——严选时令海产、慢熬高汤，以诚挚款待之心呈献每一席。",
    heroCtaBook: "预约板前 Omakase",
    heroCtaMenu: "浏览晚市菜单",
    heroCtaEmbed: "打开 HTML 嵌入",
    factSeatingsLabel: "入席时段",
    factSeatingsVal: "周二至周日 · 17:30 与 20:15",
    factExperienceLabel: "用餐空间",
    factExperienceVal: "10 席桧木板前吧台及主厅",
    factAddressLabel: "餐厅地址",
    factAddressVal: "艺术区 Mercer Alley 418 号",

    philImgAlt: "金缮黑陶盘上的熟成本鲔大腹与北海道海胆江户前握寿司",
    philCaptionTitle: "江户前料理序曲",
    philCaptionSub: "熟成本鲔鱼 · 北海道马粪海胆",
    philEyebrow: "01 · 料理哲学 · Culinary Philosophy",
    philTitle: "遵循<em>「旬」</em>之韵律——捕捉食材最璀璨的时令瞬间。",
    philP1:
      "Nova 的每一个夜晚，皆始于清晨渔港竞拍与本地有机农园的甄选。我们舍弃繁复酱汁，以陈酿赤醋舎利、利尻昆布慢萃高汤与耐心干式熟成，唤醒食材本真的深邃风味。",
    philP2:
      "餐厅空间以烧杉木、温润桧木搭配手工备前与信乐陶器，让宾客在宁静氛围中近距离欣赏料理人于炭火与刀工间的从容演绎。",
    pillar1Title: "旬 · 时令严选",
    pillar1Desc: "每三周依时令微调菜单，呈献野生海钓鲜鱼与山野时蔬。",
    pillar2Title: "备长炭 · 炭火炙烤",
    pillar2Desc: "无烟纪州白橡木备长炭高温锁鲜，赋予宫崎 A5 和牛与银鳕鱼酥香脂韵。",
    pillar3Title: "江户前 · 熟成握制",
    pillar3Desc: "古法昆布渍熟成搭配温控赤醋饭，逐贯现握呈上。",

    menuEyebrow: "02 · 应季献立 · お品書き",
    menuTitle: "晚市赏味菜单",
    menuNote: "您可选择十二道式桧木板前 Omakase，亦可在主厅自由点选江户前握寿司、备长炭炉端烧与精选清酒。",
    tabOmakase: "Omakase 会席套餐",
    tabSushi: "江户前握寿司与刺身",
    tabRobata: "备长炭炉端与怀石",
    tabDrinks: "清酒与宇治茶饮",

    atmEyebrow: "03 · 空间与款待 · 空間",
    atmTitle: "光影与原木交织的静谧席间。",
    atmLead:
      "汲取日本美学中的<em>「间」</em>（留白之意），Nova 仅设四十席，分为三个各具韵味的空间，让对话与味觉同样从容。",
    space1Title: "桧木板前吧台",
    space1Desc: "10 席 · 料理长主理十二道式 Omakase 赏味体验",
    space2Title: "主用餐大厅",
    space2Desc: "22 席 · 单点怀石料理、炭火炉端烧与侍酒师配酒",
    space3Title: "桐之间私人包厢",
    space3Desc: "至多 8 位 · 杉木格栅静谧包厢与定制会席菜单",
    atmImgAlt: "配备木格栅、和纸灯笼光影与花道插花的现代日式餐厅内景",
    atmCaptionTitle: "主用餐大厅",
    atmCaptionSub: "障子柔光、烧杉木与季节花道",

    embedEyebrow: "04 · 开发者工作区 · 開発者ツール",
    devBadge: "仅限开发者",
    embedTitle: "嵌入自定义 HTML 与分享 Nova 卡片",
    embedNote:
      "在此粘贴自定义 HTML/CSS（如预订挂件、交互地图、主厨公告或推广横幅），即可在安全沙盒内实时预览，或复制独立 Nova 介绍卡片代码嵌入其他网站。",
    exitDevBtn: "锁定开发者模式",
    editorTitle: "HTML 嵌入代码编辑",
    editorAriaLabel: "要嵌入的 HTML 代码",
    presetKaiseki: "季节限定横幅",
    presetHours: "主厨手记与营业时间",
    presetWidget: "第三方挂件模板",
    presetBlank: "空白模板",
    allowScriptsLabel: "允许在沙盒内运行脚本",
    directModeLabel: "直接挂件模式（支持外部 <script> 嵌入）",
    resetBtn: "重置",
    saveBtn: "保存",
    renderBtn: "渲染 HTML",
    previewTitle: "实时嵌入预览",
    widthFull: "全宽",
    widthCard: "卡片",
    portableEyebrow: "便携式 HTML 代码片段",
    portableTitle: "将 Nova 餐厅卡片嵌入其他网站",
    portableDesc:
      "复制下方独立 HTML 代码块，即可将带有日本料理特色、营业时间与预订入口的 Nova 介绍卡片嵌入任意博客、作品集或 CMS 页面。",
    copyEmbedBtn: "复制嵌入 HTML",
    copiedEmbedBtn: "已复制 HTML！",
    loadEmbedBtn: "在上方实时预览中测试",

    resEyebrow: "04 · 预订与营业信息 · ご予約",
    resTitle: "预约您的 Nova 夜晚。",
    resLead: "板前 Omakase 席位每月 1 日上午 10:00 开放下月预订；六席清酒吧台亦欢迎当晚现场小酌候位。",
    hoursHeading: "营业时间",
    hoursBody: '周二至周日<br />17:30 – 22:30<br /><span class="muted">周一公休</span>',
    locationHeading: "餐厅位置",
    locationBody: '艺术区 Mercer Alley 418 号<br />杉木庭院后方<br /><span class="muted">提供代客泊车服务</span>',
    contactHeading: "联系方式",
    contactBody: 'concierge@novajapanese.example<br />(555) 248-9014<br /><span class="muted">支持最多 8 人私人包席</span>',
    formTitle: "在线预订申请",
    labelName: "姓名",
    placeholderName: "张明远 / Kenji Takahashi",
    labelEmail: "电子邮箱",
    placeholderEmail: "you@example.com",
    labelDate: "预订日期",
    labelTime: "入席时段",
    labelGuests: "用餐人数",
    guestOpt1: "1 位宾客",
    guestOpt2: "2 位宾客",
    guestOpt4: "4 位宾客",
    guestOpt6: "6 位宾客",
    guestOpt8: "8 位宾客（私享包厢）",
    labelExperience: "体验类型",
    expOptOmakase: "十二道式桧木板前 Omakase（¥28,000 / 位）",
    expOptAlaCarte: "主厅单点 · 怀石与备长炭炉端",
    expOptPrivate: "桐之间私人包厢（6–8 位）",
    labelNotes: "饮食禁忌或纪念日备注",
    placeholderNotes: "请告知过敏食材、忌口或庆生等特别安排...",
    submitBtn: "提交预订请求",
    formError: "请填写您的姓名、有效电子邮箱及期望日期。",
    formSuccess: "非常感谢，{name}。您于 {date} {time} 的 {guests} 位席位申请（{experience}）已记录。",

    devModalEyebrow: "开发者验证",
    devModalTitle: "解锁 HTML 嵌入工作室",
    devModalDesc: "HTML 嵌入功能仅对开发者开放。请输入开发者密钥以启用自定义 HTML 嵌入与便携卡片导出。",
    devKeyLabel: "开发者密钥",
    devKeyHint: "默认密钥：nova-dev（或通过 ?dev=1 访问）",
    devInvalidKey: "开发者密钥不正确，请重试。",
    cancelBtn: "取消",
    unlockBtn: "解锁工具",
    devTriggerLocked: "开发者模式",
    devTriggerUnlocked: "开发者模式：已开启（锁定）",

    footerBrand: "NOVA RESTAURANT",
    footerTagline: "当代日本料理 · 江户前 Omakase · 纪州备长炭",
    footerResLink: "在线预订",
    footerCopy: "Nova Restaurant. 秉持一期一会之款待。",

    statusReady: "就绪 — 编辑代码或点击「渲染 HTML」即可实时更新预览。",
    statusSavedLoaded: "已从浏览器本地存储加载您保存的自定义 HTML。",
    statusLiveUpdated: "实时预览已更新。",
    statusRendered: "已在隔离沙盒内渲染 HTML。",
    statusScriptsOn: "已在隔离 iframe 沙盒内启用脚本。",
    statusScriptsOff: "严格沙盒模式已开启（脚本已禁用）。",
    statusSaved: "自定义 HTML 已保存至当前浏览器。",
    statusReset: "已重置为默认「季节限定横幅」HTML。",
    statusPresetLoaded: "已加载「{name}」模板。",
    statusClipboardFail: "剪贴板不可用，请手动选中并复制代码。",
    statusPortableLoaded: "已将 Nova 便携卡片 HTML 加载至实时预览。",
    siteSlotEyebrow: "网站实时嵌入区块",
    editSlotBtn: "在 HTML 工作室中编辑",
    unpublishBtn: "从网站移除",
    publishBtn: "嵌入到网站",
    statusPublished: "已将自定义 HTML 嵌入上方 Nova 餐厅网站区块。",
    statusUnpublished: "已从公开网站移除自定义 HTML 嵌入区块。",
    statusDirectMode: "已开启直接挂件模式 — 外部 <script> 脚本将原生运行。",
    statusAutoDirect: "检测到外部 <script src>，已自动切换为直接挂件模式。",
    hideBookingLabel: "隐藏内置预订功能",
    baseThemeLabel: "基础配色",
    themeLightBtn: "浅色（和纸）",
    themeDarkBtn: "深色（墨韵）",
    visitOnlyEyebrow: "04 · 营业时间与地址 · 店舗案内",
    visitOnlyTitle: "莅临 Nova 餐厅。",
    visitOnlyLead: "欢迎于艺术区品鉴应季江户前 Omakase、怀石料理与纪州备长炭佳肴。",
    charsUnit: "字符"
  },

  ja: {
    docTitle: "NOVA | 現代日本料理・おまかせ",
    skipLink: "メインコンテンツへ移動",
    brandSub: "ノヴァ・現代日本料理",
    navPhilosophy: "料理哲学",
    navMenu: "お品書き",
    navAtmosphere: "空間",
    navEmbed: "HTML埋め込み",
    navVisit: "店舗・ご予約",
    navReserveBtn: "席を予約する",
    langLabel: "言語",

    heroImgAlt: "手造りの陶器と季節の和食が並ぶNovaの檜カウンター",
    heroSeal: "旬の味・和食",
    heroKicker: "現代日本料理・カウンターおまかせ",
    heroTitle: "静かな炭火と<br />旬の技が響き合う。",
    heroLead:
      "<strong>Nova Restaurant</strong>では、江戸前の仕事と京都<em>懐石</em>の繊細さ、紀州<em>備長炭</em>の火入れを融合。最盛期の魚介と熟成出汁、心尽くしのおもてなしをお届けします。",
    heroCtaBook: "おまかせを予約",
    heroCtaMenu: "お品書きを見る",
    heroCtaEmbed: "HTML埋め込みを開く",
    factSeatingsLabel: "営業時間",
    factSeatingsVal: "火–日 · 17:30 / 20:15（二部制）",
    factExperienceLabel: "お席",
    factExperienceVal: "檜カウンター10席・ダイニング",
    factAddressLabel: "所在地",
    factAddressVal: "アーツディストリクト Mercer Alley 418",

    philImgAlt: "金継ぎの黒皿に盛られた熟成大トロと北海道バフンウニの握り",
    philCaptionTitle: "江戸前の一貫",
    philCaptionSub: "熟成生本鮪と北海道バフンウニ",
    philEyebrow: "01 · 料理哲学 · Culinary Philosophy",
    philTitle: "<em>「旬」</em>に寄り添い、素材の頂点を引き出す。",
    philP1:
      "Novaの一日は夜明け前の魚市場と契約農家との対話から始まります。過度な調味は避け、熟成赤酢のシャリ、利尻昆布の出汁、丁寧な熟成によって素材の静かな旨味を際立たせます。",
    philP2:
      "焼杉と檜の設えに備前焼や信楽焼の器を合わせ、炭火のぬくもりと職人の所作を間近に感じる落ち着いた空間を整えました。",
    pillar1Title: "旬 · 季節の移ろい",
    pillar1Desc: "約三週間ごとに献立を更新し、一本釣りの鮮魚や山の山菜を供します。",
    pillar2Title: "備長炭 · 紀州の炭火",
    pillar2Desc: "煙の少ない紀州備長炭で宮崎A5和牛や銀鱈を香ばしく焼き上げます。",
    pillar3Title: "江戸前 · 熟成と仕込み",
    pillar3Desc: "伝統の昆布締めと人肌の赤酢シャリを一貫ずつお出しします。",

    menuEyebrow: "02 · 季節のお品書き · Menu",
    menuTitle: "夜のお品書き",
    menuNote: "12品の檜カウンターおまかせに加え、江戸前握りや備長炭炉端焼き、希少な日本酒ペアリングをご用意しております。",
    tabOmakase: "おまかせコース",
    tabSushi: "江戸前握り・お造り",
    tabRobata: "炉端焼き・懐石",
    tabDrinks: "日本酒・宇治茶",

    atmEyebrow: "03 · 空間とおもてなし · Space",
    atmTitle: "陰影と木の温もりが紡ぐ、静謐なひととき。",
    atmLead:
      "日本建築の<em>「間」</em>を大切にした店内には、用途や会話のリズムに合わせて選べる3つの空間・全40席を設えました。",
    space1Title: "檜カウンター",
    space1Desc: "10席 · 料理長が目の前で仕上げる12品のおまかせ",
    space2Title: "メインダイニング",
    space2Desc: "22席 · アラカルト懐石、備長炭炉端、ソムリエ厳選酒",
    space3Title: "個室「桐」サロン",
    space3Desc: "最大8名様 · 杉格子の静かな完全個室・特別献立",
    atmImgAlt: "木格子と和紙の灯り、生け花が彩る落ち着いた現代和食ダイニング",
    atmCaptionTitle: "メインダイニング",
    atmCaptionSub: "障子の柔らかな光と季節の生け花",

    embedEyebrow: "04 · 開発者ワークスペース · Developer",
    devBadge: "開発者専用",
    embedTitle: "カスタムHTML埋め込み＆ウィジェット共有",
    embedNote:
      "予約ウィジェット、地図、お知らせバナーなどのHTML/CSSを貼り付けてサンドボックス内でリアルタイム表示したり、Nova紹介カードの埋め込みコードを取得できます。",
    exitDevBtn: "開発者モードをロック",
    editorTitle: "HTMLコード入力",
    editorAriaLabel: "埋め込むHTMLコード",
    presetKaiseki: "季節バナー",
    presetHours: "店主便り・営業時間",
    presetWidget: "外部ウィジェット例",
    presetBlank: "空白",
    allowScriptsLabel: "サンドボックス内のスクリプトを許可",
    directModeLabel: "直接ウィジェットモード（外部 <script> 埋め込み用）",
    resetBtn: "リセット",
    saveBtn: "保存",
    renderBtn: "HTMLを描画",
    previewTitle: "ライブ埋め込みプレビュー",
    widthFull: "全幅",
    widthCard: "カード幅",
    portableEyebrow: "共有用HTMLスニペット",
    portableTitle: "Nova紹介カードを他サイトへ埋め込む",
    portableDesc:
      "下記の自己完結型HTMLコードをコピーすると、Nova Restaurantの案内・営業時間・予約導線を備えたカードを任意のサイトへ埋め込めます。",
    copyEmbedBtn: "埋め込みHTMLをコピー",
    copiedEmbedBtn: "コピーしました！",
    loadEmbedBtn: "上のプレビューで試す",

    resEyebrow: "04 · ご予約・店舗案内 · Reservations",
    resTitle: "Novaでの特別な夜をご予約ください。",
    resLead: "おまかせカウンター席は毎月1日午前10時に翌月分を公開いたします。6席の日本酒バーは当日のお立ち寄りも歓迎いたします。",
    hoursHeading: "営業時間",
    hoursBody: '火曜日 – 日曜日<br />17:30 – 22:30<br /><span class="muted">月曜定休</span>',
    locationHeading: "アクセス",
    locationBody: 'Mercer Alley 418<br />アーツディストリクト<br /><span class="muted">杉中庭奥にバレーパーキング有</span>',
    contactHeading: "お問い合わせ",
    contactBody: 'concierge@novajapanese.example<br />(555) 248-9014<br /><span class="muted">8名様までの貸切・個室対応</span>',
    formTitle: "ご予約リクエスト",
    labelName: "お名前",
    placeholderName: "高橋 健二 / Kenji Takahashi",
    labelEmail: "メールアドレス",
    placeholderEmail: "you@example.com",
    labelDate: "ご希望日",
    labelTime: "ご希望時間",
    labelGuests: "人数",
    guestOpt1: "1名様",
    guestOpt2: "2名様",
    guestOpt4: "4名様",
    guestOpt6: "6名様",
    guestOpt8: "8名様（個室）",
    labelExperience: "コース・お席",
    expOptOmakase: "檜カウンター おまかせ12品（¥28,000 / 名）",
    expOptAlaCarte: "メインダイニング・懐石＆炉端アラカルト",
    expOptPrivate: "個室「桐」サロン（6–8名様）",
    labelNotes: "アレルギー・記念日などのご要望",
    placeholderNotes: "苦手な食材、甲殻類アレルギー、お祝いの用途など...",
    submitBtn: "予約リクエストを送信",
    formError: "お名前、有効なメールアドレス、ご希望日をご入力ください。",
    formSuccess: "ありがとうございます、{name}様。{date} {time}・{guests}名様（{experience}）のリクエストを承りました。",

    devModalEyebrow: "開発者認証",
    devModalTitle: "HTML埋め込みスタジオを解除",
    devModalDesc: "HTML埋め込み機能は開発者のみ利用できます。カスタムHTML埋め込みを有効にするには開発者キーを入力してください。",
    devKeyLabel: "開発者キー",
    devKeyHint: "初期キー: nova-dev（または ?dev=1 でアクセス）",
    devInvalidKey: "開発者キーが正しくありません。",
    cancelBtn: "キャンセル",
    unlockBtn: "ロック解除",
    devTriggerLocked: "開発者モード",
    devTriggerUnlocked: "開発者モード：有効（ロック）",

    footerBrand: "NOVA RESTAURANT",
    footerTagline: "現代日本料理 · 江戸前おまかせ · 紀州備長炭",
    footerResLink: "ご予約",
    footerCopy: "Nova Restaurant. 心尽くしのおもてなし。",

    statusReady: "準備完了 — コード編集または「HTMLを描画」で即時反映されます。",
    statusSavedLoaded: "ブラウザに保存されたカスタムHTMLを読み込みました。",
    statusLiveUpdated: "ライブプレビューを更新しました。",
    statusRendered: "サンドボックス内でHTMLを描画しました。",
    statusScriptsOn: "隔離iframeサンドボックス内でスクリプトを有効化しました。",
    statusScriptsOff: "厳格なサンドボックス（スクリプト無効）を適用しました。",
    statusSaved: "カスタムHTMLをブラウザに保存しました。",
    statusReset: "初期の「季節バナー」HTMLにリセットしました。",
    statusPresetLoaded: "「{name}」テンプレートを読み込みました。",
    statusClipboardFail: "クリップボードを利用できません。手動でコピーしてください。",
    statusPortableLoaded: "Nova共有カードのHTMLをライブプレビューに読み込みました。",
    siteSlotEyebrow: "サイト上のライブ埋め込みセクション",
    editSlotBtn: "HTMLスタジオで編集",
    unpublishBtn: "サイトから削除",
    publishBtn: "サイトに埋め込む",
    statusPublished: "NovaのウェブサイトにカスタムHTMLを埋め込みました。",
    statusUnpublished: "公開サイトからカスタムHTML埋め込みを削除しました。",
    statusDirectMode: "直接ウィジェットモードが有効です — 外部 <script> がそのまま動作します。",
    statusAutoDirect: "外部 <script src> を検出したため、直接ウィジェットモードに切り替えました。",
    hideBookingLabel: "内蔵の予約機能を非表示にする",
    baseThemeLabel: "ベースカラー",
    themeLightBtn: "ライト（和紙）",
    themeDarkBtn: "ダーク（墨）",
    visitOnlyEyebrow: "04 · 営業時間・アクセス · 店舗案内",
    visitOnlyTitle: "Nova Restaurant へのご案内。",
    visitOnlyLead: "アーツディストリクトにて、旬の江戸前おまかせと懐石・備長炭料理をお楽しみください。",
    charsUnit: "文字"
  },

  "zh-Hant": {
    docTitle: "NOVA | 現代日本料理與板前 Omakase",
    skipLink: "跳至主要內容",
    brandSub: "ノヴァ・現代日本料理",
    navPhilosophy: "料理哲學",
    navMenu: "季節菜單",
    navAtmosphere: "空間氛圍",
    navEmbed: "HTML 嵌入",
    navVisit: "預訂資訊",
    navReserveBtn: "預訂席位",
    langLabel: "語言",

    heroImgAlt: "Nova 餐廳檜木板前吧檯與手工陶器及應季日本料理",
    heroSeal: "旬の味・和食",
    heroKicker: "當代日本料理 · 板前 Omakase",
    heroTitle: "靜謐炭火間，<br />盡顯旬味匠心。",
    heroLead:
      "在 <strong>Nova 餐廳</strong>，傳統江戶前壽司技法、京都<em>懷石</em>美學與紀州<em>備長炭</em>炙烤相融——嚴選時令海產、慢熬高湯，以誠摯款待之心呈獻每一席。",
    heroCtaBook: "預約板前 Omakase",
    heroCtaMenu: "瀏覽晚市菜單",
    heroCtaEmbed: "開啟 HTML 嵌入",
    factSeatingsLabel: "入席時段",
    factSeatingsVal: "週二至週日 · 17:30 與 20:15",
    factExperienceLabel: "用餐空間",
    factExperienceVal: "10 席檜木板前吧檯及主廳",
    factAddressLabel: "餐廳地址",
    factAddressVal: "藝術區 Mercer Alley 418 號",

    philImgAlt: "金繕黑陶盤上的熟成本鮪大腹與北海道海膽江戶前握壽司",
    philCaptionTitle: "江戶前料理序曲",
    philCaptionSub: "熟成本鮪魚 · 北海道馬糞海膽",
    philEyebrow: "01 · 料理哲學 · Culinary Philosophy",
    philTitle: "遵循<em>「旬」</em>之韻律——捕捉食材最璀璨的時令瞬間。",
    philP1:
      "Nova 的每一個夜晚，皆始於清晨漁港競拍與在地有機農園的甄選。我們捨棄繁複醬汁，以陳釀赤醋舍利、利尻昆布慢萃高湯與耐心乾式熟成，喚醒食材本真的深邃風味。",
    philP2:
      "餐廳空間以燒杉木、溫潤檜木搭配手工備前與信樂陶器，讓賓客在寧靜氛圍中近距離欣賞料理人於炭火與刀工間的從容演繹。",
    pillar1Title: "旬 · 時令嚴選",
    pillar1Desc: "每三週依時令微調菜單，呈獻野生海釣鮮魚與山野時蔬。",
    pillar2Title: "備長炭 · 炭火炙烤",
    pillar2Desc: "無煙紀州白橡木備長炭高溫鎖鮮，賦予宮崎 A5 和牛與銀鱈魚酥香脂韻。",
    pillar3Title: "江戶前 · 熟成握製",
    pillar3Desc: "古法昆布漬熟成搭配溫控赤醋飯，逐貫現握呈上。",

    menuEyebrow: "02 · 應季獻立 · お品書き",
    menuTitle: "晚市賞味菜單",
    menuNote: "您可選擇十二道式檜木板前 Omakase，亦可在主廳自由點選江戶前握壽司、備長炭爐端燒與精選清酒。",
    tabOmakase: "Omakase 會席套餐",
    tabSushi: "江戶前握壽司與刺身",
    tabRobata: "備長炭爐端與懷石",
    tabDrinks: "清酒與宇治茶飲",

    atmEyebrow: "03 · 空間與款待 · 空間",
    atmTitle: "光影與原木交織的靜謐席間。",
    atmLead:
      "汲取日本美學中的<em>「間」</em>（留白之意），Nova 僅設四十席，分為三個各具韻味的空間，讓對話與味覺同樣從容。",
    space1Title: "檜木板前吧檯",
    space1Desc: "10 席 · 料理長主理十二道式 Omakase 賞味體驗",
    space2Title: "主用餐大廳",
    space2Desc: "22 席 · 單點懷石料理、炭火爐端燒與侍酒師配酒",
    space3Title: "桐之間私人包廂",
    space3Desc: "至多 8 位 · 杉木格柵靜謐包廂與客製會席菜單",
    atmImgAlt: "配備木格柵、和紙燈籠光影與花道插花的現代日式餐廳內景",
    atmCaptionTitle: "主用餐大廳",
    atmCaptionSub: "障子柔光、燒杉木與季節花道",

    embedEyebrow: "04 · 開發者工作區 · 開発者ツール",
    devBadge: "僅限開發者",
    embedTitle: "嵌入自訂 HTML 與分享 Nova 卡片",
    embedNote:
      "在此貼上自訂 HTML/CSS（如預訂掛件、互動地圖、主廚公告或推廣橫幅），即可在安全沙盒內即時預覽，或複製獨立 Nova 介紹卡片程式碼嵌入其他網站。",
    exitDevBtn: "鎖定開發者模式",
    editorTitle: "HTML 嵌入程式碼編輯",
    editorAriaLabel: "要嵌入的 HTML 程式碼",
    presetKaiseki: "季節限定橫幅",
    presetHours: "主廚手記與營業時間",
    presetWidget: "第三方掛件範本",
    presetBlank: "空白範本",
    allowScriptsLabel: "允許在沙盒內執行指令碼",
    directModeLabel: "直接掛件模式（支援外部 <script> 嵌入）",
    resetBtn: "重設",
    saveBtn: "儲存",
    renderBtn: "渲染 HTML",
    previewTitle: "即時嵌入預覽",
    widthFull: "全寬",
    widthCard: "卡片",
    portableEyebrow: "可攜式 HTML 程式碼片段",
    portableTitle: "將 Nova 餐廳卡片嵌入其他網站",
    portableDesc:
      "複製下方獨立 HTML 程式碼區塊，即可將帶有日本料理特色、營業時間與預訂入口的 Nova 介紹卡片嵌入任意部落格、作品集或 CMS 頁面。",
    copyEmbedBtn: "複製嵌入 HTML",
    copiedEmbedBtn: "已複製 HTML！",
    loadEmbedBtn: "在上方即時預覽中測試",

    resEyebrow: "04 · 預訂與營業資訊 · ご予約",
    resTitle: "預約您的 Nova 夜晚。",
    resLead: "板前 Omakase 席位每月 1 日上午 10:00 開放下月預訂；六席清酒吧檯亦歡迎當晚現場小酌候位。",
    hoursHeading: "營業時間",
    hoursBody: '週二至週日<br />17:30 – 22:30<br /><span class="muted">週一公休</span>',
    locationHeading: "餐廳位置",
    locationBody: '藝術區 Mercer Alley 418 號<br />杉木庭園後方<br /><span class="muted">提供代客泊車服務</span>',
    contactHeading: "聯絡方式",
    contactBody: 'concierge@novajapanese.example<br />(555) 248-9014<br /><span class="muted">支援最多 8 人私人包席</span>',
    formTitle: "線上預訂申請",
    labelName: "姓名",
    placeholderName: "陳柏宇 / Kenji Takahashi",
    labelEmail: "電子郵件",
    placeholderEmail: "you@example.com",
    labelDate: "預訂日期",
    labelTime: "入席時段",
    labelGuests: "用餐人數",
    guestOpt1: "1 位賓客",
    guestOpt2: "2 位賓客",
    guestOpt4: "4 位賓客",
    guestOpt6: "6 位賓客",
    guestOpt8: "8 位賓客（私享包廂）",
    labelExperience: "體驗類型",
    expOptOmakase: "十二道式檜木板前 Omakase（¥28,000 / 位）",
    expOptAlaCarte: "主廳單點 · 懷石與備長炭爐端",
    expOptPrivate: "桐之間私人包廂（6–8 位）",
    labelNotes: "飲食禁忌或紀念日備註",
    placeholderNotes: "請告知過敏食材、忌口或慶生等特別安排...",
    submitBtn: "送出預訂請求",
    formError: "請填寫您的姓名、有效電子郵件及期望日期。",
    formSuccess: "非常感謝，{name}。您於 {date} {time} 的 {guests} 位席位申請（{experience}）已記錄。",

    devModalEyebrow: "開發者驗證",
    devModalTitle: "解鎖 HTML 嵌入工作室",
    devModalDesc: "HTML 嵌入功能僅對開發者開放。請輸入開發者金鑰以啟用自訂 HTML 嵌入與可攜卡片匯出。",
    devKeyLabel: "開發者金鑰",
    devKeyHint: "預設金鑰：nova-dev（或透過 ?dev=1 存取）",
    devInvalidKey: "開發者金鑰不正確，請重試。",
    cancelBtn: "取消",
    unlockBtn: "解鎖工具",
    devTriggerLocked: "開發者模式",
    devTriggerUnlocked: "開發者模式：已開啟（鎖定）",

    footerBrand: "NOVA RESTAURANT",
    footerTagline: "當代日本料理 · 江戶前 Omakase · 紀州備長炭",
    footerResLink: "線上預訂",
    footerCopy: "Nova Restaurant. 秉持一期一會之款待。",

    statusReady: "就緒 — 編輯程式碼或點擊「渲染 HTML」即可即時更新預覽。",
    statusSavedLoaded: "已從瀏覽器本機儲存空間載入您儲存的自訂 HTML。",
    statusLiveUpdated: "即時預覽已更新。",
    statusRendered: "已在隔離沙盒內渲染 HTML。",
    statusScriptsOn: "已在隔離 iframe 沙盒內啟用指令碼。",
    statusScriptsOff: "嚴格沙盒模式已開啟（指令碼已停用）。",
    statusSaved: "自訂 HTML 已儲存至目前瀏覽器。",
    statusReset: "已重設為預設「季節限定橫幅」HTML。",
    statusPresetLoaded: "已載入「{name}」範本。",
    statusClipboardFail: "剪貼簿無法使用，請手動選取並複製程式碼。",
    statusPortableLoaded: "已將 Nova 可攜卡片 HTML 載入至即時預覽。",
    siteSlotEyebrow: "網站即時嵌入區塊",
    editSlotBtn: "在 HTML 工作室中編輯",
    unpublishBtn: "從網站移除",
    publishBtn: "嵌入到網站",
    statusPublished: "已將自訂 HTML 嵌入上方 Nova 餐廳網站區塊。",
    statusUnpublished: "已從公開網站移除自訂 HTML 嵌入區塊。",
    statusDirectMode: "已開啟直接掛件模式 — 外部 <script> 指令碼將原生執行。",
    statusAutoDirect: "偵測到外部 <script src>，已自動切換為直接掛件模式。",
    hideBookingLabel: "隱藏內建預訂功能",
    baseThemeLabel: "基礎配色",
    themeLightBtn: "淺色（和紙）",
    themeDarkBtn: "深色（墨韻）",
    visitOnlyEyebrow: "04 · 營業時間與地址 · 店舗案内",
    visitOnlyTitle: "蒞臨 Nova 餐廳。",
    visitOnlyLead: "歡迎於藝術區品鑑應季江戶前 Omakase、懷石料理與紀州備長炭佳餚。",
    charsUnit: "字元"
  }
};

const MENU_DATA_I18N = {
  en: {
    omakase: [
      {
        name: "Twelve-Course Hinoki Omakase",
        jp: "檜カウンターおまかせ",
        price: "¥28,000",
        desc: "Seasonal sakizuke, dashi-poached abalone, eight courses of aged Edomae nigiri, A5 Miyazaki wagyu over binchotan, and roasted hojicha ice cream.",
        tags: ["Counter Only", "Chef's Tasting"]
      },
      {
        name: "Kaiseki Autumn Prelude",
        jp: "季節の懐石コース",
        price: "¥22,000",
        desc: "Seven-course dining room progression highlighting matsutake chawanmushi, crispy-scale amadai, smoked duck breast, and donabe crab rice.",
        tags: ["Main Dining Room", "7 Courses"]
      },
      {
        name: "Shojin Plant-Based Tasting",
        jp: "精進・季節の野菜懐石",
        price: "¥19,000",
        desc: "Kombu-dashi braised heirloom root vegetables, sesame tofu, charred maitake over white oak embers, and yuzu-miso glazed nasu.",
        tags: ["Vegan Available", "48h Notice"]
      },
      {
        name: "Sommelier Sake & Tea Flight",
        jp: "厳選日本酒・日本茶ペアリング",
        price: "¥13,000",
        desc: "Five pours pairing small-batch Junmai Daiginjo, aged kimoto sake, and single-cultivar Uji gyokuro infusions.",
        tags: ["Beverage Pairing", "Zero-Proof Option"]
      }
    ],
    sushi: [
      {
        name: "14-Day Aged Hon-Maguro Otoro",
        jp: "本鮪大トロ熟成",
        price: "¥3,300",
        desc: "Belly cut dry-aged in cedar-lined chillers, brushed with smoked nikiri soy and freshly grated Shizuoka wasabi.",
        tags: ["2 Pieces", "Signature"]
      },
      {
        name: "Hokkaido Bafun Uni Gunkan",
        jp: "北海道産バフンウニ",
        price: "¥3,600",
        desc: "Sweet, custard-rich sea urchin cradled in crisp Ariake Sea first-harvest nori and warm akazu rice.",
        tags: ["2 Pieces", "Air-Flown"]
      },
      {
        name: "Nodoguro Aburi",
        jp: "のどぐろ炙り",
        price: "¥2,900",
        desc: "Blackthroat seaperch lightly kissed with glowing binchotan charcoal, finished with sudachi zest and flaky sea salt.",
        tags: ["2 Pieces", "Torched"]
      },
      {
        name: "Chef's Sashimi Moriawase",
        jp: "お造り盛り合わせ",
        price: "¥8,200",
        desc: "Daily selection of five seasonal cuts—wild tai, kinmedai, botan ebi, shima-aji, and Hokkaido scallop—over hand-carved ice.",
        tags: ["Shareable", "Gluten-Free Option"]
      }
    ],
    robata: [
      {
        name: "Miyazaki A5 Ribeye Binchotan",
        jp: "宮崎牛A5備長炭焼き",
        price: "¥10,500",
        desc: "Seared over smokeless Kishu oak charcoal with pickled green sansho pepper, black garlic tare, and charred negi.",
        tags: ["Wagyu", "Robata"]
      },
      {
        name: "Saikyo Miso Black Cod",
        jp: "銀鱈西京焼き",
        price: "¥5,800",
        desc: "48-hour Kyoto sweet white miso marinade caramelized over embers, served with hajikami ginger and yuzu daikon.",
        tags: ["Signature", "Gluten-Free"]
      },
      {
        name: "Hokkaido Kegani Crab Donabe",
        jp: "毛蟹土鍋ご飯",
        price: "¥8,800",
        desc: "Koshihikari rice simmered tableside in an Iga clay pot with sweet horsehair crab, ikura, and toasted mitsuba.",
        tags: ["For Two", "Tableside"]
      },
      {
        name: "Truffle & Ikura Chawanmushi",
        jp: "雲丹・いくらの茶碗蒸し",
        price: "¥3,600",
        desc: "Silky steamed dashi egg custard topped with salmon roe, seasonal mushrooms, and delicate gold leaf.",
        tags: ["Warm Starter"]
      }
    ],
    drinks: [
      {
        name: "Juyondai Black Label",
        jp: "十四代 黒縄 大吟醸",
        price: "¥6,800 / glass",
        desc: "Yamagata prefecture icon—lush white peach aromatics, crystal-pure finish, served in hand-blown Edo kiriko glass.",
        tags: ["Rare Pour", "Junmai Daiginjo"]
      },
      {
        name: "Aramasa No.6 X-Type",
        jp: "新政 No.6 X-Type",
        price: "¥5,200 / glass",
        desc: "Akita unpasteurized namazake brewed with historic Kyokai No.6 yeast—vibrant acidity and mineral lift.",
        tags: ["Namazake", "Crisp"]
      },
      {
        name: "Single-Estate Uji Gyokuro",
        jp: "宇治玉露（氷出し）",
        price: "¥2,800",
        desc: "Shade-grown Kyoto green tea cold-brewed over ice for 8 hours, delivering savory umami sweetness.",
        tags: ["Zero-Proof", "Cold Brew"]
      },
      {
        name: "Yuzu & Hinoki Highball",
        jp: "柚子と檜のハイボール",
        price: "¥3,200",
        desc: "Japanese single-malt whisky, fresh Kochi yuzu juice, artisanal soda, and an aromatic mist of hinoki cypress.",
        tags: ["House Cocktail"]
      }
    ]
  },

  zh: {
    omakase: [
      {
        name: "十二道式桧木板前 Omakase",
        jp: "檜カウンターおまかせ",
        price: "¥28,000",
        desc: "含时令先付、高汤焖鲍鱼、八贯熟成江户前握寿司、备长炭炙烤宫崎 A5 和牛及焙茶手工冰淇淋。",
        tags: ["仅限吧台", "主厨赏味"]
      },
      {
        name: "秋意怀石七品套餐",
        jp: "季節の懐石コース",
        price: "¥22,000",
        desc: "主厅七道式序曲：松茸茶碗蒸、立鳞烧甘鲷、烟熏鸭胸及伊贺土锅蟹肉饭。",
        tags: ["主用餐厅", "七道式"]
      },
      {
        name: "精进时蔬植物怀石",
        jp: "精進・季節の野菜懐石",
        price: "¥19,000",
        desc: "昆布高汤慢炖根茎时蔬、手工芝麻豆腐、白橡炭烤舞茸与柚子味噌烤茄。",
        tags: ["可做纯素", "需提前48小时预约"]
      },
      {
        name: "侍酒师清酒与日本茶配搭",
        jp: "厳選日本酒・日本茶ペアリング",
        price: "¥13,000",
        desc: "五杯精酿纯米大吟酿、陈年生酛清酒与单一园宇治玉露冷萃茶席配搭。",
        tags: ["餐酒搭配", "可选无酒精"]
      }
    ],
    sushi: [
      {
        name: "14 日熟成本鲔鱼大腹",
        jp: "本鮪大トロ熟成",
        price: "¥3,300",
        desc: "于杉木熟成柜干式熟成十四日，轻刷烟熏煮切酱油并佐现磨静冈山葵。",
        tags: ["两贯", "招牌必点"]
      },
      {
        name: "北海道马粪海胆军舰",
        jp: "北海道産バフンウニ",
        price: "¥3,600",
        desc: "绵密甘甜的当季海胆盛于有明海初摘脆海苔与温热赤醋饭之上。",
        tags: ["两贯", "空运直送"]
      },
      {
        name: "炭炙赤鯥（喉黑鱼）",
        jp: "のどぐろ炙り",
        price: "¥2,900",
        desc: "以炽热纪州备长炭轻炙鱼皮激出丰腴油脂，点缀酢橘皮屑与片盐。",
        tags: ["两贯", "炭火炙烤"]
      },
      {
        name: "料理长严选刺身盛合",
        jp: "お造り盛り合わせ",
        price: "¥8,200",
        desc: "每日严选五款时令海产——真鲷、金目鲷、牡丹虾、深海池鱼与北海道帆立贝。",
        tags: ["适合分享", "可选无麸质"]
      }
    ],
    robata: [
      {
        name: "备长炭烤宫崎 A5 和牛肋眼",
        jp: "宮崎牛A5備長炭焼き",
        price: "¥10,500",
        desc: "纪州白橡木炭高温炙烤，佐渍青花椒、黑蒜酱汁与炭烤京葱。",
        tags: ["A5 和牛", "炉端烧"]
      },
      {
        name: "京都西京味噌烤银鳕鱼",
        jp: "銀鱈西京焼き",
        price: "¥5,800",
        desc: "京都白味噌渍制 48 小时后炭烤至焦糖微脆，搭配笔姜与柚子萝卜泥。",
        tags: ["招牌", "无麸质"]
      },
      {
        name: "北海道毛蟹土锅饭",
        jp: "毛蟹土鍋ご飯",
        price: "¥8,800",
        desc: "伊贺土锅现焖越光米，拌入鲜甜毛蟹肉、鲑鱼籽与清香三叶芹。",
        tags: ["双人份", "桌边现拌"]
      },
      {
        name: "松露鲑鱼籽茶碗蒸",
        jp: "雲丹・いくらの茶碗蒸し",
        price: "¥3,600",
        desc: "细滑如丝的高汤蒸蛋，覆以晶莹鲑鱼籽、季节野菌与金箔点缀。",
        tags: ["温热前菜"]
      }
    ],
    drinks: [
      {
        name: "十四代 黑绳 大吟酿",
        jp: "十四代 黒縄 大吟醸",
        price: "¥6,800 / 杯",
        desc: "山形名酿代表——散发饱满白桃芬芳，口感澄澈甘润，以江户切子杯呈献。",
        tags: ["稀有佳酿", "纯米大吟酿"]
      },
      {
        name: "新政 No.6 X-Type",
        jp: "新政 No.6 X-Type",
        price: "¥5,200 / 杯",
        desc: "秋田县传统六号酵母酿造生酒，酸度明快爽口，矿物感清冽。",
        tags: ["生酒", "清爽"]
      },
      {
        name: "单一茶园冰滴宇治玉露",
        jp: "宇治玉露（氷出し）",
        price: "¥2,800",
        desc: "京都遮光茶园特选茶芽经八小时冰水慢萃，呈献甘醇浓郁的鲜甜茶韵。",
        tags: ["无酒精", "冰滴茶"]
      },
      {
        name: "柚子桧木威士忌嗨棒",
        jp: "柚子と檜のハイボール",
        price: "¥3,200",
        desc: "日本单一麦芽威士忌融合高知鲜榨柚子汁与苏打水，轻喷桧木芳香。",
        tags: ["特调鸡尾酒"]
      }
    ]
  },

  "zh-Hant": {
    omakase: [
      {
        name: "十二道式檜木板前 Omakase",
        jp: "檜カウンターおまかせ",
        price: "¥28,000",
        desc: "含時令先付、高湯燜鮑魚、八貫熟成江戶前握壽司、備長炭炙烤宮崎 A5 和牛及焙茶手工冰淇淋。",
        tags: ["僅限吧檯", "主廚賞味"]
      },
      {
        name: "秋意懷石七品套餐",
        jp: "季節の懐石コース",
        price: "¥22,000",
        desc: "主廳七道式序曲：松茸茶碗蒸、立鱗燒甘鯛、煙燻鴨胸及伊賀土鍋蟹肉飯。",
        tags: ["主用餐廳", "七道式"]
      },
      {
        name: "精進時蔬植物懷石",
        jp: "精進・季節の野菜懐石",
        price: "¥19,000",
        desc: "昆布高湯慢燉根莖時蔬、手工芝麻豆腐、白橡炭烤舞茸與柚子味噌烤茄。",
        tags: ["可做純素", "需提前48小時預約"]
      },
      {
        name: "侍酒師清酒與日本茶搭餐",
        jp: "厳選日本酒・日本茶ペアリング",
        price: "¥13,000",
        desc: "五杯精釀純米大吟釀、陳年生酛清酒與單一茶園宇治玉露冰滴茶席搭餐。",
        tags: ["餐酒搭配", "可選無酒精"]
      }
    ],
    sushi: [
      {
        name: "14 日熟成本鮪魚大腹",
        jp: "本鮪大トロ熟成",
        price: "¥3,300",
        desc: "於杉木熟成櫃乾式熟成十四日，輕刷煙燻煮切醬油並佐現磨靜岡山葵。",
        tags: ["兩貫", "招牌必點"]
      },
      {
        name: "北海道馬糞海膽軍艦",
        jp: "北海道産バフンウニ",
        price: "¥3,600",
        desc: "綿密甘甜的當季海膽盛於有明海初摘脆海苔與溫熱赤醋飯之上。",
        tags: ["兩貫", "空運直送"]
      },
      {
        name: "炭炙赤鯥（喉黑魚）",
        jp: "のどぐろ炙り",
        price: "¥2,900",
        desc: "以熾熱紀州備長炭輕炙魚皮激出豐腴油脂，點綴酢橘皮屑與片鹽。",
        tags: ["兩貫", "炭火炙烤"]
      },
      {
        name: "料理長嚴選刺身盛合",
        jp: "お造り盛り合わせ",
        price: "¥8,200",
        desc: "每日嚴選五款時令海產——真鯛、金目鯛、牡丹蝦、深海池魚與北海道干貝。",
        tags: ["適合分享", "可選無麩質"]
      }
    ],
    robata: [
      {
        name: "備長炭烤宮崎 A5 和牛肋眼",
        jp: "宮崎牛A5備長炭焼き",
        price: "¥10,500",
        desc: "紀州白橡木炭高溫炙烤，佐漬青花椒、黑蒜醬汁與炭烤京蔥。",
        tags: ["A5 和牛", "爐端燒"]
      },
      {
        name: "京都西京味噌烤銀鱈魚",
        jp: "銀鱈西京焼き",
        price: "¥5,800",
        desc: "京都白味噌漬製 48 小時後炭烤至焦糖微脆，搭配筆薑與柚子蘿蔔泥。",
        tags: ["招牌", "無麩質"]
      },
      {
        name: "北海道毛蟹土鍋飯",
        jp: "毛蟹土鍋ご飯",
        price: "¥8,800",
        desc: "伊賀土鍋現燜越光米，拌入鮮甜毛蟹肉、鮭魚卵與清香三葉芹。",
        tags: ["雙人份", "桌邊現拌"]
      },
      {
        name: "松露鮭魚卵茶碗蒸",
        jp: "雲丹・いくらの茶碗蒸し",
        price: "¥3,600",
        desc: "細滑如絲的高湯蒸蛋，覆以晶瑩鮭魚卵、季節野菌與金箔點綴。",
        tags: ["溫熱前菜"]
      }
    ],
    drinks: [
      {
        name: "十四代 黑繩 大吟釀",
        jp: "十四代 黒縄 大吟醸",
        price: "¥6,800 / 杯",
        desc: "山形名釀代表——散發飽滿白桃芬芳，口感澄澈甘潤，以江戶切子杯呈獻。",
        tags: ["稀有佳釀", "純米大吟釀"]
      },
      {
        name: "新政 No.6 X-Type",
        jp: "新政 No.6 X-Type",
        price: "¥5,200 / 杯",
        desc: "秋田縣傳統六號酵母釀造生酒，酸度明快爽口，礦物感清冽。",
        tags: ["生酒", "清爽"]
      },
      {
        name: "單一茶園冰滴宇治玉露",
        jp: "宇治玉露（氷出し）",
        price: "¥2,800",
        desc: "京都遮光茶園特選茶芽經八小時冰水慢萃，呈獻甘醇濃郁的鮮甜茶韻。",
        tags: ["無酒精", "冰滴茶"]
      },
      {
        name: "柚子檜木威士忌 Highball",
        jp: "柚子と檜のハイボール",
        price: "¥3,200",
        desc: "日本單一麥芽威士忌融合高知鮮榨柚子汁與蘇打水，輕噴檜木芳香。",
        tags: ["特調雞尾酒"]
      }
    ]
  },

  ja: {
    omakase: [
      {
        name: "檜カウンター おまかせ12品",
        jp: "Twelve-Course Hinoki Omakase",
        price: "¥28,000",
        desc: "季節の先付、出汁蒸し鮑、熟成江戸前握り八貫、宮崎A5和牛の備長炭焼き、ほうじ茶アイスの構成。",
        tags: ["カウンター限定", "料理長おまかせ"]
      },
      {
        name: "季節の懐石コース（7品）",
        jp: "Kaiseki Autumn Prelude",
        price: "¥22,000",
        desc: "松茸の茶碗蒸し、甘鯛の松笠焼き、燻製鴨ロース、毛蟹の土鍋ご飯を味わうダイニング限定コース。",
        tags: ["メインダイニング", "全7品"]
      },
      {
        name: "精進・季節の野菜懐石",
        jp: "Shojin Plant-Based Tasting",
        price: "¥19,000",
        desc: "昆布出汁で炊き合わせた根菜、胡麻豆腐、備長炭で香ばしく焼いた舞茸と柚子味噌田楽。",
        tags: ["ヴィーガン対応", "48時間前要予約"]
      },
      {
        name: "厳選日本酒・日本茶ペアリング",
        jp: "Sommelier Sake & Tea Flight",
        price: "¥13,000",
        desc: "希少な純米大吟醸や熟成生酛、宇治玉露の氷出し茶など五種を料理に合わせてご提案します。",
        tags: ["ペアリング", "ノンアルコール可"]
      }
    ],
    sushi: [
      {
        name: "14日熟成 本鮪大トロ",
        jp: "14-Day Aged Hon-Maguro Otoro",
        price: "¥3,300",
        desc: "杉板氷室で二週間寝かせた大トロに、燻製煮切り醤油と静岡産本山葵を添えて。",
        tags: ["二貫", "看板握り"]
      },
      {
        name: "北海道産 バフンウニ軍艦",
        jp: "Hokkaido Bafun Uni Gunkan",
        price: "¥3,600",
        desc: "濃厚で甘み豊かなバフンウニを、有明海産初摘み海苔と人肌の赤酢シャリで包みました。",
        tags: ["二貫", "空輸直送"]
      },
      {
        name: "のどぐろ備長炭炙り",
        jp: "Nodoguro Aburi",
        price: "¥2,900",
        desc: "脂の乗ったのどぐろの皮目を紀州備長炭で炙り、すだちの香りと粗塩で仕上げた一貫。",
        tags: ["二貫", "炙り"]
      },
      {
        name: "本日の特選お造り盛り合わせ",
        jp: "Chef's Sashimi Moriawase",
        price: "¥8,200",
        desc: "天然真鯛、金目鯛、牡丹海老、縞鯵、北海道帆立の五種を削り氷の上にご用意します。",
        tags: ["シェア向き", "グルテンフリー対応"]
      }
    ],
    robata: [
      {
        name: "宮崎牛A5リブロース備長炭焼き",
        jp: "Miyazaki A5 Ribeye Binchotan",
        price: "¥10,500",
        desc: "煙の立たない紀州備長炭で焼き上げ、青実山椒の塩漬け、黒にんにくタレ、焼き葱を添えて。",
        tags: ["A5和牛", "炉端焼き"]
      },
      {
        name: "銀鱈の京都西京焼き",
        jp: "Saikyo Miso Black Cod",
        price: "¥5,800",
        desc: "京都の甘口白味噌に48時間漬け込み、炭火で香ばしく照り焼きに。はじかみと柚子おろし添え。",
        tags: ["定番人気", "グルテンフリー"]
      },
      {
        name: "北海道毛蟹の伊賀土鍋ご飯",
        jp: "Hokkaido Kegani Crab Donabe",
        price: "¥8,800",
        desc: "炊き立てのコシヒカリにほぐした毛蟹、いくら、三つ葉を目の前でふんわり混ぜ合わせます。",
        tags: ["二名様用", "土鍋仕立て"]
      },
      {
        name: "トリュフといくらの茶碗蒸し",
        jp: "Truffle & Ikura Chawanmushi",
        price: "¥3,600",
        desc: "一番出汁を効かせた滑らかな茶碗蒸しに、いくらと季節の茸、金箔をあしらいました。",
        tags: ["温前菜"]
      }
    ],
    drinks: [
      {
        name: "十四代 黒縄 大吟醸",
        jp: "Juyondai Black Label",
        price: "¥6,800 / グラス",
        desc: "山形が誇る銘酒。白桃を思わせる芳醇な香りと澄み渡る余韻を江戸切子のグラスで。",
        tags: ["希少銘酒", "純米大吟醸"]
      },
      {
        name: "新政 No.6 X-Type",
        jp: "Aramasa No.6 X-Type",
        price: "¥5,200 / グラス",
        desc: "秋田の伝統・きょうかい6号酵母で醸した生酒。瑞々しい酸味と透明感のある後味。",
        tags: ["生酒", "キレ"]
      },
      {
        name: "単一茶園 宇治玉露（氷出し）",
        jp: "Single-Estate Uji Gyokuro",
        price: "¥2,800",
        desc: "覆下栽培の京都宇治玉露を氷水で8時間かけてじっくり抽出した、旨味豊かな一杯。",
        tags: ["ノンアルコール", "氷出し"]
      },
      {
        name: "柚子と檜のハイボール",
        jp: "Yuzu & Hinoki Highball",
        price: "¥3,200",
        desc: "国産シングルモルトと高知産生柚子果汁に強炭酸を合わせ、檜の香りをまとわせました。",
        tags: ["シグネチャーカクテル"]
      }
    ]
  }
};

const EMBED_PRESETS = {
  kaiseki: `<style>
  body {
    margin: 0;
    padding: 20px;
    font-family: Georgia, "Times New Roman", serif;
    background: #171411;
    color: #f4ede2;
  }
  .card {
    border: 1px solid rgba(200, 155, 98, 0.45);
    border-radius: 12px;
    padding: 22px 24px;
    background: linear-gradient(135deg, #211c17 0%, #14120f 100%);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
  }
  .badge {
    display: inline-block;
    font-family: sans-serif;
    font-size: 11px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #dfb57e;
    margin-bottom: 6px;
  }
  h2 {
    margin: 0 0 6px;
    font-size: 24px;
    font-weight: 500;
  }
  p {
    margin: 0;
    font-family: sans-serif;
    font-size: 13px;
    line-height: 1.55;
    color: #c2b7a6;
  }
  .cta {
    flex-shrink: 0;
    font-family: sans-serif;
    font-size: 13px;
    font-weight: 600;
    background: #c89b62;
    color: #14120f;
    border: none;
    border-radius: 6px;
    padding: 11px 16px;
    cursor: pointer;
  }
</style>
<div class="card">
  <div>
    <span class="badge">Nova Winter Omakase · 冬のおまかせ</span>
    <h2>Matsuba Crab &amp; Aged Hon-Maguro Tasting</h2>
    <p>Twelve seasonal courses at our ten-seat hinoki counter. Nightly seatings at 5:30 PM &amp; 8:15 PM.</p>
  </div>
  <button class="cta" onclick="this.textContent='Seating Held · Call (555) 248-9014'">Reserve Counter</button>
</div>`,

  hours: `<style>
  body {
    margin: 0;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #f5efe6;
    color: #1f1b17;
  }
  .note {
    border-left: 4px solid #b8422f;
    background: #ffffff;
    padding: 18px 20px;
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  }
  h3 {
    margin: 0 0 8px;
    font-family: Georgia, serif;
    font-size: 21px;
  }
  p {
    margin: 0 0 10px;
    font-size: 14px;
    line-height: 1.6;
    color: #4f463c;
  }
  .meta {
    font-size: 12px;
    color: #7c6f60;
  }
</style>
<div class="note">
  <h3>Chef Kenji's Market Note</h3>
  <p>Tonight's fish flight arrived from Toyosu &amp; Hokkaido: sweet Botan Ebi, line-caught Kinmedai, and fresh Bafun Uni.</p>
  <div class="meta">Nova Restaurant · Tue–Sun, 5:30 PM – 10:30 PM · 418 Mercer Alley</div>
</div>`,

  widget: `<style>
  body {
    margin: 0;
    padding: 18px;
    font-family: sans-serif;
    background: #141210;
    color: #f3ede2;
  }
  .embed-box {
    border: 1px dashed rgba(200, 155, 98, 0.45);
    border-radius: 10px;
    padding: 18px;
    text-align: center;
  }
  h3 {
    margin: 0 0 8px;
    color: #dfb57e;
  }
  p {
    margin: 0 0 12px;
    font-size: 13px;
    color: #b6ac9d;
  }
  code {
    display: inline-block;
    background: #0c0b09;
    padding: 6px 10px;
    border-radius: 6px;
    font-size: 12px;
    color: #e9e0d2;
  }
</style>
<div class="embed-box">
  <h3>External HTML / Map / Booking Widget Slot</h3>
  <p>Replace this block with any third-party HTML embed snippet—such as an OpenTable widget, Google Maps &lt;iframe&gt;, or newsletter signup form.</p>
  <code>&lt;iframe src="https://maps.example/nova-arts-district" width="100%" height="260"&gt;&lt;/iframe&gt;</code>
</div>`,

  blank: `<style>
  body {
    margin: 0;
    padding: 24px;
    font-family: sans-serif;
    background: #191714;
    color: #f3ede2;
  }
</style>
<h2>Custom Nova HTML Block</h2>
<p>Write or paste any HTML code here and it will render live inside the sandboxed frame.</p>`
};

const PORTABLE_NOVA_SNIPPET = `<div style="max-width:420px;padding:22px;border-radius:12px;background:#141210;color:#f3ede2;border:1px solid rgba(200,155,98,0.45);font-family:Georgia,serif;">
  <div style="font-family:sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#dfb57e;margin-bottom:6px;">
    乃 · Nova Restaurant · Japanese Cuisine
  </div>
  <h3 style="margin:0 0 8px;font-size:24px;font-weight:500;">Contemporary Edomae &amp; Kaiseki</h3>
  <p style="margin:0 0 14px;font-family:sans-serif;font-size:13px;line-height:1.55;color:#b6ac9d;">
    Ten-seat hinoki omakase counter, Kishu binchotan robata, and artisanal sake in the Arts District. Tue–Sun, 5:30 PM – 10:30 PM.
  </p>
  <a href="#reservations" style="display:inline-block;padding:9px 15px;border-radius:6px;background:#c89b62;color:#14120f;font-family:sans-serif;font-size:13px;font-weight:600;text-decoration:none;">
    Reserve at Nova
  </a>
</div>`;

let currentLang = "en";
let activeMenuCategory = "omakase";
let isDeveloperUnlocked = false;
let embedStudioInitialized = false;
let currentEmbedStatusKey = "statusReady";
let currentEmbedStatusParams = {};

function t(key, params = {}) {
  const dict = I18N[currentLang] || I18N.en;
  let text = dict[key] ?? I18N.en[key] ?? key;
  Object.entries(params).forEach(([k, v]) => {
    text = text.replace(`{${k}}`, v);
  });
  return text;
}

function renderMenu(category) {
  activeMenuCategory = category;
  const menuGrid = document.getElementById("menuGrid");
  const langMenu = MENU_DATA_I18N[currentLang] || MENU_DATA_I18N.en;
  const items = langMenu[category] || [];

  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="menu-item">
        <div>
          <div class="menu-item-head">
            <div>
              <h3>${item.name}</h3>
              <span class="menu-jp">${item.jp}</span>
            </div>
            <span class="menu-price">${item.price}</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <div class="menu-tags">
          ${item.tags.map((tag) => `<span class="menu-tag">${tag}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  document.title = t("docTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    el.setAttribute("alt", t(key));
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const devBtn = document.getElementById("devModeBtn");
  if (devBtn) {
    devBtn.textContent = t(isDeveloperUnlocked ? "devTriggerUnlocked" : "devTriggerLocked");
  }

  const input = document.getElementById("htmlEmbedInput");
  const byteCount = document.getElementById("embedByteCount");
  if (input && byteCount) {
    byteCount.textContent = `${input.value.length.toLocaleString()} ${t("charsUnit")}`;
  }

  const statusEl = document.getElementById("embedStatus");
  if (statusEl) {
    statusEl.textContent = t(currentEmbedStatusKey, currentEmbedStatusParams);
  }

  syncVisitSectionCopy();
  renderMenu(activeMenuCategory);
}

function initLanguageSwitcher() {
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  const initialLang = savedLang && I18N[savedLang] ? savedLang : "en";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  applyLanguage(initialLang);
}

function setDeveloperMode(unlocked, { scrollToStudio = false } = {}) {
  isDeveloperUnlocked = unlocked;
  if (unlocked) {
    sessionStorage.setItem(DEV_SESSION_KEY, "1");
  } else {
    sessionStorage.removeItem(DEV_SESSION_KEY);
  }

  document.querySelectorAll(".dev-only").forEach((el) => {
    el.hidden = !unlocked;
  });

  const devBtn = document.getElementById("devModeBtn");
  devBtn.classList.toggle("is-unlocked", unlocked);
  devBtn.textContent = t(unlocked ? "devTriggerUnlocked" : "devTriggerLocked");

  if (unlocked) {
    if (!embedStudioInitialized) {
      initEmbedStudio();
      embedStudioInitialized = true;
    }
    if (scrollToStudio) {
      const studio = document.getElementById("embed-studio");
      studio.scrollIntoView({ behavior: "smooth" });
    }
  }
}

function initDeveloperGate() {
  const devModal = document.getElementById("devModal");
  const devModeBtn = document.getElementById("devModeBtn");
  const closeBtn = document.getElementById("closeDevModalBtn");
  const cancelBtn = document.getElementById("cancelDevModalBtn");
  const unlockForm = document.getElementById("devUnlockForm");
  const keyInput = document.getElementById("devKeyInput");
  const errorEl = document.getElementById("devModalError");
  const exitDevBtn = document.getElementById("exitDevBtn");

  const openModal = () => {
    errorEl.textContent = "";
    keyInput.value = "";
    devModal.hidden = false;
    devModal.setAttribute("aria-hidden", "false");
    setTimeout(() => keyInput.focus(), 40);
  };

  const closeModal = () => {
    devModal.hidden = true;
    devModal.setAttribute("aria-hidden", "true");
    errorEl.textContent = "";
  };

  devModeBtn.addEventListener("click", () => {
    if (isDeveloperUnlocked) {
      setDeveloperMode(false);
    } else {
      openModal();
    }
  });

  exitDevBtn.addEventListener("click", () => {
    setDeveloperMode(false);
  });

  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  devModal.addEventListener("click", (event) => {
    if (event.target === devModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !devModal.hidden) {
      closeModal();
    }
  });

  unlockForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (keyInput.value.trim() === DEV_ACCESS_KEY) {
      closeModal();
      setDeveloperMode(true, { scrollToStudio: true });
    } else {
      errorEl.textContent = t("devInvalidKey");
      keyInput.select();
    }
  });

  const params = new URLSearchParams(window.location.search);
  const urlDev = params.get("dev") === "1";
  const sessionDev = sessionStorage.getItem(DEV_SESSION_KEY) === "1";

  if (urlDev || sessionDev) {
    setDeveloperMode(true);
  } else {
    setDeveloperMode(false);
  }
}

function initHeaderAndNav() {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const updateScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileDrawer.hidden = isOpen;
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });
}

function initMenuTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderMenu(btn.dataset.category);
    });
  });

  renderMenu("omakase");
}

function hasExternalScriptTag(html) {
  return /<\s*script\b[^>]*\bsrc\s*=/i.test(html);
}

function mountHtmlWithScripts(container, html) {
  container.innerHTML = "";
  if (!html) return;

  const template = document.createElement("template");
  template.innerHTML = html;

  const scripts = Array.from(template.content.querySelectorAll("script"));
  scripts.forEach((script) => script.remove());

  container.appendChild(template.content);

  scripts.forEach((oldScript) => {
    const freshScript = document.createElement("script");
    Array.from(oldScript.attributes).forEach((attr) => {
      freshScript.setAttribute(attr.name, attr.value);
    });
    freshScript.async = false;
    freshScript.textContent = oldScript.textContent;
    container.appendChild(freshScript);
  });
}

function initEmbedStudio() {
  const input = document.getElementById("htmlEmbedInput");
  const frame = document.getElementById("htmlEmbedFrame");
  const directHost = document.getElementById("directPreviewHost");
  const directToggle = document.getElementById("directEmbedToggle");
  const allowScriptsWrap = document.getElementById("allowScriptsWrap");
  const allowScripts = document.getElementById("allowScriptsToggle");
  const sandboxBadge = document.getElementById("sandboxBadge");
  const byteCount = document.getElementById("embedByteCount");
  const statusEl = document.getElementById("embedStatus");
  const renderBtn = document.getElementById("renderEmbedBtn");
  const saveBtn = document.getElementById("saveEmbedBtn");
  const resetBtn = document.getElementById("resetEmbedBtn");
  const presetBtns = document.querySelectorAll("[data-preset]");
  const widthBtns = document.querySelectorAll("[data-width]");
  const snippetEl = document.getElementById("novaEmbedSnippet");
  const copyNovaBtn = document.getElementById("copyNovaEmbedBtn");
  const loadNovaBtn = document.getElementById("loadNovaEmbedBtn");
  const publishBtn = document.getElementById("publishToSiteBtn");

  snippetEl.textContent = PORTABLE_NOVA_SNIPPET;
  let lastDirectPreviewHtml = "";
  let manualModeOverride = false;

  const setStatus = (key, params = {}) => {
    currentEmbedStatusKey = key;
    currentEmbedStatusParams = params;
    statusEl.textContent = t(key, params);
  };

  const updateStats = () => {
    byteCount.textContent = `${input.value.length.toLocaleString()} ${t("charsUnit")}`;
  };

  const renderCode = (statusKey, statusParams = {}, { forceDirectRemount = false } = {}) => {
    const html = input.value.trim();
    const isDirect = directToggle.checked;
    allowScriptsWrap.hidden = isDirect;

    if (isDirect) {
      frame.hidden = true;
      frame.removeAttribute("srcdoc");
      directHost.hidden = false;
      sandboxBadge.textContent = "direct-dom (<script> enabled)";
      if (forceDirectRemount || html !== lastDirectPreviewHtml) {
        mountHtmlWithScripts(directHost, html);
        lastDirectPreviewHtml = html;
      }
    } else {
      directHost.hidden = true;
      directHost.innerHTML = "";
      lastDirectPreviewHtml = "";
      frame.hidden = false;

      if (allowScripts.checked) {
        frame.setAttribute("sandbox", FULL_SANDBOX_FLAGS);
        sandboxBadge.textContent = 'sandbox="allow-scripts allow-same-origin"';
      } else {
        frame.setAttribute("sandbox", "");
        sandboxBadge.textContent = 'sandbox="strict"';
      }
      frame.srcdoc = html || "<p style='font-family:sans-serif;padding:16px;color:#666;'>Empty HTML input.</p>";
    }

    updateStats();
    if (statusKey) {
      setStatus(statusKey, statusParams);
    }
  };

  const savedHtml = localStorage.getItem(EMBED_STORAGE_KEY);
  const savedMode = localStorage.getItem(EMBED_MODE_KEY);
  if (savedHtml) {
    input.value = savedHtml;
    directToggle.checked = savedMode === "direct" || (!savedMode && hasExternalScriptTag(savedHtml));
    renderCode("statusSavedLoaded");
  } else {
    input.value = EMBED_PRESETS.kaiseki;
    directToggle.checked = savedMode === "direct";
    renderCode("statusReady");
  }

  let debounceId;
  input.addEventListener("input", () => {
    updateStats();
    let autoSwitched = false;
    if (!manualModeOverride && !directToggle.checked && hasExternalScriptTag(input.value)) {
      directToggle.checked = true;
      localStorage.setItem(EMBED_MODE_KEY, "direct");
      autoSwitched = true;
    }

    clearTimeout(debounceId);
    debounceId = setTimeout(() => {
      renderCode(autoSwitched ? "statusAutoDirect" : "statusLiveUpdated");
    }, 400);
  });

  directToggle.addEventListener("change", () => {
    manualModeOverride = true;
    localStorage.setItem(EMBED_MODE_KEY, directToggle.checked ? "direct" : "iframe");
    renderCode(directToggle.checked ? "statusDirectMode" : "statusRendered", {}, { forceDirectRemount: true });
  });

  renderBtn.addEventListener("click", () => {
    renderCode("statusRendered", {}, { forceDirectRemount: true });
  });

  allowScripts.addEventListener("change", () => {
    renderCode(allowScripts.checked ? "statusScriptsOn" : "statusScriptsOff");
  });

  saveBtn.addEventListener("click", () => {
    localStorage.setItem(EMBED_STORAGE_KEY, input.value);
    localStorage.setItem(EMBED_MODE_KEY, directToggle.checked ? "direct" : "iframe");
    setStatus("statusSaved");
  });

  publishBtn.addEventListener("click", () => {
    const mode = directToggle.checked || hasExternalScriptTag(input.value) ? "direct" : "iframe";
    if (mode === "direct" && !directToggle.checked) {
      directToggle.checked = true;
    }
    localStorage.setItem(EMBED_STORAGE_KEY, input.value);
    localStorage.setItem(EMBED_MODE_KEY, mode);
    localStorage.setItem(PUBLISHED_HTML_KEY, input.value);
    localStorage.setItem(PUBLISHED_SCRIPTS_KEY, allowScripts.checked ? "1" : "0");
    localStorage.setItem(PUBLISHED_MODE_KEY, mode);
    syncSiteEmbedSlot();
    setStatus("statusPublished");
    document.getElementById("custom-html-slot").scrollIntoView({ behavior: "smooth" });
  });

  resetBtn.addEventListener("click", () => {
    manualModeOverride = false;
    localStorage.removeItem(EMBED_STORAGE_KEY);
    localStorage.removeItem(EMBED_MODE_KEY);
    directToggle.checked = false;
    presetBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.preset === "kaiseki"));
    input.value = EMBED_PRESETS.kaiseki;
    renderCode("statusReset");
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      manualModeOverride = false;
      const key = btn.dataset.preset;
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      input.value = EMBED_PRESETS[key] || "";
      directToggle.checked = hasExternalScriptTag(input.value);
      renderCode("statusPresetLoaded", { name: btn.textContent }, { forceDirectRemount: true });
    });
  });

  widthBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      widthBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      frame.style.width = btn.dataset.width;
      directHost.style.width = btn.dataset.width;
    });
  });

  copyNovaBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTABLE_NOVA_SNIPPET);
      copyNovaBtn.textContent = t("copiedEmbedBtn");
      setTimeout(() => {
        copyNovaBtn.textContent = t("copyEmbedBtn");
      }, 1800);
    } catch {
      setStatus("statusClipboardFail");
    }
  });

  loadNovaBtn.addEventListener("click", () => {
    presetBtns.forEach((b) => b.classList.remove("is-active"));
    directToggle.checked = false;
    input.value = `<div style="padding:20px;background:#0e0d0b;min-height:100vh;box-sizing:border-box;">\n${PORTABLE_NOVA_SNIPPET}\n</div>`;
    renderCode("statusPortableLoaded");
    input.focus();
  });
}

function syncSiteEmbedSlot() {
  const slotSection = document.getElementById("custom-html-slot");
  const staticSlot = document.getElementById("staticHtmlSlot");
  const directHost = document.getElementById("siteDirectHost");
  const publishedFrame = document.getElementById("sitePublishedFrame");
  if (!slotSection || !staticSlot || !directHost || !publishedFrame) return;

  const hasStatic = staticSlot.innerHTML.trim().length > 0;
  const publishedHtml = (localStorage.getItem(PUBLISHED_HTML_KEY) || "").trim();
  const hasPublished = publishedHtml.length > 0;

  if (hasPublished) {
    const mode = localStorage.getItem(PUBLISHED_MODE_KEY) || (hasExternalScriptTag(publishedHtml) ? "direct" : "iframe");
    if (mode === "direct") {
      publishedFrame.removeAttribute("srcdoc");
      publishedFrame.hidden = true;
      directHost.hidden = false;
      mountHtmlWithScripts(directHost, publishedHtml);
    } else {
      directHost.innerHTML = "";
      directHost.hidden = true;
      const scriptsAllowed = localStorage.getItem(PUBLISHED_SCRIPTS_KEY) !== "0";
      publishedFrame.setAttribute("sandbox", scriptsAllowed ? FULL_SANDBOX_FLAGS : "");
      publishedFrame.srcdoc = publishedHtml;
      publishedFrame.hidden = false;
    }
  } else {
    directHost.innerHTML = "";
    directHost.hidden = true;
    publishedFrame.removeAttribute("srcdoc");
    publishedFrame.hidden = true;
  }

  slotSection.hidden = !(hasStatic || hasPublished);
}

function initSiteEmbedSlot() {
  const unpublishBtn = document.getElementById("unpublishSiteEmbedBtn");
  if (unpublishBtn) {
    unpublishBtn.addEventListener("click", () => {
      localStorage.removeItem(PUBLISHED_HTML_KEY);
      localStorage.removeItem(PUBLISHED_SCRIPTS_KEY);
      localStorage.removeItem(PUBLISHED_MODE_KEY);
      syncSiteEmbedSlot();
      const statusEl = document.getElementById("embedStatus");
      if (statusEl) {
        currentEmbedStatusKey = "statusUnpublished";
        currentEmbedStatusParams = {};
        statusEl.textContent = t("statusUnpublished");
      }
    });
  }
  syncSiteEmbedSlot();
}

function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const feedback = document.getElementById("formFeedback");
  const dateInput = document.getElementById("resDate");

  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  if (!dateInput.value) {
    dateInput.value = today;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("is-error");

    const name = form.guestName.value.trim();
    const email = form.guestEmail.value.trim();
    const date = form.resDate.value;
    const time = form.resTime.value;
    const guests = form.resGuests.value;
    const expSelect = form.resExperience;
    const experience = expSelect.options[expSelect.selectedIndex]?.textContent || expSelect.value;

    if (!name || !email || !email.includes("@") || !date) {
      feedback.classList.add("is-error");
      feedback.textContent = t("formError");
      return;
    }

    feedback.textContent = t("formSuccess", { name, guests, date, time, experience });
    form.reset();
    dateInput.value = today;
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  targets.forEach((el) => observer.observe(el));
}

function syncVisitSectionCopy() {
  const isBookingHidden = document.body.classList.contains("booking-hidden");
  const section = document.getElementById("reservations");
  if (!section) return;

  const eyebrow = section.querySelector(".visit-info .eyebrow");
  const title = section.querySelector(".visit-info h2");
  const lead = section.querySelector(".visit-info > p");
  if (eyebrow) eyebrow.textContent = t(isBookingHidden ? "visitOnlyEyebrow" : "resEyebrow");
  if (title) title.textContent = t(isBookingHidden ? "visitOnlyTitle" : "resTitle");
  if (lead) lead.textContent = t(isBookingHidden ? "visitOnlyLead" : "resLead");
}

function applyBookingVisibility(hideBooking) {
  document.body.classList.toggle("booking-hidden", hideBooking);
  document.querySelectorAll(".booking-only").forEach((el) => {
    el.hidden = hideBooking;
  });

  const toggle = document.getElementById("hideBookingToggle");
  if (toggle) {
    toggle.checked = hideBooking;
  }

  syncVisitSectionCopy();
}

function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  document.querySelectorAll("[data-theme]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.theme === normalized);
  });
}

function initDevSiteControls() {
  const hideBookingToggle = document.getElementById("hideBookingToggle");
  const themeButtons = document.querySelectorAll("[data-theme]");

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  applyTheme(savedTheme);

  const savedHideBooking = localStorage.getItem(HIDE_BOOKING_KEY) === "1";
  applyBookingVisibility(savedHideBooking);

  if (hideBookingToggle) {
    hideBookingToggle.addEventListener("change", () => {
      const hidden = hideBookingToggle.checked;
      localStorage.setItem(HIDE_BOOKING_KEY, hidden ? "1" : "0");
      applyBookingVisibility(hidden);
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTheme = btn.dataset.theme === "dark" ? "dark" : "light";
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());
  initHeaderAndNav();
  initMenuTabs();
  initSiteEmbedSlot();
  initLanguageSwitcher();
  initDevSiteControls();
  initDeveloperGate();
  initReservationForm();
  initScrollReveal();
});
