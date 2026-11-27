/* ============================================================================
   GONTRAND CHAT-RLATAN — interface
   Ce fichier ne rend pas le chatbot plus utile. Il le rend juste plus vivant.
   ========================================================================== */
(function () {
  "use strict";

  const G = window.Gontrand;
  if (!G) { console.error("brain.js n'a pas chargé."); return; }

  /* ------------------------------------------------------------- éléments */
  const chat = document.getElementById("chat");
  const form = document.getElementById("composer");
  const input = document.getElementById("input");
  const sendBtn = form.querySelector(".send");
  const chipsBox = document.getElementById("chips");
  const btnSound = document.getElementById("btn-sound");
  const btnReset = document.getElementById("btn-reset");

  const elEsquives = document.getElementById("stat-esquives");
  const elDigressions = document.getElementById("stat-digressions");
  const elCitations = document.getElementById("stat-citations");
  const elPertinence = document.getElementById("stat-pertinence");
  const elBar = document.getElementById("pertinence-bar");

  /* --------------------------------------------------------------- état */
  const state = {
    esquives: 0,
    digressions: 0,
    citations: 0,
    pertinence: 100,
    tagCounts: {},
    busy: false,
    sound: true,
    exchanges: 0,
    idleTimer: null,
    idleShown: 0
  };

  const AVATAR_MINI =
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="31" fill="#2b2439"/>' +
    '<path d="M20 27 L17 12 L31 21 Z" fill="#e4d5bd"/>' +
    '<path d="M44 27 L47 12 L33 21 Z" fill="#e4d5bd"/>' +
    '<ellipse cx="32" cy="35" rx="17" ry="16" fill="#e4d5bd"/>' +
    '<path d="M15 24 Q32 12 49 24" fill="none" stroke="#5a2f3c" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="26" cy="33" r="2.6" fill="#251d31"/>' +
    '<circle cx="38" cy="33" r="2.6" fill="#251d31"/>' +
    '<circle cx="38" cy="33" r="6" fill="none" stroke="#d9b168" stroke-width="1.6"/>' +
    '<path d="M29 41 q3 2 6 0" fill="none" stroke="#8a7256" stroke-width="2" stroke-linecap="round"/>' +
    "</svg>";

  const CHIPS = [
    { label: "Quelle heure est-il ?", text: "Quelle heure est-il ?" },
    { label: "Combien font 2 + 2 ?", text: "Combien font 2 + 2 ?" },
    { label: "Qui es-tu ?", text: "Qui es-tu ?" },
    { label: "Comment fonctionne Internet ?", text: "Comment fonctionne Internet ?" },
    { label: "Donne-moi un conseil de vie", text: "Donne-moi un conseil de vie" },
    { label: "Tu sers à quoi ?", text: "Tu sers à quoi ?" },
    { label: "Parle-moi du fromage", text: "Parle-moi du fromage" }
  ];

  const IDLE_LINES = [
    { tag: "digression", text: "*Il bâille.*\n\nVous êtes toujours là ? Prenez votre temps. Moi, je pense. C'est mon métier, et personne ne me paie." },
    { tag: "digression", text: "*Il se lève, va vers la fenêtre, revient, se rassoit.*\n\nJ'ai eu une pensée. Elle est partie. C'est mieux ainsi : elle n'était pas prête." },
    { tag: "esquive", text: "*Il vous observe en silence, avec l'air de connaître votre secret.*\n\nNe dites rien. Je sais tout. Je ne sais rien, mais je le sais avec autorité." }
  ];

  const LABELS = {
    "esquive": "esquive",
    "digression": "digression",
    "citation douteuse": "citation douteuse",
    "question oubliée": "question oubliée",
    "auto-promotion": "auto-promotion",
    "silence": "silence"
  };

  /* ------------------------------------------------------------- bruitages */
  let actx = null;
  function blip(freq, dur, type, gain) {
    if (!state.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      actx = actx || new Ctx();
      if (actx.state === "suspended") actx.resume();
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type || "sine";
      o.frequency.value = freq;
      const t = actx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.05, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    } catch (e) { /* le silence est aussi une réponse */ }
  }

  /* ------------------------------------------------------------- rendu HTML */

  function format(text) {
    const esc = String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    return esc.split(/\n{2,}/).map(function (para) {
      if (!para.trim()) return "";
      const inline = para
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
        .replace(/\n/g, "<br>");
      const trimmed = inline.trim();
      return /^<em>/.test(trimmed) ? '<p class="didascalie">' + inline + "</p>" : "<p>" + inline + "</p>";
    }).join("");
  }

  function scrollDown() {
    chat.scrollTop = chat.scrollHeight;
  }

  function tagLabel(tag) {
    if (!tag || tag === "silence") return "";
    const base = LABELS[tag] || tag;
    state.tagCounts[tag] = (state.tagCounts[tag] || 0) + 1;
    return base + " n°" + state.tagCounts[tag];
  }

  function addMessage(role, text, tag) {
    const wrap = document.createElement("div");
    wrap.className = "msg msg--" + role;

    if (role === "bot") {
      const av = document.createElement("div");
      av.className = "msg__avatar";
      av.innerHTML = AVATAR_MINI;
      wrap.appendChild(av);
    }

    const body = document.createElement("div");
    body.className = "msg__body";

    if (role === "bot" && tag && LABELS[tag]) {
      const t = document.createElement("p");
      t.className = "tag";
      t.textContent = tagLabel(tag);
      body.appendChild(t);
    }

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = format(text);
    body.appendChild(bubble);

    wrap.appendChild(body);
    chat.appendChild(wrap);
    scrollDown();
    return wrap;
  }

  function showTyping() {
    const wrap = document.createElement("div");
    wrap.className = "msg msg--bot";
    wrap.id = "typing-msg";

    const av = document.createElement("div");
    av.className = "msg__avatar";
    av.innerHTML = AVATAR_MINI;

    const body = document.createElement("div");
    body.className = "msg__body";

    const label = document.createElement("p");
    label.className = "typing__label";
    label.textContent = pickLabel();

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';

    body.appendChild(label);
    body.appendChild(bubble);
    wrap.appendChild(av);
    wrap.appendChild(body);
    chat.appendChild(wrap);
    scrollDown();
  }

  function hideTyping() {
    const t = document.getElementById("typing-msg");
    if (t) t.remove();
  }

  const THINKING = [
    "Gontrand réfléchit profondément",
    "Gontrand cherche une idée de côté",
    "Gontrand consulte son monocle",
    "Gontrand oublie la question",
    "Gontrand prépare une phrase"
  ];
  function pickLabel() { return THINKING[Math.floor(Math.random() * THINKING.length)] + "…"; }

  /* ----------------------------------------------------------------- stats */

  const PERTINENCE_WORDS = function (p) {
    if (p > 85) return "100 %";
    return Math.max(0, Math.round(p)) + " %";
  };

  function bumpStats(tag) {
    if (tag === "esquive" || tag === "question oubliée") state.esquives++;
    else if (tag === "digression") state.digressions++;
    else if (tag === "citation douteuse") state.citations++;

    state.pertinence = Math.max(2, state.pertinence - (3 + Math.random() * 5));

    elEsquives.textContent = state.esquives;
    elDigressions.textContent = state.digressions;
    elCitations.textContent = state.citations;
    elPertinence.textContent = PERTINENCE_WORDS(state.pertinence);
    elBar.style.width = Math.round(state.pertinence) + "%";
  }

  /* ------------------------------------------------------------ interaction */

  function resetIdle() {
    clearTimeout(state.idleTimer);
    if (state.idleShown >= IDLE_LINES.length) return;
    state.idleTimer = setTimeout(function () {
      if (state.busy) return;
      const line = IDLE_LINES[state.idleShown++];
      addMessage("bot", line.text, line.tag);
      blip(440, 0.12, "sine", 0.03);
      resetIdle();
    }, 26000);
  }

  function send(text) {
    const clean = String(text || "").trim();
    if (!clean || state.busy) return;

    clearTimeout(state.idleTimer);
    addMessage("user", clean, null);
    input.value = "";
    blip(540, 0.07, "triangle", 0.04);

    state.busy = true;
    sendBtn.disabled = true;
    state.exchanges++;

    const thinkTime = Math.min(2400, 520 + clean.length * 14);
    setTimeout(showTyping, 220);

    setTimeout(function () {
      hideTyping();
      const res = G.reply(clean);
      addMessage("bot", res.text, res.tag);
      bumpStats(res.tag);
      blip(res.tag === "citation douteuse" ? 720 : 660, 0.14, "sine", 0.045);
      state.busy = false;
      sendBtn.disabled = false;
      input.focus({ preventScroll: true });
      resetIdle();
    }, thinkTime + 220);
  }

  /* ------------------------------------------------------------------ chips */

  function renderChips() {
    chipsBox.innerHTML = "";
    const shuffled = CHIPS.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 4);
    shuffled.forEach(function (c) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = c.label;
      b.addEventListener("click", function () { send(c.text); });
      chipsBox.appendChild(b);
    });
  }

  /* ------------------------------------------------------------- démarrage */

  function greet() {
    addMessage("bot",
      "Bonjour. Je suis **Gontrand**, philosophe du dimanche et chat de mon état.\n\n" +
      "Posez-moi une question. Je vous promets solennellement de ne pas y répondre.",
      "auto-promotion");

    setTimeout(function () {
      addMessage("bot",
        "*Il désigne une chaise qui n'existe pas.*\n\n" +
        "Asseyez-vous. Nous allons parler de vous — enfin, surtout de moi, mais l'idée est là.",
        "digression");
      scrollDown();
    }, 900);
  }

  function reset() {
    chat.innerHTML = "";
    state.esquives = 0;
    state.digressions = 0;
    state.citations = 0;
    state.pertinence = 100;
    state.tagCounts = {};
    state.busy = false;
    state.exchanges = 0;
    state.idleShown = 0;
    sendBtn.disabled = false;
    elEsquives.textContent = "0";
    elDigressions.textContent = "0";
    elCitations.textContent = "0";
    elPertinence.textContent = "100 %";
    elBar.style.width = "100%";
    renderChips();
    greet();
    resetIdle();
    input.focus({ preventScroll: true });
  }

  /* --------------------------------------------------------------- écouteurs */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    send(input.value);
  });

  btnSound.addEventListener("click", function () {
    state.sound = !state.sound;
    btnSound.setAttribute("aria-pressed", String(state.sound));
    btnSound.title = state.sound ? "Couper les bruitages" : "Activer les bruitages";
    if (state.sound) blip(700, 0.1, "sine", 0.04);
  });

  btnReset.addEventListener("click", function () {
    blip(300, 0.16, "triangle", 0.05);
    reset();
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { input.value = ""; input.blur(); }
  });

  // premier son autorisé après interaction (politique navigateur)
  window.addEventListener("pointerdown", function once() {
    window.removeEventListener("pointerdown", once);
    blip(600, 0.05, "sine", 0.02);
  });

  renderChips();
  greet();
  resetIdle();
  input.focus({ preventScroll: true });

  /* --------------------------------------------------------- mode démo */
  // index.html#demo : petite démonstration automatique (pratique pour un pitch).
  window.GontrandUI = { send: send, reset: reset, greet: greet };

  if (location.hash === "#demo") {
    const scenario = [
      "Quelle heure est-il ?",
      "Combien font 2 + 2 ?",
      "Tu sers à quoi ?"
    ];
    let i = 0;
    setTimeout(function next() {
      if (i >= scenario.length) return;
      send(scenario[i++]);
      setTimeout(next, 3400);
    }, 2400);
  }
})();
