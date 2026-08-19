// ── i18n: EN (default, in HTML) / SV / ZH ──────────────────────────────
// Keyed by the exact English source text. Only strings present here get
// swapped; anything else (emails, tech names, project names, dates) stays.
// SV strings are DRAFTS — please have a native speaker review before launch.

window.I18N = {
  sv: {
    // nav / section labels / subnav
    "Work": "Arbete",
    "Experience": "Erfarenhet",
    "About": "Om",
    "Skills": "Färdigheter",
    "Education": "Utbildning",
    "Publications": "Publikationer",
    "Contact": "Kontakt",
    "Projects": "Projekt",
    "Awards": "Utmärkelser",

    // group / skill-group labels
    "Architecture": "Arkitektur",
    "Frontend": "Frontend",
    "Workflow": "Arbetsflöde",
    "Architecture & 3D": "Arkitektur & 3D",
    "Visualisation": "Visualisering",
    "Design & UX": "Design & UX",
    "Languages": "Språk",
    "Background": "Bakgrund",

    // hero
    "“Web Architect\" - I create visually distinctive, user-centered web and interface experiences, informed by architectural thinking in structure, hierarchy, and spatial flow.":
      "”Webbarkitekt” – Jag skapar visuellt distinkta, användarcentrerade webb- och gränssnittsupplevelser, formade av arkitektoniskt tänkande kring struktur, hierarki och rumsligt flöde.",

    // project types
    "Installation": "Installation",
    "Research": "Forskning",
    "Robotics": "Robotik",
    "Website": "Webbplats",
    "Game": "Spel",

    // project names / titles
    "TreeHouse": "Trädkoja",
    "Mycelium Lunar Habitat": "Mycelium-månhabitat",
    "MSc Thesis — Mycelium Lunar Habitat": "Masteruppsats — Mycelium-månhabitat",
    "Build The Jungle": "Bygg djungeln",
    "Overlapping In The Clouds": "Överlappning bland molnen",
    "Floating Blossom": "Svävande blomma",
    "Shaping of Sand": "Att forma sand",
    "Shaping Of Sand": "Att forma sand",
    "Interactive Installation: Hand Firework": "Interaktiv installation: Handfyrverkeri",
    "Web Dev & Brand Design": "Webbutveckling & varumärkesdesign",
    "Web Dev & Brand Design - Refab Lab": "Webbutveckling & varumärkesdesign – Refab Lab",
    "Game: Swedish Match": "Spel: Swedish Match",
    "Health Tracker": "Hälsospårare",

    // project categories
    "Parametric Design · 3D Print · Digital Fabrication": "Parametrisk design · 3D-print · Digital tillverkning",
    "Biomaterial · Computational Design · Digital Fabrication": "Biomaterial · Beräkningsbaserad design · Digital tillverkning",
    "Timber Structure · Modular Design": "Träkonstruktion · Modulär design",
    "Grasshopper · Parametric Design · Ant Colony Optimization": "Grasshopper · Parametrisk design · Myrkolonioptimering",
    "3D Print · Mechanisim": "3D-print · Mekanism",
    "ABB robotics · Toolpath Design": "ABB-robotik · Verktygsbanedesign",
    "Computer Vision · Creative Coding · Real-time Interaction": "Datorseende · Kreativ kodning · Realtidsinteraktion",
    "Game Design · Frontend · Interaction": "Speldesign · Frontend · Interaktion",

    // detail meta
    "Grasshopper · Rhino · 3D Printing · Video Production · 72 h": "Grasshopper · Rhino · 3D-printing · Videoproduktion · 72 h",
    "Portfolio Pages · 6 Sheets · 2025": "Portföljsidor · 6 blad · 2025",
    "Portfolio Pages · 2 Sheets · 2024": "Portföljsidor · 2 blad · 2024",
    "Portfolio Pages · 2 Sheets · 2025": "Portföljsidor · 2 blad · 2025",
    "p5.js / MediaPipe / JavaScript / Generative Visuals · Apr 2026": "p5.js / MediaPipe / JavaScript / Generativ visualisering · apr 2026",
    "JavaScript / Frontend · Interactive Game · Jun 2026": "JavaScript / Frontend · Interaktivt spel · jun 2026",

    // detail links
    "PLAY GAME ↗": "SPELA ↗",
    "Play Game ↗": "Spela ↗",
    "View on GitHub ↗": "Visa på GitHub ↗",

    // detail bullets — Hand Firework
    "01. REAL-TIME INTERACTIVE VISUAL SYSTEM": "01. REALTIDSINTERAKTIVT VISUELLT SYSTEM",
    "A real-time interactive installation that generates dynamic firework-like visuals based on hand gestures. The system captures live camera input and translates hand movement into particle-based visual effects, creating an immediate feedback loop between user motion and digital output.":
      "En realtidsinteraktiv installation som genererar dynamiska fyrverkeriliknande bilder utifrån handgester. Systemet fångar live-kamerainmatning och översätter handrörelser till partikelbaserade visuella effekter, vilket skapar en omedelbar återkopplingsloop mellan användarens rörelse och den digitala utdatan.",
    "FOCUS: Focused on computer vision-based interaction, real-time rendering, and generative visual systems.":
      "FOCUS: Fokus på datorseendebaserad interaktion, realtidsrendering och generativa visuella system.",
    "PROCESS: Implemented hand tracking using MediaPipe and mapped gesture data to visual parameters such as emission, velocity, and dispersion. Developed a particle system that responds dynamically to spatial input, enabling non-linear and expressive visual behavior.":
      "PROCESS: Implementerade handspårning med MediaPipe och kopplade gestdata till visuella parametrar som emission, hastighet och spridning. Utvecklade ett partikelsystem som svarar dynamiskt på rumslig indata och möjliggör ett icke-linjärt och uttrycksfullt visuellt beteende.",
    "OUTCOME: Produced an interactive visual experience where users can directly manipulate digital fireworks through hand motion, emphasizing responsiveness, immersion, and playful exploration.":
      "OUTCOME: Skapade en interaktiv visuell upplevelse där användare direkt kan styra digitala fyrverkerier med handrörelser, med betoning på lyhördhet, inlevelse och lekfullt utforskande.",

    // detail bullets — Web Dev & Brand Design (project)
    "Independently built a complete Shopify e-commerce presence from scratch, including store setup, product page design, theme customisation, and end-to-end purchase flow， establishing UI guidelines for consistent visual expression across breakpoints.":
      "Byggde självständigt en komplett Shopify-e-handelsnärvaro från grunden, inklusive butiksuppsättning, produktsidesdesign, temaanpassning och köpflöde från början till slut, samt etablerade UI-riktlinjer för ett konsekvent visuellt uttryck över olika brytpunkter.",
    "Developed two custom booking calendars with intractive booking system, image previews and direct product links using Liquid and JavaScript.":
      "Utvecklade två anpassade bokningskalendrar med interaktivt bokningssystem, bildförhandsvisningar och direkta produktlänkar med Liquid och JavaScript.",
    "Implemented tag-based access control to display different page layouts and content to different customer groups. Restructured website content and information architecture with SEO foundations to improve organic visibility.":
      "Implementerade taggbaserad åtkomstkontroll för att visa olika sidlayouter och innehåll för olika kundgrupper. Omstrukturerade webbplatsens innehåll och informationsarkitektur med SEO-grund för att förbättra den organiska synligheten.",

    // detail bullets — TreeHouse
    "A rapid test assignment completed in full within 72 hours — from initial concept design through parametric digital modelling (Grasshopper / Rhino), 3D-printed model assembly, and final video production.":
      "En snabb testuppgift som slutfördes helt inom 72 timmar – från inledande konceptdesign via parametrisk digital modellering (Grasshopper / Rhino) och montering av 3D-printad modell till slutlig videoproduktion.",

    // detail bullets — Mycelium
    "Focus on computational design methods, applied robotics, biomaterials, and space architecture.":
      "Fokus på beräkningsbaserade designmetoder, tillämpad robotik, biomaterial och rymdarkitektur.",
    "Explored how parametric tools (Grasshopper / Rhino) can generate fabrication-ready geometry from design intent.":
      "Utforskade hur parametriska verktyg (Grasshopper / Rhino) kan generera tillverkningsfärdig geometri utifrån designintention.",

    // detail bullets — Swedish Match
    "A browser-based matching game built as a playful frontend experiment.":
      "Ett webbläsarbaserat matchningsspel byggt som ett lekfullt frontend-experiment.",

    // detail bullets — Health Tracker
    "Built a personal health-tracking PWA supporting daily workout logging (strength / cardio), meal and nutrition tracking with automatic calculation, and weight and body-composition tracking.":
      "Byggde en personlig hälsospårnings-PWA med daglig träningsloggning (styrketräning / kondition), måltids- och näringsspårning med automatisk beräkning samt vikt- och kroppssammansättningsspårning.",
    "Synced data in real time to the cloud via the Google Sheets API, using Google Apps Script as a lightweight serverless backend.":
      "Synkroniserade data i realtid till molnet via Google Sheets API, med Google Apps Script som en lättviktig serverlös backend.",
    "Implemented automatic daily reset at midnight, localStorage persistence, and full offline support through a Service Worker, with continuous deployment via GitHub Actions.":
      "Implementerade automatisk återställning vid midnatt varje dag, persistens via localStorage och fullständigt offlinestöd genom en Service Worker, med kontinuerlig driftsättning via GitHub Actions.",

    // experience — roles
    "Web & Brand Designer": "Webb- & varumärkesdesigner",
    "Course Coordinator — Applied Robotics for Architects": "Kurskoordinator — Tillämpad robotik för arkitekter",
    "Interior & Visual Merchandising Designer": "Inrednings- & visual merchandising-designer",

    // experience — orgs
    "Refab Lab AB · Malmö, Sweden · Part-time": "Refab Lab AB · Malmö, Sverige · Deltid",
    "Lund University · Sweden · Volunteering": "Lunds universitet · Sverige · Volontärarbete",
    "Meileheshi / PALA · Wuhan, China · Internship": "Meileheshi / PALA · Wuhan, Kina · Praktik",

    // experience — bullets
    "Built information architecture and service entry flow, reducing the booking journey from 5 steps to 2, applying conversion thinking and UX logic to measurably improve user behavior.":
      "Byggde informationsarkitekturen och tjänstens ingångsflöde och minskade bokningsresan från 5 steg till 2, med konverteringstänk och UX-logik för att mätbart förbättra användarbeteendet.",
    "Coordinated weekly operations for 36 students across Architecture and Automation from 8+ countries, aligning deliverables, timelines, and communication in a cross-disciplinary setting.":
      "Koordinerade den veckovisa verksamheten för 36 studenter inom Arkitektur och Automation från 8+ länder, och samordnade leveranser, tidsplaner och kommunikation i en tvärvetenskaplig miljö.",
    "Proposed restructuring course materials into \"architect\" language, adopted by the department to improve cross-disciplinary collaboration.":
      "Föreslog att kursmaterialet skulle struktureras om till ett \"arkitekt\"-språk, vilket antogs av institutionen för att förbättra det tvärvetenskapliga samarbetet.",
    "Translated complex technical requirements into structured documentation — briefs, checklists, step-by-step guides — reducing blockers and improving team clarity.":
      "Översatte komplexa tekniska krav till strukturerad dokumentation – briefer, checklistor, steg-för-steg-guider – vilket minskade hinder och förbättrade tydligheten i teamet.",
    "Designed spatial layouts for 2 fast-food restaurant sites (500+ m² total), mapping customer flow from entrance to counter and seating. Coordinated furniture, fixtures, and material palettes for a cohesive brand experience.":
      "Utformade rumsliga layouter för 2 snabbmatsrestauranger (totalt 500+ m²) och kartlade kundflödet från entré till disk och sittplatser. Samordnade möbler, inredning och materialpaletter för en sammanhållen varumärkesupplevelse.",
    "Designed layered lighting and a standardized signage and display system with reusable templates, ensuring brand consistency and reducing setup time across both locations.":
      "Utformade skiktad belysning och ett standardiserat skylt- och exponeringssystem med återanvändbara mallar, vilket säkerställde varumärkeskonsekvens och minskade uppställningstiden på båda platserna.",
    "Conducted site surveys and peak-hour flow observations; adjusted seating and service-area arrangements to enhance circulation and operational efficiency.":
      "Genomförde platsbesiktningar och flödesobservationer under rusningstid; justerade sittplatser och serviceområden för att förbättra cirkulation och driftseffektivitet.",

    // about
    "Designer and frontend developer working at the intersection of physical space and digital interface. Background in Environmental Design and Digital Architecture, now deepening React.js and component-based development. Both disciplines share the same obsession with structure, proportion, and user experience.":
      "Designer och frontendutvecklare som arbetar i skärningspunkten mellan fysiskt rum och digitalt gränssnitt. Bakgrund inom Miljödesign och Digital Arkitektur, och fördjupar mig nu i React.js och komponentbaserad utveckling. Båda disciplinerna delar samma passion för struktur, proportion och användarupplevelse.",

    // education
    "IT: Front-end Development": "IT: Frontend-utveckling",
    "MSc, Digital Architecture": "Master, Digital Arkitektur",
    "BA, Environmental Design": "Kandidat, Miljödesign",
    "React.js, JavaScript, HTML/CSS, component-based development": "React.js, JavaScript, HTML/CSS, komponentbaserad utveckling",
    "Computational Design, Applied Robotics, Biomaterials, Space Architecture": "Beräkningsbaserad design, Tillämpad robotik, Biomaterial, Rymdarkitektur",
    "Sustainable Materials, Interior Design, Light Design, Spatial Design": "Hållbara material, Inredningsdesign, Ljusdesign, Rumslig design",

    // awards
    "Lund University Global Scholarship (Top 1.8%)": "Lunds universitets globala stipendium (topp 1,8 %)",
    "China National Encouragement Scholarship (Top 2%)": "Kinas nationella uppmuntringsstipendium (topp 2 %)",
    "First-Class Scholarship (Top 3%)": "Förstaklassstipendium (topp 3 %)",
    "Outstanding Graduate Thesis and Dissertation (Top 5%)": "Enastående examensarbete och avhandling (topp 5 %)",

    // publications
    "Master's Thesis (2025)": "Masteruppsats (2025)",

    // contact
    "Email": "E-post",
    "Phone": "Telefon",
    "Based in": "Baserad i",
    "Availability": "Tillgänglighet",
    "Helsingborg, Sweden · Open to relocate": "Helsingborg, Sverige · Öppen för att flytta",
    "Available immediately": "Tillgänglig omgående",

    // left rail + footer
    "Architecture · Frontend ·  UIUX": "Arkitektur · Frontend · UIUX",
    "Architecture · Frontend · UIUX": "Arkitektur · Frontend · UIUX",
    "Helsingborg, Sweden · Available immediately · Open to relocate": "Helsingborg, Sverige · Tillgänglig omgående · Öppen för att flytta"
  },

  zh: {
    // nav / section labels / subnav
    "Work": "作品",
    "Experience": "经历",
    "About": "关于",
    "Skills": "技能",
    "Education": "教育",
    "Publications": "出版物",
    "Contact": "联系",
    "Projects": "项目",
    "Awards": "奖项",

    // group / skill-group labels
    "Architecture": "建筑",
    "Frontend": "前端",
    "Workflow": "工作流",
    "Architecture & 3D": "建筑与 3D",
    "Visualisation": "可视化",
    "Design & UX": "设计与 UX",
    "Languages": "语言",
    "Background": "背景",

    // hero
    "“Web Architect\" - I create visually distinctive, user-centered web and interface experiences, informed by architectural thinking in structure, hierarchy, and spatial flow.":
      "“网页建筑师” —— 我创造具有独特视觉风格、以用户为中心的网页与界面体验，将建筑思维中的结构、层级与空间流动融入其中。",

    // project types
    "Installation": "装置",
    "Research": "研究",
    "Robotics": "机器人",
    "Website": "网站",
    "Game": "游戏",

    // project names / titles
    "TreeHouse": "树屋",
    "Mycelium Lunar Habitat": "菌丝体月球栖息地",
    "MSc Thesis — Mycelium Lunar Habitat": "硕士论文 —— 菌丝体月球栖息地",
    "Build The Jungle": "丛林建造",
    "Overlapping In The Clouds": "云中交叠",
    "Floating Blossom": "浮花",
    "Shaping of Sand": "塑沙",
    "Shaping Of Sand": "塑沙",
    "Interactive Installation: Hand Firework": "互动装置：手势烟花",
    "Web Dev & Brand Design": "网页开发与品牌设计",
    "Web Dev & Brand Design - Refab Lab": "网页开发与品牌设计 - Refab Lab",
    "Game: Swedish Match": "游戏：瑞典配对",
    "Health Tracker": "健康追踪器",

    // project categories
    "Parametric Design · 3D Print · Digital Fabrication": "参数化设计 · 3D 打印 · 数字建造",
    "Biomaterial · Computational Design · Digital Fabrication": "生物材料 · 计算式设计 · 数字建造",
    "Timber Structure · Modular Design": "木结构 · 模块化设计",
    "Grasshopper · Parametric Design · Ant Colony Optimization": "Grasshopper · 参数化设计 · 蚁群算法",
    "3D Print · Mechanisim": "3D 打印 · 机械结构",
    "ABB robotics · Toolpath Design": "ABB 机器人 · 刀路设计",
    "Computer Vision · Creative Coding · Real-time Interaction": "计算机视觉 · 创意编程 · 实时交互",
    "Game Design · Frontend · Interaction": "游戏设计 · 前端 · 交互",

    // detail meta
    "Grasshopper · Rhino · 3D Printing · Video Production · 72 h": "Grasshopper · Rhino · 3D 打印 · 影片制作 · 72 小时",
    "Portfolio Pages · 6 Sheets · 2025": "作品集页面 · 6 页 · 2025",
    "Portfolio Pages · 2 Sheets · 2024": "作品集页面 · 2 页 · 2024",
    "Portfolio Pages · 2 Sheets · 2025": "作品集页面 · 2 页 · 2025",
    "p5.js / MediaPipe / JavaScript / Generative Visuals · Apr 2026": "p5.js / MediaPipe / JavaScript / 生成式视觉 · 2026年4月",
    "JavaScript / Frontend · Interactive Game · Jun 2026": "JavaScript / 前端 · 互动游戏 · 2026年6月",

    // detail links
    "PLAY GAME ↗": "开始游戏 ↗",
    "Play Game ↗": "开始游戏 ↗",
    "View on GitHub ↗": "查看 GitHub 仓库 ↗",

    // detail bullets — Hand Firework
    "01. REAL-TIME INTERACTIVE VISUAL SYSTEM": "01. 实时互动视觉系统",
    "A real-time interactive installation that generates dynamic firework-like visuals based on hand gestures. The system captures live camera input and translates hand movement into particle-based visual effects, creating an immediate feedback loop between user motion and digital output.":
      "一个实时互动装置，基于手势生成动态的烟花般视觉效果。系统捕捉实时摄像头输入，将手部动作转化为基于粒子的视觉效果，在用户动作与数字输出之间建立即时反馈回路。",
    "FOCUS: Focused on computer vision-based interaction, real-time rendering, and generative visual systems.":
      "FOCUS: 聚焦于基于计算机视觉的交互、实时渲染与生成式视觉系统。",
    "PROCESS: Implemented hand tracking using MediaPipe and mapped gesture data to visual parameters such as emission, velocity, and dispersion. Developed a particle system that responds dynamically to spatial input, enabling non-linear and expressive visual behavior.":
      "PROCESS: 使用 MediaPipe 实现手部追踪，并将手势数据映射到发射、速度、扩散等视觉参数。开发了一套能对空间输入动态响应的粒子系统，实现非线性且富有表现力的视觉行为。",
    "OUTCOME: Produced an interactive visual experience where users can directly manipulate digital fireworks through hand motion, emphasizing responsiveness, immersion, and playful exploration.":
      "OUTCOME: 打造了一种互动视觉体验，用户可通过手部动作直接操控数字烟花，强调响应性、沉浸感与趣味探索。",

    // detail bullets — Web Dev & Brand Design (project)
    "Independently built a complete Shopify e-commerce presence from scratch, including store setup, product page design, theme customisation, and end-to-end purchase flow， establishing UI guidelines for consistent visual expression across breakpoints.":
      "独立从零搭建完整的 Shopify 电商站点，包括店铺搭建、产品页设计、主题定制与端到端购买流程，并制定 UI 规范以确保跨断点的一致视觉表现。",
    "Developed two custom booking calendars with intractive booking system, image previews and direct product links using Liquid and JavaScript.":
      "使用 Liquid 与 JavaScript 开发了两个自定义预约日历，配备互动预约系统、图片预览与产品直达链接。",
    "Implemented tag-based access control to display different page layouts and content to different customer groups. Restructured website content and information architecture with SEO foundations to improve organic visibility.":
      "实现基于标签的访问控制，为不同客户群展示不同的页面布局与内容。基于 SEO 基础重构网站内容与信息架构，提升自然搜索可见度。",

    // detail bullets — TreeHouse
    "A rapid test assignment completed in full within 72 hours — from initial concept design through parametric digital modelling (Grasshopper / Rhino), 3D-printed model assembly, and final video production.":
      "一项在 72 小时内完整完成的快速测试任务 —— 从初始概念设计、参数化数字建模（Grasshopper / Rhino）、3D 打印模型组装，到最终影片制作。",

    // detail bullets — Mycelium
    "Focus on computational design methods, applied robotics, biomaterials, and space architecture.":
      "聚焦于计算式设计方法、应用机器人、生物材料与太空建筑。",
    "Explored how parametric tools (Grasshopper / Rhino) can generate fabrication-ready geometry from design intent.":
      "探索参数化工具（Grasshopper / Rhino）如何从设计意图生成可直接用于建造的几何形态。",

    // detail bullets — Swedish Match
    "A browser-based matching game built as a playful frontend experiment.":
      "一款基于浏览器的配对游戏，作为一次充满趣味的前端实验。",

    // detail bullets — Health Tracker
    "Built a personal health-tracking PWA supporting daily workout logging (strength / cardio), meal and nutrition tracking with automatic calculation, and weight and body-composition tracking.":
      "独立开发个人健康管理 PWA，支持每日训练打卡（举铁 / 有氧）、餐食营养记录与自动计算，以及体重体感追踪。",
    "Synced data in real time to the cloud via the Google Sheets API, using Google Apps Script as a lightweight serverless backend.":
      "通过 Google Sheets API 将数据实时同步至云端，以 Google Apps Script 作为轻量级无服务器后端。",
    "Implemented automatic daily reset at midnight, localStorage persistence, and full offline support through a Service Worker, with continuous deployment via GitHub Actions.":
      "实现每日零点自动重置、localStorage 本地持久化，并通过 Service Worker 支持完整离线使用，配合 GitHub Actions 实现持续部署。",

    // experience — roles
    "Web & Brand Designer": "网页与品牌设计师",
    "Course Coordinator — Applied Robotics for Architects": "课程协调员 —— 面向建筑师的应用机器人",
    "Interior & Visual Merchandising Designer": "室内与视觉陈列设计师",

    // experience — orgs
    "Refab Lab AB · Malmö, Sweden · Part-time": "Refab Lab AB · 瑞典 马尔默 · 兼职",
    "Lund University · Sweden · Volunteering": "隆德大学 · 瑞典 · 志愿",
    "Meileheshi / PALA · Wuhan, China · Internship": "美乐和适 / PALA · 中国 武汉 · 实习",

    // experience — bullets
    "Built information architecture and service entry flow, reducing the booking journey from 5 steps to 2, applying conversion thinking and UX logic to measurably improve user behavior.":
      "搭建信息架构与服务入口流程，将预约流程从 5 步缩短至 2 步，运用转化思维与 UX 逻辑，切实改善用户行为。",
    "Coordinated weekly operations for 36 students across Architecture and Automation from 8+ countries, aligning deliverables, timelines, and communication in a cross-disciplinary setting.":
      "为来自 8 个以上国家、跨建筑与自动化专业的 36 名学生协调每周运作，在跨学科环境中对齐交付物、时间节点与沟通。",
    "Proposed restructuring course materials into \"architect\" language, adopted by the department to improve cross-disciplinary collaboration.":
      "提议将课程材料重构为“建筑师”语言，被院系采纳以促进跨学科协作。",
    "Translated complex technical requirements into structured documentation — briefs, checklists, step-by-step guides — reducing blockers and improving team clarity.":
      "将复杂的技术需求转化为结构化文档 —— 简报、清单、分步指南 —— 减少阻碍并提升团队清晰度。",
    "Designed spatial layouts for 2 fast-food restaurant sites (500+ m² total), mapping customer flow from entrance to counter and seating. Coordinated furniture, fixtures, and material palettes for a cohesive brand experience.":
      "为 2 家快餐餐厅场地（合计 500+ 平方米）设计空间布局，梳理从入口到柜台及座位区的顾客动线。统筹家具、固定装置与材料搭配，营造一致的品牌体验。",
    "Designed layered lighting and a standardized signage and display system with reusable templates, ensuring brand consistency and reducing setup time across both locations.":
      "设计分层照明以及带可复用模板的标准化标识与陈列系统，确保品牌一致性并缩短两处场地的布置时间。",
    "Conducted site surveys and peak-hour flow observations; adjusted seating and service-area arrangements to enhance circulation and operational efficiency.":
      "进行现场勘查与高峰时段动线观察；调整座位与服务区布局，以提升人流循环与运营效率。",

    // about
    "Designer and frontend developer working at the intersection of physical space and digital interface. Background in Environmental Design and Digital Architecture, now deepening React.js and component-based development. Both disciplines share the same obsession with structure, proportion, and user experience.":
      "在实体空间与数字界面交汇处工作的设计师兼前端开发者。拥有环境设计与数字建筑背景，目前正深耕 React.js 与组件化开发。两个领域都同样执着于结构、比例与用户体验。",

    // education
    "IT: Front-end Development": "IT：前端开发",
    "MSc, Digital Architecture": "数字建筑 硕士",
    "BA, Environmental Design": "环境设计 学士",
    "React.js, JavaScript, HTML/CSS, component-based development": "React.js、JavaScript、HTML/CSS、组件化开发",
    "Computational Design, Applied Robotics, Biomaterials, Space Architecture": "计算式设计、应用机器人、生物材料、太空建筑",
    "Sustainable Materials, Interior Design, Light Design, Spatial Design": "可持续材料、室内设计、灯光设计、空间设计",

    // awards
    "Lund University Global Scholarship (Top 1.8%)": "隆德大学全球奖学金（前 1.8%）",
    "China National Encouragement Scholarship (Top 2%)": "中国国家励志奖学金（前 2%）",
    "First-Class Scholarship (Top 3%)": "一等奖学金（前 3%）",
    "Outstanding Graduate Thesis and Dissertation (Top 5%)": "优秀毕业论文（前 5%）",

    // publications
    "“The Living Habitat: A Self-Monitoring and Self-Repairing System for Lunar Architecture”":
      "《生命栖息地：面向月球建筑的自监测与自修复系统》",
    "Master's Thesis (2025)": "硕士论文（2025）",
    "“Exploration and Reflection on the Construction of Humanized Space in the Post-Industrial Era”":
      "《后工业时代人性化空间营造的探索与反思》",
    "City & House, Vol 08 (2021), p. 212-21.": "《城市与住宅》，第 08 卷（2021），第 12–21 页。",

    // contact
    "Email": "邮箱",
    "Phone": "电话",
    "Based in": "所在地",
    "Availability": "可入职时间",
    "Helsingborg, Sweden · Open to relocate": "瑞典 赫尔辛堡 · 可接受搬迁",
    "Available immediately": "可立即到岗",

    // left rail + footer
    "Architecture · Frontend ·  UIUX": "建筑 · 前端 · UIUX",
    "Architecture · Frontend · UIUX": "建筑 · 前端 · UIUX",
    "Helsingborg, Sweden · Available immediately · Open to relocate": "瑞典 赫尔辛堡 · 可立即到岗 · 可接受搬迁"
  }
};

// Elements whose text may be swapped. Leaf, text-only nodes only.
window.I18N_SELECTORS = [
  ".left-rail-kicker", ".left-rail-sub",
  ".sidebar-link", ".sidebar-sublink",
  ".hero-copy-text",
  ".sec-label", ".proj-group-label",
  ".proj-name", ".proj-cat", ".proj-type",
  ".detail-title", ".detail-meta", ".detail-link", ".detail-bullets li",
  ".exp-role", ".exp-org", ".exp-bullets li",
  ".about-label", ".about-text",
  ".skill-group-label",
  ".edu-degree", ".edu-focus",
  ".award-name",
  ".pub-title", ".pub-meta",
  ".contact-label", ".contact-val",
  ".footer-copy"
].join(",");

function setLang(lang) {
  var dict = window.I18N[lang] || null; // null => English (originals)
  document.querySelectorAll(window.I18N_SELECTORS).forEach(function (el) {
    if (el.children.length > 0) return;            // never touch elements with child markup
    if (el.dataset.i18nEn === undefined) {          // capture original English once
      el.dataset.i18nEn = el.textContent;
    }
    var en = el.dataset.i18nEn;
    el.textContent = dict && dict[en] !== undefined ? dict[en] : en;
  });

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function () {
  var saved = "en";
  try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
  setLang(saved);
});
