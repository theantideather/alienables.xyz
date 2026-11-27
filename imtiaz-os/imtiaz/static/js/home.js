(async function () {
  "use strict";
  await I.boot();
  const shot = document.getElementById("shot");
  document.querySelectorAll(".launch-seg button").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll(".launch-seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      document.querySelectorAll(".launch-copy").forEach((c) => { c.hidden = c.dataset.for !== b.dataset.shot; });
      shot.src = `/static/shots/${b.dataset.shot}.png`;
      shot.alt = `Imtiaz OS ${b.textContent}`;
    };
  });
  const AR = {
    ".hero-h": "لكل اجتماع مكان.<br>ولكل مكتب اسم.",
    ".hero-p": "يدير امتياز OS قاعاتك ومكاتبك من مخطط حي واحد. ابحث، احجز، وادخل. يعمل على خادمك، بالعربية والإنجليزية.",
    "#videos .sec-h": "أربعة تسجيلات قصيرة للتطبيق الحقيقي.",
    "#why .sec-h": "ثلاث مشكلات في كل مكتب كبير، محلولة من اليوم الأول.",
    "#beacon .sec-h": "بيكون: شاشة باب يمكنك التحدث إليها.",
    "#security .sec-h": "سهل للموظفين. جاهز لفريق التقنية.",
    "#arabic .sec-h": "مبني من اليمين إلى اليسار منذ البداية.",
    "#deploy .sec-h": "خدمة بايثون واحدة. ملف قاعدة بيانات واحد.",
    "#faq .sec-h": "ما يسأله المشترون.",
    ".end .sec-h": "جرّبه بنفسك.",
  };
  const btn = document.getElementById("home-ar");
  const orig = {};
  btn.onclick = () => {
    const toAr = document.documentElement.dir !== "rtl";
    document.documentElement.dir = toAr ? "rtl" : "ltr";
    document.documentElement.lang = toAr ? "ar" : "en";
    for (const [sel, txt] of Object.entries(AR)) {
      const el = document.querySelector(sel); if (!el) continue;
      if (!(sel in orig)) orig[sel] = el.innerHTML;
      el.innerHTML = toAr ? txt : orig[sel];
    }
    btn.textContent = toAr ? "Switch back to English" : "Switch this page to Arabic";
  };
})();
