import fs from 'fs';
import path from 'path';

const BASE = '/home/antigravity/odia_all_chapters';
const data = JSON.parse(fs.readFileSync(path.join(BASE, 'all_odia_chapters_mcqs.json'), 'utf8'));

const html = `<!DOCTYPE html>
<html lang="or">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ଦଶମ ଶ୍ରେଣୀ (MIL ଓଡ଼ିଆ) — All Chapters MCQ & Answer Bank</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Odia:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      min-height: 100%;
      background-color: #0B1120;
      background-image:
        radial-gradient(ellipse 80% 45% at 50% -10%, rgba(99,102,241,0.16), transparent 65%),
        radial-gradient(ellipse 60% 35% at 88% 12%, rgba(20,184,166,0.12), transparent 60%),
        linear-gradient(to right, rgba(148,163,184,0.055) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148,163,184,0.055) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
      color: #F1F5F9;
      font-family: "Plus Jakarta Sans", "Noto Sans Odia", "Lohit Odia", system-ui, sans-serif;
      line-height: 1.65;
    }
    .topbar {
      position: sticky; top: 0; z-index: 30;
      background: rgba(8, 13, 26, 0.92); backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(148,163,184,0.16);
      padding: 14px 24px;
    }
    .topbar-inner { max-width: 1320px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 14px; align-items: center; justify-content: space-between; }
    .brand h1 { font-size: 21px; color: #FFFFFF; line-height: 1.3; }
    .brand p { font-size: 13px; color: #94A3B8; }
    .stats { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .pill {
      padding: 5px 12px; border-radius: 999px; font-size: 13px; font-weight: 700;
      background: rgba(30,41,59,0.9); border: 1px solid rgba(148,163,184,0.25); color: #E2E8F0;
    }
    .pill.cyan { border-color: rgba(34,211,238,0.45); color: #67E8F9; background: rgba(6,182,212,0.14); }
    .pill.green { border-color: rgba(52,211,153,0.45); color: #6EE7B7; background: rgba(16,185,129,0.14); }
    .pill.amber { border-color: rgba(251,191,36,0.45); color: #FCD34D; background: rgba(245,158,11,0.14); }
    .layout { max-width: 1320px; margin: 0 auto; padding: 20px 24px 60px; display: grid; grid-template-columns: 310px 1fr; gap: 22px; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
    .sidebar {
      background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(148,163,184,0.16);
      border-radius: 18px; padding: 16px; height: fit-content; position: sticky; top: 88px;
    }
    @media (max-width: 900px) { .sidebar { position: static; } }
    .cat-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .cat-btn {
      padding: 5px 11px; border-radius: 999px; font-size: 12.5px; font-weight: 700; cursor: pointer;
      background: rgba(30,41,59,0.8); border: 1px solid rgba(148,163,184,0.2); color: #CBD5E1;
    }
    .cat-btn.active { background: #0EA5E9; border-color: #38BDF8; color: #082F49; }
    .ch-list { display: flex; flex-direction: column; gap: 6px; max-height: 68vh; overflow-y: auto; }
    .ch-item {
      text-align: left; width: 100%; padding: 10px 12px; border-radius: 12px; cursor: pointer;
      background: rgba(30,41,59,0.55); border: 1px solid rgba(148,163,184,0.14); color: #E2E8F0;
      transition: all 0.15s ease;
    }
    .ch-item:hover { background: rgba(30,41,59,0.95); border-color: rgba(56,189,248,0.4); }
    .ch-item.active { background: linear-gradient(135deg, rgba(14,165,233,0.24), rgba(99,102,241,0.2)); border-color: #38BDF8; }
    .ch-item .t { font-size: 14.5px; font-weight: 700; color: #FFFFFF; }
    .ch-item .m { font-size: 11.5px; color: #94A3B8; margin-top: 2px; display: flex; justify-content: space-between; }
    .toolbar {
      background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(148,163,184,0.16);
      border-radius: 16px; padding: 14px 16px; margin-bottom: 16px;
      display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;
    }
    .toolbar input[type="search"] {
      flex: 1; min-width: 220px; padding: 9px 14px; border-radius: 10px;
      background: #0B1120; border: 1px solid rgba(148,163,184,0.28); color: #F1F5F9; font-size: 14px;
    }
    .btn {
      padding: 8px 14px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer;
      border: 1px solid rgba(148,163,184,0.28); background: rgba(30,41,59,0.9); color: #E2E8F0;
    }
    .btn:hover { border-color: #38BDF8; }
    .btn.primary { background: #10B981; border-color: #34D399; color: #022C22; }
    .btn.amber { background: rgba(245,158,11,0.2); border-color: #FBBF24; color: #FDE68A; }
    .ch-header {
      background: linear-gradient(135deg, rgba(17,28,54,0.95), rgba(13,34,46,0.92));
      border: 1px solid rgba(56,189,248,0.3); border-radius: 16px; padding: 18px 22px; margin-bottom: 16px;
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center;
    }
    .ch-header h2 { font-size: 24px; color: #FFFFFF; }
    .ch-header p { font-size: 14px; color: #A5F3FC; }
    .score-bar { font-size: 14px; font-weight: 700; color: #FDE68A; }
    .q-card {
      background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(148,163,184,0.18);
      border-radius: 16px; padding: 16px 20px; margin-bottom: 14px; break-inside: avoid;
    }
    .q-top { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 8px; align-items: center; }
    .q-num { font-size: 12.5px; font-weight: 700; color: #67E8F9; background: rgba(6,182,212,0.14); padding: 2px 10px; border-radius: 999px; }
    .q-ch-tag { font-size: 11.5px; color: #FCD34D; }
    .q-text { font-size: 18px; font-weight: 700; color: #FFFFFF; margin-bottom: 12px; }
    .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    @media (max-width: 640px) { .opts { grid-template-columns: 1fr; } }
    .opt {
      display: flex; align-items: center; gap: 10px; padding: 10px 13px; border-radius: 11px;
      background: rgba(11,17,32,0.85); border: 1px solid rgba(148,163,184,0.2);
      color: #E2E8F0; font-size: 15.5px; cursor: pointer; text-align: left; width: 100%;
    }
    .opt:hover { border-color: rgba(56,189,248,0.5); }
    .opt .k {
      width: 28px; height: 28px; border-radius: 7px; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 14px; background: #1E293B; color: #38BDF8;
    }
    .opt.correct { background: rgba(6,78,59,0.75); border: 1.5px solid #34D399; color: #FFFFFF; font-weight: 700; }
    .opt.correct .k { background: #10B981; color: #022C22; }
    .opt.wrong { background: rgba(136,19,55,0.65); border: 1.5px solid #FB7185; color: #FFE4E6; }
    .opt.wrong .k { background: #F43F5E; color: #FFFFFF; }
    .ans-note {
      margin-top: 10px; padding: 8px 12px; border-radius: 9px;
      background: rgba(16,185,129,0.13); border: 1px solid rgba(52,211,153,0.35);
      color: #A7F3D0; font-size: 14px; font-weight: 700;
    }
    .src-link { color: #67E8F9; text-decoration: none; font-size: 12.5px; }
    .src-link:hover { text-decoration: underline; }
    .empty { text-align: center; padding: 48px 16px; color: #94A3B8; }
    @media print {
      body { background: #fff !important; color: #0f172a !important; }
      .topbar, .sidebar, .toolbar, .no-print { display: none !important; }
      .layout { display: block !important; padding: 0 !important; }
      .q-card, .ch-header { background: #fff !important; border: 1px solid #cbd5e1 !important; color: #0f172a !important; }
      .q-text, .ch-header h2, .opt { color: #0f172a !important; background: #fff !important; }
      .opt.correct { background: #ecfdf5 !important; border-color: #059669 !important; color: #064e3b !important; }
      .ans-note { background: #ecfdf5 !important; color: #065f46 !important; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <h1>ଦଶମ ଶ୍ରେଣୀ (MIL ଓଡ଼ିଆ) — All Chapters MCQ Bank</h1>
        <p>Imported from <strong>imroshanbarik</strong> GitHub repositories · Teacher: <strong>Roshan Barik (ରୋଶନ ବାରିକ)</strong></p>
      </div>
      <div class="stats">
        <span class="pill cyan" id="stat-ch"></span>
        <span class="pill green" id="stat-q"></span>
        <button class="btn amber no-print" onclick="window.print()">🖨 Print / PDF</button>
      </div>
    </div>
  </header>

  <main class="layout">
    <aside class="sidebar">
      <div class="cat-tabs">
        <button class="cat-btn active" data-cat="all">ସବୁ (All)</button>
        <button class="cat-btn" data-cat="poetry">ପଦ୍ୟ</button>
        <button class="cat-btn" data-cat="prose">ପ୍ରବନ୍ଧ</button>
        <button class="cat-btn" data-cat="story">ଗଳ୍ପ/ଏକାଙ୍କିକା</button>
      </div>
      <div class="ch-list" id="ch-list"></div>
    </aside>

    <section>
      <div class="toolbar no-print">
        <input type="search" id="search" placeholder="ପ୍ରଶ୍ନ, ଉତ୍ତର କିମ୍ବା ଅଧ୍ୟାୟ ଖୋଜନ୍ତୁ (Search MCQs)..." />
        <button class="btn primary" id="toggle-ans">👁 Show All Answers</button>
        <button class="btn" id="reset-quiz">↺ Reset Quiz</button>
      </div>
      <div id="content"></div>
    </section>
  </main>

  <script>
    const DATA = ${JSON.stringify(data)};
    let activeCat = 'all';
    let activeChapterId = DATA.chapters[0].id;
    let showAnswers = true;
    let searchTerm = '';
    const userAnswers = {};

    document.getElementById('stat-ch').textContent = DATA.chapterCount + ' Unique Chapters';
    document.getElementById('stat-q').textContent = DATA.totalMcqs + ' Canonical MCQs';

    function renderSidebar() {
      const box = document.getElementById('ch-list');
      const filtered = DATA.chapters.filter(c => activeCat === 'all' || c.category === activeCat);
      box.innerHTML = '';
      filtered.forEach(c => {
        const b = document.createElement('button');
        b.className = 'ch-item' + (c.id === activeChapterId ? ' active' : '');
        b.innerHTML = '<div class="t">' + c.titleOdia + '</div><div class="m"><span>' + c.categoryOdia + '</span><span>' + c.questionCount + ' MCQs</span></div>';
        b.onclick = () => { activeChapterId = c.id; searchTerm = ''; document.getElementById('search').value = ''; render(); };
        box.appendChild(b);
      });
    }

    function renderContent() {
      const box = document.getElementById('content');
      const q = searchTerm.trim().toLowerCase();
      if (q) {
        const hits = [];
        for (const c of DATA.chapters) {
          for (const it of c.questions) {
            const hay = (it.question + ' ' + Object.values(it.options).join(' ') + ' ' + c.titleOdia + ' ' + c.titleEn).toLowerCase();
            if (hay.includes(q)) hits.push({ ch: c, q: it });
          }
        }
        let html = '<div class="ch-header"><div><h2>Search Results</h2><p>' + hits.length + ' matching MCQs across all chapters</p></div></div>';
        if (!hits.length) html += '<div class="empty">No matching questions found.</div>';
        hits.forEach(({ ch, q: it }) => { html += cardHtml(ch, it, true); });
        box.innerHTML = html;
        bindOptions(box);
        return;
      }

      const ch = DATA.chapters.find(c => c.id === activeChapterId) || DATA.chapters[0];
      let attempted = 0, correct = 0;
      ch.questions.forEach(it => {
        const k = ch.id + '-' + it.id;
        if (userAnswers[k]) { attempted++; if (userAnswers[k] === it.answer) correct++; }
      });

      let html = '<div class="ch-header"><div><h2>' + ch.titleOdia + '</h2><p>' + ch.subtitle + ' · <a class="src-link" href="' + ch.sourceUrl + '" target="_blank" rel="noopener">GitHub Repo ↗</a></p></div><div class="score-bar">Quiz Score: ' + correct + ' / ' + attempted + ' attempted (' + ch.questionCount + ' total)</div></div>';
      ch.questions.forEach(it => { html += cardHtml(ch, it, false); });
      box.innerHTML = html;
      bindOptions(box);
    }

    function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

    function cardHtml(ch, it, showChTag) {
      const key = ch.id + '-' + it.id;
      const picked = userAnswers[key] || null;
      const reveal = showAnswers || picked !== null;
      let opts = '';
      for (const k of ['କ','ଖ','ଗ','ଘ']) {
        let cls = 'opt';
        if (reveal && k === it.answer) cls += ' correct';
        else if (picked === k && k !== it.answer) cls += ' wrong';
        opts += '<button type="button" class="' + cls + '" data-key="' + key + '" data-opt="' + k + '"><span class="k">' + k + '</span><span>' + esc(it.options[k]) + '</span></button>';
      }
      const tag = showChTag ? '<span class="q-ch-tag">' + esc(ch.titleOdia) + '</span>' : '';
      const note = reveal ? '<div class="ans-note">✓ ସଠିକ୍ ଉତ୍ତର: ' + it.answer + ') ' + esc(it.answerText) + '</div>' : '';
      return '<article class="q-card"><div class="q-top"><span class="q-num">ପ୍ରଶ୍ନ ' + it.id + '</span>' + tag + '</div><div class="q-text">' + esc(it.question) + '</div><div class="opts">' + opts + '</div>' + note + '</article>';
    }

    function bindOptions(root) {
      root.querySelectorAll('.opt').forEach(btn => {
        btn.onclick = () => {
          userAnswers[btn.dataset.key] = btn.dataset.opt;
          renderContent();
        };
      });
    }

    function render() {
      const btn = document.getElementById('toggle-ans');
      btn.textContent = showAnswers ? '🙈 Hide Answers (Quiz Mode)' : '👁 Show All Answers';
      renderSidebar();
      renderContent();
    }

    document.querySelectorAll('.cat-btn').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('.cat-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        activeCat = b.dataset.cat;
        const first = DATA.chapters.find(c => activeCat === 'all' || c.category === activeCat);
        if (first) activeChapterId = first.id;
        render();
      };
    });
    document.getElementById('toggle-ans').onclick = () => { showAnswers = !showAnswers; render(); };
    document.getElementById('reset-quiz').onclick = () => { Object.keys(userAnswers).forEach(k => delete userAnswers[k]); renderContent(); };
    document.getElementById('search').addEventListener('input', e => { searchTerm = e.target.value; renderContent(); });
    render();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(BASE, 'index.html'), html, 'utf8');
console.log('Interactive viewer built:', (html.length / 1024).toFixed(1), 'KB');
