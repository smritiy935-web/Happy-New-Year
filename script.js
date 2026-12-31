/* ========= EDIT EVERYTHING PERSONAL HERE ========= */
const CONFIG = {
    password: "bubu",
    newYear: "2027-01-01T00:00:00",
    capsuleUnlock: "2027-12-31T00:00:00",
    backgroundSong: 2,
    me: { city: "Kanpur", lat: 26.45, lon: 80.33 }, bubu: { city: "Noida", lat: 28.54, lon: 77.39 },
    wish: "My promise for 2027: to keep choosing you, cheering for you, and making little memories with you.",
    revisit: "31 December 2027",
    songs: [
        { title: "Apna Bana Le", artist: "Arijit Singh & Sachin-Jigar", src: "assets/music/Apna Bana Le - Bhediya (Official Lyrics Video) Varun Dhawan, Kriti S ｜ Sachin-J, Arijit S, Amitabh B.mp3" },
        { title: "Tere Ishq Ka Nasha", artist: "Our Special Song", src: "assets/music/Tere Ishq Ka Nasha.mp3" },
        { title: "Tera Mera Hai Pyar Amar", artist: "Ishq Murshid", src: "assets/music/Tera Mera Hai Pyar Amar (from _Ishq Murshid_) - (320 Kbps).mp3" }
    ]
};
/* [photo number, category, caption] */
const PHOTOS = [[1, "Our Memories", "Your shoulder, my spot"], [7, "My Favourite Moments", "My favourite smile"], [8, "Together Forever", "Close to you"], [6, "My Favourite Moments", "Never letting go"], [12, "Together Forever", "The little things you do"], [4, "Together Forever", "A proud day"], [2, "Our Memories", "Out and about"], [5, "Our Memories", "23 Oct 2025"], [9, "Together Forever", "Filter fun"], [10, "My Favourite Moments", "Puppy face"], [11, "Together Forever", "My puppy Bubu"], [3, "Our Memories", "Big kid Bubu"]];
/* [title, date, description, photo number] */
const STORY = [
    ["Our First Conversation", "Add your date", "Add the real moment our story first began.", 1],
    ["Our First Meeting", "Add your date", "Add the place, date and little details you remember.", 7],
    ["Our First Special Memory", "Add your date", "Choose a photograph and tell this story in your own words.", 8],
    ["The First I Love You", "16 July 2025", "The day you said those three magical words and our favourite story began.", 7],
    ["Our Happiest Moments", "Add your date", "Add the moments that still make us smile.", 6],
    ["A Difficult Time We Overcame", "Add your date", "Write about a challenge you overcame together.", 4],
    ["A Milestone of Us", "Add your date", "Add a relationship milestone that matters to both of us.", 5],
    ["Today & Our Future", "Today and always", "One little story, still being written, with so many chapters ahead.", 12]
];
const LETTERS = { "you miss me": "Close your eyes. I am missing you right back. Look at our photos and then call me.", "you feel sad": "You don't have to be strong with me. Tell me everything. I'm on your side.", "you need motivation": "You have come so far. One small step today. I am cheering the loudest.", "you cannot sleep": "Put the phone down soon, breathe slowly, and imagine my head on your shoulder.", "you are angry": "Be angry, drink some water, then come talk to me. We are one team.", "you want to smile": "Remember that you once wore puppy ears and still looked cute.", "you need a hug": "Wrap your arms around yourself and squeeze. That one is from me. 🤗" };
const REASONS = `your smile|your eyes|your laugh|your voice|your kindness|your patience|your honesty|your silly jokes|your warm hugs|how you listen|how you care|your messy hair|your beard|your confidence|your big heart|how you say my name|your good morning texts|your good night calls|you make me feel safe|you calm me down|you make me laugh|you remember little things|you tie my shoelace|you hold my hand|you let me lean on you|your shoulder|your courage|your hard work|your dreams|your determination|how you forgive|how you apologise|you respect me|you trust me|you support me|you believe in me|you push me to grow|you are my best friend|you are my home|you tolerate my drama|you share your food|you take selfies with me|your filter faces|your inner child|your serious face|your teasing|your cute anger|your surprises|your loyalty|your gentleness|your protectiveness|how you check on me|how you wait for me|you make time for me|you choose us|you fight for us|long calls with you|comfortable silences|our inside jokes|our little fights|how we make up|our walks|our trips|our plans|you know my moods|you read my silence|you celebrate my wins|you hold me when I lose|you make distance bearable|you count the days too|your simplicity|your generosity|how you treat others|your faith|your energy|your style|your shirts|your bracelet|your sleepy voice|your stubbornness|your curiosity|your advice|your optimism|your playful side|your soft side|your strong side|how you look at me|how you miss me|how you comfort me|how ordinary days feel special|how time flies with you|you accept my flaws|you make me better|you keep your word|you are worth waiting for|you feel like peace|you are my favourite hello|you are my hardest goodbye|you are you|you are my forever person`.split("|");
const BUCKET = ["Our first trip together", "A long drive together", "Watch a beautiful sunset", "Wear matching outfits", "Watch movies together", "Celebrate birthdays together", "Explore new places", "Build our dream home", "Grow old together"];
const LOVE = ["You are my favourite person.", "Your smile is my weakness.", "You make ordinary days magical.", "I'd choose you again.", "You're cuter than puppy filters.", "I'm so proud of you."];
/* Games: [question, options, index of correct answer]. Put your real memories here. */
const QUIZ = {
    "Know me?": [["What do I want most this New Year?", ["More time with you", "A new phone", "More sleep"], 0], ["Where is my favourite place to rest?", ["My bed", "Your shoulder", "The sofa"], 1], ["What do I do when I miss you?", ["Nothing", "Look at our photos", "Go shopping"], 1]],
    "Our memory": [["Clue: ears and a nose that weren't ours.", ["Arcade day", "Puppy filter selfies", "Dinner date"], 1], ["Clue: you, on a glowing dolphin.", ["Arcade day", "A wedding", "A bus ride"], 0], ["Clue: you knelt down on the road.", ["Lost coin", "Tying my shoelace", "Fixing a bike"], 1]],
    "Who said it?": [["“Five more minutes, then sleep.”", ["Me", "Bubu"], 1], ["“I'm not angry.” (very angry)", ["Me", "Bubu"], 0], ["“Send me a selfie first.”", ["Me", "Bubu"], 1]]
};
const WHEEL = ["Send me a selfie", "Say 3 things you love about me", "Call me and sing", "Plan our next date", "Send a voice note", "Tell me your best memory"];
const TRUTHS = ["What was your favourite moment from our first date?", "What little thing I do makes you smile?", "Where should our next date be?", "What song reminds you of us?"];
const DARES = ["Send me your cutest selfie right now.", "Tell me three things you love about us.", "Send a voice note saying 'I miss you'.", "Plan one tiny detail for our next date."];
const LETTER = `Dear Bubu,

Thank you for being a beautiful part of my life. Every laugh, every little fight, every silly conversation and every special moment means so much to me.

I don't know what every tomorrow will look like, but I know one thing: I want to make countless more memories with you.

May this New Year bring you happiness, success, good health and everything your heart wishes for.

Keep smiling, keep chasing your dreams and never forget that someone is always cheering for you.

I love you, Bubu. Happy New Year! ❤️

Forever yours.`;
/* ========= CODE ========= */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], pick = a => a[Math.random() * a.length | 0], img = n => `assets/images/photo${n}.jpg`;
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } }, load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
document.addEventListener("error", e => { if (e.target.tagName == "IMG" && !e.target.dataset.f) { e.target.dataset.f = 1; e.target.src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><text x='60' y='120' font-size='70'>💗</text></svg>" } }, true);
/* Flat couple art. 3D characters are used only in the 16 July memory and New Year world. */
function person(g) {
    const skin = g ? "#e8ad86" : "#b97856", hair = "#1d1215"; return `<svg viewBox="0 0 100 180">${g ? `<path d="M18 50Q10 120 28 115H75Q92 110 82 50Z" fill="${hair}"/>` : ""}
<path d="M38 140V175M62 140V175" stroke="#2b3550" stroke-width="13" stroke-linecap="round"/><path d="${g ? "M36 82H64L82 152H18Z" : "M28 82H72V145H28Z"}" fill="${g ? "#e76f8f" : "#f3ead2"}"/>
<path d="M33 90L${g ? "12 120" : "8 118"}M67 90L${g ? "90 120" : "88 120"}" stroke="${skin}" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="50" r="32" fill="${skin}"/>
<path d="${g ? "M17 52Q15 12 52 14Q86 16 83 52Q65 45 56 27Q42 48 17 52" : "M18 45Q10 8 48 12Q70 0 82 24Q90 34 81 48Q70 28 50 31Q28 30 18 45"}" fill="${hair}"/>
<circle cx="39" cy="50" r="3.5"/><circle cx="61" cy="50" r="3.5"/><circle cx="50" cy="38" r="2.5" fill="#e4572e"/>
<g class="blush" fill="#ff5c7a"><ellipse cx="30" cy="61" rx="6" ry="3"/><ellipse cx="70" cy="61" rx="6" ry="3"/></g>
${g ? `<g fill="none" stroke="#c9a15a" stroke-width="1.5"><circle cx="39" cy="50" r="9"/><circle cx="61" cy="50" r="9"/><path d="M48 50h4"/></g>` : `<path d="M27 58Q30 88 50 86Q70 88 73 58Q68 76 50 74Q32 76 27 58" fill="${hair}"/><path d="M39 66Q50 60 61 66" stroke="${hair}" stroke-width="4" fill="none"/>`}
<path d="M43 68Q50 74 57 68" stroke="#8c2f43" stroke-width="2.5" fill="none"/></svg>`}
$$(".couple").forEach(c => ["girl", "boy"].forEach((_, i) => { const d = document.createElement("div"); d.className = "p"; d.innerHTML = person(!i); c.append(d) }));
/* effects */
function burst(ch = "❤️", n = 24, x = innerWidth / 2, y = innerHeight / 2) { for (let i = 0; i < n; i++) { const e = document.createElement("span"); e.className = "fly"; e.textContent = ch; e.style.left = x + "px"; e.style.top = y + "px"; document.body.append(e); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.transform = `translate(${Math.random() * 300 - 150}px,${Math.random() * -350 + 80}px) rotate(${Math.random() * 90 - 45}deg)`; e.style.opacity = 0 })); setTimeout(() => e.remove(), 1600) } }
const cv = $("#fx"), cx = cv.getContext("2d"); let P = [], S = []; const size = () => { cv.width = innerWidth; cv.height = innerHeight }; size(); onresize = size;
for (let i = 0; i < 30; i++)P.push({ x: Math.random(), y: Math.random(), s: 8 + Math.random() * 10, v: .0004 + Math.random() * .001, c: pick(["🌸", "✨", "💗", "⭐"]) });
function fire() { const x = Math.random() * cv.width, y = Math.random() * cv.height * .5, h = Math.random() * 360; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, v = 1 + Math.random() * 3; S.push({ x, y, dx: Math.cos(a) * v, dy: Math.sin(a) * v, h, l: 60 }) } }
(function draw() { cx.clearRect(0, 0, cv.width, cv.height); cx.globalAlpha = .55; P.forEach(p => { p.y = (p.y + p.v) % 1; cx.font = p.s + "px serif"; cx.fillText(p.c, p.x * cv.width + Math.sin(p.y * 20) * 15, p.y * cv.height) }); S = S.filter(s => s.l-- > 0); S.forEach(s => { s.x += s.dx; s.y += s.dy += .03; cx.globalAlpha = s.l / 60; cx.fillStyle = `hsl(${s.h},90%,70%)`; cx.fillRect(s.x, s.y, 3, 3) }); requestAnimationFrame(draw) })();
const show = h => { $("#boxc").innerHTML = h; $("#box").open || $("#box").showModal() }; $("#close").onclick = () => $("#box").close();
const loader = $("#loader");
const hideLoader = () => setTimeout(() => loader.classList.add("loaded"), 450);
if (document.readyState == "complete") hideLoader();
else window.addEventListener("load", hideLoader, { once: true });
setTimeout(() => loader.classList.add("loaded"), 1800);
if (matchMedia("(pointer:fine)").matches) {
    const cursor = $(".custom-cursor"), dot = $(".custom-cursor-dot");
    document.addEventListener("pointermove", e => {
        cursor.style.left = dot.style.left = `${e.clientX}px`;
        cursor.style.top = dot.style.top = `${e.clientY}px`;
    });
    document.addEventListener("pointerover", e => {
        if (e.target instanceof Element && e.target.closest("a, button, input, figure")) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("pointerout", e => {
        if (e.target instanceof Element && e.target.closest("a, button, input, figure")
            && !(e.relatedTarget instanceof Element && e.relatedTarget.closest("a, button, input, figure"))) {
            document.body.classList.remove("cursor-hover");
        }
    });
}
const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    }), { threshold: .12 })
    : null;
$$("header, main section, footer, #grid figure, #line .card").forEach(el => {
    el.classList.add("reveal");
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("is-visible");
});
/* lock */
$("#pw").onsubmit = e => {
    e.preventDefault();
    if ($("#pass").value.trim().toLowerCase() != CONFIG.password.toLowerCase()) {
        $("#err").textContent = "Oops! That's not the secret, my love. Try again! ❤️";
        return;
    }
    $("#err").textContent = "";
    au.play().catch(() => {
        $("#song").textContent = au.error && au.error.code === 4
            ? "The song file could not be decoded. Replace it in assets/music."
            : "Autoplay was blocked. Tap Play to start the song.";
    });
    burst("💗", 36); $("#doors").className = "go";
    setTimeout(() => { $("#lock").hidden = true; $("#site").hidden = false; scrollTo(0, 0); showSlide(0) }, 900);
    setTimeout(() => { $("#doors").className = ""; let n = 0; const t = setInterval(() => { fire(); if (++n > 8) clearInterval(t) }, 450) }, 3100)
};
/* nav */
$("#home").after($("#date"));
$("#date").after($("#story"));
$("#story").after($("#gallery"));
$("#ny").before($("#world"));
$$("section[data-n]").forEach(s => $("#links").insertAdjacentHTML("beforeend", `<a href="#${s.id}">${s.dataset.n}</a>`)); $("#menu").onclick = () => $("#links").classList.toggle("on"); $("#links").onclick = () => $("#links").classList.remove("on");
const slides = [$("#home"), ...$$("section[data-n]"), $("footer")];
let activeSlide = 0, slideScrollTimer, slidingToPage = false;
function showSlide(index, animate = false) {
    activeSlide = Math.max(0, Math.min(index, slides.length - 1));
    $("#slide-count").textContent = `${activeSlide + 1} / ${slides.length}`;
    $("#slide-prev").disabled = activeSlide === 0;
    $("#slide-next").disabled = activeSlide === slides.length - 1;
    if (animate) {
        const panel = slides[activeSlide];
        panel.classList.remove("chapter-slide-in");
        void panel.offsetWidth;
        panel.classList.add("chapter-slide-in");
    }
}
function syncSlide() {
    if ($("#site").hidden || slidingToPage) return;
    const marker = scrollY + Math.min(180, innerHeight * .25);
    let index = 0;
    slides.forEach((panel, i) => { if (panel.offsetTop <= marker) index = i });
    if (index !== activeSlide) showSlide(index, true);
}
function goToSlide(index) {
    const next = Math.max(0, Math.min(index, slides.length - 1));
    if (next === activeSlide) return;
    slidingToPage = true;
    showSlide(next, true);
    slides[next].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    clearTimeout(slideScrollTimer);
    slideScrollTimer = setTimeout(() => { slidingToPage = false; syncSlide() }, 1200);
}
$("#slide-prev").onclick = () => goToSlide(activeSlide - 1);
$("#slide-next").onclick = () => goToSlide(activeSlide + 1);
window.addEventListener("scrollend", () => { slidingToPage = false; clearTimeout(slideScrollTimer); syncSlide() });
onscroll = () => { $("#bar").style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + "%"; syncSlide() };
$("#top").onclick = () => scrollTo(0, 0);
showSlide(0);
if (matchMedia("(pointer:fine)").matches) { let t = 0; onmousemove = e => { if (Date.now() - t > 150) { t = Date.now(); burst("💗", 1, e.clientX, e.clientY) } } }
/* gallery */
let shown = [], at = 0; function gallery(c = "All") { shown = PHOTOS.filter(p => c == "All" || p[1] == c); $("#grid").innerHTML = shown.map((p, i) => `<figure tabindex="0" data-i="${i}"><img loading="lazy" src="${img(p[0])}" alt="${p[2]}"><figcaption>${p[2]}</figcaption></figure>`).join("") }
function light(i) { at = (i + shown.length) % shown.length; show(`<img src="${img(shown[at][0])}" alt=""><p>${shown[at][2]}</p><button onclick="light(at-1)">Previous</button><button onclick="light(at+1)">Next</button>`) }
["All", ...new Set(PHOTOS.map(p => p[1]))].forEach(c => { const b = document.createElement("button"); b.textContent = c; b.onclick = () => gallery(c); $("#cats").append(b) }); gallery();
$("#grid").onclick = $("#grid").onkeydown = e => { const f = e.target.closest("figure"); if (f && (!e.key || e.key == "Enter")) light(+f.dataset.i) };
$("#line").innerHTML = STORY.map((s, i) => `<article class="card timeline-card" style="--i:${i}"><img loading="lazy" src="${img(s[3])}" alt="${s[0]} memory"><div><small>${s[1]}</small><h3>${s[0]} <span>♥</span></h3><p>${s[2]}</p></div></article>`).join("");
/* distance + timers */
const R = Math.PI / 180, { me: a, bubu: b } = CONFIG, km = 12742 * Math.asin(Math.sqrt(Math.sin((b.lat - a.lat) * R / 2) ** 2 + Math.cos(a.lat * R) * Math.cos(b.lat * R) * Math.sin((b.lon - a.lon) * R / 2) ** 2));
$("#map").innerHTML = `<svg viewBox="0 0 400 180" fill="#fff" text-anchor="middle"><path class="dash" d="M60 130Q200 0 340 110" fill="none" stroke="#f4cd7a" stroke-width="3"/><text x="60" y="140" font-size="32">👩</text><text x="340" y="120" font-size="32">👨</text><text x="60" y="165">${a.city}</text><text x="340" y="145">${b.city}</text></svg>`;
$("#dist").textContent = `About ${Math.round(km)} km between us, in a straight line.`; $("#wish").textContent = CONFIG.wish;
function count(el, to, done) { const s = Math.max(0, (to - Date.now()) / 1000 | 0); el.innerHTML = s ? [["Days", s / 86400], ["Hours", s / 3600 % 24], ["Minutes", s / 60 % 60], ["Seconds", s % 60]].map(([n, v]) => `<div><b>${v | 0}</b>${n}</div>`).join("") : done }
const ny = new Date(CONFIG.newYear); let rang = 0;
const tick = () => {
    count($("#nyc"), ny, "Happy New Year, Bubu! 🎆");
    if (Date.now() >= ny && !rang) { rang = 1; burst("🎆"); for (let i = 0; i < 6; i++)fire() }
};
tick(); setInterval(tick, 1000);
/* letters, reasons */
for (const [k, v] of Object.entries(LETTERS)) { const e = document.createElement("button"); e.textContent = "💌 Open when " + k; e.onclick = () => { show(`<h3>When ${k}</h3><p>${v}</p>`); burst() }; $("#env").append(e) }
let reasonIndex = load("reasonIndex", 0) % REASONS.length;
function showReason(index) {
    reasonIndex = (index + REASONS.length) % REASONS.length;
    $("#reason").innerHTML = `<small>${String(reasonIndex + 1).padStart(2, "0")} / ${REASONS.length}</small><p>${REASONS[reasonIndex]}</p>`;
    save("reasonIndex", reasonIndex);
}
function changeReason(direction) {
    if (direction == "random") {
        if (REASONS.length < 2) return showReason(reasonIndex);
        let next = reasonIndex;
        while (next == reasonIndex) next = Math.random() * REASONS.length | 0;
        showReason(next);
    } else {
        showReason(reasonIndex + (direction == "previous" ? -1 : 1));
    }
    burst("💗", 10);
}
$$("[data-r]").forEach(button => button.onclick = () => changeReason(button.dataset.r));
showReason(reasonIndex);
/* games */
const G = $("#game"); let gt;
function quiz(name, i = 0, sc = 0) {
    const q = QUIZ[name][i]; if (!q) { const best = Math.max(sc, load(name, 0)); save(name, best); markGameComplete(); G.innerHTML = `<h3>${sc}/${QUIZ[name].length}</h3><p>${sc > 1 ? "You know us by heart. ❤️" : "More cuddles and revision needed! 😘"}</p><p>Best: ${best}</p>`; return }
    G.innerHTML = `<p>${q[0]}</p>`; q[1].forEach((o, j) => { const b = document.createElement("button"); b.textContent = o; b.onclick = () => { j == q[2] && burst("💗", 8); quiz(name, i + 1, sc + (j == q[2])) }; G.append(b) })
}
function catcher() { G.innerHTML = `<p id="cs">Tap the falling hearts! Best: ${load("catch", 0)}</p><div id="arena"></div>`; let s = 0, t = 0; const A = $("#arena"); gt = setInterval(() => { if (++t > 40) { clearInterval(gt); const best = Math.max(s, load("catch", 0)); save("catch", best); markGameComplete(); G.innerHTML = `<h3>You caught ${s} hearts!</h3><p>Best: ${best}</p>`; return } const h = document.createElement("button"); h.textContent = "❤️"; h.style.left = Math.random() * 80 + "%"; h.onpointerdown = h.onpointerenter = () => { h.remove(); $("#cs").textContent = "Caught " + ++s }; A.append(h); h.animate([{ top: "-40px" }, { top: "300px" }], 2200).onfinish = () => h.remove() }, 500) }
function truthOrDare() {
    G.innerHTML = `<p>Pick your adventure, Bubu…</p><button data-td="truth">Truth 💬</button><button data-td="dare">Dare 💌</button><p class="big" id="td-prompt"></p>`;
    $$("[data-td]").forEach(button => button.onclick = () => {
        $("#td-prompt").textContent = pick(button.dataset.td == "truth" ? TRUTHS : DARES);
        burst(button.dataset.td == "truth" ? "💗" : "💌", 8);
        markGameComplete();
    });
}
let deg = 0; function wheel() { G.innerHTML = `<div>▼</div><div id="wheel">🎡</div><button id="spin">Spin</button><p class="big" id="ch"></p>`; $("#spin").onclick = () => { $("#wheel").style.transform = `rotate(${deg += 1440 + Math.random() * 360}deg)`; $("#ch").textContent = "…"; markGameComplete(); setTimeout(() => { const c = $("#ch"); c && (c.textContent = pick(WHEEL)) }, 2000) } }
const found = new Set(load("hearts", [])); const hidden = () => G.innerHTML = found.size < 4 ? `<p>4 hearts (♡) are hiding around this website. Found ${found.size}/4.</p>` : `<h3>You found them all!</h3><p>Surprise: you win one real, long, never-ending hug when we meet. 🎟️</p>`;
const visited = new Set(load("explored", []));
function refreshSurprise() {
    const unlocked = load("last-surprise-unlocked", false) || visited.size >= 5 || found.size >= 4;
    $("#last-surprise").disabled = !unlocked;
    $("#last-surprise").textContent = unlocked ? "💌 One Last Surprise…" : "🔒 One Last Surprise…";
    $("#surprise-progress").textContent = unlocked ? "You found your way through our little world. This one is just for you." : `Explore ${Math.min(visited.size, 5)}/5 little corners of our world, or play a game to unlock it.`;
}
function markGameComplete() { save("last-surprise-unlocked", true); refreshSurprise() }
["story", "far", "reasons", "bucket"].forEach((id, i) => { if (found.has(i)) return; const h = document.createElement("button"); h.className = "hh"; h.textContent = "♡"; h.setAttribute("aria-label", "Find a hidden heart"); h.onclick = () => { found.add(i); save("hearts", [...found]); h.remove(); burst(); show(`<p>Hidden heart found! ${found.size}/4</p>`); if (found.size == 4) { save("last-surprise-unlocked", true); hidden() } refreshSurprise() }; $("#" + id).append(h) });
const exploreObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting || visited.has(entry.target.id)) return;
    visited.add(entry.target.id); save("explored", [...visited]); refreshSurprise();
}));
["gallery", "story", "far", "games", "letters", "reasons", "music", "scratch", "bucket", "capsule", "ny"].forEach(id => exploreObserver.observe($("#" + id)));
refreshSurprise();
[...Object.keys(QUIZ).map(k => [k, () => quiz(k)]), ["Catch hearts", catcher], ["Truth or Dare", truthOrDare], ["Love wheel", wheel], ["Hidden hearts", hidden]].forEach(([n, f]) => { const b = document.createElement("button"); b.textContent = n; b.onclick = () => { clearInterval(gt); f() }; $("#tabs").append(b) }); quiz("Know me?");
/* music */
const au = $("#au"); let si = 0; function track(i, go) { si = (i + CONFIG.songs.length) % CONFIG.songs.length; const s = CONFIG.songs[si]; au.src = s.src; $("#song").textContent = `${s.title}, by ${s.artist}`; go && au.play().catch(() => $("#song").textContent = "Add this song file in assets/music") } au.loop = true; track(CONFIG.backgroundSong); au.volume = .7;
$("#play").onclick = () => au.paused ? au.play().catch(() => $("#song").textContent = "Add this song file in assets/music") : au.pause(); au.onplay = au.onpause = () => { $("#music").classList.toggle("playing", !au.paused); $("#play").textContent = au.paused ? "▶ Play" : "⏸ Pause"; $("#tune").textContent = au.paused ? "🎵 Play music" : "⏸ Pause music" };
$("#prev").onclick = () => track(si - 1, 1); $("#next").onclick = () => track(si + 1, 1); au.onended = () => track(si + 1, 1); au.ontimeupdate = () => $("#seek").value = au.currentTime / au.duration * 100 || 0; $("#seek").oninput = e => au.duration && (au.currentTime = e.target.value / 100 * au.duration); $("#vol").oninput = e => au.volume = e.target.value;
$("#ny-music").onclick = () => {
    if (au.paused) {
        au.play().then(() => { $("#ny-music").textContent = "⏸ Pause our New Year song" })
            .catch(() => { $("#song").textContent = "Choose a track in Our Playlist to start the music." });
    } else {
        au.pause();
        $("#ny-music").textContent = "🎵 Play our New Year song";
    }
};
au.addEventListener("play", () => $("#ny-music").textContent = "⏸ Pause our New Year song");
au.addEventListener("pause", () => $("#ny-music").textContent = "🎵 Play our New Year song");
$("#celebrate").onclick = () => { for (let i = 0; i < 8; i++) setTimeout(fire, i * 220); burst("🎆", 28); burst("❤️", 28) };
const confetti = $(".confetti");
for (let i = 0; i < 42; i++) {
    const piece = document.createElement("i");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--fall", `${5 + Math.random() * 7}s`);
    piece.style.setProperty("--wait", `${-Math.random() * 10}s`);
    piece.style.setProperty("--turn", `${Math.random() * 360}deg`);
    confetti.append(piece);
}
/* scratch */
$$(".scratch-card canvas").forEach(canvas => {
    const context = canvas.getContext("2d", { willReadFrequently: true });
    const card = canvas.closest(".scratch-card");
    const status = card.querySelector(".scratch-status");
    const revealButton = card.querySelector(".scratch-reveal");
    const storageKey = `scratch-${[...$$(".scratch-card canvas")].indexOf(canvas)}`;
    let scratching = false, previousPoint = null;
    const reveal = () => {
        if (canvas.dataset.revealed) return;
        canvas.dataset.revealed = "true";
        canvas.classList.add("revealed");
        revealButton.hidden = true;
        status.textContent = "Surprise revealed! ❤️";
        save(storageKey, true);
        setTimeout(() => canvas.remove(), 450);
    };
    const gold = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gold.addColorStop(0, "#f7df9b");
    gold.addColorStop(.25, "#c89a48");
    gold.addColorStop(.55, "#ffeab2");
    gold.addColorStop(.78, "#b8873b");
    gold.addColorStop(1, "#efd27f");
    context.fillStyle = gold;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = .16;
    context.fillStyle = "#fff7d6";
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 14) {
        context.fillRect(x, 0, 3, canvas.height);
    }
    context.globalAlpha = 1;
    context.fillStyle = "#5b1c35";
    context.font = "700 24px Georgia, serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.shadowColor = "#fff1b8";
    context.shadowBlur = 8;
    context.fillText("Scratch here 💛", canvas.width / 2, canvas.height / 2);
    context.shadowBlur = 0;
    context.globalCompositeOperation = "destination-out";
    const point = e => {
        const q = canvas.getBoundingClientRect();
        return {
            x: (e.clientX - q.left) * canvas.width / q.width,
            y: (e.clientY - q.top) * canvas.height / q.height
        };
    };
    const rub = e => {
        const currentPoint = point(e);
        context.beginPath();
        context.lineCap = "round";
        context.lineJoin = "round";
        context.lineWidth = 44;
        if (previousPoint) {
            context.moveTo(previousPoint.x, previousPoint.y);
            context.lineTo(currentPoint.x, currentPoint.y);
            context.stroke();
        }
        context.beginPath();
        context.arc(currentPoint.x, currentPoint.y, 22, 0, Math.PI * 2);
        context.fill();
        previousPoint = currentPoint;
    };
    const finishScratch = () => {
        if (!scratching || canvas.dataset.revealed) return;
        scratching = false;
        previousPoint = null;
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0, sampled = 0;
        for (let i = 3; i < pixels.length; i += 16) {
            sampled++;
            if (pixels[i] < 32) transparent++;
        }
        const progress = transparent / sampled;
        if (progress >= .38) reveal();
        else status.textContent = `Keep scratching — ${Math.round(progress * 100)}% revealed.`;
    };
    revealButton.onclick = reveal;
    if (load(storageKey, false)) {
        reveal();
    } else {
        canvas.addEventListener("pointerdown", e => {
            e.preventDefault();
            scratching = true;
            previousPoint = null;
            canvas.setPointerCapture(e.pointerId);
            rub(e);
        });
        canvas.addEventListener("pointermove", e => {
            if (!scratching) return;
            e.preventDefault();
            rub(e);
        });
        canvas.addEventListener("pointerup", finishScratch);
        canvas.addEventListener("pointercancel", finishScratch);
    }
});
/* bucket, capsule */
const done = load("bucket", []); BUCKET.forEach(t => { const l = document.createElement("label"); l.innerHTML = `<input type="checkbox" ${done.includes(t) ? "checked" : ""}> <span>${t}</span>`; l.firstChild.onchange = e => { e.target.checked ? done.push(t) : done.splice(done.indexOf(t), 1); save("bucket", done) }; $("#list").append(l) });
$("#cap").innerHTML = `<div class="card capsule-card"><p id="capsule-status"></p><button id="capsule-open">💌 Open our time capsule</button></div>`;
const capsuleDate = new Date(CONFIG.capsuleUnlock), capsuleStatus = $("#capsule-status"), capsuleButton = $("#capsule-open");
function updateCapsule() {
    const locked = Date.now() < capsuleDate.getTime();
    capsuleStatus.textContent = locked ? `Sealed with love until ${capsuleDate.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}.` : "Our future letter is ready to open. ❤️";
    capsuleButton.disabled = locked;
    capsuleButton.textContent = locked ? "🔒 Still sealed" : "💌 Open our time capsule";
}
updateCapsule(); setInterval(updateCapsule, 60000);
capsuleButton.onclick = () => {
    if (Date.now() < capsuleDate.getTime()) return updateCapsule();
    show(`<h3>Dear Future Us,</h3><p>I hope we are reading this side by side. I hope the distance is just an old story, we still laugh at silly things, and we never stopped choosing each other.</p><p>Our dreams: one city, long drives, a little home and thousands of photos.</p><p>Keep choosing each other. All my love, today and always. ❤️</p>`);
};
/* final */
let letterTimer;
$("#open").onclick = () => {
    const l = $("#letter");
    clearInterval(letterTimer);
    l.hidden = false;
    l.style.whiteSpace = "pre-line";
    l.innerHTML = `<h3>My Dearest Bubu ❤️</h3><p id="letter-copy"></p>`;
    const output = $("#letter-copy");
    let i = 0;
    letterTimer = setInterval(() => {
        output.textContent += LETTER[i++];
        if (i >= LETTER.length) clearInterval(letterTimer);
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 22);
};
$("#surprise").onclick = () => { show(`<p class="big">${pick(["I saved you a seat in every plan I make.", "Check your heart. I'm still in there.", "You owe me a date. No excuses."])}</p>`); burst("🎁") };
$("#compl").onclick = () => show(`<p class="big">${pick(LOVE)}</p>`); $("#secret").onclick = () => show(`<p class="big">Secret: I fall for you a little more every single day. 🤫</p>`);
let typewriter;
$("#last-surprise").onclick = () => {
    if ($("#last-surprise").disabled) return;
    clearInterval(typewriter);
    const ending = "No matter how many miles separate us, my heart will always choose you. I choose you today, tomorrow and in every lifetime. ❤️";
    $("#box").classList.add("last-surprise-open");
    show(`<p class="big">One Last Thing, Bubu… ❤️</p><p class="typewriter-letter" id="typewriter-letter"></p>`);
    const output = $("#typewriter-letter");
    let index = 0;
    typewriter = setInterval(() => {
        output.textContent += ending[index++];
        if (index >= ending.length) clearInterval(typewriter);
    }, 42);
    for (let i = 0; i < 8; i++) setTimeout(fire, i * 300);
    burst("❤️", 48);
};
$("#box").addEventListener("close", () => $("#box").classList.remove("last-surprise-open"));

/* 16 July movie: [seconds, caption] per step */
const MOVIE = [[0, "A pink and golden evening…"], [3, "16 JULY 2025 ❤️"], [6, "OUR FIRST DATE"], [9, ""], [11.5, ""], [14, ""], [16, "The day you said those three magical words..."], [19.5, "“I LOVE YOU”"], [23, "“I LOVE YOU” 🤝"], [26, ""], [28, ""], [46, "That day, three little words became one of my favourite memories forever.<br>16.07.2025 — OUR FOREVER MEMORY ❤️"]];
const sc16 = $("#scene"); let T = [];
const petals = sc16.querySelector(".petals");
for (let i = 0; i < 24; i++) {
    const petal = document.createElement("i");
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--dur", `${7 + Math.random() * 7}s`);
    petal.style.setProperty("--delay", `${-Math.random() * 12}s`);
    petals.append(petal);
}
function movie() {
    T.forEach(clearTimeout); T = []; sc16.className = ""; $("#msg").hidden = true; $("#run").textContent = "↻ Replay memory";
    MOVIE.forEach(([t, c], i) => T.push(setTimeout(() => {
        if (i) sc16.classList.add("s" + i); $("#cap16").innerHTML = c ? `<span>${c}</span>` : "";
        const q = sc16.getBoundingClientRect(), x = q.left + q.width / 2; if (i > 6 && i < 10) burst(["💖", "✨", "🌹"][i - 7], 30, x, q.top + 220); if (i == 11) $("#msg").hidden = false
    }, t * 1000)))
}
setInterval(() => { const q = sc16.getBoundingClientRect(); if (q.height && q.bottom > 0 && q.top < innerHeight) burst("🌸", 1, q.left + Math.random() * q.width, q.top + 200) }, 900);
$("#run").onclick = () => { movie(); sc16.scrollIntoView({ block: "center" }) };
$("#replay-story").onclick = () => {
    $("#date").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(movie, 700);
};
$("#tune").onclick = () => {
    if (si != CONFIG.backgroundSong) track(CONFIG.backgroundSong);
    if (au.paused) au.play().catch(() => $("#song").textContent = "Add this song file in assets/music");
    else au.pause();
};

/* 3D characters for the 16 July movie (falls back to 2D if 3D is unavailable) */
(() => {
    let R3; try { R3 = new THREE.WebGLRenderer({ alpha: true, antialias: true }) } catch { return }
    const c = R3.domElement; c.id = "c3"; sc16.append(c); sc16.parentNode.classList.add("d3");
    const S3 = new THREE.Scene, cam = new THREE.PerspectiveCamera(40, 1, .1, 50);
    S3.add(new THREE.HemisphereLight(0xffe3d0, 0x40204a, .9)); const L = new THREE.DirectionalLight(0xffc088, .7); L.position.set(2, 4, 5); S3.add(L);
    const M = col => new THREE.MeshStandardMaterial({ color: col, roughness: .6 });
    const add = (p, geo, col, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, M(col)); m.position.set(x, y, z); p.add(m); return m };
    const ball = r => new THREE.SphereGeometry(r, 24, 18), tube = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 20);
    const limb = (p, x, y, len, r, col, tip) => { const g = new THREE.Group; g.position.set(x, y, 0); add(g, tube(r, r, len), col, 0, -len / 2); add(g, ball(r * 1.25), tip, 0, -len); p.add(g); return g };
    function human(girl) {
        const g = new THREE.Group, skin = girl ? 0xe8ad86 : 0xb97856, hair = 0x1d1215, top = girl ? 0xd6336c : 0xf3ead2;
        const legs = [-.17, .17].map(x => limb(g, x, .95, .9, .11, girl ? skin : 0x2b3550, 0x222222));
        add(g, girl ? tube(.22, .62, 1.15) : tube(.37, .3, .95), top, 0, girl ? 1.2 : 1.4);
        const arms = [-1, 1].map(s => { const a = limb(g, s * (girl ? .3 : .42), 1.75, .75, .08, girl ? skin : top, skin); a.rotation.z = s * .2; return a });
        const h = new THREE.Group; h.position.y = 2.3; g.add(h); add(h, ball(.45), skin);
        add(h, new THREE.SphereGeometry(.49, 24, 18, 0, 6.29, 0, 1.15), hair, 0, .02, -.03).rotation.x = -.25;
        if (girl) { add(h, ball(.45), hair, 0, -.1, -.16).scale.set(1.12, 1.35, .8);[-.16, .16].forEach(x => add(h, new THREE.TorusGeometry(.11, .013, 8, 24), 0xd4a857, x, .02, .46)) }
        else { add(h, new THREE.SphereGeometry(.46, 24, 12, .35, 2.45, 2.05, .8), hair); add(h, tube(.035, .035, .26), hair, 0, -.13, .44).rotation.z = 1.57 }
        [-.16, .16].forEach(x => add(h, ball(.055), 0x1a0d0d, x, .02, .42)); add(h, ball(.025), 0xe4572e, 0, .2, .41);
        const blush = [-.27, .27].map(x => { const b = add(h, ball(.075), 0xff5c7a, x, -.11, .35); b.scale.z = .3; return b });
        add(h, new THREE.TorusGeometry(.09, .018, 8, 20, 3.14), 0x8c2f43, 0, -.21, .41).rotation.z = 3.14;
        S3.add(g); return { g, h, legs, arms, blush }
    }
    window.human3 = human;
    const G = human(true), B = human(false); G.g.position.x = -5; B.g.position.x = 5;
    const bq = new THREE.Group; S3.add(bq); add(bq, new THREE.ConeGeometry(.2, .5, 16), 0xf4cd7a).rotation.x = 3.14;
    for (let i = 0; i < 9; i++)add(bq, ball(.11), i % 3 ? 0xc1121f : 0xff6f91, Math.cos(i * .7) * (i ? .17 : 0), .3 + (i % 2) * .08, Math.sin(i * .7) * .15);
    const s = new THREE.Shape; s.moveTo(0, -.5); s.bezierCurveTo(-1, .1, -.45, .8, 0, .3); s.bezierCurveTo(.45, .8, 1, .1, 0, -.5);
    const heart = add(S3, new THREE.ExtrudeGeometry(s, { depth: .15, bevelSize: .07, bevelThickness: .07 }), 0xff3d7f, 0, 3.5, 0); heart.material.emissive.set(0x99103f);
    const to = (o, k, v, f = .04) => o[k] += (v - o[k]) * f;
    let memoryVisible = true;
    new IntersectionObserver(entries => memoryVisible = entries[0].isIntersecting).observe(sc16);
    (function loop(t) {
        requestAnimationFrame(loop); const w = sc16.clientWidth, h = sc16.clientHeight; if (!w) return;
        if (!memoryVisible) return;
        if (c.width != w || c.height != h) { R3.setSize(w, h, false); cam.aspect = w / h; cam.position.set(0, 2, w / h < 1 ? 8.6 : 7.5); cam.lookAt(0, 1.8, 0); cam.updateProjectionMatrix() }
        const has = n => sc16.classList.contains("s" + n), hug = has(8), sit = has(11);
        const gx = has(1) ? (hug ? -.32 : -.85) : -5, bx = has(1) ? (hug ? .32 : has(5) ? .65 : has(2) ? .95 : 1.7) : 5;
        to(G.g.position, "x", gx, .025); to(B.g.position, "x", bx, .025);
        [[G, gx, 1], [B, bx, -1]].forEach(([p, x, d]) => {
            const walk = Math.abs(p.g.position.x - x) > .08;
            to(p.g.rotation, "y", sit ? 0 : d * (has(4) ? .65 : .3)); to(p.g.position, "y", sit ? -.55 : 0); to(p.h.rotation, "z", has(4) && !sit ? -d * .12 : 0); to(p.h.rotation, "x", sit ? -.3 : 0);
            p.legs.forEach((l, i) => to(l.rotation, "x", walk ? Math.sin(t / 130 + i * 3.14) * .6 : sit ? -1.5 : 0, .2));
            p.arms.forEach((a, i) => { const inner = (i == 1) == (d == 1); to(a.rotation, "x", hug ? -1.3 : 0); to(a.rotation, "z", hug ? (i ? -.5 : .5) : inner && (has(9) || sit) ? (i ? .7 : -.7) : (i ? .2 : -.2)) });
            p.blush.forEach(b => b.visible = has(5))
        });
        bq.visible = has(2) && !hug; to(bq.position, "x", has(3) ? G.g.position.x + .35 : B.g.position.x - .55, .05); bq.position.y = 1.35; bq.position.z = .55;
        const k = has(6) ? 1 + Math.sin(t / 250) * .08 : .001; heart.scale.setScalar(k); heart.rotation.y = Math.sin(t / 700) * .5;
        R3.render(S3, cam)
    })(0)
})();

/* 3D New Year world */
const NAMES = "Bubu ♥ Me";
(() => {
    const box = $("#w3"); if (!window.human3) { box.parentNode.hidden = true; return }
    const R = new THREE.WebGLRenderer({ alpha: true, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; box.append(R.domElement);
    const S = new THREE.Scene, C = new THREE.PerspectiveCamera(55, 1, .1, 200);
    S.add(new THREE.HemisphereLight(0x8fa0ff, 0x3a2a30, .7)); const sun = new THREE.DirectionalLight(0xffd2a0, .8); sun.position.set(5, 12, 10); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); S.add(sun);
    const mat = (c, e = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, emissive: e });
    const add = (geo, c, x, y, z, p = S, e) => { const m = new THREE.Mesh(geo, mat(c, e)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m };
    const bx = (a, b, c) => new THREE.BoxGeometry(a, b, c), cy = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n), sp = r => new THREE.SphereGeometry(r, 16, 12);
    const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return new THREE.CanvasTexture(c) };
    const glowTex = canvas(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "#fff"); r.addColorStop(.3, "#ffd89088"); r.addColorStop(1, "#0000"); g.fillStyle = r; g.fillRect(0, 0, 64, 64) });
    const glow = (x, y, z, s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(x, y, z); m.scale.setScalar(s); S.add(m) };
    add(cy(14, 14, .4, 64), 0x2f6b4a, 0, -.2, 0); add(cy(6, 6, .1, 64), 0xd9c7a8, 0, .02, 1);
    add(bx(2.6, .6, 2.6), 0x1f5c58, 0, .3, -2); add(bx(2, 4, 2), 0xf2ead8, 0, 2.6, -2); add(bx(2.4, 2, 2.4), 0xf2ead8, 0, 5.4, -2); add(new THREE.ConeGeometry(2, 1.6, 4), 0x1f6f68, 0, 7.2, -2).rotation.y = Math.PI / 4; add(bx(.8, 1.5, .1), 0x6b3a24, 0, 1.3, -.95);
    const face = canvas(256, 256, () => { }), g2 = face.image.getContext("2d");
    const clock = () => {
        const d = new Date; g2.fillStyle = "#fff8e8"; g2.fillRect(0, 0, 256, 256); g2.fillStyle = "#333"; g2.font = "24px serif"; g2.textAlign = "center"; g2.textBaseline = "middle"; for (let i = 1; i < 13; i++)g2.fillText(i, 128 + 100 * Math.sin(i / 6 * Math.PI), 128 - 100 * Math.cos(i / 6 * Math.PI));
        [[(d.getHours() % 12 + d.getMinutes() / 60) / 12, 55, 9], [d.getMinutes() / 60, 85, 5]].forEach(([f, l, w]) => { g2.lineWidth = w; g2.beginPath(); g2.moveTo(128, 128); g2.lineTo(128 + l * Math.sin(f * 6.283), 128 - l * Math.cos(f * 6.283)); g2.stroke() }); face.needsUpdate = true
    }; clock(); setInterval(clock, 15000);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(.9, 40), new THREE.MeshBasicMaterial({ map: face })); dial.position.set(0, 5.4, -.78); S.add(dial);
    for (let i = 0; i < 23; i++) { const x = -7 + i * .64, y = 3.6 + Math.pow(x / 7, 2) * 2; add(sp(.09), 0xfff2c0, x, y, .5, S, 0xffc860); glow(x, y, .5, .7) }
    [[-6, -3], [6, -3], [-7.5, 2], [7.5, 2], [-4, -7], [4, -7]].forEach(([x, z]) => { add(cy(.12, .22, 3.6, 8), 0x7a5133, x, 1.8, z); for (let i = 0; i < 7; i++) { const l = add(new THREE.ConeGeometry(.3, 2, 4), 0x2e8b57, x + Math.cos(i * .9) * .8, 3.6, z + Math.sin(i * .9) * .8); l.rotation.set(Math.sin(i * .9) * 1.35, 0, -Math.cos(i * .9) * 1.35) } });
    const name = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, map: canvas(1024, 192, g => { g.font = "bold 120px 'Dancing Script',cursive"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff6fa5"; g.shadowBlur = 30; g.fillStyle = "#fff6d8"; g.fillText(NAMES, 512, 96) }) })); name.position.set(0, 11.6, 0); name.scale.set(8, 1.5, 1); S.add(name);
    const pts = (n, size, col) => { const g = new THREE.BufferGeometry, a = new Float32Array(n * 3); g.setAttribute("position", new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ size, color: col, map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); p.frustumCulled = false; S.add(p); return { p, a, g } };
    const stars = pts(500, .5, 0xffffff); for (let i = 0; i < 500; i++)stars.a.set([Math.random() * 80 - 40, Math.random() * 35, -20 - Math.random() * 20], i * 3);
    add(sp(.8), 0xfff6d0, -7, 13, -12, S, 0xbbaa77); glow(-7, 13, -12, 5);
    const works = [0xff6fa5, 0xffd36b, 0x8fd8ff].map(col => ({ ...pts(150, .45, col), v: [], life: 0 }));
    const boom = w => { w.life = 80; const x = Math.random() * 12 - 6, y = 8 + Math.random() * 5; w.v = []; for (let i = 0; i < 150; i++) { const t = Math.random() * 6.283, u = Math.random() * 2 - 1, q = Math.sqrt(1 - u * u), s = .05 + Math.random() * .04; w.v.push([q * Math.cos(t) * s, u * s, q * Math.sin(t) * s]); w.a.set([x, y, -3], i * 3) } };
    const G = human3(true), B = human3(false);[G, B].forEach(p => { S.add(p.g); p.g.scale.setScalar(1.1); p.g.traverse(m => m.isMesh && (m.castShadow = true)) });
    add(new THREE.SphereGeometry(.53, 24, 12, 0, 6.29, 0, 1.1), 0xe0518a, 0, .08, -.03, G.h).rotation.x = -.2; add(sp(.17), 0xe0518a, 0, .65, -.12, G.h);
    [[G, 0xc2185b], [B, 0xd9c3a0]].forEach(([p, c]) => add(new THREE.TorusGeometry(.2, .09, 10, 24), c, 0, 1.88, 0, p.g).rotation.x = 1.57);
    let mode = "idle", until = 0, ang = 0, drag = null, vis = false;
    $$("[data-w]").forEach(b => b.onclick = () => { if (b.dataset.w == "fire") return works.forEach(boom); mode = b.dataset.w; until = Date.now() + (mode == "walk" ? 8000 : 4000) });
    box.onpointerdown = e => drag = e.clientX; addEventListener("pointerup", () => drag = null); box.onpointermove = e => { if (drag !== null) { ang = Math.max(-.7, Math.min(.7, ang - (e.clientX - drag) * .005)); drag = e.clientX } };
    new IntersectionObserver(e => vis = e[0].isIntersecting).observe(box);
    (function loop(t) {
        requestAnimationFrame(loop); if (!vis) return; const w = box.clientWidth, h = box.clientHeight, c = R.domElement;
        if (c.width != Math.floor(w * R.getPixelRatio()) || c.height != Math.floor(h * R.getPixelRatio())) { R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix() }
        const d = C.aspect < 1 ? 18 : 14; C.position.set(Math.sin(ang) * d, 4.5, Math.cos(ang) * d); C.lookAt(0, 5.2, 0);
        if (Date.now() > until) mode = "idle"; const walk = mode == "walk", hug = mode == "hug";
        [[G, -1], [B, 1]].forEach(([p, s]) => {
            p.g.position.x += (s * (hug ? .33 : .62) - p.g.position.x) * .08; p.g.position.z = 4.5 + (walk ? Math.sin(t / 1300) * 1.5 : 0); p.g.rotation.y = hug ? -s * 1.3 : walk ? (Math.cos(t / 1300) > 0 ? 0 : 3.14) : Math.sin(t / 2500) * .25 - s * .2;
            p.legs.forEach((l, i) => l.rotation.x = walk ? Math.sin(t / 160 + i * 3.14) * .6 : 0); p.arms.forEach((a, i) => { a.rotation.x = hug ? -1.4 : 0; a.rotation.z = hug ? (i ? -.5 : .5) : (i == (s < 0 ? 1 : 0) ? (i ? .7 : -.7) : (i ? .2 : -.2)) }); p.blush.forEach(b => b.visible = hug)
        });
        if (Math.random() < .012) { const f = works.find(f => f.life <= 0); f && boom(f) }
        works.forEach(f => { f.p.visible = f.life > 0; if (f.life-- <= 0) return; f.v.forEach((v, i) => { v[1] -= .0008; for (let k = 0; k < 3; k++)f.a[i * 3 + k] += v[k] }); f.p.material.opacity = Math.min(1, f.life / 40); f.g.attributes.position.needsUpdate = true });
        R.render(S, C)
    })(0)
})();
