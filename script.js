/* IzuTech: language switch (French first, English and Japanese available) and contact form. */
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "langAria": "Choose language",
    "nav.offers": "Services",
    "nav.method": "How it works",
    "nav.about": "About",
    "nav.faq": "Questions",
    "nav.demo": "Demos",
    "nav.cta": "Book a call",

    "hero.kicker": "Izumi Bérat, engineer based in Pau, France. Automation, AI and custom tools for small and mid-sized businesses.",
    "hero.title": "Less repetitive work in your business. More time for what matters.",
    "hero.lead": "I automate the tasks that come back every week, and I build tools that fit the way you work when off-the-shelf ones don't. AI is used only where it really saves time. That time is yours: for your work, your loved ones, or simply to breathe.",
    "hero.cta": "Book a free 30-minute call",
    "hero.secondary": "See services and prices",
    "hero.note": "Free call, no commitment, by video or in Pau. A fixed quote before the project starts. And if it isn't worth it for you, I'll tell you.",

    "sectors.title": "Where AI actually helps",
    "sectors.lead": "No big “transformation” plan. We start from one specific task that costs you time every week. A few examples:",
    "sectors.s1.t": "Accounting firms",
    "sectors.s1.d": "Your accounting software already reads invoices. I take care of missing paperwork: the reminders are drafted, you approve them, and the list per client is up to date before closing.",
    "sectors.s6.t": "Tradespeople and construction",
    "sectors.s6.d": "Quote requests sent by email or as photos, job sheets, site reports: the information is read and filed in the right place, alongside your quoting and invoicing software.",
    "sectors.s2.t": "Insurance brokers",
    "sectors.s2.d": "An assistant finds the right clause in policies and terms, with a reference to the source document.",
    "sectors.s3.t": "Logistics and transport",
    "sectors.s3.d": "Delivery notes are read and matched to orders without re-typing. Mismatches are flagged for you.",
    "sectors.s4.t": "Software companies",
    "sectors.s4.d": "Every support ticket arrives with a draft reply in your tone. Your team reviews and sends.",
    "sectors.s5.t": "Healthcare administration",
    "sectors.s5.d": "Incoming letters and requests are sorted and summarised before they reach the right desk.",

    "offers.title": "Automate a task: services",
    "offers.lead": "Each service starts from one specific task. The listed price is a starting price: it then depends on the volume and the tools to connect. The audit is free and takes about an hour. You then get a fixed quote.",
    "offers.from": "from",
    "offers.exampleLabel": "Example:",
    "offers.o1.t": "Automated data processing",
    "offers.o1.d": "Your delivery notes, purchase orders, job sheets or forms arrive by email or as PDFs. The tool reads the information, puts it into your software or spreadsheet, and flags anything that needs checking. You keep the final say.",
    "offers.o1.e": "delivery notes matched to orders, with mismatches flagged. For invoices, your accounting software already does it: I help you set it up well.",
    "offers.o2.t": "Internal assistant for your documents",
    "offers.o2.d": "Your procedures, contracts and notes are scattered. The assistant answers your team’s questions from your own documents, and shows where each answer comes from.",
    "offers.o2.e": "a new hire finds out how to handle a case without interrupting colleagues.",
    "offers.o3.t": "Customer support co-pilot",
    "offers.o3.d": "The tool drafts a reply inside your support tool (Zendesk, Intercom, Freshdesk…), in your brand’s voice. Your team reviews, edits if needed, and sends.",
    "offers.o3.e": "common billing questions have a reply ready to review.",
    "offers.foot": "Included with every service: a prototype on your real data, documentation, team training and 30 days of support.",
    "offers.vat": "Net prices: VAT not applicable (French tax code, art. 293 B).",
    "offers.demo": "<a href=\"demo.html\">Try the demos: an assistant that cites its sources, a document read automatically, and a time-saved calculator →</a>",

    "nav.custom": "Custom software",
    "custom.title": "Custom software: a tool built around the way you work",
    "custom.lead": "When no off-the-shelf tool fits your trade, I build yours. We start from the way you work, not from the tool.",
    "custom.c1.t": "Replacing an old in-house tool",
    "custom.c1.d": "Is your business running on an Access database or an Excel workbook that has become fragile? It is rebuilt as a web application on your network, with your data and screens your team recognises.",
    "custom.c2.t": "Shop-floor tracking and planning",
    "custom.c2.d": "Machine stops logged in seconds on a tablet, open issues sent to the right team, tomorrow's plan calculated from the work orders. Demo on request.",
    "custom.c3.t": "Business tools connected to what you have",
    "custom.c3.d": "Quotes, jobs, stock, orders: a tool that builds on your ERP or accounting software instead of replacing it, with AI where it really saves time.",
    "custom.foot": "From €4,000: the price depends on what has to be carried over and connected. We start with a paid audit of your current tools. You know its price before you decide, and it is deducted from the project if you go ahead. Screens in French, English or Japanese.",
    "meetings.title": "Fewer meetings, more time to get things done",
    "meetings.lead": "When meetings fill the day, real work happens in the evening. I help teams replace status and information meetings with writing, step by step.",
    "meetings.c1.t": "1. Diagnostic (2 days, €1,000)",
    "meetings.c1.d": "We list the recurring meetings and the hours they take, with a short anonymous survey. Then we choose the first meetings to drop, shorten or replace with writing.",
    "meetings.c2.t": "2. Pilot with one team (€2,500)",
    "meetings.c2.d": "5 days over 6 to 8 weeks: written formats set up with the tools you already have, short coaching, meeting hours measured before and after.",
    "meetings.c3.t": "3. Rollout",
    "meetings.c3.d": "To other teams, based on the pilot's results, at €500 per day.",
    "meetings.foot": "I've done this before as Director of Web Initiatives at Columbia University: our one-hour meetings went away in stages. One-on-ones, working side by side, workshops and cross-team groups stayed.",
    "workshop.title": "Workshop: build your own agent with Claude",
    "workshop.p1": "Would you rather learn to do it yourself? In half a day, we build an agent together that handles a real task from your week: sorting emails, preparing meeting notes, keeping a tracking sheet up to date.",
    "workshop.p2": "An agent that works, and a simple method to build more. No technical background needed.",
    "workshop.f1.k": "Length",
    "workshop.f1.v": "Half a day, plus a 1-hour follow-up two weeks later",
    "workshop.f2.k": "For",
    "workshop.f2.v": "Business owners and teams, up to 6 people",
    "workshop.f3.k": "Where",
    "workshop.f3.v": "At your office in Pau, or by video",
    "workshop.f4.k": "Price",

    "method.title": "How we work",
    "method.s1.t": "A 30-minute call",
    "method.s1.d": "Free. You tell me what takes up your time. I tell you honestly whether AI can help.",
    "method.s2.t": "The audit",
    "method.s2.d": "We look together at how you work today: the time it takes, what can be automated, what should stay human. You get a fixed quote. To automate a task, it is free and takes about an hour. For a custom tool, the audit is paid: price given beforehand, deducted from the project if you go ahead.",
    "method.s3.t": "A prototype in 1 to 2 weeks",
    "method.s3.d": "It runs on your real data. You try it, and you decide whether to go further.",
    "method.s4.t": "Rollout in 4 to 8 weeks",
    "method.s4.d": "Once you have approved the prototype: connection to your tools, documentation and team training.",
    "method.s5.t": "30 days of support",
    "method.s5.d": "I adjust whatever needs adjusting. After that, ongoing maintenance is available if you want it.",

    "doubts.title": "What I often hear",
    "doubts.q1": "“We tried ChatGPT. It stayed a gadget.”",
    "doubts.a1": "That’s expected without access to your documents and tools. I connect AI to your real work, for one specific task.",
    "doubts.q2": "“I’m not technical.”",
    "doubts.a2": "You don’t need to be. You know your business. I handle the technical side and explain everything in plain words.",
    "doubts.q3": "“Our data is sensitive.”",
    "doubts.a3": "We choose together where it is processed. GDPR is built in from the start, and you always know where your data goes.",
    "doubts.q4": "“What if the AI gets it wrong?”",
    "doubts.a4": "It happens. That’s why a person always checks before anything goes to a client or into the accounts.",

    "about.title": "Who is behind IzuTech",
    "about.role": "Founder of IzuTech, Pau",
    "about.photoAlt": "Portrait of Izumi Bérat",
    "about.p1": "I’m Izumi Bérat, an engineer by training. I started at the European Space Agency, on the BepiColombo mission to Mercury, working with European and Japanese teams.",
    "about.p2": "I then spent several years in New York: banking infrastructure migration, then Director for Web Initiatives at Columbia University. More recently, I led a small technical support team for clients in Europe, the US and Japan.",
    "about.p3": "After several years travelling with my family across Asia and Europe, I live in Pau with my wife and our three boys. I work in French, English and Japanese.",
    "about.p5": "In 2024, after too many hours at the screen, my body had seized up: I struggled to put my socks on. Yoga, meditation and running changed everything, including how I see technology: it should help us focus on what really matters.",
    "about.p4": "What drives me: handing repetitive tasks to the machine, so people get time back for what they love doing, for their loved ones, and to take care of themselves.",

    "faq.title": "Questions",
    "faq.q1": "What does it cost in the end?",
    "faq.a1": "Listed prices are starting prices: €900 to automate a task, €4,000 for a custom tool. The audit is free for an automation. For a custom tool it is paid, then deducted from the project if you go ahead. You then get a fixed quote, which doesn’t change along the way without your agreement.",
    "faq.q2": "Which tools can you work with?",
    "faq.a2": "The ones you already use: accounting software, CRM, Google Workspace or Microsoft 365, your support tool. If a tool is hard to connect, I’ll tell you during the audit.",
    "faq.q3": "What happens after delivery?",
    "faq.a3": "30 days of support are included. You get the documentation, and your team is trained. After that, maintenance is available if you want it.",
    "faq.q4": "Do you only work in Pau?",
    "faq.a4": "I’m based in Pau and happy to travel within Nouvelle-Aquitaine. For the rest of France and abroad, remote works very well.",
    "faq.q5": "How much of my own time does it take?",
    "faq.a5": "30 minutes for the call, then about an hour of audit to automate a task. After that, the time to try the prototype and train the team. I tell you during the audit what I need from you.",
    "faq.q6": "I already have accounting software. Isn't this overlap?",
    "faq.a6": "No. Accounting software already reads invoices very well and handles bank reconciliation: I don't redo that. I can help you choose and set up yours, including for e-invoicing, then automate what it doesn't cover: non-accounting documents, reminders, links between your tools.",
    "faq.q7": "Will it replace people?",
    "faq.a7": "That isn't the aim. The tool takes on re-typing and searching, and a person keeps the final say. The time saved goes back to your real work.",
    "faq.q8": "What if the prototype doesn’t convince me?",
    "faq.a8": "To automate a task, you pay nothing: the deposit is only asked for once you have approved the prototype. For a custom tool, you only pay for the audit and the stages already delivered. It is all written in the quote.",
    "faq.q9": "Who owns the tool?",
    "faq.a9": "The tool is yours once it is paid for. I hand over the code, the access details and clear documentation, so another developer can take over.",

    "contact.title": "Is one task eating hours of your week?",
    "contact.lead": "Describe it in a few lines. I’ll reply in writing within two working days, either with a concrete idea or to tell you it isn’t worth it. It’s free and there’s no commitment.",
    "contact.or": "Would you rather talk it through?",
    "contact.call": "Book a free 30-minute call",
    "contact.mail": "By email:",

    "form.name": "Your name",
    "form.email": "Your email",
    "form.company": "Company",
    "form.optional": "(optional)",
    "form.task": "The task that takes you the most time",
    "form.taskPh": "For example: every Monday we re-type about forty delivery notes by hand.",
    "form.submit": "Send my request",
    "form.sending": "Sending…",
    "form.ok": "Thank you. Your request is on its way. I’ll reply within two working days.",
    "form.err": "Sending didn’t work. Please write to me directly at contact@izutech.fr.",
    "form.missing": "Please fill in your name, a valid email and the task.",

    "footer.where": "AI automation and custom tools for small businesses. Pau, Pyrénées-Atlantiques, France.",
    "footer.seniors": "Tech help for seniors",
    "footer.interp": "Japanese – French interpreter",
    "footer.play": "Screen-free play ideas for kids",
    "footer.legal": "Legal notice and privacy",
    "footer.travels": "Our family travels",
    "footer.inspirations": "Books and apps that helped me",

    "meta.demo.title": "Demos · IzuTech, AI automation for small businesses",
    "meta.demo.description": "Try before we talk: an assistant that answers from documents, a document read automatically, and a calculator for the time you could save.",

    "demo.back": "← Back to home",
    "demo.title": "Try it before we talk.",
    "demo.lead": "Three small tools to show what AI can actually do in a small business. They're demos: in your company, they would be connected to your own documents and tools.",
    "demo.jump1": "An assistant that cites its sources",
    "demo.jump2": "A document, read for you",
    "demo.jump3": "The time you could save",
    "demo.jump4": "A custom workshop tracker",
    "demo.off": "This demo will be online soon.",

    "demo.a.tag": "“Assistant for your documents” service",
    "demo.a.title": "Ask a question about IzuTech",
    "demo.a.p1": "This assistant answers only from the content of this site, and shows where each answer comes from. When it doesn't know, it says so instead of making something up.",
    "demo.a.p2": "In your company, it would do the same with your procedures, contracts or internal notes.",
    "demo.a.note": "It's an AI, not a person, and it can be wrong. Your messages are processed by Mistral AI, a French company. IzuTech doesn't keep them. Please don't include personal information.",
    "demo.a.hello": "Hello. I answer questions about IzuTech's services, prices, method and workshop. What would you like to know?",
    "demo.a.q1": "How much does an assistant for our documents cost?",
    "demo.a.q2": "How does a project work?",
    "demo.a.q3": "Do you work with our accounting software?",
    "demo.a.label": "Your question",
    "demo.a.ph": "Your question…",
    "demo.a.send": "Send",

    "demo.d.tag": "“Automated data processing” service",
    "demo.d.title": "A document read in seconds",
    "demo.d.p1": "The tool reads the document (invoice, delivery note, quote…), sorts the information, then redoes the maths. Anything that doesn't add up is flagged: you check instead of re-typing everything.",
    "demo.d.p2": "Try it with the sample invoice. It contains a mistake: see whether the tool finds it.",
    "demo.d.note": "You can also send your own file (PDF, JPG or PNG, 4 MB max). Please use a sample, not a confidential document. It is processed by Mistral AI, and IzuTech doesn't keep it.",
    "demo.d.cap": "Sample invoice (in French)",
    "demo.d.try": "Read the sample invoice",
    "demo.d.upload": "Send my file",

    "demo.c.title": "How much time could you save?",
    "demo.c.p1": "A simple calculation with your own numbers. The suggested values are only examples: replace them with yours.",
    "demo.c.p2": "How much of a task AI can take on varies a lot from one company to the next. That's exactly what the audit measures. Here, pick a cautious guess.",
    "demo.c.task": "The task",
    "demo.c.t1": "Entering supplier invoices",
    "demo.c.t2": "Matching delivery notes",
    "demo.c.t3": "Finding information in documents",
    "demo.c.t4": "Answering customer requests",
    "demo.c.volume": "Number per month",
    "demo.c.minutes": "Minutes for each",
    "demo.c.rate": "Cost of one hour of work (€, all-in)",
    "demo.c.tool": "AI tool subscription (€ per month)",
    "demo.c.share": "Share handled by AI",
    "demo.c.foot": "An indicative estimate. Time for human checks still needs to be planned, and the real quote depends on the audit.",
    "demo.next": "What would it look like with your documents? Let's talk for 30 minutes, free →",

    "demo.s.tag": "Custom tool",
    "demo.s.title": "A workshop tracker built for the team",
    "demo.s.p1": "In a machining workshop, a stopped machine is expensive, yet the reason for the stop is rarely written down. Here, the operator logs each stop in three taps on a tablet, and tool requests and agreed actions are tracked with an owner and a date.",
    "demo.s.p2": "Anything left unanswered is escalated automatically to the right level: team leader, purchasing, then management. Thresholds can be adjusted live.",
    "demo.s.open": "Open the mock-up",
    "demo.s.note": "Mock-up with fictitious data, in French. Try it: log a stop, add a tool request, change a threshold. Your entries stay in your browser only.",
    "demo.s.alt": "Overview of the mock-up: stop hours by reason, pending tool requests, overdue actions and escalations to handle",
    "demo.v.title": "On video, before and after",
    "demo.v.lead": "One minute per service: the task done by hand, then the same task with the tool.",
    "demo.v.v1": "Invoice entry",
    "demo.v.v2": "The assistant for your documents",
    "demo.v.v3": "The support co-pilot",

    "demo.cta.title": "And for your company?",
    "demo.cta.lead": "Let's talk for 30 minutes, free. You tell me about the task that takes up your time, and I tell you honestly whether AI can help.",
    "demo.cta.write": "Or describe it in writing",

    "meta.title": "IzuTech · AI automation and custom tools for small businesses, Pau",
    "meta.description": "I help small businesses automate repetitive work and build custom tools, with AI where it is useful. Starting prices listed, fixed quote after the audit. Based in Pau, France.",

    "paths.title": "Two ways I can help",
    "paths.a.t": "Automate a task",
    "paths.a.d": "One specific task comes back every week: documents to re-type, information to look up, replies to prepare. The audit is free, then a prototype is running in 1 to 2 weeks, with the tools you already have.",
    "paths.b.t": "Build a custom tool",
    "paths.b.d": "A tool you depend on is becoming fragile, or no off-the-shelf software fits your trade. I build yours, connected to what you already use. We start with a paid audit, deducted from the project if you go ahead.",
    "paths.b.link": "See what I build",
    "paths.link": "Not sure? We can start small: automate one task, see what it changes, then decide whether you need a more complete tool.",
    "offers.sub": "A subscription to an AI tool is often needed as well. I include it in the quote, so you know the full cost before you decide.",
    "other.title": "Other needs",
    "other.workshop": "Learn to build your own agent with Claude",
    "other.meetings": "Cut down your team's meetings",
    "meetings.how": "What changes, what stays",
    "meetings.h1.t": "We replace",
    "meetings.h1.d": "Status and information meetings: written daily updates, one page per decision with an owner who decides, a decision log.",
    "meetings.h2.t": "We keep",
    "meetings.h2.d": "What really moves work forward: one-on-ones, working side by side, problem-solving workshops, cross-team groups.",
    "meetings.h3.t": "What's at stake",
    "meetings.h3.d": "A single daily one-hour meeting with 6 people adds up to more than 1,300 working hours a year (6 hours a day, over about 220 working days).",
    "meetings.steps": "Three steps, three prices",
    "workshop.leave": "What you leave with",
    "page.write": "Or write to me",
    "footer.workshop": "Claude workshop",
    "footer.meetings": "Fewer meetings",
    "footer.news": "News",
    "about.bepi": "BepiColombo has reached Mercury: read the news (in French)",
    "news.title": "News",
    "news.lead": "What I take from AI news for small businesses: what happened, what it changes for you, what to check. And, now and then, something more personal.",
    "news.langnote": "The articles are in French only for now.",
    "meta.actualites.title": "News: useful AI for small businesses · IzuTech",
    "meta.actualites.description": "What I take from AI news for small businesses: what happened, what it changes, what to check. Articles in French.",
    "footer.projects": "Other projects",
    "meta.reunions.title": "Fewer meetings, more time to get things done · IzuTech",
    "meta.reunions.description": "I help teams replace status meetings with writing, step by step. 2-day diagnostic at €1,000, then a pilot with one team. Based in Pau, France.",
    "meta.atelier.title": "Workshop: build your own agent with Claude · IzuTech",
    "meta.atelier.description": "Half a day to build a Claude agent together that handles a real task from your week. Up to 6 people, in Pau or by video, from €450."
  };

  var JA = {
    "skip": "本文へ",
    "navLabel": "メインメニュー",
    "langAria": "言語を選ぶ",
    "nav.offers": "サービス",
    "nav.method": "進め方",
    "nav.about": "プロフィール",
    "nav.faq": "よくある質問",
    "nav.demo": "デモ",
    "nav.cta": "無料相談",

    "hero.kicker": "フランス・ポー在住のエンジニア、ベラ・泉。中小企業向けの自動化、AI、オーダーメイドツール。",
    "hero.title": "繰り返しの作業を減らして、大切なことに時間を。",
    "hero.lead": "毎週繰り返される作業を自動化し、既製のツールが合わないときは、皆さんの仕事のやり方に合ったツールを作ります。AIを使うのは、本当に時間の節約になるところだけです。生まれた時間は、仕事にも、ご家族にも、ひと息つくためにも使えます。",
    "hero.cta": "30分の無料相談を予約する",
    "hero.secondary": "サービスと料金を見る",
    "hero.note": "相談は無料、契約の義務はありません。ビデオ通話またはポーで対面。プロジェクトを始める前に確定見積をお出しします。割に合わない場合は、正直にお伝えします。",

    "sectors.title": "AIが本当に役立つところ",
    "sectors.lead": "大がかりな「変革」計画は必要ありません。毎週時間を取られている具体的な作業ひとつから始めます。たとえば：",
    "sectors.s1.t": "会計事務所",
    "sectors.s1.d": "請求書の読み取りは会計ソフトがすでに行っています。私がお手伝いするのは不足書類の回収です。催促の文面が用意され、確認後に送信。決算前には顧客ごとの一覧が最新の状態でそろいます。",
    "sectors.s6.t": "職人・建設業",
    "sectors.s6.d": "メールや写真で届く見積依頼、作業票、現場報告。情報が読み取られ、見積・請求ソフトと並べて正しい場所に整理されます。",
    "sectors.s2.t": "保険代理店",
    "sectors.s2.d": "アシスタントが契約書や約款から該当する条項を探し、元の書類の出典も示します。",
    "sectors.s3.t": "物流・運送",
    "sectors.s3.d": "納品書を読み取り、打ち直しなしで注文と照合します。食い違いがあればお知らせします。",
    "sectors.s4.t": "ソフトウェア企業",
    "sectors.s4.d": "サポートの問い合わせごとに、御社の口調で返信の下書きが用意されます。チームが確認して送信します。",
    "sectors.s5.t": "医療事務",
    "sectors.s5.d": "届いた郵便や依頼を仕分けして要約し、担当の窓口に届けます。",

    "offers.title": "作業を自動化する：サービス",
    "offers.lead": "どのサービスも、具体的な作業ひとつから始めます。表示価格は最低料金で、作業の量やつなぐツールによって変わります。診断は無料で、1時間ほどです。そのあとに確定見積をお出しします。",
    "offers.from": "最低料金",
    "offers.exampleLabel": "例：",
    "offers.o1.t": "データ処理の自動化",
    "offers.o1.d": "納品書、注文書、作業票、各種フォームがメールやPDFで届きます。ツールが情報を読み取ってソフトや表計算に入力し、確認が必要なものを知らせます。最終判断はいつも御社が行います。",
    "offers.o1.e": "納品書を注文と照合し、食い違いを表示。請求書については会計ソフトがすでに対応しているので、その設定をお手伝いします。",
    "offers.o2.t": "社内文書のためのアシスタント",
    "offers.o2.d": "手順書、契約書、メモがあちこちに散らばっていませんか。アシスタントが御社の文書をもとにチームの質問に答え、それぞれの答えの出典を示します。",
    "offers.o2.e": "新しく入った人が、同僚の手を止めずに対応方法を調べられます。",
    "offers.o3.t": "カスタマーサポートの副操縦士",
    "offers.o3.d": "サポートツール（Zendesk、Intercom、Freshdesk など）の中で、ブランドの口調に合わせた返信をツールが下書きします。チームが確認し、必要なら手直しして送信します。",
    "offers.o3.e": "よくある請求の質問には、確認するだけの返信が用意されます。",
    "offers.foot": "すべてのサービスに含まれるもの：実データでの試作、説明書、チーム研修、30日間のサポート。",
    "offers.vat": "表示価格は付加価値税（TVA）非課税です（フランス一般税法典 第293条B）。",
    "offers.demo": "<a href=\"demo.html\">デモを試す：出典を示すアシスタント、自動で読み取られる書類、節約時間の計算機 →</a>",

    "nav.custom": "オーダーメイド",
    "custom.title": "オーダーメイド：仕事のやり方に合わせて作るツール",
    "custom.lead": "既製のツールが業務に合わないときは、専用のツールを作ります。ツールに合わせるのではなく、皆さんの仕事のやり方から始めます。",
    "custom.c1.t": "古い社内ツールの置き換え",
    "custom.c1.d": "業務が、不安定になったAccessのデータベースやExcelのファイルに頼っていませんか。社内ネットワーク上のWebアプリとして作り直します。データはそのまま、画面もチームが見慣れた形で。",
    "custom.c2.t": "現場の記録と生産計画",
    "custom.c2.d": "設備の停止をタブレットで数秒で記録し、未解決の問題を担当チームに届け、翌日の計画を作業指示から計算します。デモはご要望に応じて。",
    "custom.c3.t": "今あるシステムとつながる業務ツール",
    "custom.c3.d": "見積、案件、在庫、発注。ERPや会計ソフトを置き換えるのではなく、その上に組み立てるツールです。本当に時間の節約になるところにはAIも。",
    "custom.foot": "料金は4,000ユーロからで、引き継ぐ内容とつなぐツールによって変わります。まず、現在のツールの診断（有料）を行います。診断の料金はご依頼の前にお伝えし、プロジェクトに進む場合はその分を差し引きます。画面はフランス語・英語・日本語に対応できます。",
    "meetings.title": "会議を減らして、仕事を進める時間を",
    "meetings.lead": "会議で一日が埋まると、本当の仕事は夜にずれ込みます。進捗報告や情報共有のための会議を、文章でのやりとりに少しずつ置き換えるお手伝いをします。",
    "meetings.c1.t": "1. 診断（2日間、1,000ユーロ）",
    "meetings.c1.d": "定例会議とそれにかかる時間を洗い出し、短い匿名アンケートを行います。そのうえで、最初にやめる・短くする・文章に置き換える会議を選びます。",
    "meetings.c2.t": "2. 1チームでの試行（2,500ユーロ）",
    "meetings.c2.d": "6〜8週間で5日間。今お使いのツールで書面のフォーマットを整え、短いコーチングを行い、前後の会議時間を測ります。",
    "meetings.c3.t": "3. 展開",
    "meetings.c3.d": "試行の結果をもとに他のチームへ。1日500ユーロ。",
    "meetings.foot": "コロンビア大学のWeb推進ディレクターとして、実際に経験しました。1時間の会議は段階的になくなり、1対1の面談、隣での共同作業、ワークショップ、部門をまたぐグループが残りました。",
    "workshop.title": "ワークショップ：Claudeで自分のエージェントを作る",
    "workshop.p1": "自分でできるようになりたい方へ。半日で、毎週の実際の作業をこなすエージェントを一緒に作ります。メールの仕分け、会議メモの準備、管理表の更新など。",
    "workshop.p2": "動くエージェントと、次のエージェントを作るためのシンプルな方法です。技術的な知識は不要です。",
    "workshop.f1.k": "時間",
    "workshop.f1.v": "半日、2週間後に1時間のフォローアップ",
    "workshop.f2.k": "対象",
    "workshop.f2.v": "経営者とチーム、最大6人",
    "workshop.f3.k": "場所",
    "workshop.f3.v": "ポーの御社オフィス、またはビデオ通話",
    "workshop.f4.k": "料金",

    "method.title": "進め方",
    "method.s1.t": "30分の相談",
    "method.s1.d": "無料です。何に時間を取られているかを伺い、AIが役立つかどうかを正直にお伝えします。",
    "method.s2.t": "診断",
    "method.s2.d": "今の仕事の進め方を一緒に見ます。かかる時間、自動化できること、人が続けるべきこと。そのうえで確定見積をお出しします。作業の自動化なら無料で、1時間ほどです。オーダーメイドのツールの診断は有料ですが、料金は事前にお伝えし、プロジェクトに進む場合は差し引きます。",
    "method.s3.t": "1〜2週間で試作",
    "method.s3.d": "御社の実データで動きます。試してみて、先に進むかどうかを決めていただけます。",
    "method.s4.t": "4〜8週間で導入",
    "method.s4.d": "試作にご納得いただいたあとに進めます。お使いのツールとの接続、説明書、チーム研修。",
    "method.s5.t": "30日間のサポート",
    "method.s5.d": "必要な調整を行います。その後も、ご希望があれば保守を続けられます。",

    "doubts.title": "よく聞く声",
    "doubts.q1": "「ChatGPTを試したけれど、おもちゃで終わった。」",
    "doubts.a1": "御社の文書やツールにつながっていなければ、そうなるのは当然です。私はAIを実際の業務の、具体的なひとつの作業につなげます。",
    "doubts.q2": "「技術には詳しくない。」",
    "doubts.a2": "その必要はありません。業務のことは皆さんが一番ご存じです。技術面は私が担当し、すべてわかりやすい言葉で説明します。",
    "doubts.q3": "「うちのデータは機密性が高い。」",
    "doubts.a3": "どこで処理するかを一緒に決めます。GDPRには最初から対応し、データがどこに行くのかを常に把握できます。",
    "doubts.q4": "「AIが間違えたら？」",
    "doubts.a4": "間違えることはあります。だからこそ、顧客に届く前や帳簿に入る前に、必ず人が確認します。",

    "about.title": "IzuTech について",
    "about.role": "IzuTech 創業者（ポー）",
    "about.photoAlt": "ベラ・泉の写真",
    "about.p1": "ベラ・泉（Izumi Bérat）です。エンジニアとして欧州宇宙機関でキャリアを始め、水星探査ミッション「ベピコロンボ」でヨーロッパと日本のチームと一緒に働きました。",
    "about.p2": "その後ニューヨークで数年間、銀行インフラの移行に携わり、続いてコロンビア大学でWeb推進ディレクターを務めました。最近では、ヨーロッパ、アメリカ、日本の顧客を担当する小さな技術サポートチームを率いていました。",
    "about.p3": "家族で数年かけてアジアとヨーロッパを旅したのち、今は妻と3人の息子とポーで暮らしています。フランス語、英語、日本語で仕事をしています。",
    "about.p5": "2024年、画面の前で長時間過ごしすぎて体が固まり、靴下をはくのもひと苦労になりました。ヨガ、瞑想、ランニングですべてが変わり、テクノロジーの見方も変わりました。テクノロジーは、本当に大切なことに集中する助けになるべきだと思っています。",
    "about.p4": "私の原動力は、繰り返しの作業を機械にまかせて、人が好きなこと、大切な人、そして自分自身のために時間を取り戻せるようにすることです。",

    "faq.title": "よくある質問",
    "faq.q1": "最終的な費用はいくらですか？",
    "faq.a1": "表示価格は最低料金です。作業の自動化は900ユーロから、オーダーメイドのツールは4,000ユーロからです。自動化の診断は無料です。オーダーメイドの診断は有料ですが、プロジェクトに進む場合は差し引きます。そのあとに確定見積をお出しし、ご同意なしに途中で変わることはありません。",
    "faq.q2": "どんなツールと連携できますか？",
    "faq.a2": "今お使いのものです。会計ソフト、CRM、Google Workspace や Microsoft 365、サポートツールなど。接続が難しいツールがあれば、診断の段階でお伝えします。",
    "faq.q3": "納品のあとはどうなりますか？",
    "faq.a3": "30日間のサポートが含まれます。説明書をお渡しし、チームの研修も行います。その後は、ご希望があれば保守も可能です。",
    "faq.q4": "ポーだけで仕事をしていますか？",
    "faq.a4": "拠点はポーで、ヌーヴェル＝アキテーヌ地域内なら喜んで伺います。フランスの他の地域や海外とは、リモートで問題なく進められます。",
    "faq.q5": "こちらの手間はどれくらいかかりますか？",
    "faq.a5": "相談に30分、作業の自動化なら診断に1時間ほどです。そのあとは、試作を試していただく時間とチーム研修の時間です。ご用意いただきたいものは、診断の際にお伝えします。",
    "faq.q6": "会計ソフトはすでにあります。重複しませんか？",
    "faq.a6": "しません。会計ソフトは請求書の読み取りや銀行照合をすでにうまくこなしているので、それをやり直すことはしません。会計ソフトの選定や設定（電子請求書への対応を含む）をお手伝いし、そのうえで会計ソフトが扱わない部分、つまり会計以外の書類、催促、ツール間の連携を自動化します。",
    "faq.q7": "人の仕事を置き換えるものですか？",
    "faq.a7": "それが目的ではありません。ツールが引き受けるのは打ち直しや情報探しで、最終確認は人が行います。生まれた時間は、本来の仕事に使えます。",
    "faq.q8": "試作に納得できなかった場合は？",
    "faq.a8": "作業の自動化なら、費用はかかりません。前金をいただくのは、試作にご納得いただいたあとです。オーダーメイドのツールの場合は、診断と、すでに納品した段階の分だけをお支払いいただきます。すべて見積書に明記します。",
    "faq.q9": "ツールは誰のものになりますか？",
    "faq.a9": "お支払いが済めば、ツールは御社のものです。別の開発者が引き継げるように、コード、アクセス情報、わかりやすい説明書をお渡しします。",

    "contact.title": "ひとつの作業に、毎週何時間も取られていませんか？",
    "contact.lead": "数行で教えてください。2営業日以内に、具体的なアイデアを、割に合わない場合はその旨を、書面でお返事します。無料で、契約の義務もありません。",
    "contact.or": "話して相談したい方は",
    "contact.call": "30分の無料相談を予約する",
    "contact.mail": "メール：",

    "form.name": "お名前",
    "form.email": "メールアドレス",
    "form.company": "会社名",
    "form.optional": "（任意）",
    "form.task": "一番時間がかかっている作業",
    "form.taskPh": "例：毎週月曜日に、40枚ほどの納品書を手で打ち直しています。",
    "form.submit": "送信する",
    "form.sending": "送信中…",
    "form.ok": "ありがとうございます。お問い合わせを受け付けました。2営業日以内にお返事します。",
    "form.err": "送信できませんでした。contact@izutech.fr に直接ご連絡ください。",
    "form.missing": "お名前、正しいメールアドレス、作業の内容をご記入ください。",

    "footer.where": "中小企業のためのAI自動化とオーダーメイドツール。フランス、ピレネー＝アトランティック県ポー。",
    "footer.seniors": "高齢者向けパソコン・スマホサポート",
    "footer.interp": "日仏通訳",
    "footer.play": "子どもとの画面を使わない遊びのアイデア",
    "footer.legal": "法的情報とプライバシー",
    "footer.travels": "家族旅行",
    "footer.inspirations": "私を助けてくれた本とアプリ",

    "meta.demo.title": "デモ · IzuTech、中小企業のためのAI自動化",
    "meta.demo.description": "相談の前に試せます：書類をもとに答えるアシスタント、自動で読み取られる書類、節約できる時間の計算機。",

    "demo.back": "← ホームに戻る",
    "demo.title": "話す前に、試してみてください。",
    "demo.lead": "AIが中小企業で実際に何をできるかを示す、3つの小さなツールです。あくまでデモです。御社では、御社の文書やツールにつながります。",
    "demo.jump1": "出典を示すアシスタント",
    "demo.jump2": "代わりに読まれる書類",
    "demo.jump3": "節約できる時間",
    "demo.jump4": "オーダーメイドの現場記録ツール",
    "demo.off": "このデモはまもなく公開します。",

    "demo.a.tag": "「社内文書のためのアシスタント」サービス",
    "demo.a.title": "IzuTech について質問してください",
    "demo.a.p1": "このアシスタントは、このサイトの内容だけをもとに答え、それぞれの答えの出典を示します。わからないときは、作り話をせずにそう伝えます。",
    "demo.a.p2": "御社では、手順書、契約書、社内メモを使って同じことを行います。",
    "demo.a.note": "人ではなくAIなので、間違えることがあります。メッセージはフランスの企業 Mistral AI が処理し、IzuTech は保存しません。個人情報は入力しないでください。",
    "demo.a.hello": "こんにちは。IzuTech のサービス、料金、進め方、ワークショップについてお答えします。何を知りたいですか？",
    "demo.a.q1": "社内文書のアシスタントはいくらですか？",
    "demo.a.q2": "プロジェクトはどう進みますか？",
    "demo.a.q3": "うちの会計ソフトと連携できますか？",
    "demo.a.label": "ご質問",
    "demo.a.ph": "ご質問…",
    "demo.a.send": "送信",

    "demo.d.tag": "「データ処理の自動化」サービス",
    "demo.d.title": "数秒で読み取られる書類",
    "demo.d.p1": "ツールが書類（請求書、納品書、見積書など）を読み、情報を整理し、計算をやり直します。合わないところは表示されるので、すべてを打ち直す代わりに確認するだけで済みます。",
    "demo.d.p2": "サンプルの請求書で試してください。間違いがひとつ入っています。ツールが見つけるかどうか見てみましょう。",
    "demo.d.note": "ご自分のファイル（PDF、JPG、PNG、最大4MB）も送れます。機密書類ではなく、サンプルをお使いください。処理は Mistral AI が行い、IzuTech は保存しません。",
    "demo.d.cap": "サンプルの請求書（フランス語）",
    "demo.d.try": "サンプルの請求書を読む",
    "demo.d.upload": "自分のファイルを送る",

    "demo.c.title": "どれくらいの時間を節約できる？",
    "demo.c.p1": "ご自分の数字で計算できます。表示されている値は例なので、実際の数字に置き換えてください。",
    "demo.c.p2": "AIがどれだけの作業を担えるかは、会社によって大きく違います。それを測るのが診断です。ここでは控えめに見積もってください。",
    "demo.c.task": "作業",
    "demo.c.t1": "仕入請求書の入力",
    "demo.c.t2": "納品書の照合",
    "demo.c.t3": "書類からの情報探し",
    "demo.c.t4": "顧客からの問い合わせ対応",
    "demo.c.volume": "1か月の件数",
    "demo.c.minutes": "1件あたりの分数",
    "demo.c.rate": "1時間あたりの人件費（ユーロ、諸経費込み）",
    "demo.c.tool": "AIツールの月額（ユーロ）",
    "demo.c.share": "AIが担う割合",
    "demo.c.foot": "あくまで目安です。人による確認の時間も見込む必要があり、実際の見積は診断によって決まります。",
    "demo.next": "御社の書類ならどうなる？30分の無料相談を予約する →",

    "demo.s.tag": "オーダーメイドのツール",
    "demo.s.title": "チームのために作った現場記録ツール",
    "demo.s.p1": "機械加工の現場では、機械が止まると大きな損失になりますが、停止の理由が記録されることはほとんどありません。ここでは、作業者がタブレットで3回タップするだけで停止を記録し、工具の依頼や決まった対策も担当者と期限つきで管理します。",
    "demo.s.p2": "対応されないまま残ったものは、班長、購買、経営陣と、適切なレベルへ自動的に上がります。基準値はその場で調整できます。",
    "demo.s.open": "モックアップを開く",
    "demo.s.note": "架空のデータを使ったモックアップです（フランス語）。停止の記録、工具の依頼、基準値の変更を試してみてください。入力内容はお使いのブラウザの中だけに残ります。",
    "demo.s.alt": "モックアップの概要：理由別の停止時間、未処理の工具依頼、期限切れの対策、対応が必要なエスカレーション",
    "demo.v.title": "ビデオで見る、導入前と導入後",
    "demo.v.lead": "サービスごとに1分。手作業での作業と、ツールを使った同じ作業。",
    "demo.v.v1": "請求書の入力",
    "demo.v.v2": "社内文書のアシスタント",
    "demo.v.v3": "サポートの副操縦士",

    "demo.cta.title": "御社の場合は？",
    "demo.cta.lead": "30分、無料でお話ししましょう。時間を取られている作業について伺い、AIが役立つかどうかを正直にお伝えします。",
    "demo.cta.write": "または書面で相談する",

    "meta.title": "IzuTech · 中小企業のためのAI自動化とオーダーメイドツール（フランス・ポー）",
    "meta.description": "中小企業の繰り返し作業を自動化し、オーダーメイドのツールを作ります。AIは役立つところにだけ使います。最低料金を表示、診断後に確定見積。フランス・ポーを拠点にしています。",

    "paths.title": "お手伝いの方法は2つ",
    "paths.a.t": "作業を自動化する",
    "paths.a.d": "書類の打ち直し、情報探し、返信の準備など、毎週繰り返される具体的な作業がある場合。診断は無料です。そのあと、今お使いのツールを使って、1〜2週間で試作が動きます。",
    "paths.b.t": "オーダーメイドのツールを作る",
    "paths.b.d": "業務の中心にあるツールが不安定になってきた、または業務に合う既製のソフトがない場合。今お使いのものとつながる、専用のツールを作ります。まず有料の診断を行い、プロジェクトに進む場合はその分を差し引きます。",
    "paths.b.link": "作れるものを見る",
    "paths.link": "迷っている方は、小さく始められます。まず作業をひとつ自動化し、何が変わるかを見てから、本格的なツールが必要かどうかを決められます。",
    "offers.sub": "このほかに、AIツールの契約が必要になることがよくあります。見積に含めるので、決める前に総額がわかります。",
    "other.title": "その他のご要望",
    "other.workshop": "Claudeで自分のエージェントを作れるようになる",
    "other.meetings": "チームの会議を減らす",
    "meetings.how": "変わること、残すこと",
    "meetings.h1.t": "置き換えるもの",
    "meetings.h1.d": "進捗報告や情報共有の会議。代わりに、毎日の書面報告、決定ごとに1ページと決める責任者、決定事項の記録を使います。",
    "meetings.h2.t": "残すもの",
    "meetings.h2.d": "本当に仕事を前に進めるもの。1対1の面談、隣で一緒に作業すること、問題解決のワークショップ、部門をまたぐグループです。",
    "meetings.h3.t": "効果の大きさ",
    "meetings.h3.d": "6人で毎日1時間の会議がひとつあるだけで、年間1,300時間以上の労働時間になります（1日6時間、年間約220営業日で計算）。",
    "meetings.steps": "3つの段階と料金",
    "workshop.leave": "持ち帰れるもの",
    "page.write": "または書面で相談する",
    "footer.workshop": "Claudeワークショップ",
    "footer.meetings": "会議を減らす",
    "footer.news": "お知らせ",
    "about.bepi": "ベピコロンボが水星に到着しました：記事を読む（フランス語）",
    "news.title": "お知らせ",
    "news.lead": "中小企業に役立つAIのニュースから、何が起きたのか、何が変わるのか、何を確認すべきかをまとめます。ときどき個人的な話題も。",
    "news.langnote": "記事は現在フランス語のみです。",
    "meta.actualites.title": "お知らせ：中小企業に役立つAI · IzuTech",
    "meta.actualites.description": "中小企業に役立つAIのニュースをまとめています。記事はフランス語です。",
    "footer.projects": "その他のプロジェクト",
    "meta.reunions.title": "会議を減らして、仕事を進める時間を · IzuTech",
    "meta.reunions.description": "進捗会議を文章でのやりとりに少しずつ置き換えるお手伝いをします。2日間の診断は1,000ユーロ、その後1チームで試行。フランス・ポーを拠点にしています。",
    "meta.atelier.title": "ワークショップ：Claudeで自分のエージェントを作る · IzuTech",
    "meta.atelier.description": "半日で、毎週の実際の作業をこなすClaudeエージェントを一緒に作ります。最大6人、ポーまたはビデオ通話で、最低料金450ユーロ。"
  };


  var FR_EXTRA = {
    "langAria": "Choisir la langue",
    "navLabel": "Navigation principale",
    "form.sending": "Envoi en cours…",
    "form.ok": "Merci. Votre demande est bien partie. Je vous réponds sous deux jours ouvrés.",
    "form.err": "L'envoi n'a pas fonctionné. Écrivez-moi directement à contact@izutech.fr.",
    "form.missing": "Merci d'indiquer votre nom, un email valide et la tâche."
  };

  var STORE_KEY = "izutech-lang";
  // Pages other than the home page set <body data-page="..."> so their title and description get their own keys.
  var PAGE = (document.body && document.body.getAttribute("data-page")) || "";
  var META_TITLE = PAGE ? "meta." + PAGE + ".title" : "meta.title";
  var META_DESC = PAGE ? "meta." + PAGE + ".description" : "meta.description";
  var FR = {};
  var current = "fr";

  function store(get, value) {
    try {
      if (get) return window.localStorage.getItem(STORE_KEY);
      window.localStorage.setItem(STORE_KEY, value);
    } catch (e) { return null; }
    return null;
  }

  // French is the page's own text; capture it once so we can switch back.
  function captureFrench() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in FR)) FR[k] = el.innerHTML;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-placeholder")] = el.getAttribute("placeholder");
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      FR[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt");
    });
    FR[META_TITLE] = document.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) FR[META_DESC] = md.getAttribute("content");
    Object.keys(FR_EXTRA).forEach(function (k) { FR[k] = FR_EXTRA[k]; });
  }

  var LANGS = ["fr", "en", "ja"];
  function dictFor(lang) { return lang === "en" ? EN : lang === "ja" ? JA : FR; }

  // Links to the other sites (and to the legal page) open in the language being read.
  var SITES = {
    "izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "web.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "events.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "interpretation.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "play.izutech.fr": { fr: "/?lang=fr", en: "/?lang=en", ja: "/?lang=ja" },
    "seniors.izutech.fr": { fr: "/", en: "/en/", ja: "/ja/" },
    "travels.izutech.fr": { fr: "/fr/", en: "/", ja: "/ja/" },
    "inspirations.izutech.fr": { fr: "/", en: "/en.html", ja: "/ja.html" }
  };
  function localizeLinks(lang) {
    document.querySelectorAll('a[href^="https://"]').forEach(function (a) {
      var site = SITES[a.hostname];
      if (site) a.href = "https://" + a.hostname + site[lang];
    });
  }

  function t(key) {
    var dict = dictFor(current);
    return dict[key] != null ? dict[key] : (FR[key] || "");
  }

  function apply(lang) {
    current = LANGS.indexOf(lang) > -1 ? lang : "fr";
    var dict = dictFor(current);
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-placeholder")];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    if (dict[META_TITLE]) document.title = dict[META_TITLE];
    var md = document.querySelector('meta[name="description"]');
    if (md && dict[META_DESC]) md.setAttribute("content", dict[META_DESC]);
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.hidden = b.getAttribute("data-lang") === current;
    });
    localizeLinks(current);
  }

  // French unless the visitor asked for another language; otherwise Japanese for Japanese devices, English for other non-French devices.
  function initialLanguage() {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(param) > -1) { store(false, param); return param; }
    var saved = store(true);
    if (LANGS.indexOf(saved) > -1) return saved;
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "fr"];
    var primary = String(langs[0] || "fr").toLowerCase();
    if (primary.indexOf("fr") === 0) return "fr";
    return primary.indexOf("ja") === 0 ? "ja" : "en";
  }

  function setupForm() {
    var form = document.getElementById("lead-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var submit = document.getElementById("f-submit");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var name = form.elements.name, email = form.elements.email, task = form.elements.message;
      var bad = false;
      [name, email, task].forEach(function (f) {
        var invalid = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute("aria-invalid", invalid ? "true" : "false");
        if (invalid) bad = true;
      });
      if (bad) { status.textContent = t("form.missing"); status.classList.add("err"); return; }

      submit.disabled = true;
      var label = submit.textContent;
      submit.textContent = t("form.sending");
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("status " + r.status);
          form.reset();
          status.textContent = t("form.ok");
          status.classList.add("ok");
        })
        .catch(function () {
          status.textContent = t("form.err");
          status.classList.add("err");
        })
        .finally(function () { submit.disabled = false; submit.textContent = label; });
    });
  }

  // The workshop and the meetings offer used to be sections of the home page: forward old links.
  var MOVED = { "#atelier": "atelier-claude.html", "#reunions": "reunions.html" };
  function forwardOldLink() {
    var target = !PAGE && MOVED[window.location.hash];
    if (target) window.location.replace(target + window.location.search);
    return !!target;
  }

  function init() {
    if (forwardOldLink()) return;
    captureFrench();
    apply(initialLanguage());
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var next = b.getAttribute("data-lang");
        apply(next);
        store(false, next);
      });
    });
    setupForm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
