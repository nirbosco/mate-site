/* Mate: step-by-step animated demo (Windows / Mac). No dependencies.
   The screens are illustrations of the real ones, not recordings. */
(function () {
  'use strict';

  // ---------- small UI builders (screen content is LTR, like the real OS) ----------
  function winChrome(os, title, body, style, cls) {
    var bar = os === 'mac'
      ? '<div class="d-bar"><span class="d-dots"><i></i><i></i><i></i></span><span class="d-title">' + title + '</span></div>'
      : '<div class="d-bar"><span class="d-title">' + title + '</span><span class="d-ctl">&#8212;&nbsp;&nbsp;&#9744;&nbsp;&nbsp;&#10005;</span></div>';
    return '<div class="d-w ' + (cls || '') + '" style="' + (style || '') + '">' + bar + '<div class="d-body">' + body + '</div></div>';
  }
  function browser(os, url, body, style, id) {
    return winChrome(os, '', '<div class="d-url">' + url + '</div><div class="d-page">' + body + '</div>', style, 'd-browser" id="' + (id || ''));
  }
  function claudeApp(os, chat, style, id) {
    return winChrome(os, 'Claude',
      '<div class="d-app"><div class="d-tabs"><span>Chat</span><span id="tabCode" class="d-tab">Code</span></div>' + chat + '</div>',
      style, 'd-claude" id="' + (id || 'app'));
  }
  function term(os, lines, style, id) {
    return winChrome(os, os === 'mac' ? 'Terminal' : 'Windows PowerShell',
      '<div class="d-term" id="' + (id || 'term') + '">' + lines + '</div>', style, 'd-termw');
  }
  function files(os, path, items, style, id, wcls) {
    var side = os === 'mac'
      ? '<div class="d-side"><b>Favorites</b><span>Applications</span><span id="sideDl">Downloads</span><span id="sideHome">&#8962; dana</span></div>'
      : '<div class="d-side"><span>&#11088; Quick access</span><span id="sideDl">&#11015; Downloads</span><span>&#128187; This PC</span></div>';
    var rows = items.map(function (it) {
      return '<div class="d-file ' + (it.cls || '') + '" id="' + (it.id || '') + '"><span class="d-ico">' + (it.zip ? '&#128230;' : '&#128193;') + '</span>' + it.name + '</div>';
    }).join('');
    return winChrome(os, os === 'mac' ? path : 'File Explorer',
      (os === 'mac' ? '' : '<div class="d-url" id="furl">' + path + '</div>') + '<div class="d-files">' + side + '<div class="d-list" id="' + (id || 'list') + '">' + rows + '</div></div>',
      style, 'd-fx' + (wcls ? ' ' + wcls : ''));
  }
  var W = 'top:40px;left:90px;width:780px;height:440px;';

  // ---------- scenes ----------
  // action: [verb, selector, arg]. verbs: wait, move, click, rclick, type, show, hide, add, cap, html, drag
  function scenes(os) {
    var mac = os === 'mac';
    var S = [];

    S.push({ step: 1, title: 'מנוי Claude',
      cap: 'נכנסים ל-claude.ai, ובוחרים מנוי Pro.',
      html: browser(os, 'claude.ai/upgrade',
        '<div class="d-center"><h4>Choose your plan</h4><div class="d-plans">' +
        '<div class="d-plan">Free</div><div class="d-plan" id="pro"><b>Pro</b><small>Claude Code included</small></div><div class="d-plan">Max</div></div>' +
        '<div class="d-btn" id="up">Upgrade</div><div class="d-ok hidden" id="ok1">&#10003; Your plan: Pro</div></div>', W),
      act: [['wait', 500], ['move', '#pro'], ['click', '#pro'], ['add', '#pro', 'sel'], ['move', '#up'], ['click', '#up'], ['show', '#ok1'],
        ['cap', 'ליד השם שלכם יופיע Pro. זה הסימן שהצלחתם.'], ['wait', 1200]] });

    S.push({ step: 2, title: 'אפליקציית Claude',
      cap: 'מורידים את אפליקציית Claude למחשב מ-claude.ai/download.',
      html: browser(os, 'claude.ai/download',
        '<div class="d-center"><h4>Download Claude</h4><div class="d-btn" id="dlapp">Download for ' + (mac ? 'Mac' : 'Windows') + '</div>' +
        '<div class="d-bar2 hidden" id="prog"><i></i></div></div>', W) +
        claudeApp(os, '<div class="d-empty">Sign in to continue</div>', 'top:70px;left:150px;width:680px;height:400px;', 'app2').replace('class="d-w', 'class="d-w hidden'),
      act: [['wait', 400], ['move', '#dlapp'], ['click', '#dlapp'], ['show', '#prog'], ['add', '#prog', 'run'], ['wait', 1500],
        ['cap', mac ? 'פותחים את הקובץ שירד, וגוררים את Claude לתיקיית Applications.' : 'פותחים את הקובץ שירד ומאשרים את ההתקנה.'], ['wait', 700],
        ['show', '#app2'], ['cap', 'פותחים את האפליקציה ומתחברים. למעלה יש לשונית Code: שם Mate עובדת.'], ['move', '#app2 #tabCode'], ['add', '#app2 #tabCode', 'hl'], ['wait', 1500]] });

    if (mac) {
      S.push({ step: 3, title: 'Python ו-Git',
        cap: 'פותחים Terminal (⌘ + רווח, כותבים Terminal) ומדביקים שורה אחת.',
        html: term(os, '<div><span class="p">dana@Mac ~ %</span> <span id="t1"></span></div>', W) +
          winChrome(os, '', '<div class="d-center"><p>The "xcode-select" command requires the command line developer tools. Would you like to install the tools now?</p><div class="d-btn" id="inst">Install</div><div class="d-bar2 hidden" id="prog3"><i></i></div></div>',
            'top:150px;left:260px;width:440px;height:230px;', 'hidden" id="xdlg'),
        act: [['wait', 400], ['type', '#t1', 'xcode-select --install'], ['wait', 300], ['show', '#xdlg'], ['move', '#inst'], ['click', '#inst'],
          ['show', '#prog3'], ['add', '#prog3', 'run'], ['cap', 'בחלון של Apple לוחצים Install. זה מתקין את Python ואת Git, ולוקח כמה דקות.'], ['wait', 2200]] });
      S.push({ step: 3, title: 'Node.js',
        cap: 'ב-nodejs.org מורידים את הגרסה שמסומנת LTS.',
        html: browser(os, 'nodejs.org', '<div class="d-center"><h4>Node.js</h4><div class="d-btn" id="lts">Download Node.js (LTS)</div></div>', W) +
          winChrome(os, 'Install Node.js', '<div class="d-center"><p id="nmsg">Introduction</p><div class="d-btn" id="cont">Continue</div></div>', 'top:130px;left:250px;width:460px;height:250px;', 'hidden" id="pkg'),
        act: [['wait', 300], ['move', '#lts'], ['click', '#lts'], ['wait', 400], ['show', '#pkg'],
          ['cap', 'פותחים את הקובץ ולוחצים Continue עד הסוף. המחשב יבקש את סיסמת הכניסה למק.'],
          ['move', '#cont'], ['click', '#cont'], ['html', '#nmsg', 'License'], ['click', '#cont'], ['html', '#nmsg', 'Installation type'], ['click', '#cont'],
          ['html', '#nmsg', '&#10003; The installation was completed successfully.'], ['html', '#cont', 'Close'], ['wait', 1200]] });
      S.push({ step: 3, title: 'בדיקה',
        cap: 'בודקים בחלון Terminal ששתי התוכנות מותקנות.',
        html: term(os, '<div><span class="p">dana@Mac ~ %</span> <span id="t1"></span></div><div id="o1" class="hidden">Python 3.13.1</div>' +
          '<div id="l2" class="hidden"><span class="p">dana@Mac ~ %</span> <span id="t2"></span></div><div id="o2" class="hidden">v24.14.0</div>', W),
        act: [['wait', 300], ['type', '#t1', 'python3 --version'], ['show', '#o1'], ['show', '#l2'], ['type', '#t2', 'node --version'], ['show', '#o2'],
          ['cap', 'שתי שורות עם מספרי גרסה: הכול מוכן.'], ['wait', 1500]] });
    } else {
      S.push({ step: 3, title: 'Python',
        cap: 'פותחים את Microsoft Store ומחפשים Python.',
        html: winChrome(os, 'Microsoft Store', '<div class="d-url" id="srch"></div><div class="d-store hidden" id="res"><div class="d-card"><b>Python 3.13</b><small>Python Software Foundation</small><div class="d-btn" id="get">Get</div></div></div>', W),
        act: [['wait', 300], ['type', '#srch', 'Python'], ['show', '#res'], ['move', '#get'], ['click', '#get'], ['html', '#get', 'Installing...'], ['wait', 1300],
          ['html', '#get', '&#10003; Installed'], ['cap', 'בוחרים את הגרסה החדשה ביותר שמתחילה ב-3, ולוחצים Get.'], ['wait', 1200]] });
      S.push({ step: 3, title: 'Node.js ו-Git',
        cap: 'ב-nodejs.org מורידים את הגרסה שמסומנת LTS.',
        html: browser(os, 'nodejs.org', '<div class="d-center"><h4>Node.js</h4><div class="d-btn" id="lts">Download Node.js (LTS)</div></div>', W) +
          winChrome(os, 'Setup', '<div class="d-center"><p id="nmsg">Welcome to the Setup Wizard</p><div class="d-btn" id="next">Next</div></div>', 'top:130px;left:250px;width:460px;height:250px;', 'hidden" id="wiz'),
        act: [['wait', 300], ['move', '#lts'], ['click', '#lts'], ['wait', 400], ['show', '#wiz'],
          ['cap', 'פותחים את הקובץ שירד ולוחצים Next בכל המסכים, בלי לשנות כלום.'],
          ['move', '#next'], ['click', '#next'], ['html', '#nmsg', 'End-User License Agreement'], ['click', '#next'], ['html', '#nmsg', 'Ready to install'], ['click', '#next'],
          ['html', '#nmsg', '&#10003; Completed'], ['html', '#next', 'Finish'], ['wait', 600],
          ['cap', 'אותו דבר עם Git מהאתר git-scm.com: מורידים, ולוחצים Next עד הסוף.'], ['wait', 1600]] });
      S.push({ step: 3, title: 'בדיקה',
        cap: 'פותחים PowerShell (כפתור התחל, כותבים PowerShell) ובודקים.',
        html: term(os, '<div><span class="p">PS C:\\Users\\dana&gt;</span> <span id="t1"></span></div><div id="o1" class="hidden">Python 3.13.1</div>' +
          '<div id="l2" class="hidden"><span class="p">PS C:\\Users\\dana&gt;</span> <span id="t2"></span></div><div id="o2" class="hidden">v24.14.0</div>', W),
        act: [['wait', 300], ['type', '#t1', 'python3 --version'], ['show', '#o1'], ['show', '#l2'], ['type', '#t2', 'node --version'], ['show', '#o2'],
          ['cap', 'שתי שורות עם מספרי גרסה: הכול מוכן.'], ['wait', 1500]] });
    }

    // step 4: download + extract
    S.push({ step: 4, title: 'הורדה',
      cap: 'באתר הזה לוחצים "הורדת Mate". הקובץ mate.zip יורד לתיקיית ההורדות.',
      html: browser(os, 'mate.nirbosco.com', '<div class="d-center" dir="rtl"><h4>מדריך התקנה והפעלה של Mate</h4><div class="d-btn" id="dlm">הורדת Mate</div><div class="d-ok hidden" id="dlok">mate.zip &#10003;</div></div>', W),
      act: [['wait', 300], ['move', '#dlm'], ['click', '#dlm'], ['show', '#dlok'], ['wait', 1300]] });

    if (mac) {
      S.push({ step: 4, title: 'פריסה',
        cap: 'ב-Downloads לוחצים פעמיים על mate.zip. מופיעה תיקייה בשם Mate.',
        html: files(os, 'Downloads', [{ name: 'mate.zip', zip: 1, id: 'zip' }, { name: 'Mate', id: 'mf', cls: 'hidden' }], 'top:40px;left:40px;width:500px;height:330px;', 'dl') +
          files(os, 'dana', [{ name: 'Desktop' }, { name: 'Documents' }, { name: 'Downloads' }, { name: 'Mate', id: 'mh', cls: 'hidden' }], 'top:170px;left:430px;width:500px;height:330px;', 'home', 'hidden" id="homew'),
        act: [['wait', 300], ['move', '#zip'], ['click', '#zip'], ['click', '#zip'], ['show', '#mf'], ['add', '#mf', 'hl'], ['wait', 700],
          ['cap', 'פותחים חלון Finder חדש ולוחצים ⌘ + ⇧ + H: זו תיקיית הבית שלכם.'], ['show', '#homew'], ['wait', 900],
          ['cap', 'גוררים את Mate לתיקיית הבית. לא ל-Documents ולא ל-iCloud.'], ['move', '#mf'], ['drag', '#mf', '#home'], ['hide', '#mf'], ['show', '#mh'], ['add', '#mh', 'hl'], ['wait', 1600]] });
    } else {
      S.push({ step: 4, title: 'חילוץ',
        cap: 'בתיקיית ההורדות: כפתור ימני על mate.zip, ובוחרים "Extract All".',
        html: files(os, 'This PC > Downloads', [{ name: 'mate.zip', zip: 1, id: 'zip' }], W, 'dl') +
          '<div class="d-ctx hidden" id="ctx" style="top:170px;left:420px;"><div>Open</div><div id="xall">Extract All...</div><div>Copy</div><div>Delete</div></div>' +
          winChrome(os, 'Extract Compressed (Zipped) Folders', '<div class="d-pad"><p>Files will be extracted to this folder:</p><div class="d-input" id="path">C:\\Users\\dana\\Downloads\\mate</div><div class="d-btn" id="ext">Extract</div></div>',
            'top:150px;left:230px;width:520px;height:230px;', 'hidden" id="xd'),
        act: [['wait', 300], ['move', '#zip'], ['rclick', '#zip'], ['show', '#ctx'], ['move', '#xall'], ['click', '#xall'], ['hide', '#ctx'], ['show', '#xd'],
          ['cap', 'מוחקים את הנתיב שבתיבה וכותבים במקומו C:\\ ואז Extract.'], ['move', '#path'], ['click', '#path'], ['html', '#path', ''], ['type', '#path', 'C:\\'],
          ['move', '#ext'], ['click', '#ext'], ['wait', 500]] });
      S.push({ step: 4, title: 'בדיקה',
        cap: 'נפתחת התיקייה C:\\ ובתוכה Mate. זה המקום הקבוע שלה, מחוץ ל-OneDrive.',
        html: files(os, 'This PC > Local Disk (C:)', [{ name: 'Program Files' }, { name: 'Users' }, { name: 'Windows' }, { name: 'Mate', id: 'mc', cls: 'hl' }], W, 'cdrive'),
        act: [['wait', 300], ['move', '#mc'], ['click', '#mc'], ['click', '#mc'],
          ['html', '#furl', 'This PC > Local Disk (C:) > Mate'], ['html', '#cdrive', '<div class="d-file">&#128193; .claude</div><div class="d-file">&#128193; core</div><div class="d-file">&#128193; user</div><div class="d-file">&#128196; AGENTS.md</div><div class="d-file">&#128196; README.md</div>'],
          ['cap', 'בפנים רואים קבצים כמו AGENTS.md. אם כן, הפריסה הצליחה.'], ['wait', 1600]] });
    }

    // step 5: open in Claude
    var folder = mac ? '/Users/dana/Mate' : 'C:\\Mate';
    S.push({ step: 5, title: 'פתיחה ב-Claude',
      cap: 'באפליקציית Claude עוברים ללשונית Code ופותחים שיחה חדשה.',
      html: claudeApp(os, '<div class="d-empty"><div class="d-btn" id="pick">Select folder</div><div class="d-ok hidden" id="picked">&#128193; ' + folder + '</div></div>', W) +
        files(os, 'Select folder', [{ name: mac ? 'Desktop' : 'Program Files' }, { name: mac ? 'Downloads' : 'Users' }, { name: 'Mate', id: 'mpick' }], 'top:120px;left:230px;width:520px;height:300px;', 'pk', 'hidden" id="pkw') +
        winChrome(os, '', '<div class="d-center"><p>Do you trust the files in this folder?</p><div class="d-btn" id="trust">Yes, I trust this folder</div></div>', 'top:180px;left:280px;width:420px;height:200px;', 'hidden" id="tr'),
      act: [['wait', 300], ['move', '#tabCode'], ['click', '#tabCode'], ['add', '#tabCode', 'hl'], ['move', '#pick'], ['click', '#pick'], ['show', '#pkw'],
        ['cap', 'בוחרים את התיקייה Mate עצמה (' + folder + '), לא את התיקייה שמעליה.'], ['move', '#mpick'], ['click', '#mpick'], ['add', '#mpick', 'hl'], ['wait', 500], ['hide', '#pkw'],
        ['show', '#tr'], ['cap', 'Claude שואל אם לסמוך על התיקייה. מאשרים.'], ['move', '#trust'], ['click', '#trust'], ['hide', '#tr'], ['hide', '#pick'], ['show', '#picked'], ['wait', 1200]] });

    // step 6: onboarding
    S.push({ step: 6, title: '"תכיר אותי"',
      cap: 'כותבים בשיחה: תכיר אותי.',
      html: claudeApp(os, '<div class="d-chat" dir="rtl"><div class="d-msgs" id="msgs"></div><div class="d-compose"><span id="cmp"></span></div></div>', W),
      act: [['add', '#tabCode', 'hl'], ['wait', 400], ['move', '#cmp'], ['click', '#cmp'], ['type', '#cmp', 'תכיר אותי'], ['wait', 300],
        ['html', '#msgs', '<div class="d-me">תכיר אותי</div>'], ['html', '#cmp', ''], ['wait', 700],
        ['html', '#msgs', '<div class="d-me">תכיר אותי</div><div class="d-ai">נעים מאוד! אני ראש המטה של Mate. אשאל עד שבע שאלות קצרות, אחת בכל פעם.<br><b>שאלה 1:</b> במה אתם עובדים, ומה ממלא לכם את השבוע?</div>'],
        ['cap', 'Mate שואלת שאלות קצרות, לומדת מי אתם, ובסוף מציעה משימה אמיתית ראשונה.'], ['wait', 2600]] });

    return S;
  }

  // ---------- player ----------
  function Player(root) {
    this.root = root;
    this.stage = root.querySelector('.d-stage');
    this.screen = root.querySelector('.d-screen');
    this.capEl = root.querySelector('.d-cap');
    this.labelEl = root.querySelector('.d-label');
    this.chips = root.querySelector('.d-chips');
    this.playBtn = root.querySelector('.d-play');
    this.cursor = root.querySelector('.d-cursor');
    this.os = 'win'; this.i = 0; this.playing = false; this.run = 0;
    var self = this;
    this.playBtn.addEventListener('click', function () { self.playing ? self.pause() : self.play(); });
    root.querySelector('.d-prev').addEventListener('click', function () { self.go(self.i - 1, self.playing); });
    root.querySelector('.d-next').addEventListener('click', function () { self.go(self.i + 1, self.playing); });
    root.querySelector('.d-big').addEventListener('click', function () { self.play(); });
    window.addEventListener('resize', function () { self.fit(); });
    this.fit();
  }
  Player.prototype.fit = function () {
    var w = this.stage.clientWidth; this.scale = w / 960;
    this.screen.style.transform = 'scale(' + this.scale + ')';
    this.stage.style.height = (540 * this.scale) + 'px';
  };
  Player.prototype.setOS = function (os) { this.os = os; this.S = scenes(os); this.drawChips(); this.go(0, false); };
  Player.prototype.drawChips = function () {
    var self = this;
    this.chips.innerHTML = this.S.map(function (s, k) { return '<button type="button" data-k="' + k + '" title="' + s.title + '"><span>' + s.step + '</span>' + s.title + '</button>'; }).join('');
    this.chips.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { self.go(+b.dataset.k, true); }); });
  };
  Player.prototype.playStep = function (step) {
    for (var k = 0; k < this.S.length; k++) if (this.S[k].step === step) { this.go(k, true); break; }
    this.root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  Player.prototype.play = function () {
    this.root.classList.add('started');
    if (this.done) { this.done = false; this.go(0, true); return; }
    this.playing = true; this.playBtn.textContent = '❚❚'; this.playBtn.setAttribute('aria-label', 'השהיה');
    if (this.resume) { var r = this.resume; this.resume = null; r(); } else if (!this.active) this.go(this.i, true);
  };
  Player.prototype.pause = function () { this.playing = false; this.playBtn.textContent = '▶'; this.playBtn.setAttribute('aria-label', 'הפעלה'); };
  Player.prototype.go = function (k, autoplay) {
    if (k < 0 || k >= this.S.length) return;
    this.run++; this.resume = null; this.i = k; this.done = false;
    var s = this.S[k];
    this.screen.querySelector('.d-desk').innerHTML = s.html;
    this.capEl.textContent = s.cap;
    this.labelEl.textContent = 'שלב ' + s.step + ' מתוך 6 · ' + s.title;
    this.chips.querySelectorAll('button').forEach(function (b, j) { b.classList.toggle('on', j === k); });
    this.cursor.style.transition = 'none'; this.cursor.style.transform = 'translate(480px,300px)'; this.cx = 480; this.cy = 300;
    if (autoplay) { this.root.classList.add('started'); this.playing = true; this.playBtn.textContent = '❚❚'; }
    this.exec(this.run);
  };
  Player.prototype.gate = function (run) {
    var self = this;
    return new Promise(function (res) { if (self.playing) res(); else self.resume = res; }).then(function () { if (run !== self.run) throw 0; });
  };
  Player.prototype.sleep = function (ms, run) {
    var self = this;
    return new Promise(function (r) { setTimeout(r, ms); }).then(function () { return self.gate(run); });
  };
  Player.prototype.el = function (sel) { return this.screen.querySelector(sel); };
  Player.prototype.pos = function (el) {
    var r = el.getBoundingClientRect(), sr = this.screen.getBoundingClientRect();
    return { x: (r.left - sr.left + r.width / 2) / this.scale, y: (r.top - sr.top + r.height / 2) / this.scale };
  };
  Player.prototype.moveTo = function (x, y, ms) {
    this.cursor.style.transition = 'transform ' + ms + 'ms cubic-bezier(.3,.7,.3,1)';
    this.cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)'; this.cx = x; this.cy = y;
  };
  Player.prototype.exec = async function (run) {
    var self = this, s = this.S[this.i];
    this.active = true;
    try {
      await this.gate(run);
      for (var a = 0; a < s.act.length; a++) {
        var v = s.act[a], verb = v[0], el = v[1] && verb !== 'wait' && verb !== 'cap' ? this.el(v[1]) : null;
        if (verb === 'wait') await this.sleep(v[1], run);
        else if (verb === 'cap') { this.capEl.textContent = v[1]; await this.sleep(500, run); }
        else if (verb === 'move' && el) { var p = this.pos(el); this.moveTo(p.x, p.y, 750); await this.sleep(850, run); }
        else if ((verb === 'click' || verb === 'rclick') && el) {
          this.cursor.classList.add('down'); await this.sleep(160, run); this.cursor.classList.remove('down');
          el.classList.add('pressed'); setTimeout(function (e) { e.classList.remove('pressed'); }, 250, el); await this.sleep(300, run);
        }
        else if (verb === 'type' && el) { for (var c = 0; c < v[2].length; c++) { el.textContent += v[2][c]; await this.sleep(85, run); } await this.sleep(300, run); }
        else if (verb === 'show' && el) { el.classList.remove('hidden'); await this.sleep(450, run); }
        else if (verb === 'hide' && el) { el.classList.add('hidden'); await this.sleep(200, run); }
        else if (verb === 'add' && el) { el.classList.add(v[2]); await this.sleep(250, run); }
        else if (verb === 'html' && el) { el.innerHTML = v[2]; await this.sleep(350, run); }
        else if (verb === 'drag' && el) {
          var to = this.pos(this.el(v[2])), ghost = el.cloneNode(true);
          ghost.className = 'd-file d-ghost'; ghost.removeAttribute('id'); this.screen.appendChild(ghost);
          ghost.style.transform = 'translate(' + (this.cx - 40) + 'px,' + (this.cy - 14) + 'px)';
          this.cursor.classList.add('down'); await this.sleep(200, run);
          ghost.style.transition = 'transform 1100ms cubic-bezier(.3,.7,.3,1)'; ghost.style.transform = 'translate(' + (to.x - 40) + 'px,' + (to.y - 14) + 'px)';
          this.moveTo(to.x, to.y, 1100); await this.sleep(1200, run); this.cursor.classList.remove('down'); ghost.remove();
        }
      }
      await this.sleep(1300, run);
      this.active = false;
      if (this.i < this.S.length - 1) this.go(this.i + 1, true);
      else { this.pause(); this.done = true; this.capEl.textContent = 'זהו. Mate מותקנת ועובדת. מכאן כותבים לה בעברית רגילה, כמו לעמית לעבודה.'; window.__demoDone = true; }
    } catch (e) { if (run === this.run) this.active = false; else if (this.run !== run) { /* superseded */ } }
  };

  window.MateDemo = Player;
})();
