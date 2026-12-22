/* Sarika R — portfolio */
(() => {
  /* ============ EDIT ME ============ */
  // Paste the public link to the TB paper here (journal page or PDF).
  const TB_PAPER_URL = "https://zenodo.org/records/15650056";
  // Paste your resume link here (a PDF in the repo like "assets/Sarika_R_Resume.pdf", or a Google Drive link).
  const RESUME_URL = "https://drive.google.com/file/d/1Y-bDNzUbNbIXDsB_zVCYBUkqowqoSNbz/view?usp=sharing";
  /* ================================= */

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const G = window.gsap;
  const COLORS = ["#ffb3cf", "#ffe27a", "#aef0cf", "#cdb6ff", "#a6d6ff", "#ffc49b"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const INK = "#2e1f3e";

  /* ================= project scenes: a tiny picture of what each one does ================= */
  const GH_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  const SCENE = {
    support: `<div class="sc sc-chat">
      <div class="b u">Can I get a refund?</div>
      <div class="b bot">Yes, within 30 days. <span class="cite">📄 Refund policy · p.4</span></div>
      <div class="b u">What's the weather today?</div>
      <div class="b bot no">Sorry, I don't know that one. <span class="cite">✋ not in the docs</span></div></div>`,
    storage: `<div class="sc sc-store">
      <div class="row"><span class="lbl">cat.jpg</span><i class="k a">A</i><i class="k b">B</i><i class="k c">C</i></div>
      <div class="row"><span class="lbl">cat_v2.jpg</span><i class="k a dup">A</i><i class="k b dup">B</i><i class="k d">D</i></div>
      <div class="arrow">↓ repeats skipped, only new pieces saved</div>
      <div class="cloud"><span>☁️</span><i class="k a">A</i><i class="k b">B</i><i class="k c">C</i><i class="k d">D</i></div>
      <div class="save">less space used</div></div>`,
    factory: `<div class="sc sc-fac">
      <div class="dash"><header>⚙️ Pump P-204 <span class="warn">⚠ overheating</span></header>
        <svg viewBox="0 0 200 40" preserveAspectRatio="none"><polyline points="0,30 25,28 50,31 75,27 100,29 120,26 135,8 150,4 165,10 180,7 200,9" fill="none" stroke="#e5484d" stroke-width="3" stroke-linejoin="round"/><line x1="0" y1="18" x2="200" y2="18" stroke="#2e1f3e" stroke-dasharray="4 4" stroke-width="1.5" opacity=".4"/></svg>
        <div class="meta">🌡 temperature &amp; 📳 vibration spiking</div></div>
      <div class="b bot">Check the bearing lubrication first. <span class="cite">📘 Pump manual · p.14</span></div>
      <div class="ticket">🎫 Repair ticket drafted, confirm?</div></div>`,
    events: `<div class="sc sc-ev">
      <div class="orders"><span>🛒 #101</span><span>🛒 #102</span><span>🛒 #103</span></div>
      <div class="down">↓</div>
      <div class="pipe"><i></i><i></i><i></i></div>
      <div class="down">↓</div>
      <div class="stock">📦 Stock <s>50</s> → 47 <em>✓ in sync</em></div></div>`,
    stego: `<div class="sc sc-tiles">
      <div class="t">🔑 password + 💬 "meet at 5"</div>
      <div class="down">↓ locked with AES-GCM</div>
      <div class="t big">🖼️ beach.png <em>looks the same</em></div>
      <div class="pill">hidden in the pixels</div></div>`,
    india: `<div class="sc sc-tiles">
      <div class="t">📍 Your street, any city in India</div>
      <div class="t">🌫️ Air: from official monitors + 48-h forecast</div>
      <div class="t">🔊 Noise: modelled from phone recordings <em>± range</em></div>
      <div class="pill">"not enough data" when unsure</div></div>`,
    family: `<div class="sc sc-tiles">
      <div class="t">📄 Passport <em>expires in 40 days</em></div>
      <div class="t">🏠 House papers ↔ 🏦 Home loan</div>
      <div class="t">🚗 Insurance <em class="no">missing</em></div>
      <div class="pill">one family map of documents</div></div>`,
    pet: `<div class="sc sc-chat">
      <div class="b u">How is my dog doing today?</div>
      <div class="b bot">Walked less than her usual. Eating normally. <span class="cite">📈 vs her own baseline</span></div></div>`,
    elder: `<div class="sc sc-tiles">
      <div class="t">🚶 Steps this week <em class="no">much lower than usual</em></div>
      <div class="t">😴 Sleep <em>normal</em></div>
      <div class="pill">💬 "Maybe call Grandma today?"</div></div>`,
    links: `<div class="sc sc-tiles">
      <div class="t">🔗 example.com → 42 links found</div>
      <div class="t">✅ 38 working <em class="no">4 broken</em></div>
      <div class="pill">Link health score: 82/100</div></div>`,
  };
  const linksHTML = (p) => (p.link ? `<a class="gh" href="${p.link}" target="_blank" rel="noopener" aria-label="${p.name} on GitHub">${GH_ICON}</a>` : "")
    + (p.demo ? `<a class="demo" href="${p.demo}" target="_blank" rel="noopener"><span class="dot"></span>Live demo</a>`
              : `<button class="demo soon" type="button" data-soon><span class="dot"></span>Live demo</button>`);

  /* ================= DATA: top projects only ================= */
  const projects = [
    {
      art: "india", c: "var(--mint)", star: true,
      demo: "https://deci-breath.vercel.app",
      name: "Deci-Breath",
      one: "Air and noise maps for all of India, honest about what it doesn't know",
      problem: "Noise is barely measured in Indian cities, and air-quality data is spread across many sites. A map that looks confident can still be wrong.",
      built: "A web app where anyone can look up the air and noise around an address. Air comes from official monitors plus a 48-hour forecast. Noise is modelled from phone recordings, and every value comes with an uncertainty range. It also suggests quieter walking routes and works in English, Hindi, Tamil and Kannada.",
      result: "It's live for all of India. Where there are too few recordings it says \"not enough data\" instead of guessing. Over 550 automated tests run on every change.",
      tech: ["Python", "FastAPI", "PostgreSQL + PostGIS", "Gaussian processes", "React", "TypeScript", "MapLibre", "Docker", "GitHub Actions"],
      link: "https://github.com/Sarika1205/Deci-Breath",
    },
    {
      art: "stego", c: "var(--lilac)",
      demo: "https://sarika1205.github.io/StegoVault/",
      name: "StegoVault",
      one: "Hides a secret message inside a picture",
      problem: "Sending something private? Encryption hides what you said, but everyone can still see that you're hiding something.",
      built: "A tool that locks your message with a password (scrypt + HKDF + AES-GCM) and then hides it inside the pixels of an image, so the picture looks unchanged. It runs fully in the browser, so nothing is uploaded. A Python version does the same, and the two are checked against each other.",
      result: "Works end to end in the browser. 300+ automated tests across TypeScript and Python.",
      tech: ["TypeScript", "Python", "Web Crypto", "AES-GCM", "scrypt", "GitHub Actions"],
      link: "https://github.com/Sarika1205/StegoVault",
    },
    {
      demo: "https://cloudvault-sarika.vercel.app", art: "storage", c: "var(--sky)",
      name: "CloudVault",
      one: "Cloud storage that never saves the same piece twice",
      problem: "People upload the same files (or slightly edited copies) again and again, and every copy eats up storage space.",
      built: "A cloud drive that cuts files into pieces at natural boundaries (Rabin chunking, written in C), fingerprints each piece and stores only new ones. Every user's pieces are encrypted with their own key. It has sharing links, versions, trash, two-factor login and a duplicate-photo finder.",
      result: "Editing a file stores only the parts that changed. 85 automated tests. Repo is private for now.",
      tech: ["Python", "Flask", "C", "PostgreSQL", "S3 storage", "AES-GCM", "React", "Docker"],
      link: "",
    },
    {
      demo: "https://industrial-copilot-sarika.vercel.app", art: "factory", c: "var(--peach)",
      name: "Factory Helper Bot",
      one: "An assistant for engineers fixing machines",
      problem: "When a machine starts acting up, engineers have to dig through thick manuals and stare at sensor readings to work out what's wrong.",
      built: "An assistant that has read 20 technical manuals. Ask it a question and it finds the right page, checks the sensor data for anything unusual, and drafts a repair ticket. It runs completely offline, so factory data stays private.",
      result: "In its own test set, the right manual page was in the top 4 results 96% of the time. A human always confirms before a ticket is created.",
      tech: ["LangGraph", "LangChain", "FastAPI", "ChromaDB", "Ollama", "Isolation Forest", "Streamlit"],
      link: "https://github.com/Sarika1205/Industrial_Copilot",
    },
    {
      demo: "", art: "family", c: "var(--butter)",
      name: "VelliFam",
      one: "A guardian for a family's important documents",
      problem: "Families lose track of passports, policies, loans and house papers, and only find out something expired when they need it.",
      built: "An app that reads uploaded documents (OCR), works out what each one is, and links people, documents and assets into one family map, so it can flag what's missing or expiring. Each family's data is kept separate and files are encrypted.",
      result: "Tests run on every change. The live version is coming soon.",
      tech: ["Java 21", "Spring Boot", "FastAPI", "Tesseract OCR", "PostgreSQL", "React", "TypeScript"],
      link: "https://github.com/Sarika1205/VelliFam",
    },
    {
      art: "pet", c: "var(--pink)",
      demo: "https://petos-amber.vercel.app",
      name: "PetOS",
      one: "A daily health check-in for your pet",
      problem: "Pets can't tell you when something is off, and small changes are easy to miss.",
      built: "An app that compares a pet's activity, food and symptoms with its own normal pattern, and gives a short daily summary. It has an assistant that answers in English, Tamil or Hindi and shows where each answer came from.",
      result: "Try the demo mode online.",
      tech: ["JavaScript", "Python", "HTML/CSS"],
      link: "https://github.com/Sarika1205/PetOS",
    },
    {
      demo: "", art: "elder", c: "var(--sky)",
      name: "AI LifeOS",
      one: "Notices when an elderly person's routine changes",
      problem: "Older people living alone may slowly change routine (less walking, worse sleep), and family notices too late.",
      built: "A privacy-first app that learns a person's own normal routine and flags lasting changes, with what changed and how sure it is. It asks family or a caregiver to check in. It never diagnoses.",
      result: "The API is live; the web app is coming soon.",
      tech: ["FastAPI", "SQLAlchemy", "Isolation Forest", "React", "TypeScript"],
      link: "https://github.com/Sarika1205/ai-lifeos",
    },
    {
      art: "links", c: "var(--peach)",
      demo: "https://link-analysis-fastapi.onrender.com",
      name: "Link Analysis API",
      one: "Checks every link on a web page",
      problem: "Broken and insecure links hurt a website's users and its search ranking.",
      built: "A fast API that collects every link on a page, sorts them (internal, external, email…), checks which ones work at the same time, and gives the page a link health score.",
      result: "Live on Render (the first load can take a minute to wake up).",
      tech: ["Python", "FastAPI", "httpx", "async"],
      link: "https://github.com/Sarika1205/link-analysis-fastapi",
    },
  ];

  const stops = [
    { when: "2023", org: "Saranathan College", role: "Started Computer Science", line: "Where the coding began.", c: "var(--sky)" },
    { when: "May–Jun 2025", org: "Microsoft × AICTE", role: "AI & Cloud Intern", line: "Mapped the noisy and quiet parts of a city with ML.", c: "var(--butter)" },
    { when: "Jun–Jul 2025", org: "IBM SkillsBuild", role: "Cyber Security Intern", line: "Hid secret messages inside pictures.", c: "var(--mint)" },
    { when: "Jun–Jul 2025", org: "InAmigos", role: "Content Writing Intern", line: "Wrote articles and guides.", c: "var(--pink)" },
    { when: "Jun–Jul 2026", org: "CodeAlpha", role: "Cloud Computing Intern", line: "Built the storage saver, plus a recommendation letter!", c: "var(--peach)" },
    { when: "now", org: "Outlier AI", role: "AI Evaluator", line: "Catching AI answers that make things up.", c: "var(--lilac)" },
    { when: "2027", org: "What's next?", role: "Graduating 🎓", line: "Maybe your team? 👀", c: "var(--butter)", end: true },
  ];

  const medals = [
    { e: "☁️", tag: "AWS", t: "AWS Certified Cloud Practitioner", s: "Amazon Web Services", c: "#a6d6ff", r1: "#ff9f43", r2: "#232f3e" },
    { e: "🤖", tag: "AWS", t: "AWS Certified AI Practitioner", s: "Amazon Web Services · 2026", c: "#cdb6ff", r1: "#ff9f43", r2: "#232f3e" },
    { e: "☕", tag: "ELITE", t: "Programming in Java, Elite + Silver", s: "NPTEL · IIT Kharagpur", c: "#ffc49b", r1: "#cdb6ff", r2: "#ffb3cf" },
    { e: "🗄️", tag: "ORACLE", t: "Applied Database Systems", s: "Oracle Academy · 2025", c: "#ffb3cf", r1: "#e5484d", r2: "#fff" },
    { e: "🧠", tag: "ML + AI", t: "Applied Machine Learning & AI", s: "Confederation of Indian Industry", c: "#aef0cf", r1: "#a6d6ff", r2: "#ffe27a" },
    { e: "🏆", tag: "3RD", t: "3rd Prize + ₹5,000", s: "BigLearn Coding Competition", c: "#ffe27a", r1: "#aef0cf", r2: "#cdb6ff" },
  ];

  /* ================= helpers ================= */
  const toast = $(".toast"); let tT;
  const say = (m) => { toast.textContent = m; toast.classList.add("show"); clearTimeout(tT); tT = setTimeout(() => toast.classList.remove("show"), 2300); };
  const burst = (x, y, n = 14, spread = 120) => {
    if (reduce || !G) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "pop-bit"; b.style.background = pick(COLORS);
      const s = 6 + Math.random() * 12; b.style.width = b.style.height = s + "px";
      document.body.appendChild(b);
      const a = Math.random() * Math.PI * 2, d = spread * (0.4 + Math.random() * 0.8);
      G.fromTo(b, { x: x - s / 2, y: y - s / 2, scale: 1 }, { x: x - s / 2 + Math.cos(a) * d, y: y - s / 2 + Math.sin(a) * d + 30, scale: 0, duration: 0.8, ease: "power3.out", onComplete: () => b.remove() });
    }
  };

  /* ================= board ================= */
  const board = $("#board");
  projects.forEach((p, i) => {
    const el = document.createElement("div");
    el.setAttribute("role", "button"); el.tabIndex = 0;
    el.className = "polaroid";
    el.style.setProperty("--c", p.c);
    el.dataset.i = i;
    el.setAttribute("aria-label", `${p.name}: ${p.one}. Open story`);
    el.innerHTML = `${p.star ? '<span class="star-badge">my<br>fave!</span>' : ""}<div class="polaroid__pic"><div class="scene-box">${SCENE[p.art]}</div></div><h3>${p.name}</h3><p>${p.one}</p><div class="links">${linksHTML(p)}</div>`;
    board.appendChild(el);
  });
  const cards = $$(".polaroid", board);
  const mode = () => (innerWidth > 1100 ? "row" : innerWidth > 860 ? "grid" : "stack");
  const ROW = [[0, 20], [0.33, 70], [0.66, 0], [1, 60]], GRID = [[0.02, 20], [0.98, 70]];
  const rot = [-4, 3, -2.5, 4.5, 3.5, -3, 2.5, -4];
  const layout = () => {
    const m = mode(), W = board.clientWidth;
    if (m === "row") board.style.height = Math.ceil(cards.length / 4) * 560 + "px";
    else if (m === "grid") board.style.height = Math.ceil(cards.length / 2) * 540 + 40 + "px";
    else board.style.height = "";
    cards.forEach((el, i) => {
      if (m !== "stack") {
        const [x, y] = m === "row" ? ROW[i % 4] : GRID[i % 2];
        const band = m === "row" ? Math.floor(i / 4) * 560 : Math.floor(i / 2) * 540;
        el.style.left = x * (W - el.offsetWidth) + "px"; el.style.top = y + band + "px";
      }
      const r = rot[i % rot.length];
      if (G) G.set(el, { x: 0, y: 0, rotation: r }); else el.style.rotate = r + "deg";
    });
  };
  layout();

  /* ================= modal ================= */
  const modal = $("#modal"), mCard = $(".modal__card", modal), mBack = $(".modal__backdrop", modal);
  let lastFocus = null, lenis = null;
  const openStory = (i, from) => {
    const p = projects[i];
    const art = $("#mArt"); art.innerHTML = `<div class="scene-box">${SCENE[p.art]}</div>`; art.style.setProperty("--c", p.c);
    $("#mTitle").textContent = p.name;
    $("#mOne").textContent = p.one;
    $("#mProblem").textContent = p.problem;
    $("#mBuilt").textContent = p.built;
    $("#mResult").textContent = p.result;
    $("#mTech").innerHTML = p.tech.map((t) => `<span>${t}</span>`).join("");
    $(".modal__tech").open = false;
    $("#mLinks").innerHTML = linksHTML(p);
    lastFocus = from;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    mCard.scrollTop = 0;
    document.documentElement.classList.add("modal-open");
    if (G && !reduce) {
      const r = from.getBoundingClientRect(), cr = mCard.getBoundingClientRect();
      G.fromTo(mBack, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      G.fromTo(mCard, { x: r.left + r.width / 2 - (cr.left + cr.width / 2), y: r.top + r.height / 2 - (cr.top + cr.height / 2), scale: 0.3, rotate: -10, opacity: 0 },
        { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, duration: 0.75, ease: "elastic.out(1, 0.7)" });
      G.from(".step", { y: 24, opacity: 0, stagger: 0.08, delay: 0.25, duration: 0.5, ease: "back.out(2)" });
    } else mBack.style.opacity = 1;
    setTimeout(() => $(".modal__close").focus({ preventScroll: true }), 50);
  };
  const closeStory = () => {
    if (!modal.classList.contains("open")) return;
    const done = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.documentElement.classList.remove("modal-open"); lastFocus && lastFocus.focus({ preventScroll: true }); };
    if (G && !reduce) { G.to(mBack, { opacity: 0, duration: 0.25 }); G.to(mCard, { scale: 0.6, rotate: 6, opacity: 0, duration: 0.3, ease: "back.in(2)", onComplete: done }); }
    else done();
  };
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeStory));
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeStory(); });

  let topZ = 10;
  const draggables = [];
  if (G && window.Draggable && fine) {
    G.registerPlugin(Draggable, window.InertiaPlugin);
    cards.forEach((el) => {
      draggables.push(Draggable.create(el, {
        type: "x,y", bounds: board, inertia: !!window.InertiaPlugin, edgeResistance: 0.7, minimumMovement: 6,
        onPress() { el.style.zIndex = ++topZ; },
        onDragStart() { el.classList.add("dragging"); G.to(el, { scale: 1.05, rotation: 0, duration: 0.25 }); },
        onRelease() { el.classList.remove("dragging"); G.to(el, { scale: 1, rotation: Math.random() * 10 - 5, duration: 0.6, ease: "elastic.out(1, 0.5)" }); },
        onClick() { openStory(+el.dataset.i, el); },
      })[0]);
    });
  } else cards.forEach((el) => el.addEventListener("click", () => openStory(+el.dataset.i, el)));
  cards.forEach((el) => el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStory(+el.dataset.i, el); } }));
  const syncDrag = () => draggables.forEach((d) => (mode() === "stack" ? d.disable() : d.enable()));
  syncDrag();

  document.addEventListener("click", (e) => { if (e.target.closest("[data-soon]")) { e.stopPropagation(); say("live demo coming soon 🚧"); } }, true);
  const resume = $("#resumeBtn");
  if (RESUME_URL) resume.href = RESUME_URL;
  else { resume.href = "#"; resume.addEventListener("click", (e) => { e.preventDefault(); say("resume coming soon 📄"); }); }

  /* ================= research ================= */
  const tb = $("#tbLink");
  if (TB_PAPER_URL) tb.href = TB_PAPER_URL;
  else { tb.href = "#"; tb.addEventListener("click", (e) => { e.preventDefault(); say("paper link coming soon 📄"); }); }

  /* ================= medals ================= */
  const medalWrap = $("#medals");
  medals.forEach((m) => {
    const el = document.createElement("div");
    el.className = "medal";
    el.innerHTML = `<div class="medal__hang" style="--c:${m.c};--r1:${m.r1};--r2:${m.r2}" tabindex="0" role="button" aria-label="${m.t}">
        <div class="medal__ribbon"></div>
        <div class="medal__disc"><span>${m.e}</span><em>${m.tag}</em></div>
      </div><h3>${m.t}</h3><small>${m.s}</small>`;
    const hang = $(".medal__hang", el);
    const swing = () => { hang.classList.remove("swing"); void hang.offsetWidth; hang.classList.add("swing"); };
    hang.addEventListener("pointerenter", swing);
    hang.addEventListener("click", (e) => { swing(); const r = $(".medal__disc", el).getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 12, 110); });
    hang.addEventListener("animationend", () => hang.classList.remove("swing"));
    medalWrap.appendChild(el);
  });

  /* ================= road ================= */
  const roadEl = $("#road");
  let roadTl = null;
  const NS = "http://www.w3.org/2000/svg";
  const buildRoad = () => {
    if (roadTl) { roadTl.scrollTrigger && roadTl.scrollTrigger.kill(); roadTl.kill(); roadTl = null; }
    roadEl.innerHTML = "";
    const W = roadEl.clientWidth, vertical = W < 760, n = stops.length;
    let pts = [], H;
    roadEl.classList.remove("road--compact");
    if (!vertical) {
      // size the road to the visitor's screen so every card (top row too) is fully visible while pinned
      const probe = document.createElement("div");
      probe.className = "stop__card"; probe.style.cssText = "position:absolute;visibility:hidden;left:0;top:0";
      roadEl.appendChild(probe);
      const measure = () => Math.max(...stops.map((s) => { probe.innerHTML = `<span class="stop__when">${s.when}</span><b>${s.org}</b><small>${s.role}</small><p>${s.line}</p>`; return probe.offsetHeight; }));
      let cardH = measure();
      const headH = $(".journey .head").offsetHeight;
      H = Math.max(360, Math.min(600, innerHeight - 80 - headH - 20));
      let amp = H / 2 - cardH - 42;
      if (amp < 45) { roadEl.classList.add("road--compact"); cardH = measure(); amp = H / 2 - cardH - 42; }
      amp = Math.max(28, Math.min(95, amp));
      probe.remove();
      const mid = H / 2, x0 = 100, x1 = W - 100;
      pts = stops.map((_, i) => [x0 + (i * (x1 - x0)) / (n - 1), mid + (i % 2 ? -amp : amp)]);
    } else {
      const dy = 190; H = 70 + (n - 1) * dy + 90;
      pts = stops.map((_, i) => [i % 2 ? 54 : 22, 70 + i * dy]);
    }
    roadEl.classList.toggle("road--v", vertical);
    roadEl.style.height = H + "px";
    let d = vertical ? `M${pts[0][0]} 0 L${pts[0][0]} ${pts[0][1]}` : `M0 ${pts[0][1]} L${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < n; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      d += vertical ? ` C${ax} ${ay + (by - ay) * 0.55} ${bx} ${by - (by - ay) * 0.55} ${bx} ${by}` : ` C${ax + (bx - ax) * 0.55} ${ay} ${bx - (bx - ax) * 0.55} ${by} ${bx} ${by}`;
    }
    const last = pts[n - 1];
    d += vertical ? ` L${last[0]} ${H}` : ` L${W} ${last[1]}`;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const sw = vertical ? 0.75 : 1;
    svg.innerHTML = `
      <path class="road__edge" d="${d}" stroke-width="${36 * sw}"/>
      <path class="road__fill" d="${d}" stroke-width="${28 * sw}"/>
      <path class="road__trail" id="trail" d="${d}" stroke-width="${28 * sw}" fill="none" stroke="#ffb3cf" stroke-linecap="round"/>
      <path class="road__dash" d="${d}" stroke-width="3"/>
      <g class="car" id="car"><g transform="scale(${vertical ? 0.8 : 1})">
        <path d="M-12 -10 l5 -9 h13 l7 9" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="-22" y="-11" width="44" height="18" rx="7" fill="#ffe27a" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="-11" cy="8" r="5.5" fill="${INK}"/><circle cx="12" cy="8" r="5.5" fill="${INK}"/>
        <circle cx="19" cy="-3" r="2.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/></g></g>`;
    roadEl.appendChild(svg);
    const trail = $("#trail", svg), car = $("#car", svg);
    const L = trail.getTotalLength();
    // where along the road each stop sits (0..1)
    const samples = 600, at = [];
    for (let k = 0; k <= samples; k++) { const p = trail.getPointAtLength((L * k) / samples); at.push([p.x, p.y]); }
    const fr = pts.map(([x, y]) => { let best = 0, bd = Infinity; at.forEach(([px, py], k) => { const dd = (px - x) ** 2 + (py - y) ** 2; if (dd < bd) { bd = dd; best = k; } }); return best / samples; });

    const stopEls = stops.map((s, i) => {
      const el = document.createElement("div");
      el.className = "stop " + (vertical ? "" : pts[i][1] < H / 2 ? "stop--up" : "stop--down") + (s.end ? " stop--end" : "");
      el.style.left = pts[i][0] + "px"; el.style.top = pts[i][1] + "px"; el.style.setProperty("--c", s.c);
      el.innerHTML = `<span class="stop__pin">${i + 1}</span><div class="stop__card"><span class="stop__when">${s.when}</span><b>${s.org}</b><small>${s.role}</small><p>${s.line}</p></div>`;
      if (vertical) { const c = $(".stop__card", el); c.style.left = 96 - pts[i][0] + "px"; c.style.width = W - 100 + "px"; }
      roadEl.appendChild(el);
      return el;
    });

    if (!G || reduce || !window.MotionPathPlugin) { stopEls.forEach((e) => e.classList.add("on")); trail.style.display = "none"; return; }
    G.registerPlugin(MotionPathPlugin);
    G.set(trail, { strokeDasharray: L, strokeDashoffset: L });
    G.set(stopEls.map((e) => $(".stop__card", e)), { scale: 0.5, opacity: 0, transformOrigin: "50% 50%" });
    G.set(stopEls.map((e) => $(".stop__pin", e)), { scale: 0 });
    const shown = stopEls.map(() => false);
    const reveal = (p) => stopEls.forEach((e, i) => {
      const on = p >= fr[i] - 0.015;
      if (on === shown[i]) return; shown[i] = on;
      G.to($(".stop__pin", e), { scale: on ? 1 : 0, duration: 0.4, ease: on ? "back.out(3)" : "power2.in", overwrite: true });
      G.to($(".stop__card", e), { scale: on ? 1 : 0.5, opacity: on ? 1 : 0, duration: on ? 0.6 : 0.25, ease: on ? "elastic.out(1, 0.6)" : "power2.in", overwrite: true });
    });
    roadTl = G.timeline({
      scrollTrigger: vertical
        ? { trigger: roadEl, start: "top 75%", end: "bottom 70%", scrub: 0.6, onUpdate: (st) => reveal(st.progress) }
        : { trigger: ".journey__pin", pin: true, start: "top top", end: "+=1600", scrub: 0.8, anticipatePin: 1, onUpdate: (st) => reveal(st.progress) },
    });
    roadTl.to(trail, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0)
      .to(car, { motionPath: { path: trail, align: trail, alignOrigin: [0.5, 0.5], autoRotate: true }, ease: "none", duration: 1 }, 0);
  };

  /* ================= hero letters ================= */
  const letters = $$(".ltr");
  letters.forEach((l) => {
    const wob = () => { l.classList.remove("wobble"); void l.offsetWidth; l.classList.add("wobble"); };
    l.addEventListener("pointerenter", wob);
    l.addEventListener("animationend", () => l.classList.remove("wobble"));
    l.addEventListener("click", () => {
      const r = l.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 16, 140);
      if (G && !reduce) G.fromTo(l, { rotation: 0 }, { rotation: 360, duration: 0.9, ease: "back.out(1.6)", keyframes: { y: [0, -70, 0] }, clearProps: "transform" });
      else wob();
    });
  });

  /* ================= bubbles ================= */
  const onPop = () => {};
  (() => {
    const cv = $("#bubbles"), ctx = cv.getContext("2d"), hero = $(".hero");
    let w, h, dpr, list = [], bits = [], visible = true;
    const mouse = { x: -999, y: -999 };
    const make = (initial) => { const r = 12 + Math.random() * 36; return { r, x: Math.random() * w, y: initial ? Math.random() * h : h + r + Math.random() * 100, vy: -(0.25 + Math.random() * 0.5), ph: Math.random() * 6.28, c: pick(COLORS), vx: 0 }; };
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      list = Array.from({ length: Math.max(8, Math.min(22, Math.floor((w * h) / 60000))) }, () => make(true));
    };
    size(); addEventListener("resize", size);
    hero.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    hero.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a, button")) return;
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      for (let i = list.length - 1; i >= 0; i--) {
        const b = list[i];
        if (Math.hypot(b.x - x, b.y - y) < b.r + 6) {
          for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.28; bits.push({ x: b.x, y: b.y, vx: Math.cos(a) * (2 + Math.random() * 2.5), vy: Math.sin(a) * (2 + Math.random() * 2.5), life: 1, c: b.c, r: 2 + Math.random() * 3 }); }
          list[i] = make(false); onPop(); break;
        }
      }
    });
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(cv);
    const draw = (t) => {
      requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const b of list) {
        if (!reduce) {
          const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < b.r + 70 && d > 0) { b.vx += (dx / d) * 0.35; b.y += (dy / d) * 1.2; }
          b.vx *= 0.94; b.x += b.vx + Math.sin(t / 900 + b.ph) * 0.35; b.y += b.vy;
          if (b.y < -b.r - 10) Object.assign(b, make(false));
        }
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fillStyle = b.c + "77"; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = "rgba(46,31,62,.7)"; ctx.stroke();
        ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.28, Math.PI * 1.05, Math.PI * 1.65);
        ctx.lineWidth = Math.max(2, b.r * 0.12); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.stroke();
      }
      for (let i = bits.length - 1; i >= 0; i--) {
        const p = bits[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.life -= 0.03;
        if (p.life <= 0) { bits.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = p.c; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.globalAlpha = 1;
      }
    };
    requestAnimationFrame(draw);
  })();

  /* ================= email ================= */
  const EMAIL = "sarikarajendran54@gmail.com";
  $("#copyEmail").addEventListener("click", async (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 24, 180);
    try { await navigator.clipboard.writeText(EMAIL); say("copied! talk soon 💌"); }
    catch { location.href = "mailto:" + EMAIL; }
  });

  /* ================= cursor ================= */
  if (fine && G) {
    const cur = $(".cursor"), blob = $(".cursor__blob"), dot = $(".cursor__dot");
    const bx = G.quickTo(blob, "x", { duration: 0.5, ease: "power3" }), by = G.quickTo(blob, "y", { duration: 0.5, ease: "power3" });
    const dx = G.quickTo(dot, "x", { duration: 0.08 }), dy = G.quickTo(dot, "y", { duration: 0.08 });
    addEventListener("pointermove", (e) => { bx(e.clientX); by(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener("pointerover", (e) => cur.classList.toggle("big", !!e.target.closest("a, button, [role=button]")));
  } else $(".cursor").remove();

  if (!G) { buildRoad(); $(".hero").classList.add("ready"); return; }
  G.registerPlugin(ScrollTrigger);

  /* ================= smooth scroll ================= */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href"); if (id === "#") return; e.preventDefault();
    if (lenis) lenis.scrollTo(id === "#top" ? 0 : id, { duration: 1.4 });
    else (id === "#top" ? scrollTo({ top: 0, behavior: "smooth" }) : $(id).scrollIntoView({ behavior: "smooth" }));
  }));

  buildRoad();
  let rT, lastW = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth === lastW) return; lastW = innerWidth;
    clearTimeout(rT); rT = setTimeout(() => { layout(); syncDrag(); buildRoad(); ScrollTrigger.refresh(); }, 200);
  });

  if (reduce) { $(".hero").classList.add("ready"); return; }

  /* ================= entrance ================= */
  G.timeline({ delay: 0.15 })
    .from(letters, { y: () => -innerHeight, rotation: () => Math.random() * 60 - 30, duration: 1.2, ease: "bounce.out", stagger: 0.08 })
    .add(() => letters.forEach((l, i) => setTimeout(() => l.classList.add("wobble"), i * 60)), "-=0.1")
    .from(".hero__hi", { opacity: 0, x: -30, rotate: -20, duration: 0.7, ease: "back.out(2.5)" }, "-=0.6")
    .from(".hero__poke, .hero__down", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.4")
    .from(".nav > *", { y: -80, duration: 0.8, ease: "back.out(2)", stagger: 0.08 }, 0.3)
    .add(() => { letters.forEach((l) => G.set(l, { clearProps: "transform" })); $(".hero").classList.add("ready"); });

  /* ================= scroll reveals ================= */
  const wrap = (el) => { const w = document.createElement("div"); w.className = "rv"; el.replaceWith(w); w.appendChild(el); return w; };
  $$(".title, .hi__big").forEach((t) => G.from(t, { y: 60, opacity: 0, rotate: -3, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: t, start: "top 88%" } }));
  $$(".sub, .hi__sub").forEach((t) => G.from(t, { opacity: 0, y: 20, duration: 0.6, scrollTrigger: { trigger: t, start: "top 92%" } }));
  G.from(cards, { y: -140, opacity: 0, scale: 0.8, duration: 1, ease: "back.out(1.5)", stagger: 0.12, scrollTrigger: { trigger: board, start: "top 85%" } });

  // papers slide onto the desk, then get stamped
  $$(".sheet").forEach((sh, i) => {
    const w = wrap(sh.parentElement), stamp = $(".sheet__stamp", sh);
    const tl = G.timeline({ scrollTrigger: { trigger: w, start: "top 80%" } });
    tl.from(w, { y: 160, x: i ? 80 : -80, rotate: i ? 12 : -12, opacity: 0, duration: 1, ease: "power3.out" })
      .from(stamp, { scale: 3.2, opacity: 0, duration: 0.3, ease: "power4.in" }, "+=0.1")
      .to(w, { keyframes: { x: [0, -4, 4, -2, 0], y: [0, 3, -2, 1, 0] }, duration: 0.3 });
  });

  const medalWraps = $$(".medal");
  G.from(medalWraps, { y: -260, opacity: 0, duration: 1.1, ease: "bounce.out", stagger: 0.12, scrollTrigger: { trigger: "#medals", start: "top 80%" },
    onComplete: () => $$(".medal__hang").forEach((h, i) => setTimeout(() => h.classList.add("swing"), i * 120)) });

  const ctas = [$(".hi__email"), $(".hi__links")].map(wrap);
  G.from(ctas, { scale: 0, duration: 0.8, ease: "back.out(2.2)", stagger: 0.1, scrollTrigger: { trigger: ".hi", start: "top 60%" } });

  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => { layout(); ScrollTrigger.refresh(); });
})();
