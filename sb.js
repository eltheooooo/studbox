// Studbox · comptes, sauvegarde en ligne et numéros partagés (Supabase)
// Ordre : connexion → on récupère la sauvegarde du compte → on lance le jeu (app.js).
(() => {
"use strict";
const C = window.SB_CONFIG || {};
const MOCK = /[?&]mock\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- langue (choisie avant la connexion, reprise par le jeu) ----------
const TX = {
  fr: { login: "Connexion", signup: "Créer un compte", name: "Pseudo", nameHint: "3 à 20 lettres ou chiffres", mail: "E-mail", pass: "Mot de passe",
    go_in: "Jouer", go_up: "Créer mon compte", go_forgot: "Envoyer le lien", go_reset: "Changer le mot de passe", forgot: "Mot de passe oublié ?", back: "Retour à la connexion",
    e_login: "E-mail ou mot de passe incorrect.", e_confirm: "Confirme d'abord ton e-mail : clique sur le lien reçu (regarde aussi les spams).",
    e_exists: "Un compte existe déjà avec cet e-mail.", e_pass: "Le mot de passe doit faire au moins 6 caractères.", e_rate: "Trop d'essais d'affilée. Attends une minute et réessaie.",
    e_mail: "Cette adresse e-mail n'est pas valide.", e_net: "Pas de connexion au serveur. Vérifie ton internet.", e_other: "Ça n'a pas marché : ",
    e_needMail: "Entre ton adresse e-mail.", e_name: "Pseudo : 3 à 20 caractères, lettres, chiffres, - ou _.", e_taken: "Ce pseudo est déjà pris.", e_expired: "Ce lien a expiré. Redemande-en un.",
    m_upT: "Plus qu'une étape !", m_up: "On t'a envoyé un e-mail à {m}. Clique sur le lien dedans pour activer ton compte, puis reviens ici.", m_spam: "Rien reçu ? Regarde dans les spams.",
    m_fgT: "E-mail envoyé", m_fg: "Si un compte existe pour {m}, tu vas recevoir un lien pour choisir un nouveau mot de passe.",
    m_offT: "Studbox arrive bientôt", m_off: "Le serveur n'est pas encore branché.", loading: "Chargement…", dlg: "Connexion",
    consent: "J'ai 15 ans ou plus (ou l'accord d'un parent) et j'accepte les <a href=\"legal.html#conditions\" target=\"_blank\">conditions d'utilisation</a> et la <a href=\"legal.html#confidentialite\" target=\"_blank\">politique de confidentialité</a>.",
    e_consent: "Coche la case pour créer ton compte.", l_mentions: "Mentions légales", l_privacy: "Confidentialité", l_terms: "Conditions" },
  en: { login: "Sign in", signup: "Create account", name: "Username", nameHint: "3 to 20 letters or numbers", mail: "Email", pass: "Password",
    go_in: "Play", go_up: "Create my account", go_forgot: "Send the link", go_reset: "Change password", forgot: "Forgot your password?", back: "Back to sign in",
    e_login: "Wrong email or password.", e_confirm: "Confirm your email first: click the link we sent you (check your spam too).",
    e_exists: "An account already exists with this email.", e_pass: "Your password needs at least 6 characters.", e_rate: "Too many tries in a row. Wait a minute and try again.",
    e_mail: "This email address isn't valid.", e_net: "Can't reach the server. Check your internet.", e_other: "That didn't work: ",
    e_needMail: "Enter your email address.", e_name: "Username: 3 to 20 characters, letters, numbers, - or _.", e_taken: "This username is taken.", e_expired: "This link has expired. Ask for a new one.",
    m_upT: "One more step!", m_up: "We sent an email to {m}. Click the link inside to activate your account, then come back here.", m_spam: "Nothing there? Check your spam folder.",
    m_fgT: "Email sent", m_fg: "If an account exists for {m}, you'll get a link to choose a new password.",
    m_offT: "Studbox is coming soon", m_off: "The server isn't connected yet.", loading: "Loading…", dlg: "Sign in",
    consent: "I am 15 or older (or have a parent's agreement) and I accept the <a href=\"legal.html#conditions\" target=\"_blank\">terms of use</a> and the <a href=\"legal.html#confidentialite\" target=\"_blank\">privacy policy</a>.",
    e_consent: "Tick the box to create your account.", l_mentions: "Legal notice", l_privacy: "Privacy", l_terms: "Terms" }
};
let lang = "fr";
try { lang = localStorage.getItem("studbox-lang") || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en"); } catch (e) {}
if (!TX[lang]) lang = "fr";
const tx = (k, m) => TX[lang][k].replace("{m}", m === undefined ? "" : `<b>${esc(m)}</b>`);

// ---------- écran de connexion ----------
const ui = document.createElement("div");
ui.className = "sba"; ui.id = "sba"; ui.setAttribute("role", "dialog"); ui.setAttribute("aria-modal", "true");
ui.innerHTML = `<div class="lang sblang" role="group" aria-label="Langue / Language"><button data-l="fr" aria-label="Français" title="Français"><img src="flag_fr.svg" alt=""></button><button data-l="en" aria-label="English" title="English"><img src="flag_en.svg" alt=""></button></div>
<div class="sbc">
  <img class="sbbox" src="boitebain.webp" alt="">
  <div class="sblogo">Studbox</div>
  <div class="sbtabs" role="tablist"><button data-m="in" role="tab" data-s="login"></button><button data-m="up" role="tab" data-s="signup"></button></div>
  <form id="sbf" novalidate>
    <label class="sbu"><span data-s="name"></span><input id="sbname" autocomplete="username" maxlength="20" spellcheck="false"></label>
    <label class="sbe"><span data-s="mail"></span><input id="sbmail" type="email" autocomplete="email" inputmode="email" spellcheck="false"></label>
    <label class="sbp"><span data-s="pass"></span><input id="sbpass" type="password" autocomplete="current-password" minlength="6"></label>
    <label class="sbok"><input type="checkbox" id="sbok"><span data-h="consent"></span></label>
    <p class="sberr" id="sberr" aria-live="polite"></p>
    <button class="bk yl" id="sbgo" type="submit"></button>
    <button class="sblink" id="sbforgot" type="button"></button>
  </form>
  <div class="sbmsg" id="sbmsg" hidden></div>
  <nav class="sblegal"><a href="legal.html#mentions" target="_blank" data-s="l_mentions"></a><a href="legal.html#confidentialite" target="_blank" data-s="l_privacy"></a><a href="legal.html#conditions" target="_blank" data-s="l_terms"></a></nav>
</div>`;
document.body.appendChild(ui);
document.documentElement.classList.add("sb-locked");

let mode = "in", lastMsg = null, started = false;
function paint() {
  document.documentElement.lang = lang; ui.setAttribute("aria-label", TX[lang].dlg);
  ui.querySelectorAll("[data-s]").forEach(e => e.textContent = TX[lang][e.dataset.s]);
  ui.querySelectorAll("[data-h]").forEach(e => e.innerHTML = TX[lang][e.dataset.h]);   // fixed text with links, no user input
  $("sbname").placeholder = TX[lang].nameHint;
  ui.querySelectorAll(".sblang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  ui.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-selected", b.dataset.m === mode));
  if (!started) $("sbgo").textContent = TX[lang]["go_" + mode];
  $("sbforgot").textContent = TX[lang][mode === "forgot" ? "back" : "forgot"];
  if (lastMsg) lastMsg();
}
function setMode(m) {
  mode = m; ui.dataset.mode = m; lastMsg = null;
  $("sbpass").autocomplete = m === "in" ? "current-password" : "new-password";
  $("sberr").textContent = ""; $("sbmsg").hidden = true; $("sbf").hidden = false;
  paint();
}
ui.querySelector(".sblang").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (!b) return;
  lang = b.dataset.l; try { localStorage.setItem("studbox-lang", lang); } catch (x) {} $("sberr").textContent = ""; paint(); });
ui.querySelector(".sbtabs").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) setMode(b.dataset.m); });
$("sbforgot").addEventListener("click", () => setMode(mode === "forgot" ? "in" : "forgot"));
const busy = on => { $("sbgo").disabled = on; };
const err = m => { $("sberr").textContent = m; busy(false); };
// a message box that redraws itself when the language changes
const msg = (title, body, small) => { lastMsg = () => { $("sbf").hidden = true; const m = $("sbmsg");
  m.innerHTML = `<b>${TX[lang][title]}</b><p>${body()}</p>${small ? `<p class="sbsmall">${TX[lang][small]}</p>` : ""}`; m.hidden = false; }; lastMsg(); };
function fr(e) {
  const s = String((e && (e.message || e.error_description)) || e || "");
  if (/invalid login/i.test(s)) return TX[lang].e_login;
  if (/not confirmed/i.test(s)) return TX[lang].e_confirm;
  if (/already registered|already been registered|exists/i.test(s)) return TX[lang].e_exists;
  if (/password.*(6|short|least)/i.test(s)) return TX[lang].e_pass;
  if (/rate|too many|security purposes/i.test(s)) return TX[lang].e_rate;
  if (/valid email|invalid.*email|email.*invalid/i.test(s)) return TX[lang].e_mail;
  if (/fetch|network/i.test(s)) return TX[lang].e_net;
  return TX[lang].e_other + s;
}

// ---------- client ----------
let sb;
async function client() {
  if (MOCK) { const m = await import("./_test/mock.js"); return m.default(); }
  if (!C.url || !C.key || !window.supabase) return null;
  return window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
}

$("sbf").addEventListener("submit", async e => {
  e.preventDefault(); if (!sb) return;
  const mail = $("sbmail").value.trim(), pass = $("sbpass").value, name = $("sbname").value.trim();
  $("sberr").textContent = "";
  if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(mail)) return err(TX[lang].e_needMail);
  if (mode !== "forgot" && pass.length < 6) return err(TX[lang].e_pass);
  busy(true);
  try {
    if (mode === "in") {
      const { data, error } = await sb.auth.signInWithPassword({ email: mail, password: pass });
      if (error) return err(fr(error));
      return start(data.session);
    }
    if (mode === "up") {
      if (!/^[A-Za-z0-9_-]{3,20}$/.test(name)) return err(TX[lang].e_name);
      if (!$("sbok").checked) return err(TX[lang].e_consent);
      const free = await sb.rpc("username_free", { name });
      if (free.error) return err(fr(free.error));
      if (free.data === false) return err(TX[lang].e_taken);
      const { data, error } = await sb.auth.signUp({ email: mail, password: pass, options: { data: { username: name, consent: { terms: "2026-12-24", age15_or_parent: true, at: new Date().toISOString() } }, emailRedirectTo: location.origin + location.pathname } });
      if (error) return err(fr(error));
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return err(TX[lang].e_exists);
      if (data.session) return start(data.session);
      return msg("m_upT", () => tx("m_up", mail), "m_spam");
    }
    if (mode === "forgot") {
      const { error } = await sb.auth.resetPasswordForEmail(mail, { redirectTo: location.origin + location.pathname });
      if (error) return err(fr(error));
      return msg("m_fgT", () => tx("m_fg", mail));
    }
    if (mode === "reset") {
      const { data, error } = await sb.auth.updateUser({ password: pass });
      if (error) return err(fr(error));
      const s = (await sb.auth.getSession()).data.session;
      return start(s);
    }
  } catch (x) { err(fr(x)); }
});

// ---------- sauvegarde ----------
let UID = "", lastSent = 0, timer = 0, pending = null, token = "";
async function push(data) {
  pending = null;
  const { error } = await sb.from("saves").upsert({ user_id: UID, data, updated_at: new Date().toISOString() });
  if (!error) lastSent = data._t || Date.now();
}
// en quittant la page, la requête doit partir même si l'onglet se ferme
function flush() {
  if (!pending) return; const data = pending; pending = null; clearTimeout(timer);
  if (MOCK || !token) return push(data);
  try {
    fetch(C.url + "/rest/v1/saves?on_conflict=user_id", { method: "POST", keepalive: true,
      headers: { apikey: C.key, Authorization: "Bearer " + token, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ user_id: UID, data, updated_at: new Date().toISOString() }) });
    lastSent = data._t || Date.now();
  } catch (e) { push(data); }
}
window.SB_SAVE = S => { pending = JSON.parse(JSON.stringify(S)); clearTimeout(timer); timer = setTimeout(() => pending && push(pending), 1500); };
addEventListener("pagehide", flush);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });


async function start(session) {
  if (started || !session) return; started = true;
  UID = session.user.id; token = session.access_token;
  $("sbgo").disabled = true; $("sbgo").textContent = TX[lang].loading;
  const key = "studbox-u:" + UID;
  let local = null; try { local = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
  const [save, prof, player] = await Promise.all([
    sb.from("saves").select("data").eq("user_id", UID).maybeSingle(),
    sb.from("profiles").select("username").eq("id", UID).maybeSingle(),
    sb.rpc("player_state")
  ]);
  if (save.error || player.error) { started = false; return err(fr(save.error || player.error)); }
  window.SB_PLAYER = player.data;          // pièces, cartes, niveau : c'est le serveur qui fait foi
  const remote = save.data && save.data.data;
  // la version la plus récente gagne (le serveur, sauf si ce navigateur a joué hors ligne depuis)
  const best = remote && (!local || (remote._t || 0) >= (local._t || 0)) ? remote : local;
  if (best) localStorage.setItem(key, JSON.stringify(best)); else localStorage.removeItem(key);
  lastSent = (remote && remote._t) || 0;
  if (best && best !== remote) window.SB_SAVE(best);
  window.SB = sb; window.SB_UID = UID; window.SB_KEY = key;
  window.SB_NAME = (prof.data && prof.data.username) || (session.user.user_metadata || {}).username || "";
  const who = $("sbwho"); if (who) who.textContent = window.SB_NAME;
  window.SB_LANG = lang;
  const s = document.createElement("script"); s.src = "app.js?v=" + (window.SB_VER || 1);
  s.onload = () => { ui.classList.add("off"); document.documentElement.classList.remove("sb-locked"); setTimeout(() => ui.remove(), 500); };
  document.body.appendChild(s);
}

// droit à l'effacement : on redemande le pseudo pour éviter un clic par erreur
const DEL = {
  fr: { t: "Supprimer mon compte", p: "Ton compte, ton pseudo, toutes tes cartes, tes pièces et tes ventes en cours seront effacés <b>définitivement</b>. Les numéros de tes cartes ne reviendront pas.", ask: "Pour confirmer, écris ton pseudo :", no: "Annuler", go: "Supprimer définitivement", bad: "Ce n'est pas ton pseudo.", fail: "La suppression n'a pas marché. Réessaie ou écris-nous.", done: "Ton compte a été supprimé." },
  en: { t: "Delete my account", p: "Your account, username, all your cards, coins and current sales will be erased <b>for good</b>. Your cards' numbers will not come back.", ask: "To confirm, type your username:", no: "Cancel", go: "Delete for good", bad: "That's not your username.", fail: "Deleting didn't work. Try again or write to us.", done: "Your account has been deleted." }
};
function delDialog() {
  const L = DEL[document.documentElement.lang === "en" ? "en" : "fr"];
  const d = document.createElement("div"); d.className = "sbdel"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", L.t);
  d.innerHTML = `<div class="sbdbox"><h3>${L.t}</h3><p>${L.p}</p><label>${L.ask}<input id="sbdname" autocomplete="off" spellcheck="false"></label><p class="sberr" id="sbderr"></p><div class="sbdacts"><button class="bk wh" data-x>${L.no}</button><button class="bk red" data-go>${L.go}</button></div></div>`;
  document.body.appendChild(d); setTimeout(() => d.querySelector("input").focus(), 50);
  const close = () => d.remove();
  d.addEventListener("click", e => { if (e.target === d) close(); });
  d.querySelector("[data-x]").onclick = close;
  d.querySelector("[data-go]").onclick = async e => {
    if (d.querySelector("input").value.trim().toLowerCase() !== String(window.SB_NAME || "").toLowerCase()) { d.querySelector("#sbderr").textContent = L.bad; return; }
    e.target.disabled = true;
    const { error } = await sb.rpc("delete_me");
    if (error) { e.target.disabled = false; d.querySelector("#sbderr").textContent = L.fail; return; }
    pending = null; clearTimeout(timer);
    try { localStorage.removeItem("studbox-u:" + UID); } catch (x) {}
    try { await sb.auth.signOut(); } catch (x) {}
    alert(L.done); location.replace(location.pathname + location.search);
  };
}
$("sbdel") && $("sbdel").addEventListener("click", delDialog);

$("sbout") && $("sbout").addEventListener("click", async () => { flush(); await sb.auth.signOut(); location.replace(location.pathname + location.search); });

(async () => {
  setMode("in");
  try { sb = await client(); } catch (e) { sb = null; }
  if (!sb) { msg("m_offT", () => TX[lang].m_off); return; }
  let recovering = /type=recovery/.test(location.hash);
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === "PASSWORD_RECOVERY") { recovering = true; setMode("reset"); }
    else if (ev === "TOKEN_REFRESHED" && session) token = session.access_token;
  });
  const { data } = await sb.auth.getSession();
  if (location.hash.includes("access_token") || location.hash.includes("error")) {
    const h = new URLSearchParams(location.hash.slice(1));
    history.replaceState(null, "", location.pathname);
    if (h.get("error_description")) err(h.get("error_description").replace(/\+/g, " ").includes("expired") ? TX[lang].e_expired : h.get("error_description").replace(/\+/g, " "));
  }
  if (recovering) return setMode("reset");
  if (data.session) start(data.session);
})();
})();
