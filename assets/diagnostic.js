(() => {
const T = {
  en: {
    kick: "Free growth diagnostic", title: "Where is your marketing leaking money?",
    intro: "12 quick questions across 6 areas. Answer honestly: nobody sees your answers unless you send them. You'll get a score and a clear next step for each area.",
    start: "Start", minutes: "About 4 minutes · no sign-up", back: "← Back", of: "of",
    typeQ: "First, what kind of business is it?",
    types: ["Hotel or resort", "Restaurant or café", "Real estate", "Online store or consumer brand", "Other"],
    yourScore: "Your growth score", levels: ["Leaking: fix the basics before spending more", "Stable but stuck: a few fixes will unlock growth", "Ready to scale: focus on testing and expanding"],
    areas: "Your 6 areas", weakest: "Start with:", send: "Send my result on WhatsApp", book: "Book a 1:1 session", again: "Retake",
    note: "This is a quick self-check, not an audit. In a 1:1 session I look at your real accounts and numbers.",
    waIntro: "Hi Rani, I took your growth diagnostic.", waBiz: "Business", waScore: "Score", waLow: "Weakest areas",
  },
  ar: {
    kick: "تشخيص النمو المجاني", title: "وين فلوس تسويقك قاعدة تضيع؟",
    intro: "12 سؤال سريع على 6 محاور. جاوب بصراحة: محد يشوف إجاباتك إلا إذا أنت أرسلتها. بتطلع لك درجة وخطوة واضحة لكل محور.",
    start: "ابدأ", minutes: "تقريباً 4 دقايق · بدون تسجيل", back: "→ رجوع", of: "من",
    typeQ: "أول شي، وش نوع شغلك؟",
    types: ["فندق أو منتجع", "مطعم أو كافيه", "عقارات", "متجر إلكتروني أو علامة تجارية", "غير ذلك"],
    yourScore: "درجة النمو عندك", levels: ["فيه تسريب: صلّح الأساسيات قبل ما تزيد الصرف", "ثابت بس واقف: كم تصليح بسيط بيفتح لك النمو", "جاهز تكبر: ركّز على الاختبار والتوسع"],
    areas: "المحاور الست", weakest: "ابدأ بـ:", send: "أرسل نتيجتي على واتساب", book: "احجز جلسة 1:1", again: "أعد التشخيص",
    note: "هذا فحص ذاتي سريع، مو تدقيق. في الجلسة الخاصة أشوف حساباتك وأرقامك الحقيقية.",
    waIntro: "هلا راني، سويت تشخيص النمو.", waBiz: "نوع الشغل", waScore: "الدرجة", waLow: "أضعف المحاور",
  }
};
const AXES = {
  en: ["Tracking & data", "Offer & funnel", "Paid media", "Ad creative", "Retention & CRM", "Budget & reporting"],
  ar: ["التتبع والبيانات", "العرض ومسار البيع", "الإعلانات المدفوعة", "المحتوى الإعلاني", "الاحتفاظ بالعملاء", "الميزانية والتقارير"],
};
// each question: axis index, en, ar, options [en, ar] from best (3) to worst (0)
const Q = [
  [0, "Do you know your real cost per booking or sale for each channel?", "تعرف تكلفة الحجز أو البيع الحقيقية لكل قناة؟",
    [["Yes, exactly, per channel", "إي، بالضبط ولكل قناة"], ["Roughly, overall", "تقريباً، بشكل عام"], ["Only what the ad platforms report", "بس اللي تقوله منصات الإعلانات"], ["No", "لا"]]],
  [0, "Are your conversions sent server-side (Meta Conversions API, Google enhanced conversions) and checked?", "التحويلات عندك تنرسل من السيرفر (Conversions API من ميتا أو Enhanced Conversions من جوجل) وتتأكد منها؟",
    [["Yes, and we check them every month", "إي، ونتأكد منها كل شهر"], ["Set up, but nobody checks", "مركبة، بس محد يتابعها"], ["Only the pixel / tag", "بس البكسل أو التاق"], ["Not sure", "ما أدري"]]],
  [1, "From an ad, how fast can someone book, buy or contact you?", "من الإعلان، كم خطوة يحتاج العميل عشان يحجز أو يشتري أو يتواصل؟",
    [["One or two taps", "ضغطة أو ثنتين"], ["A few steps", "كم خطوة"], ["A long form or many pages", "فورم طويل أو صفحات كثيرة"], ["They have to call or DM and wait", "لازم يتصل أو يراسل وينتظر"]]],
  [1, "Is there a clear reason to choose you now: an offer, a guarantee, something only you have?", "فيه سبب واضح يخلي العميل يختارك الحين: عرض، أو ضمان، أو شي ما عند غيرك؟",
    [["Yes, and we test it", "إي، ونختبره"], ["Yes, but it's the same all year", "إي، بس نفسه طول السنة"], ["Mostly price", "غالباً السعر"], ["Not really", "مو واضح"]]],
  [2, "How often do you move budget between campaigns based on results?", "كل كم تحرك الميزانية بين الحملات حسب النتائج؟",
    [["Every week", "كل أسبوع"], ["Every month", "كل شهر"], ["Rarely", "نادراً"], ["Set it and leave it", "نحطها ونتركها"]]],
  [2, "Do you know the maximum you can pay per sale and still make profit?", "تعرف أعلى مبلغ تقدر تدفعه على البيعة الوحدة وتظل رابح؟",
    [["Yes, per product or service", "إي، لكل منتج أو خدمة"], ["One number for everything", "رقم واحد لكل شي"], ["We look at ROAS only", "نشوف ROAS بس"], ["No", "لا"]]],
  [3, "How many new ad creatives do you test each month?", "كم إعلان جديد (تصميم أو فيديو) تختبر كل شهر؟",
    [["8 or more", "8 أو أكثر"], ["3 to 7", "من 3 إلى 7"], ["1 or 2", "واحد أو ثنين"], ["None, same ads for months", "ولا شي، نفس الإعلانات من شهور"]]],
  [3, "Do you know which message or creative sells best, and why?", "تعرف أي رسالة أو إعلان يبيع أكثر، وليش؟",
    [["Yes, from tests", "إي، من الاختبارات"], ["We have a feeling", "عندنا إحساس"], ["We look at likes and views", "نشوف اللايكات والمشاهدات"], ["No", "لا"]]],
  [4, "Do you contact past customers in a planned way (email, WhatsApp, SMS)?", "تتواصل مع عملائك القدامى بخطة (إيميل، واتساب، رسائل)؟",
    [["Yes, automated and segmented", "إي، مؤتمت ومقسم"], ["Yes, occasional campaigns", "إي، حملات بين فترة وفترة"], ["Rarely", "نادراً"], ["No, we don't keep their data", "لا، ما نحفظ بياناتهم"]]],
  [4, "Do you know what share of revenue comes from repeat customers?", "تعرف كم نسبة إيراداتك من العملاء اللي يرجعون؟",
    [["Yes, and it's growing", "إي، وقاعدة تزيد"], ["Yes, roughly", "إي، تقريباً"], ["No idea", "ما عندي فكرة"], ["Almost nobody comes back", "تقريباً محد يرجع"]]],
  [5, "Do you get a monthly report that leads to decisions?", "يوصلك تقرير شهري يساعدك تاخذ قرار؟",
    [["Yes, with clear next steps", "إي، مع خطوات واضحة"], ["Yes, but it's just numbers", "إي، بس أرقام وبس"], ["Sometimes", "أحياناً"], ["No", "لا"]]],
  [5, "Is your budget planned around seasons (Ramadan, Eid, summer, peak periods)?", "ميزانيتك مخططة حسب المواسم (رمضان، العيد، الصيف، مواسم الذروة)؟",
    [["Yes, planned months ahead", "إي، مخططة قبلها بشهور"], ["A few weeks before", "قبلها بكم أسبوع"], ["Last minute", "آخر لحظة"], ["Same budget all year", "نفس الميزانية طول السنة"]]],
];
const TIPS = {
  en: [
    ["Set up server-side conversions and compare platform numbers with your real bookings or sales every month.", "Good base. Add a monthly check of platform numbers against real sales.", "Strong. Use your data to test new channels with confidence."],
    ["Cut steps between the ad and the booking, and give one clear reason to act now.", "Test your offer: a seasonal deal, a guarantee or a bundle.", "Strong funnel. Test landing pages to squeeze more from the same traffic."],
    ["Work out the most you can pay per sale, then move budget weekly toward what beats it.", "Move from monthly to weekly budget moves, with a clear CPA or ROAS target.", "Good control. Test new audiences and channels with a fixed test budget."],
    ["Test at least 4 new creatives a month and judge them by sales, not likes.", "Turn your hunches into tests: one message per ad, compare results.", "Strong. Build a library of winning angles and refresh them before they tire."],
    ["Start collecting customer details and send one planned message a month.", "Automate: welcome, after-purchase and win-back messages by segment.", "Strong. Add loyalty offers and measure repeat revenue every month."],
    ["Ask for a one-page monthly report: what happened, why, and what to do next.", "Plan the next 2 seasons now, with budget and offers ready.", "Strong. Use forecasts to plan budget scenarios before each season."],
  ],
  ar: [
    ["ركّب التحويلات من السيرفر، وقارن أرقام المنصات بحجوزاتك أو مبيعاتك الحقيقية كل شهر.", "أساس زين. زِد مراجعة شهرية لأرقام المنصات مقابل المبيعات الحقيقية.", "قوي. استخدم بياناتك عشان تختبر قنوات جديدة بثقة."],
    ["قلّل الخطوات بين الإعلان والحجز، وعط سبب واحد واضح يخلي العميل يتحرك الحين.", "اختبر عرضك: عرض موسمي، أو ضمان، أو باقة.", "مسارك قوي. اختبر صفحات الهبوط عشان تطلع أكثر من نفس الزيارات."],
    ["احسب أعلى مبلغ تقدر تدفعه على البيعة، وحرك الميزانية كل أسبوع للي يجيب أحسن منه.", "انتقل من تحريك شهري لأسبوعي، مع هدف واضح لتكلفة البيعة أو العائد.", "تحكم زين. اختبر جماهير وقنوات جديدة بميزانية اختبار ثابتة."],
    ["اختبر 4 إعلانات جديدة على الأقل كل شهر، وقيّمها بالمبيعات مو باللايكات.", "حوّل إحساسك لاختبارات: رسالة وحدة لكل إعلان، وقارن النتائج.", "قوي. سوّ مكتبة للزوايا اللي تبيع، وجددها قبل ما يمل الجمهور."],
    ["ابدأ تجمع بيانات عملائك، وأرسل رسالة وحدة مخططة كل شهر.", "أتمت: رسالة ترحيب، وبعد الشراء، ورسالة ترجيع، حسب كل شريحة.", "قوي. زِد عروض ولاء، وقِس إيرادات العملاء الراجعين كل شهر."],
    ["اطلب تقرير شهري بصفحة وحدة: وش صار، وليش، ووش الخطوة الجاية.", "خطط للموسمين الجايين من الحين، بالميزانية والعروض جاهزة.", "قوي. استخدم التوقعات عشان تخطط سيناريوهات الميزانية قبل كل موسم."],
  ],
};
const app = document.getElementById('app');
let step = -1, biz = null, ans = Array(Q.length).fill(null);
const L = () => (window.lang ? lang() : 'en'), t = k => T[L()][k];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function render() {
  const l = L();
  if (step === -1) {
    app.innerHTML = `<span class="kick">${t('kick')}</span><h1 style="font-size:clamp(34px,5vw,56px);margin:12px 0 16px">${t('title')}</h1>
      <p style="color:var(--mute);font-size:18px;margin:0 0 22px">${t('intro')}</p>
      <div class="axes" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${AXES[l].map((a, i) => `<div class="axis" style="padding:12px 16px"><b style="color:var(--gold)">0${i + 1}</b> ${a}</div>`).join('')}</div>
      <button class="btn solid" id="go" type="button" style="cursor:pointer">${t('start')}</button>
      <p style="font-size:14px;color:var(--mute);margin-top:12px">${t('minutes')}</p>`;
    app.querySelector('#go').onclick = () => { step = 0; render(); };
    return;
  }
  if (step === 0) {
    app.innerHTML = `<div class="bar"><i style="width:0%"></i></div><div class="q"><h2>${t('typeQ')}</h2><div class="opts">${t('types').map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div></div>
      <div class="qnav"><button type="button" id="bk">${t('back')}</button></div>`;
    app.querySelectorAll('.opts button').forEach(b => b.onclick = () => { biz = +b.dataset.i; step = 1; render(); });
    app.querySelector('#bk').onclick = () => { step = -1; render(); };
    return;
  }
  if (step <= Q.length) {
    const i = step - 1, q = Q[i];
    app.innerHTML = `<div class="bar"><i style="width:${(i / Q.length) * 100}%"></i></div>
      <div class="q"><span class="kick">${AXES[l][q[0]]} · ${i + 1} ${t('of')} ${Q.length}</span><h2>${l === 'ar' ? q[2] : q[1]}</h2>
      <div class="opts">${q[3].map((o, j) => `<button type="button" data-s="${3 - j}"${ans[i] === 3 - j ? ' style="border-color:var(--ink)"' : ''}>${l === 'ar' ? o[1] : o[0]}</button>`).join('')}</div></div>
      <div class="qnav"><button type="button" id="bk">${t('back')}</button></div>`;
    app.querySelectorAll('.opts button').forEach(b => b.onclick = () => { ans[i] = +b.dataset.s; step++; render(); window.scrollTo({ top: 0 }); });
    app.querySelector('#bk').onclick = () => { step--; render(); };
    app.querySelector('.opts button').focus({ preventScroll: true });
    return;
  }
  // result
  const ax = AXES[l].map((name, a) => { const qs = Q.map((q, i) => q[0] === a ? ans[i] : null).filter(v => v !== null); return { name, a, pct: Math.round(qs.reduce((s, v) => s + v, 0) / (qs.length * 3) * 100) }; });
  const total = Math.round(ans.reduce((s, v) => s + v, 0) / (Q.length * 3) * 100);
  const lvl = total < 40 ? 0 : total < 70 ? 1 : 2;
  const low = [...ax].sort((x, y) => x.pct - y.pct).slice(0, 2);
  const col = p => p < 40 ? '#c2573a' : p < 70 ? '#b0874a' : '#0f6b5c';
  const tip = x => TIPS[l][x.a][x.pct < 40 ? 0 : x.pct < 70 ? 1 : 2];
  const msg = [T[l].waIntro, `${T[l].waBiz}: ${biz !== null ? T[l].types[biz] : '-'}`, `${T[l].waScore}: ${total}/100`, ...ax.map(x => `${x.name}: ${x.pct}%`), `${T[l].waLow}: ${low.map(x => x.name).join(l === 'ar' ? '، ' : ', ')}`].join('\n');
  app.innerHTML = `<span class="kick">${t('kick')}</span>
    <div class="score" style="margin-top:14px"><div class="big" dir="ltr">${total}<span style="font-size:24px">/100</span></div><div><b>${t('yourScore')}</b><p>${t('levels')[lvl]}</p></div></div>
    <h2 style="font-size:24px;margin:28px 0 4px">${t('weakest')} ${low.map(x => esc(x.name)).join(' · ')}</h2>
    <div class="axes">${[...ax].sort((x, y) => x.pct - y.pct).map(x => `<div class="axis"><div class="top"><span>${x.name}</span><span dir="ltr">${x.pct}%</span></div><div class="m"><i style="width:${Math.max(x.pct, 4)}%;background:${col(x.pct)}"></i></div><p>${tip(x)}</p></div>`).join('')}</div>
    <div class="ctas"><a class="btn solid" target="_blank" rel="noopener" href="https://wa.me/971552473989?text=${encodeURIComponent(msg)}">${t('send')}</a>
    <a class="btn line" target="_blank" rel="noopener" href="https://wa.me/971552473989?text=${encodeURIComponent(msg + '\n\n' + (l === 'ar' ? 'أبي أحجز جلسة 1:1.' : "I'd like to book a 1:1 session."))}">${t('book')}</a>
    <button class="btn line" type="button" id="again" style="cursor:pointer;background:none">${t('again')}</button></div>
    <p style="font-size:14px;color:var(--mute);margin-top:16px">${t('note')}</p>`;
  app.querySelector('#again').onclick = () => { step = -1; biz = null; ans = Array(Q.length).fill(null); render(); };
}
document.addEventListener('lang', render);
render();
})();
