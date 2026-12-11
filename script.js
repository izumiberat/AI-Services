/* IzuTech: language switch (French first, English available) and contact form. */
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "langAria": "Passer en français",
    "nav.offers": "Services",
    "nav.workshop": "Workshop",
    "nav.method": "How it works",
    "nav.about": "About",
    "nav.faq": "Questions",
    "nav.demo": "Demos",
    "nav.cta": "Book 30 min",

    "hero.kicker": "Izumi Bérat, engineer based in Pau, France. Custom tools and AI for small and mid-sized businesses.",
    "hero.title": "Less data entry. More time for what matters.",
    "hero.lead": "I help small businesses get rid of what eats their time every week: an old Access database or a fragile Excel file, a workshop schedule rebuilt by hand, documents to re-type. I build the tool that fits the way you work, connected to what you already have, with AI where it really saves time. Right now: a local building company and an aerospace workshop. That time is yours: for your work, your loved ones, or simply to breathe. Price agreed before we start. And if it isn't worth it for you, I'll tell you.",
    "hero.cta": "Book a 30-minute call",
    "hero.secondary": "See services and prices",
    "hero.note": "Free call, no commitment, by video or in Pau.",

    "sectors.title": "Where AI actually helps",
    "sectors.lead": "No big “transformation” plan. We start from one specific task that costs you time every week. A few examples:",
    "sectors.s1.t": "Accounting firms",
    "sectors.s1.d": "Your accounting software already reads invoices. What's left is missing paperwork: reminders go out on their own and the list per client is ready before closing.",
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

    "offers.title": "Services",
    "offers.lead": "Each service has a clear scope. The listed price is a starting point. After the audit, you get a fixed quote.",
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
    "offers.demo": "<a href=\"demo.html\">Try the demos: an assistant that cites its sources, a document read automatically, and a time-saved calculator →</a>",

    "workshop.tag": "New",
    "nav.custom": "Custom software",
    "custom.title": "Software built around the way you work",
    "custom.lead": "My main activity: helping companies and organisations use AI, and building software adapted to their needs when no off-the-shelf tool fits their trade. We start from the way you work, not the other way round.",
    "custom.c1.t": "Replacing an old in-house tool",
    "custom.c1.d": "Is your business running on an Access database or an Excel workbook that has become fragile? It is rebuilt as a web application on your network, with your data and screens your team recognises.",
    "custom.c2.t": "Shop-floor tracking and planning",
    "custom.c2.d": "Machine stops logged in seconds on a tablet, open issues sent to the right team, tomorrow's plan calculated from the work orders. Demo on request.",
    "custom.c3.t": "Business tools connected to what you have",
    "custom.c3.d": "Quotes, jobs, stock, orders: a tool that builds on your ERP or accounting software instead of replacing it, with AI where it really saves time.",
    "custom.foot": "Quoted after a conversation about your current tools. Interfaces available in French, English and Japanese.",
    "meetings.title": "Fewer meetings, more time to get things done",
    "meetings.lead": "When the day is one meeting after another, real work happens in the evening. I help teams replace status and information meetings with writing, step by step: written daily updates, one page per decision with an owner who decides, a decision log. What really moves work forward stays: one-on-ones, working side by side, problem-solving workshops, cross-team groups. The method draws on what Toyota, Fujitsu, Panasonic, Alan and GitLab do. And the stakes are real: a single daily one-hour meeting with 6 people adds up to more than 1,300 working hours a year.",
    "meetings.c1.t": "1. Diagnostic (2 days, €1,000)",
    "meetings.c1.d": "Recurring meetings and the hours they take, a short anonymous survey, and a choice of the first meetings to drop, shorten or replace with writing.",
    "meetings.c2.t": "2. Pilot with one team (€2,500)",
    "meetings.c2.d": "5 days over 6 to 8 weeks: written formats set up with the tools you already have, short coaching, meeting hours measured before and after.",
    "meetings.c3.t": "3. Rollout",
    "meetings.c3.d": "To other teams, based on the pilot's results, at €500 per day.",
    "meetings.foot": "I've done this before as Director of Web Initiatives at Columbia University: from one-hour meetings to no meetings at all.",
    "workshop.title": "Workshop: build your own agent with Claude",
    "workshop.p1": "Would you rather learn to do it yourself? In half a day, we build an agent together that handles a real task from your week: sorting emails, preparing meeting notes, keeping a tracking sheet up to date.",
    "workshop.p2": "You leave with an agent that works, and a simple method to build more. No technical background needed.",
    "workshop.f1.k": "Length",
    "workshop.f1.v": "Half a day, plus a 1-hour follow-up two weeks later",
    "workshop.f2.k": "For",
    "workshop.f2.v": "Business owners and teams, up to 6 people",
    "workshop.f3.k": "Where",
    "workshop.f3.v": "At your office in Pau, or by video",
    "workshop.f4.k": "Price",
    "workshop.cta": "Talk about it on a call",

    "method.title": "How we work",
    "method.s1.t": "A 30-minute call",
    "method.s1.d": "Free. You tell me what takes up your time. I tell you honestly whether AI can help.",
    "method.s2.t": "The audit",
    "method.s2.d": "We look at one specific task together: how long it takes, what can be automated, what should stay human. You get a fixed quote.",
    "method.s3.t": "A prototype in 1 to 2 weeks",
    "method.s3.d": "It runs on your real data. You try it, and you decide whether to go further.",
    "method.s4.t": "Rollout in 4 to 8 weeks",
    "method.s4.d": "Connection to your tools, documentation and team training.",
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
    "about.p2": "I then spent several years in New York in IT and product: banking infrastructure migration, then Director for Web Initiatives at Columbia University, where I led the move of a fundraising platform to AWS and Salesforce. More recently, I led a small technical support team for clients in Europe, the US and Japan.",
    "about.p3": "In between, I took several years to travel with my family across Asia and Europe. Today I live in Pau with my wife and our three boys. I work in French, English and Japanese.",
    "about.p5": "In 2024, back in a technical support role, I spent so many hours at the screen that my body had seized up: I struggled to put my socks on. I started yoga, meditation and running, every day. It changed everything, including how I see technology: it should help us focus on what really matters.",
    "about.p4": "What drives me: handing repetitive tasks to the machine, so people get time back for what they love doing, for their loved ones, and to take care of themselves.",
    "about.seniors": "I also help seniors in Pau with technology, at home: <a href=\"https://seniors.izutech.fr/\">seniors.izutech.fr</a> (in French)",

    "faq.title": "Questions",
    "faq.q1": "What does it cost in the end?",
    "faq.a1": "Listed prices are starting points for a defined scope. After the audit, you get a fixed quote. It doesn’t change along the way without your agreement.",
    "faq.q2": "Which tools can you work with?",
    "faq.a2": "The ones you already use: accounting software, CRM, Google Workspace or Microsoft 365, your support tool. If a tool is hard to connect, I’ll tell you during the audit.",
    "faq.q3": "What happens after delivery?",
    "faq.a3": "30 days of support are included. You get the documentation, and your team is trained. After that, maintenance is available if you want it.",
    "faq.q4": "Do you only work in Pau?",
    "faq.a4": "I’m based in Pau and happy to travel within Nouvelle-Aquitaine. For the rest of France and abroad, remote works very well.",
    "faq.q5": "Do I need a subscription to an AI tool?",
    "faq.a5": "Often yes, at a modest monthly cost. I include it in the quote so you know the full cost before you decide.",
    "faq.q6": "I already have accounting software. Isn't this overlap?",
    "faq.a6": "No. Accounting software already reads invoices very well and handles bank reconciliation: I don't redo that. I can help you choose and set up yours, including for e-invoicing, then automate what it doesn't cover: non-accounting documents, reminders, links between your tools.",

    "contact.title": "Is one task eating hours of your week?",
    "contact.lead": "Describe it in a few lines. I’ll reply in writing within two working days with a concrete idea. It’s free and there’s no commitment.",
    "contact.or": "Would you rather talk it through?",
    "contact.call": "Book a 30-minute call",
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

    "footer.where": "AI automation for small businesses. Pau, Pyrénées-Atlantiques, France.",
    "footer.seniors": "Tech help for seniors (in French)",
    "footer.interp": "Japanese – French interpreter",
    "footer.web": "Websites for small businesses",
    "footer.events": "Event dashboards",
    "footer.play": "Screen-free play ideas for kids",
    "footer.legal": "Legal notice and privacy (in French)",
    "footer.travels": "Our family travels",

    "meta.demo.title": "Demos · IzuTech, AI automation for small businesses",
    "meta.demo.description": "Try before we talk: an assistant that answers from documents, a document read automatically, and a calculator for the time you could save.",

    "demo.back": "← Back to home",
    "demo.title": "Try it before we talk.",
    "demo.lead": "Four small tools to show what AI can actually do in a small business. They're demos: in your company, they would be connected to your own documents and tools.",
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

    "meta.title": "IzuTech · AI automation for small businesses, Pau",
    "meta.description": "I help small businesses automate repetitive work with AI: document reading, information search, support replies. Fixed prices, prototype in 2 weeks. Based in Pau, France."
  };

  var FR_EXTRA = {
    "langAria": "Switch to English",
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

  function t(key) {
    var dict = current === "en" ? EN : FR;
    return dict[key] != null ? dict[key] : (FR[key] || "");
  }

  function apply(lang) {
    current = lang === "en" ? "en" : "fr";
    var dict = current === "en" ? EN : FR;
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
    var btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = current === "en" ? "FR" : "EN";
  }

  // French unless the visitor asked for English, or their device is set to a language other than French.
  function initialLanguage() {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
    if (param === "en" || param === "fr") return param;
    var saved = store(true);
    if (saved === "en" || saved === "fr") return saved;
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "fr"];
    var primary = String(langs[0] || "fr").toLowerCase();
    return primary.indexOf("fr") === 0 ? "fr" : "en";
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

  function init() {
    captureFrench();
    apply(initialLanguage());
    var btn = document.getElementById("lang-toggle");
    if (btn) btn.addEventListener("click", function () {
      var next = current === "en" ? "fr" : "en";
      apply(next);
      store(false, next);
    });
    setupForm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
