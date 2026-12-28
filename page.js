{
  const $ = (q, r = document) => r.querySelector(q);
  const FOLDER = 'ملفاتي الخاصة';
  const doc = (c, inner) => `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" stroke="#b9c3d6" stroke-width="1.5" d="M10 4h20l9 9v31H10z"/><path fill="#dfe5f0" d="M30 4v9h9z"/><rect x="5" y="24" width="28" height="13" rx="2.5" fill="${c}"/>${inner || ''}</svg>`;
  const tag = t => `<text x="19" y="34" text-anchor="middle" font-family="Segoe UI,Arial" font-size="9.5" font-weight="700" fill="#fff">${t}</text>`;
  const icon = {
    dir: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#e0a33c" d="M4 12a4 4 0 0 1 4-4h11l5 5h16a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path fill="#ffd27a" d="M4 19h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/></svg>',
    vid: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="9" width="40" height="30" rx="4" fill="#5b3f78"/><path fill="#fff" d="m20 17 12 7-12 7z"/></svg>',
    pdf: doc('#b8323a', tag('PDF')), xls: doc('#227a4b', tag('XLS')), doc: doc('#2f62b5', tag('DOC')),
    app: '<img src="img/icon.png" alt="">'
  };
  const mine = [['dir', 'صور العيد'], ['vid', 'رحلة البر'], ['pdf', 'عقد الإيجار'], ['xls', 'ميزانية البيت'], ['doc', 'السيرة الذاتية']];
  const notes = ['تختفي الملفات فورًا، ومن يجدها لا تُفتح معه.', 'تُشفَّر الملفات الصغيرة كاملة، ومن الكبيرة أولها وآخرها فقط.', 'يُشفَّر كل محتوى الملفات. الأقوى والأبطأ.'];
  let secret = '';

  const files = $('#files'), app = $('#app'), form = $('#form'), fort = $('.fort');
  function show(locked, guarded) {
    const list = locked ? [['app', FOLDER]] : [...mine, ['app', guarded ? FOLDER : 'الحصن']];
    files.innerHTML = list.map(([k, n]) => `<li>${icon[k]}<span>${n}</span></li>`).join('');
    $('#count').textContent = locked ? 'عنصر واحد' : '6 عناصر';
    fort.classList.toggle('lit', !locked);
  }
  function head(title, sub, open) { $('#t').textContent = title; $('#s').textContent = sub; app.classList.toggle('open', !!open); }
  const field = (id, t) => `<label for="${id}">${t}</label><input type="password" id="${id}" autocomplete="off">`;
  const err = m => { $('#err').textContent = m; };
  const go = (id, f) => { $('#' + id).onclick = f; };

  function setup(first) {
    show(false, false); head(FOLDER, '40 ملفًا، 115 ميغابايت');
    form.innerHTML = field('p1', 'كلمة المرور') + field('p2', 'تأكيد كلمة المرور')
      + `<fieldset><legend>طريقة القفل</legend>${['فوري', 'تشفير سريع', 'تشفير كامل'].map((m, i) => `<label><input type="radio" name="mode" value="${i}"${i ? '' : ' checked'}>${m}</label>`).join('')}</fieldset>
        <p class="note" id="note">${notes[0]}</p><p class="err" id="err" role="alert"></p><button class="main">اقفل المجلد</button>`;
    $('#p1').value = $('#p2').value = '1234';
    form.onchange = e => { if (e.target.name === 'mode') $('#note').textContent = notes[e.target.value]; };
    form.onsubmit = e => {
      e.preventDefault(); const a = $('#p1').value;
      if (!a) return err('اكتب كلمة المرور.');
      if (a !== $('#p2').value) return err('الكلمتان غير متطابقتين.');
      secret = a; locked();
    };
    if (!first) $('#p1').focus();
  }
  function locked() {
    show(true); head('المجلد مقفل', FOLDER);
    form.innerHTML = '<p>أُخفيت الملفات. لفتحه شغّل البرنامج الباقي في المجلد.</p><button class="main" id="b1">افتحه الآن</button>';
    form.onsubmit = e => { e.preventDefault(); ask(); }; $('#b1').focus({ preventScroll: true });
  }
  function ask() {
    head(FOLDER, 'هذا المجلد مقفل');
    form.innerHTML = field('p3', 'كلمة المرور') + '<p class="err" id="err" role="alert"></p><button class="main">افتح المجلد</button>';
    if (secret === '1234') $('#p3').value = secret;
    form.onsubmit = e => { e.preventDefault(); $('#p3').value === secret ? opened() : err('كلمة المرور غير صحيحة.'); };
    $('#p3').focus({ preventScroll: true });
  }
  function opened() {
    show(false, true); head('المجلد مفتوح', FOLDER, true);
    form.innerHTML = '<button type="button" id="b1">تصغير لشريط المهام</button><button type="button" class="main" id="b2">استعادة الحماية</button><button type="button" id="b3">إلغاء الحماية</button><p class="note" id="err" role="status"></p>';
    form.onsubmit = e => e.preventDefault();
    go('b1', () => err('في جهازك يختفي البرنامج بجوار الساعة ويبقى المجلد مفتوحًا.')); go('b2', locked); go('b3', () => setup());
    $('#b2').focus({ preventScroll: true });
  }
  setup(true);

  let n = 7; const rnd = () => (n = n * 16807 % 2147483647) / 2147483647;
  $('.stars').innerHTML = Array.from({ length: 90 }, () => { const y = rnd() ** 1.5; return `<circle cx="${(rnd() * 100).toFixed(1)}%" cy="${(y * 96).toFixed(1)}%" r="${(.5 + rnd() * 1.1).toFixed(1)}" opacity="${((1 - y) * (.4 + rnd() * .6)).toFixed(2)}"/>`; }).join('');
}
