/* ================= Questownik — logika ================= */
"use strict";

const CATS = {
  zycie:   { name: "Codzienność", emoji: "🏠", attr: "Zaradność" },
  sport:   { name: "Sport",       emoji: "💪", attr: "Kondycja" },
  relacje: { name: "Relacje",     emoji: "🗣️", attr: "Charyzma" },
  praca:   { name: "Praca",       emoji: "💼", attr: "Kariera" },
  umysl:   { name: "Mindfulness", emoji: "🧘", attr: "Spokój" },
  nauka:   { name: "Edukacja",    emoji: "📚", attr: "Wiedza" },
  szalone: { name: "Szaleństwo",  emoji: "🎲", attr: "Fantazja" },
};

const DAILY_N = 3, WEEKLY_N = 5, MONTHLY_N = 8;
const STORE_KEY = "questownik_v1";

/* ---------- Karty kolekcjonerskie ---------- */
const CARDS = [
  // Pierwsze razy
  { id:"first_d", emoji:"🌅", rar:"common", name:"Pierwszy świt",      desc:"Wyczyść pierwszy dzień",            test:s=>s.fullDays>=1 },
  { id:"first_w", emoji:"🛡️", rar:"rare",  name:"Strażnik tygodnia",  desc:"Wyczyść pierwszy tydzień",          test:s=>s.fullWeeks>=1 },
  { id:"first_m", emoji:"🌌", rar:"epic",  name:"Pan miesiąca",        desc:"Wyczyść pierwszy miesiąc",          test:s=>s.fullMonths>=1 },
  // Poziomy
  { id:"lv3",  emoji:"🥉", rar:"common", name:"Rekrut",            desc:"Osiągnij poziom 3",  test:s=>s.level>=3 },
  { id:"lv5",  emoji:"🥈", rar:"common", name:"Adept",             desc:"Osiągnij poziom 5",  test:s=>s.level>=5 },
  { id:"lv7",  emoji:"🥇", rar:"rare",   name:"Wojownik dnia",     desc:"Osiągnij poziom 7",  test:s=>s.level>=7 },
  { id:"lv10", emoji:"⚔️", rar:"rare",   name:"Weteran",           desc:"Osiągnij poziom 10", test:s=>s.level>=10 },
  { id:"lv13", emoji:"🏹", rar:"rare",   name:"Łowca questów",     desc:"Osiągnij poziom 13", test:s=>s.level>=13 },
  { id:"lv16", emoji:"🔮", rar:"epic",   name:"Mag rutyny",        desc:"Osiągnij poziom 16", test:s=>s.level>=16 },
  { id:"lv20", emoji:"🐉", rar:"epic",   name:"Pogromca smoków",   desc:"Osiągnij poziom 20", test:s=>s.level>=20 },
  { id:"lv25", emoji:"👑", rar:"epic",   name:"Koronowany",        desc:"Osiągnij poziom 25", test:s=>s.level>=25 },
  { id:"lv30", emoji:"🌠", rar:"legend", name:"Gwiazda przewodnia",desc:"Osiągnij poziom 30", test:s=>s.level>=30 },
  { id:"lv40", emoji:"🗿", rar:"legend", name:"Monument",          desc:"Osiągnij poziom 40", test:s=>s.level>=40 },
  { id:"lv50", emoji:"🌋", rar:"legend", name:"Półbóg nawyków",    desc:"Osiągnij poziom 50", test:s=>s.level>=50 },
  // Serie (streaki pełnych dni)
  { id:"st3",   emoji:"🕯️", rar:"common", name:"Iskra",            desc:"Seria 3 dni",   test:s=>s.bestStreak>=3 },
  { id:"st7",   emoji:"🔥", rar:"rare",   name:"Płomień",          desc:"Seria 7 dni",   test:s=>s.bestStreak>=7 },
  { id:"st14",  emoji:"🎇", rar:"rare",   name:"Ognisko",          desc:"Seria 14 dni",  test:s=>s.bestStreak>=14 },
  { id:"st21",  emoji:"☄️", rar:"epic",   name:"Kometa",           desc:"Seria 21 dni",  test:s=>s.bestStreak>=21 },
  { id:"st30",  emoji:"🌞", rar:"epic",   name:"Wieczny ogień",    desc:"Seria 30 dni",  test:s=>s.bestStreak>=30 },
  { id:"st60",  emoji:"💫", rar:"legend", name:"Supernowa",        desc:"Seria 60 dni",  test:s=>s.bestStreak>=60 },
  { id:"st100", emoji:"🌟", rar:"legend", name:"Nieśmiertelny",    desc:"Seria 100 dni", test:s=>s.bestStreak>=100 },
  // Liczba questów
  { id:"q10",   emoji:"🪙", rar:"common", name:"Pierwszy skarb",   desc:"Ukończ 10 questów",   test:s=>s.done>=10 },
  { id:"q25",   emoji:"💰", rar:"common", name:"Sakiewka",         desc:"Ukończ 25 questów",   test:s=>s.done>=25 },
  { id:"q50",   emoji:"🧭", rar:"rare",   name:"Odkrywca",         desc:"Ukończ 50 questów",   test:s=>s.done>=50 },
  { id:"q100",  emoji:"🗺️", rar:"rare",   name:"Kartograf życia",  desc:"Ukończ 100 questów",  test:s=>s.done>=100 },
  { id:"q250",  emoji:"🏰", rar:"epic",   name:"Zdobywca twierdzy",desc:"Ukończ 250 questów",  test:s=>s.done>=250 },
  { id:"q500",  emoji:"⚡", rar:"epic",   name:"Burza czynów",     desc:"Ukończ 500 questów",  test:s=>s.done>=500 },
  { id:"q1000", emoji:"🏛️", rar:"legend", name:"Legenda Questownika", desc:"Ukończ 1000 questów", test:s=>s.done>=1000 },
  // Mistrzostwo kategorii (25 w danej kategorii)
  { id:"m_zycie",   emoji:"🔑", rar:"rare", name:"Domowy alchemik",   desc:"25 questów Codzienności", test:s=>(s.cat.zycie||0)>=25 },
  { id:"m_sport",   emoji:"🏅", rar:"rare", name:"Atleta",            desc:"25 questów Sportu",       test:s=>(s.cat.sport||0)>=25 },
  { id:"m_relacje", emoji:"🤝", rar:"rare", name:"Dusza towarzystwa", desc:"25 questów Relacji",      test:s=>(s.cat.relacje||0)>=25 },
  { id:"m_praca",   emoji:"🚀", rar:"rare", name:"Profesjonalista",   desc:"25 questów Pracy",        test:s=>(s.cat.praca||0)>=25 },
  { id:"m_umysl",   emoji:"🪷", rar:"rare", name:"Cichy umysł",       desc:"25 questów Mindfulness",  test:s=>(s.cat.umysl||0)>=25 },
  { id:"m_nauka",   emoji:"🦉", rar:"rare", name:"Sowa mądrości",     desc:"25 questów Edukacji",     test:s=>(s.cat.nauka||0)>=25 },
  { id:"m_szalone", emoji:"🃏", rar:"epic", name:"Joker",             desc:"25 szalonych questów",    test:s=>(s.cat.szalone||0)>=25 },
];

/* ---------- Stan ---------- */
let S = null;

function freshState(){
  return {
    xp:0, done:0, cat:{}, fullDays:0, fullWeeks:0, fullMonths:0,
    streak:0, bestStreak:0, lastFullDay:null,
    usedD:[], usedW:[], usedM:[],
    cur:{ d:null, w:null, m:null },
    reroll:{ date:null, used:false },
    cards:{},
  };
}
function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
function load(){
  try{ const raw = localStorage.getItem(STORE_KEY); S = raw ? JSON.parse(raw) : freshState(); }
  catch(e){ S = freshState(); }
}

/* ---------- Czas ---------- */
const pad = n => String(n).padStart(2,"0");
function dateKey(d=new Date()){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function mondayKey(d=new Date()){
  const x = new Date(d); const day = (x.getDay()+6)%7; x.setDate(x.getDate()-day);
  return dateKey(x);
}
function monthKey(d=new Date()){ const x=new Date(d); return `${x.getFullYear()}-${pad(x.getMonth()+1)}`; }
function yesterdayKey(){ const d=new Date(); d.setDate(d.getDate()-1); return dateKey(d); }

/* ---------- Poziomy ---------- */
function levelCost(l){ return 100 + (l-1)*75; }   // koszt przejścia z poziomu l na l+1
function levelInfo(xp){
  let l = 1, rest = xp;
  while (rest >= levelCost(l)) { rest -= levelCost(l); l++; }
  return { level:l, into:rest, need:levelCost(l) };
}
Object.defineProperty(window, "__S", { get:()=>S }); // debug

/* ---------- Losowanie questów ---------- */
function draw(pool, usedArr, n){
  let avail = pool.map((_,i)=>i).filter(i=>!usedArr.includes(i));
  if (avail.length < n){ usedArr.length = 0; avail = pool.map((_,i)=>i); }
  const picked = [];
  while (picked.length < n && avail.length){
    const k = Math.floor(Math.random()*avail.length);
    picked.push(avail.splice(k,1)[0]);
  }
  usedArr.push(...picked);
  return picked;
}

function ensureFresh(){
  const dk = dateKey(), wk = mondayKey(), mk = monthKey();
  let changed = false;
  if (!S.cur.d || S.cur.d.key !== dk){
    S.cur.d = { key:dk, ids:draw(QUESTS.daily, S.usedD, Math.min(DAILY_N, QUESTS.daily.length)), doneIds:[] , counted:false };
    S.reroll = { date:dk, used:false };
    changed = true;
  }
  if (!S.cur.w || S.cur.w.key !== wk){
    S.cur.w = { key:wk, ids:draw(QUESTS.weekly, S.usedW, Math.min(WEEKLY_N, QUESTS.weekly.length)), doneIds:[], counted:false };
    changed = true;
  }
  if (!S.cur.m || S.cur.m.key !== mk){
    S.cur.m = { key:mk, ids:draw(QUESTS.monthly, S.usedM, Math.min(MONTHLY_N, QUESTS.monthly.length)), doneIds:[], counted:false };
    changed = true;
  }
  if (changed) save();
}

/* ---------- Akcje ---------- */
function questBy(scope, idx){
  const pool = scope==="d" ? QUESTS.daily : scope==="w" ? QUESTS.weekly : QUESTS.monthly;
  const q = pool[idx];
  return { text:q[0], cat:q[1], xp:q[2] };
}

function toggleQuest(scope, idx){
  const cur = S.cur[scope];
  const q = questBy(scope, idx);
  const prevLevel = levelInfo(S.xp).level;
  const i = cur.doneIds.indexOf(idx);

  if (i === -1){
    cur.doneIds.push(idx);
    S.xp += q.xp; S.done += 1;
    S.cat[q.cat] = (S.cat[q.cat]||0) + 1;
    toast(`+${q.xp} XP ${CATS[q.cat].emoji}`);
  } else {
    cur.doneIds.splice(i,1);
    S.xp = Math.max(0, S.xp - q.xp); S.done = Math.max(0, S.done - 1);
    S.cat[q.cat] = Math.max(0, (S.cat[q.cat]||0) - 1);
  }

  handleFullClears(scope);

  const newLevel = levelInfo(S.xp).level;
  if (newLevel > prevLevel){
    document.getElementById("hudMedal").classList.remove("levelup");
    void document.getElementById("hudMedal").offsetWidth;
    document.getElementById("hudMedal").classList.add("levelup");
    toast(`⬆️ Poziom ${newLevel}!`);
  }

  checkCards();
  save(); render();
}

function handleFullClears(scope){
  const cur = S.cur[scope];
  const full = cur.doneIds.length === cur.ids.length && cur.ids.length > 0;

  if (scope === "d"){
    if (full && !cur.counted){
      cur.counted = true; S.fullDays += 1;
      S.streak = (S.lastFullDay === yesterdayKey()) ? S.streak + 1 : 1;
      S.lastFullDay = cur.key;
      S.bestStreak = Math.max(S.bestStreak, S.streak);
    } else if (!full && cur.counted){
      cur.counted = false; S.fullDays = Math.max(0, S.fullDays - 1);
      if (S.lastFullDay === cur.key){ S.streak = Math.max(0, S.streak - 1); S.lastFullDay = null; }
    }
  } else {
    const field = scope === "w" ? "fullWeeks" : "fullMonths";
    if (full && !cur.counted){ cur.counted = true; S[field] += 1; }
    else if (!full && cur.counted){ cur.counted = false; S[field] = Math.max(0, S[field]-1); }
  }
}

function rerollDaily(idx){
  if (S.reroll.used){ toast("Reroll już wykorzystany — wróci jutro 🎲"); return; }
  const cur = S.cur.d;
  if (cur.doneIds.includes(idx)) return;
  const [newIdx] = draw(QUESTS.daily, S.usedD, 1);
  cur.ids[cur.ids.indexOf(idx)] = newIdx;
  S.reroll.used = true;
  toast("Nowy quest wylosowany 🎲");
  save(); render();
}

/* ---------- Karty ---------- */
function checkCards(){
  const snap = { level:levelInfo(S.xp).level, done:S.done, cat:S.cat,
    fullDays:S.fullDays, fullWeeks:S.fullWeeks, fullMonths:S.fullMonths,
    streak:S.streak, bestStreak:S.bestStreak };
  for (const c of CARDS){
    if (!S.cards[c.id] && c.test(snap)){
      S.cards[c.id] = dateKey();
      showCardModal(c);
    }
  }
}
function cardHTML(c, locked){
  return `<div class="card ${locked?"locked":""}" data-rar="${c.rar}">
    <span class="card-emoji">${locked?"❓":c.emoji}</span>
    <span class="card-name">${locked?"???":c.name}</span>
    <span class="card-desc">${c.desc}</span>
    <span class="card-rar">${{common:"zwykła",rare:"rzadka",epic:"epicka",legend:"legendarna"}[c.rar]}</span>
  </div>`;
}
function showCardModal(c){
  document.getElementById("modalCard").innerHTML = cardHTML(c,false);
  document.getElementById("cardModal").hidden = false;
}

/* ---------- Render ---------- */
function renderList(scope, elId, bannerId){
  const cur = S.cur[scope];
  const el = document.getElementById(elId);
  el.innerHTML = cur.ids.map(idx=>{
    const q = questBy(scope, idx);
    const done = cur.doneIds.includes(idx);
    const reroll = (scope==="d" && !done && !S.reroll.used)
      ? `<button class="quest-reroll" title="Wylosuj inny quest (1 dziennie)" data-reroll="${idx}">🎲</button>` : "";
    return `<div class="quest ${done?"done":""}">
      <button class="quest-check" aria-label="${done?"Cofnij":"Ukończ"} quest" data-toggle="${scope}:${idx}">✔</button>
      <div class="quest-body">
        <div class="quest-text">${q.text}</div>
        <div class="quest-meta">
          <span class="chip">${CATS[q.cat].emoji} ${CATS[q.cat].name}</span>
          <span class="chip chip-xp">+${q.xp} XP</span>
        </div>
      </div>${reroll}</div>`;
  }).join("");
  document.getElementById(bannerId).hidden = !(cur.doneIds.length === cur.ids.length && cur.ids.length > 0);
}

function renderDeadlines(){
  const now = new Date();
  const mid = new Date(now); mid.setHours(24,0,0,0);
  const ms = mid - now;
  const h = Math.floor(ms/3600000), m = Math.floor(ms%3600000/60000);
  document.getElementById("dailyDeadline").textContent = `⏳ ${h}h ${pad(m)}m`;
  const day = (now.getDay()+6)%7;
  const wLeft = 7 - day;
  document.getElementById("weeklyDeadline").textContent = wLeft===1 ? "⏳ ostatni dzień" : `⏳ ${wLeft} dni`;
  const last = new Date(now.getFullYear(), now.getMonth()+1, 0).getDate();
  const mLeft = last - now.getDate() + 1;
  document.getElementById("monthlyDeadline").textContent = mLeft===1 ? "⏳ ostatni dzień" : `⏳ ${mLeft} dni`;
}

function render(){
  const li = levelInfo(S.xp);
  document.getElementById("hudLevel").textContent = li.level;
  document.getElementById("hudXp").textContent = `${li.into} / ${li.need} XP`;
  document.getElementById("xpFill").style.width = `${Math.min(100, li.into/li.need*100)}%`;
  document.getElementById("hudStreak").textContent = `🔥 ${S.streak}`;

  renderList("d","listDaily","dailyBanner");
  renderList("w","listWeekly","weeklyBanner");
  renderList("m","listMonthly","monthlyBanner");
  renderDeadlines();

  // Album
  const owned = Object.keys(S.cards).length;
  document.getElementById("albumCount").textContent = `${owned} / ${CARDS.length}`;
  document.getElementById("albumGrid").innerHTML =
    CARDS.map(c=>cardHTML(c, !S.cards[c.id])).join("");

  // Profil
  document.getElementById("pLevel").textContent = li.level;
  document.getElementById("pXp").textContent = S.xp;
  document.getElementById("pDone").textContent = S.done;
  document.getElementById("pBest").textContent = S.bestStreak;
  document.getElementById("attrs").innerHTML = Object.entries(CATS).map(([k,c])=>{
    const v = S.cat[k]||0;
    const lv = Math.floor(Math.sqrt(v));               // atrybut rośnie coraz wolniej: 1→lv1, 4→lv2, 9→lv3…
    const prevAt = lv*lv, nextAt = (lv+1)*(lv+1);
    const pct = Math.min(100, (v-prevAt)/(nextAt-prevAt)*100);
    return `<div class="attr">
      <span class="attr-name">${c.emoji} ${c.attr}</span>
      <div class="attr-bar"><div class="attr-fill" style="width:${pct}%"></div></div>
      <span class="attr-lv">${lv}</span></div>`;
  }).join("");
}

/* ---------- UI podstawy ---------- */
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(()=>t.hidden=true, 2200);
}

document.addEventListener("click", e=>{
  const tg = e.target.closest("[data-toggle]");
  if (tg){ const [s,i] = tg.dataset.toggle.split(":"); toggleQuest(s, +i); return; }
  const rr = e.target.closest("[data-reroll]");
  if (rr){ rerollDaily(+rr.dataset.reroll); return; }
  const tab = e.target.closest(".tab");
  if (tab){
    document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("is-active", t===tab));
    for (const p of ["daily","weekly","monthly","album","profile"])
      document.getElementById("panel-"+p).hidden = p !== tab.dataset.tab;
  }
});

document.getElementById("modalClose").addEventListener("click", ()=>{
  document.getElementById("cardModal").hidden = true;
});

/* ---------- Kopia danych ---------- */
document.getElementById("btnExport").addEventListener("click", ()=>{
  const blob = new Blob([JSON.stringify(S,null,2)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `questownik-${dateKey()}.json`;
  a.click(); URL.revokeObjectURL(a.href);
});
document.getElementById("btnImport").addEventListener("click", ()=>document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change", e=>{
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ()=>{
    try{ S = JSON.parse(r.result); ensureFresh(); save(); render(); toast("Dane wczytane ✅"); }
    catch(err){ toast("Nie udało się wczytać pliku"); }
  };
  r.readAsText(f);
});
document.getElementById("btnReset").addEventListener("click", ()=>{
  if (confirm("Na pewno zresetować całą postać? Stracisz XP, karty i serie.")){
    S = freshState(); ensureFresh(); save(); render(); toast("Nowa postać gotowa");
  }
});

/* ---------- Start ---------- */
load();
ensureFresh();
render();
setInterval(()=>{ ensureFresh(); renderDeadlines(); }, 30_000);

if ("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
