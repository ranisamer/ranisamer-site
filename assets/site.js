(() => {
  const AR = window.AR || null, btn = document.getElementById('lang');
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.textContent);
  document.querySelectorAll('[data-i18n-html]').forEach(el => EN[el.dataset.i18nHtml] = el.innerHTML);
  document.querySelectorAll('[data-i18n-ph]').forEach(el => EN[el.dataset.i18nPh] = el.placeholder);
  window.setLang = l => {
    if (!AR) return;
    const d = l === 'ar' ? AR : EN;
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = d[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
    if (btn) btn.textContent = l === 'ar' ? 'English' : 'العربية';
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('lang', { detail: l }));
  };
  window.lang = () => document.documentElement.lang === 'ar' ? 'ar' : 'en';
  if (AR && btn) {
    btn.addEventListener('click', () => setLang(lang() === 'ar' ? 'en' : 'ar'));
    let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
    const want = new URLSearchParams(location.search).get('lang') || saved || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en');
    if (want === 'ar') setLang('ar');
  }
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
