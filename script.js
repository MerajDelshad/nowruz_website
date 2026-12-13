/* =====================================================================
   EDIT THIS PART ONLY — people, bets and group codes
   ===================================================================== */

// Every person you made a bet with. The key (e.g. "meraj") is their id.
// Use one image per person (upload all contestant images with the same aspect ratio).
const PEOPLE = {
  meraj: {
    name: "Meraj (معراج)",
    image: "images/meraj.jpg",
    bet: [
      "به پایان رساندن کتاب Official Cambridge Guide to IELTS",
      "شروع به نوشتن پایان‌نامه و ثبت شدن موضوع پروپوزال",
      "کم کردن حداقل ۱۰ کیلو وزن و رسیدن حداقل به ۱۰۵ کیلو"
    ],
    punishment: [
      "دادن یک نخ سیگار مارلبورو، حداقل دو عدد نان خامه‌ای و چای به دوستان.",
      "شریک شدن در پرداخت هزینه مزه‌ها در صورتی که هر یک از شرکت‌کنندگان دیگر شکست بخورند و عرق خریداری نمایند."
    ]
  },
  ghazal: {
    name: "Ghazal (غزل)",
    image: "images/ghazal.jpg",
    bet: [
      "خواندن حداقل یک کتاب در هر ماه تا یکم فروردین‌ماه و شرح دادن کتاب‌های خوانده‌شده در گروه دربار"
    ],
    punishment: [
      "مهمان کردن تمام شرکت‌کنندگان شرط‌بندی به بستنی ژلاتو"
    ]
  },
  amir: {
    name: "Amir (امیر)",
    image: "images/amir.jpg",
    bet: [
      "پیدا کردن دوست‌دختر (اجاره زنِ روسپی مجاز نمی‌باشد)"
    ],
    punishment: [
      "کافه مهمان ایشان هستیم (معلوم نیست برادر در کدام جهنم‌دره‌ای ما را می‌خواهد مهمان کند)"
    ]
  },
  sina: {
    name: "Sina (سینا)",
    image: "images/sina.jpg",
    bet: [
      "کم کردن ۱۰ کیلو از وزن خویش (چربی هم باید بسوزاند، وگرنه هر کسی می‌تواند با گه و پروتئین نخوردن و ورزش نکردن نی‌قلیان بشود)",
      "برادر گفت 50 تا شنا در یک ست هم به شرطش اضافه کند. شنا داریم تا شنا. بنده شخصا وقتی اسهال هستم اگر تمیز شنا نزند بر روی دهانش نشسته و میگوزم"
    ],
    punishment: [
      "خریدن سه بطری الکل برای گرم کردن مجلس لهو و لعب دوستان",
      "اگر شنا نزند 2 تا بطری عرق باز هم میدهد. زکریای رازی نیز مانند شما الکل دوست نداشت."
    ]
  },
  negar: {
    name: "Negar, Niggar (نگار)",
    image: "images/negar.jpg",
    bet: [
      "ایشان تا اواسط بهمن یا تا هر زمانی که ساکن تهران، شهری پر از صدای کیری موتور، می‌شود، باید اسکرین‌تایم تلفن همراهش حداکثر ۵ ساعت یا کمتر باشد."
    ],
    punishment: [
      "فعلاً ایشان گفته‌اند به همه سیگار می‌دهد (ما پایین‌تر از مارلبورو گلد تاچ عمل نمی‌کنیم جونِ دل، ولی خب)."
    ]
  },
  nami: {
    name: "Nami (نامی)",
    image: "images/nami.jpg",
    bet: [
      "الحق که ایشان قسمتی از روحِ سینا و سینا قسمتی از روح ایشان را درون ماتحت خود دارند. همانند سینا، نامی هم می‌خواهد لاغر کند؛ ۸۵ کیلوگرم با زیر ۲۰ درصد چربی.",
      "همچنین ایشان یک مأموریت مخفی نیز دارد که فقط سینا یا شایان از آن خبر دارند و در آخر زمستان به ما می‌گویند انجام داده یا نه."
    ],
    punishment: [
      "باز هم همانند سینا، عرق به مقدار لازم برای مهمانی تهیه می‌نماید (امیدوارم حداقل عرقش ما را کور نکند)."
    ]
  },
  bella: {
    name: "Bella (بلا)",
    image: "images/bella.jpg",
    bet: [
      "ایشان خوشبختانه مانند اصغر فرهادی شرط‌بندی‌هایش باز نیست.",
      "خواندن ۱۰ نمایشنامه",
      "نقد ۱۰ فیلم",
      "اتمام یک ترم کلاس یوگا"
    ],
    punishment: [
      "همه را می‌برد کافه (که گران‌ترین کافه را انتخاب می‌کنیم) و به ما لَته می‌دهد (البته بنده آمریکانو می‌خواستم، ولی خب)."
    ]
  },
  shayan: {
    name: "Shayan (شایان)",
    image: "images/shayan.jpg",
    bet: [
      "به اتمام رساندن بازی ویدیویی و شروع کردن پروژه جدیدش (امیدوارم پروژه جدیدش دوست‌دختر اراکی نباشد)",
      "توانمند شدن در زدن یک عدد بارفیکس تمیز",
      "کیلومتر شمار قدم‌هایش را از 3470.9 به 3800 برساند. برادر فارست گامپ است"
    ],
    punishment: [
      "به همه شاورمای امیر را می‌دهد (امیدوارم امیر خودمون نباشه)"
    ]
  },
  parya: {
    name: "Parya (پریا)",
    image: "images/parya.jpg",
    bet: [
      "زدن پنج تا شنا (روزانه زدن یا بعد از 3 ماه رو نمیدونم ولی در هر صورت تولدشان مبارک)",
      "توانمند شدن در زدن اسپلیت"
    ],
    punishment: [
      "پیتزای اوبسو شف به تمام افراد دیگر شرط‌بندی میدهد. (در هنگام نوشتن این شرط گرسنه‌ام شد. پیتزا زیبا است)"
    ]
  },
  kafi: {
    name: "Shayan Kafi (کافی)",
    image: "images/kafi.jpg",
    bet: [
      "آقای کافی باید مبلغ 250 میلیون تومان (دو میلیارد و پانصد میلیون ریال) (250 هزارتومن نیست خودش بهم گفت) تا پایان زمستان امسال به دست بیاورد."
    ],
    punishment: [
      "ایشان به شوخی گفت کمک به خرید مزه و عرق و ایموجی گریه حاصل از خنده زیاد در چت با بنده نهاد.",
      "ایشان نمیداند اگر موفق نشود 250 میلیون تومان به دست آورد. مزه‌ی زندگی خویشتن بوی سیگارِ ارزان قیمت و بازی شش رنگین کمان حمله میگیرد."
    ]
  },
  nami: {
    name: "Farimah (فریما)",
    image: "images/farimah.jpg",
    bet: [
    "ایشان باید تا آخر سال موضوع پایان‌نامه‌اش مشخص شود. امیدوارم مانند فروید دروازه‌های اینسِست را باز نکند."
    ],
    punishment: [
      "به همه کیک بی‌بی میدهد. (بنده شخصا بیبی گیشنیز را به پیک ترجیح میدهم)"
    ]
  },
};

// Group codes. The key is the code people type (lowercase, no spaces).
// A person can be in as many groups as you like.
const GROUPS = {
  darbar:  { title: "Darbar",  people: ["meraj", "ghazal", "amir", "sina", "negar", "nami", "bella", "shayan", "parya", "kafi"] },
  example: { title: "Example", people: ["meraj"] }
};

// Countdown target: Saturday 20 March 2027, 23:54:43 Iran time (UTC+03:30, no daylight saving)
const TARGET = Date.parse("2027-03-20T23:54:43+03:30");
/* Small helpers shared by every page */
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- countdown (months/days/hours/min/sec) ---------- */

function setDigit(id, val){
  const el = $(id);
  if (el.textContent === val) return;
  el.textContent = val;
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
}
function addMonthsUTC(ms, n){
  const d = new Date(ms), day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.getTime();
}
function tick(){
  const now = Date.now();
  if (now >= TARGET){
    ["cM","cD","cH","cMin","cS"].forEach(i => setDigit(i, "00"));
    $("timesUp").hidden = false;
    return;
  }
  const t = new Date(TARGET), n = new Date(now);
  let months = (t.getUTCFullYear() - n.getUTCFullYear()) * 12 + (t.getUTCMonth() - n.getUTCMonth());
  while (months > 0 && addMonthsUTC(now, months) > TARGET) months--;
  let rest = TARGET - addMonthsUTC(now, months);
  const days = Math.floor(rest / 864e5);   rest -= days * 864e5;
  const hrs  = Math.floor(rest / 36e5);    rest -= hrs * 36e5;
  const mins = Math.floor(rest / 6e4);     rest -= mins * 6e4;
  const secs = Math.floor(rest / 1e3);
  setDigit("cM", pad(months)); setDigit("cD", pad(days));
  setDigit("cH", pad(hrs));    setDigit("cMin", pad(mins));
  setDigit("cS", pad(secs));
}
tick(); setInterval(tick, 1000);
/* Page: enter-your-code */
function gate(msg){
  const words = ["Got","a","code?"].map((w, i) => `<span style="--i:${i}">${w}</span>`).join(" ");
  return `<section class="gate">
    <h1>${words}</h1>
    <p class="sub">Type the code your group was given to see your bets.</p>
    <form id="f" autocomplete="off">
      <input id="code" aria-label="Group code" placeholder="your code" autocapitalize="off" spellcheck="false">
      <button>Open</button>
    </form>
    <p class="err" id="err" role="alert">${esc(msg)}</p>
  </section>`;
}
function bindGate(){
  const f = $("f"), input = $("code");
  f.onsubmit = e => {
    e.preventDefault();
    const code = input.value.trim().toLowerCase().replace(/\s+/g, "");
    if (GROUPS[code]) { location.hash = "#/" + code; return; }
    $("err").textContent = "That code doesn't match. Check the spelling and try again.";
    input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
    input.select();
  };
  input.focus();
}
/* Page: a group's portrait grid */
function groupView(code, g){
  const tiles = g.people.filter(id => PEOPLE[id]).map((id, i) => `
    <button class="tile" style="--i:${i}" data-go="#/${code}/${id}" aria-label="See ${esc(PEOPLE[id].name)}'s bet">
      <span class="tile-img"><img src="${esc(PEOPLE[id].image)}" alt="${esc(PEOPLE[id].name)}"></span>
      <span class="tile-name" dir="ltr">${esc(PEOPLE[id].name)}</span>
    </button>`).join("");
  return `<section>
    <div class="head"><div><h2>${esc(g.title)}</h2><p>Pick a face to see the bet.</p></div>
    <button class="link" data-go="#/">Use a different code</button></div>
    <div class="grid">${tiles}</div></section>`;
}
function renderItems(val){
  if (Array.isArray(val)){
    return `<ul class="bet-list">${val.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;
  }
  return `<p>${esc(val)}</p>`;
}
/* Page: one person's bet and punishment */
function personView(code, id){
  const p = PEOPLE[id];
  return `<section>
    <div class="head"><button class="link" data-go="#/${code}">Back to ${esc(GROUPS[code].title)}</button></div>
    <div class="person">
      <div class="person-media">
        <img src="${esc(p.image)}" alt="${esc(p.name)}">
      </div>
      <div class="person-info" dir="rtl" lang="fa">
        <h2 class="a" style="--d:0" dir="ltr">${esc(p.name)}</h2>
        <div class="a" style="--d:1"><h3>شرط‌بندی ایشان شرایط ذیل را دارد:</h3>${renderItems(p.bet)}</div>
        <div class="punish a" style="--d:2"><h3>در صورت شکست خوردن ایشان:</h3>${renderItems(p.punishment)}</div>
      </div>
    </div></section>`;
}
/* ---------- tiny router + fade transitions ---------- */
const view = $("view");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let first = true, busy = null;

function render(){
  const parts = location.hash.replace(/^#\/?/, "").toLowerCase().split("/").filter(Boolean);
  const group = GROUPS[parts[0]];
  if (!group) return { html: gate(parts.length ? "That code doesn't match. Check the spelling and try again." : ""), after: bindGate };
  const pid = parts[1];
  if (pid && group.people.includes(pid) && PEOPLE[pid]) return { html: personView(parts[0], pid) };
  return { html: groupView(parts[0], group) };
}

function show(){
  const r = render();
  const swap = () => {
    view.innerHTML = r.html;
    if (r.after) r.after();
    window.scrollTo(0, 0);
  };
  const fadeIn = () => requestAnimationFrame(() => requestAnimationFrame(() => view.classList.add("in")));

  if (first){ first = false; swap(); fadeIn(); return; }

  clearTimeout(busy);
  if (reduceMotion.matches){ swap(); view.classList.add("in"); return; }

  view.classList.remove("in");
  busy = setTimeout(() => { swap(); fadeIn(); }, 280);
}

document.addEventListener("click", e => {
  const el = e.target.closest("[data-go]");
  if (!el) return;
  location.hash = el.dataset.go;
});
addEventListener("hashchange", show);
show();
