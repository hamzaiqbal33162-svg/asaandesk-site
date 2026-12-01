/* AsaanDesk language-choice bar (owner, 28 Nov 2026). Loaded by a tiny loader in the page shell only after the page
   has loaded and the browser is idle, so it costs no request or work while the page loads.
   - Default is English; nothing is ever switched or redirected on its own.
   - When the browser's languages point to one of the page's own language versions (the hreflang links of the page) and
     not to the page's language, a small bar at the top offers that version, written in that language. Pages without
     that language version show no bar (no half-translated pages).
   - The choice is remembered (localStorage): a chosen language opens straight from the home page (the page shell does
     that while the page loads, app/layout.tsx; this file only as a fallback) and the bar does not come back; closing it keeps the current language. Picking a language in the top-bar menu is remembered too.
   - Never shown to crawlers or test robots (their user agents); fixed at the top over the header, so nothing moves
     (no layout shift); fits 320 px phones; works with the keyboard.
   english-only: allow (the bar's question and the language names are written in each language on purpose) */
(function () {
  try {
    if (/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|embedly|quora|pinterest|vkshare|whatsapp/i.test(navigator.userAgent)) return;
    var KEY = 'ad-lang-choice';
    // a language tag (hreflang, <html lang>, the browser's languages) -> the site's URL code: the first part, except that
    // Chinese is two versions (29 Nov 2026): Traditional (zh-Hant, zh-TW, zh-HK, zh-MO) is zh-tw, the rest zh
    var base = function (code) {
      var c = String(code || '').toLowerCase(), b = c.split('-')[0];
      return b === 'zh' ? (/^zh-(hant|tw|hk|mo)(-|$)/.test(c) ? 'zh-tw' : 'zh') : b;
    };
    var page = base(document.documentElement.getAttribute('lang') || 'en');
    var alts = {};
    var links = document.querySelectorAll('link[rel="alternate"][hreflang]');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('hreflang');
      if (!h || h === 'x-default') continue;
      // the path only, so the bar stays on this site (also on test and preview servers; hreflang links are absolute)
      var href = links[i].getAttribute('href');
      try { href = new URL(href, location.href).pathname; } catch (e) { /* keep it as it is */ }
      alts[base(h)] = href;
    }
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* private window: no memory, the bar still works */ }
    var remember = function (v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } };
    // the top-bar language menu: a picked language is remembered as the choice
    var menu = document.querySelectorAll('.lang-menu a[lang]');
    for (var m = 0; m < menu.length; m++) menu[m].addEventListener('click', function () { remember(base(this.getAttribute('lang'))); });
    // a remembered language opens straight from the home page (the visitor's own choice, never a guess)
    if (saved && saved !== 'none' && saved !== page && location.pathname === '/' && alts[saved]) { location.replace(alts[saved]); return; }
    if (saved) return;
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
    var want = null;
    for (var j = 0; j < list.length; j++) {
      var l = base(list[j]);
      if (l === page) return;
      if (alts[l]) { want = l; break; }
    }
    if (!want || want === page) return;
    var T = {
      en: ['View this page in English?', 'English', 'Close'],
      ur: ['یہ صفحہ اردو میں دیکھیں؟', 'اردو', 'بند کریں'],
      hi: ['यह पेज हिंदी में देखें?', 'हिन्दी', 'बंद करें'],
      ar: ['عرض هذه الصفحة بالعربية؟', 'العربية', 'إغلاق'],
      es: ['¿Ver esta página en español?', 'Español', 'Cerrar'],
      pt: ['Ver esta página em português?', 'Português', 'Fechar'],
      fr: ['Voir cette page en français ?', 'Français', 'Fermer'],
      de: ['Diese Seite auf Deutsch ansehen?', 'Deutsch', 'Schließen'],
      id: ['Lihat halaman ini dalam bahasa Indonesia?', 'Bahasa Indonesia', 'Tutup'],
      tr: ['Bu sayfayı Türkçe görüntülemek ister misiniz?', 'Türkçe', 'Kapat'],
      ru: ['Открыть эту страницу на русском?', 'Русский', 'Закрыть'],
      zh: ['查看本页的中文版本？', '中文', '关闭'],
      bn: ['এই পৃষ্ঠাটি বাংলায় দেখবেন?', 'বাংলা', 'বন্ধ করুন'],
      vi: ['Xem trang này bằng tiếng Việt?', 'Tiếng Việt', 'Đóng'],
      it: ['Vuoi vedere questa pagina in italiano?', 'Italiano', 'Chiudi'],
      ja: ['このページを日本語で表示しますか？', '日本語', '閉じる'],
      ko: ['이 페이지를 한국어로 보시겠습니까?', '한국어', '닫기'],
      'zh-tw': ['查看本頁的繁體中文版本？', '中文 (繁體)', '關閉'],
      bg: ['Да се покаже ли тази страница на български?', 'Български', 'Затвори'],
      ca: ['Voleu veure aquesta pàgina en català?', 'Català', 'Tanca'],
      nl: ['Deze pagina in het Nederlands bekijken?', 'Nederlands', 'Sluiten'],
      el: ['Προβολή αυτής της σελίδας στα ελληνικά;', 'Ελληνικά', 'Κλείσιμο'],
      ms: ['Lihat halaman ini dalam bahasa Melayu?', 'Bahasa Melayu', 'Tutup'],
      pl: ['Wyświetlić tę stronę po polsku?', 'Polski', 'Zamknij'],
      sv: ['Visa den här sidan på svenska?', 'Svenska', 'Stäng'],
      th: ['ต้องการดูหน้านี้เป็นภาษาไทยหรือไม่', 'ไทย', 'ปิด'],
      uk: ['Переглянути цю сторінку українською?', 'Українська', 'Закрити'],
      sw: ['Ungependa kuona ukurasa huu kwa Kiswahili?', 'Kiswahili', 'Funga']
    };
    if (!T[want]) return;
    var rtl = want === 'ur' || want === 'ar';
    var bar = document.createElement('div');
    bar.className = 'ad-lang-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', T[want][0]);
    bar.setAttribute('lang', want);
    bar.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;' +
      'padding:8px 44px 8px 12px;min-height:44px;box-sizing:border-box;background:#fff;color:#1b2133;border-bottom:1px solid #d9dce7;box-shadow:0 2px 8px rgba(27,33,51,.12);' +
      'font:500 14px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    var q = document.createElement('span');
    q.textContent = T[want][0];
    var go = document.createElement('a');
    go.href = alts[want];
    go.textContent = T[want][1];
    go.setAttribute('lang', want);
    go.style.cssText = 'display:inline-flex;align-items:center;min-height:32px;padding:4px 14px;border-radius:999px;background:#3b6e12;color:#fff;font-weight:600;text-decoration:none';
    var stay = document.createElement('button');
    stay.type = 'button';
    stay.textContent = (T[page] || T.en)[1];
    stay.setAttribute('lang', page);
    stay.style.cssText = 'min-height:32px;padding:4px 14px;border-radius:999px;border:1px solid #c8ccd8;background:#fff;color:#1b2133;font:inherit;font-weight:600;cursor:pointer';
    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', T[want][2]);
    close.textContent = '×';
    close.style.cssText = 'position:absolute;top:6px;' + (rtl ? 'left' : 'right') + ':6px;width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#5b6479;font-size:22px;line-height:1;cursor:pointer';
    var done = function (v) { remember(v); if (bar.parentNode) bar.parentNode.removeChild(bar); };
    go.addEventListener('click', function () { remember(want); });
    stay.addEventListener('click', function () { done(page); });
    close.addEventListener('click', function () { done('none'); });
    bar.appendChild(q); bar.appendChild(go); bar.appendChild(stay); bar.appendChild(close);
    document.body.appendChild(bar);
  } catch (e) { /* never break the page */ }
})();
