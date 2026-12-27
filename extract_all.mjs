import fs from 'fs';
import path from 'path';
import vm from 'vm';

const BASE = '/home/antigravity/odia_all_chapters';
const RAW = path.join(BASE, 'raw');
const KEYS = ['କ', 'ଖ', 'ଗ', 'ଘ'];

const CHAPTER_META = [
  // Poetry (ପଦ୍ୟ)
  {
    id: 'bande-utkala-janani',
    repo: 'bande-utkala-janan',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ବନ୍ଦେ ଉତ୍କଳ ଜନନୀ',
    titleEn: 'Bande Utkala Janani',
    category: 'poetry',
    categoryOdia: 'ପଦ୍ୟ',
    authorOdia: 'କାନ୍ତକବି ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ର',
  },
  {
    id: 'bhimanka-singhanada-radi',
    repo: 'bhimanka-singhanada-radi',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ଭୀମଙ୍କ ସିଂହନାଦ ରଡ଼ି',
    titleEn: 'Bhimanka Singhanada Radi',
    category: 'poetry',
    categoryOdia: 'ପଦ୍ୟ',
    authorOdia: 'ଆଦିକବି ସାରଳା ଦାସ',
  },
  {
    id: 'raghavanka-lanka-jatranukula',
    repo: 'raghavanka-lanka-jatranukula',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ରାଘବଙ୍କ ଲଙ୍କା ଯାତ୍ରାନୁକୂଳ',
    titleEn: 'Raghavanka Lanka Jatranukula',
    category: 'poetry',
    categoryOdia: 'ପଦ୍ୟ',
    authorOdia: 'କବିସମ୍ରାଟ ଉପେନ୍ଦ୍ର ଭଞ୍ଜ',
  },
  {
    id: 'mangale-aila-usha',
    repo: 'mangale-aila-usha-mcq',
    file: 'script.js',
    varName: 'questions',
    titleOdia: 'ମଙ୍ଗଳେ ଅଇଲା ଉଷା',
    titleEn: 'Mangale Aila Usha',
    category: 'poetry',
    categoryOdia: 'ପଦ୍ୟ',
    authorOdia: 'ସ୍ଵଭାବକବି ଗଙ୍ଗାଧର ମେହେର',
  },
  // Prose (ପ୍ରବନ୍ଧ)
  {
    id: 'janmabhumi',
    repo: 'janmabhumi-mcq',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ଜନ୍ମଭୂମି',
    titleEn: 'Janmabhumi',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ଡଃ କୃଷ୍ଣଚନ୍ଦ୍ର ପାଣିଗ୍ରାହୀ',
  },
  {
    id: 'kantakabi',
    repo: 'kantakabi',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'କାନ୍ତକବି ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ର',
    titleEn: 'Kantakabi Laxmikanta Mohapatra',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ଜୀବନୀ ଓ ସାହିତ୍ୟକୃତି',
  },
  {
    id: 'odia-sahitya-katha',
    repo: 'odia-sahitya-katha',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ଓଡ଼ିଆ ସାହିତ୍ୟ କଥା',
    titleEn: 'Odia Sahitya Katha',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ଓଡ଼ିଆ ସାହିତ୍ୟ ଇତିହାସ ଓ ସ୍ରଷ୍ଟା ଭିତ୍ତିକ',
  },
  {
    id: 'naren-ru-vivekananda',
    repo: 'naren-ru-vivekananda',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ନରେନ୍‌ରୁ ବିବେକାନନ୍ଦ',
    titleEn: 'Naren ru Vivekananda',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ଶରତ କୁମାର ମହାନ୍ତି',
  },
  {
    id: 'matrubhasa-o-lokashikshya',
    repo: 'matrubhasa-o-lokashikshya',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ମାତୃଭାଷା ଓ ଲୋକଶିକ୍ଷା',
    titleEn: 'Matrubhasa O Lokashikshya',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ଗୋଲକ ବିହାରୀ ଧଳ',
  },
  {
    id: 'sabhyata-o-bigyana',
    repo: 'sabhyata-o-bigyana',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ସଭ୍ୟତା ଓ ବିଜ୍ଞାନ',
    titleEn: 'Sabhyata O Bigyana',
    category: 'prose',
    categoryOdia: 'ପ୍ରବନ୍ଧ',
    authorOdia: 'ବଂଶୀଧର ସାମନ୍ତରାୟ',
  },
  // Story & Play (ଗଳ୍ପ / ଏକାଙ୍କିକା)
  {
    id: 'bela-ashwattha-batabruksha',
    repo: 'bela-ashwattha-batabruksha',
    file: 'questions.js',
    varName: 'quizData',
    titleOdia: 'ବେଲ, ଅଶ୍ଵତ୍‌ଥ ଓ ବଟବୃକ୍ଷ',
    titleEn: 'Bela Ashwattha Batabruksha',
    category: 'story',
    categoryOdia: 'ଗଳ୍ପ',
    authorOdia: 'ରବି ପଟ୍ଟନାୟକ',
  },
  {
    id: 'phalgu',
    repo: 'phalgu',
    file: 'script.js',
    varName: 'questions',
    titleOdia: 'ଫଲଗୁ',
    titleEn: 'Phalgu (One-Act Play)',
    category: 'story',
    categoryOdia: 'ଏକାଙ୍କିକା',
    authorOdia: 'ଏକାଙ୍କିକା',
  },
  {
    id: 'kalara-kapola-tale',
    repo: 'Kalara-kapola-tale',
    file: 'script.js',
    varName: 'quizData',
    titleOdia: 'କାଳର କପୋଳ ତଳେ',
    titleEn: 'Kalara Kapola Tale',
    category: 'story',
    categoryOdia: 'ଗଳ୍ପ',
    authorOdia: 'ନନ୍ଦିନୀ ଶତପଥୀ',
  },
];

const ARCHIVE_REPOS = [
  { repo: '-----', file: 'questions.js', varName: 'QUESTIONS', note: 'Alternate 30-MCQ mock test for ଭୀମଙ୍କ ସିଂହନାଦ ରଡ଼ି' },
  { repo: 'Raghabanka-lanka-yatra', file: 'script.js', varName: 'questions', note: 'Alternate 30-MCQ set for ରାଘବଙ୍କ ଲଙ୍କା ଯାତ୍ରାନୁକୂଳ' },
];

function stripLeadNum(s) {
  return String(s).trim().replace(/^[0-9୦-୯]+\s*[\.\)]\s*/, '');
}
function stripLeadOpt(s) {
  return String(s).trim().replace(/^\(?[କଖଗଘABCDabcd]\)?\s*[\.\)]\s*/, '').replace(/^\([କଖଗଘ]\)\s*/, '');
}

function evalArray(repo, file, varName) {
  let code = fs.readFileSync(path.join(RAW, repo, file), 'utf8');
  if (repo === 'phalgu' && file === 'script.js') {
    code = code.replace('"ଲେଖାଲେଖି କର"', '“ଲେଖାଲେଖି କର”');
  }
  const noopEl = {
    addEventListener() {}, removeEventListener() {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    style: {}, innerHTML: '', textContent: '', value: '', disabled: false,
    appendChild() {}, querySelector() { return noopEl; }, querySelectorAll() { return []; },
  };
  const ctx = {
    document: { addEventListener() {}, getElementById() { return noopEl; }, querySelector() { return noopEl; }, querySelectorAll() { return []; }, createElement() { return noopEl; } },
    window: { addEventListener() {}, scrollTo() {} },
    localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    setInterval() { return 1; }, clearInterval() {}, setTimeout() { return 1; },
    console: { log() {}, error() {}, warn() {} },
    alert() {}, confirm() { return true; },
  };
  vm.runInNewContext(`${code}\n__OUT__ = ${varName};`, ctx);
  return ctx.__OUT__;
}

function normalizeItems(items, repo) {
  return items.map((it, idx) => {
    const qText = stripLeadNum(it.question ?? it.q ?? '');
    let opts = {};
    let rawOpts = it.options ?? it.o;
    if (Array.isArray(rawOpts)) {
      KEYS.forEach((k, i) => { opts[k] = stripLeadOpt(rawOpts[i] ?? ''); });
    } else if (rawOpts && typeof rawOpts === 'object') {
      KEYS.forEach((k) => { opts[k] = stripLeadOpt(rawOpts[k] ?? ''); });
    }
    let ans = it.answer ?? it.a ?? it.correct;
    if (typeof ans === 'number') {
      ans = KEYS[ans];
    } else if (typeof ans === 'string') {
      ans = ans.trim();
      if (/^[0-3]$/.test(ans)) ans = KEYS[Number(ans)];
    }
    if (!qText) throw new Error(`${repo} Q${idx + 1}: empty question`);
    if (!KEYS.includes(ans)) throw new Error(`${repo} Q${idx + 1}: invalid answer ${JSON.stringify(ans)}`);
    for (const k of KEYS) {
      if (!opts[k]) throw new Error(`${repo} Q${idx + 1}: empty option ${k}`);
    }
    return {
      id: idx + 1,
      question: qText,
      options: opts,
      answer: ans,
      answerText: opts[ans],
    };
  });
}

// Extract author from repo index.html if present
function getSubtitleAuthor(repo) {
  const hp = path.join(RAW, repo, 'index.html');
  if (!fs.existsSync(hp)) return null;
  const html = fs.readFileSync(hp, 'utf8');
  const m = html.match(/<p class="subtitle">([^<]+)<\/p>/i);
  return m ? m[1].trim() : null;
}

const chapters = [];
let totalMcqs = 0;
for (const meta of CHAPTER_META) {
  const rawArr = evalArray(meta.repo, meta.file, meta.varName);
  const norm = normalizeItems(rawArr, meta.repo);
  const sub = getSubtitleAuthor(meta.repo);
  chapters.push({
    ...meta,
    sourceUrl: `https://github.com/imroshanbarik/${meta.repo}`,
    subtitle: sub || `${meta.authorOdia} — ${norm.length}ଟି MCQ`,
    questionCount: norm.length,
    questions: norm,
  });
  totalMcqs += norm.length;
  console.log(`✓ ${meta.id.padEnd(30)} | ${meta.categoryOdia.padEnd(9)} | ${String(norm.length).padStart(2)} MCQs | ${meta.titleOdia}`);
}

const archiveSets = [];
for (const arch of ARCHIVE_REPOS) {
  const rawArr = evalArray(arch.repo, arch.file, arch.varName);
  const norm = normalizeItems(rawArr, arch.repo);
  archiveSets.push({
    repo: arch.repo,
    sourceUrl: `https://github.com/imroshanbarik/${arch.repo}`,
    note: arch.note,
    questionCount: norm.length,
    questions: norm,
  });
  console.log(`~ ARCHIVE ${arch.repo.padEnd(22)} | ${String(norm.length).padStart(2)} MCQs | ${arch.note}`);
}

const master = {
  title: 'Class X MIL Odia — All Chapters MCQ Bank with Answers',
  teacher: {
    nameEnglish: 'Roshan Barik',
    nameOdia: 'ରୋଶନ ବାରିକ',
  },
  generatedAt: new Date().toISOString(),
  chapterCount: chapters.length,
  totalMcqs,
  duplicateReposSkipped: [
    { repo: 'sabhyata-o-bigyana-', reason: 'Byte-identical duplicate of sabhyata-o-bigyana' },
    { repo: 'kalarakapolatale', reason: 'Empty repository (404)' },
  ],
  chapters,
  archiveVariants: archiveSets,
};

// 1. JSON
fs.writeFileSync(path.join(BASE, 'all_odia_chapters_mcqs.json'), JSON.stringify(master, null, 2), 'utf8');

// 2. CSV (UTF-8 BOM so Excel opens Odia cleanly!)
const escCsv = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csvLines = ['Chapter ID,Chapter Title (Odia),Category,Author/Subtitle,Source Repo,Q#,Question,Option କ,Option ଖ,Option ଗ,Option ଘ,Answer Key,Answer Text'];
for (const ch of chapters) {
  for (const q of ch.questions) {
    csvLines.push([
      ch.id, ch.titleOdia, ch.categoryOdia, ch.authorOdia, ch.repo, q.id,
      q.question, q.options['କ'], q.options['ଖ'], q.options['ଗ'], q.options['ଘ'],
      q.answer, q.answerText
    ].map(escCsv).join(','));
  }
}
fs.writeFileSync(path.join(BASE, 'all_odia_chapters_mcqs.csv'), '\uFEFF' + csvLines.join('\n') + '\n', 'utf8');

// 3. Markdown Answer Key
const md = [
  '# ଦଶମ ଶ୍ରେଣୀ (MIL ଓଡ଼ିଆ) — All Chapters MCQ & Answer Bank',
  '',
  `**Teacher:** Roshan Barik (ରୋଶନ ବାରିକ) • **Total Chapters:** ${chapters.length} • **Total Canonical MCQs:** ${totalMcqs}`,
  '',
  '## Chapter Index',
  '',
  '| # | Chapter (Odia) | Category | MCQs | Source Repo |',
  '| --- | --- | --- | ---: | --- |',
  ...chapters.map((c, i) => `| ${i + 1} | [${c.titleOdia}](#${c.id}) | ${c.categoryOdia} | ${c.questionCount} | [\`${c.repo}\`](${c.sourceUrl}) |`),
  '',
];
for (const ch of chapters) {
  md.push(`<a id="${ch.id}"></a>`, `## ${ch.titleOdia} (${ch.categoryOdia} — ${ch.questionCount} MCQs)`, `> Source: [\`imroshanbarik/${ch.repo}\`](${ch.sourceUrl})`, '');
  for (const q of ch.questions) {
    md.push(`**${q.id}. ${q.question}**`);
    md.push(`- କ) ${q.options['କ']}  |  ଖ) ${q.options['ଖ']}  |  ଗ) ${q.options['ଗ']}  |  ଘ) ${q.options['ଘ']}`);
    md.push(`- **✅ ଉତ୍ତର: ${q.answer}) ${q.answerText}**`);
    md.push('');
  }
}
fs.writeFileSync(path.join(BASE, 'all_odia_chapters_answer_key.md'), md.join('\n'), 'utf8');

// 4. TypeScript module compatible with the user's App.tsx import pattern
const ts = `// Auto-imported from imroshanbarik GitHub Odia MCQ repositories
// Total Chapters: ${chapters.length} | Total Canonical MCQs: ${totalMcqs}

export interface OdiaMCQ {
  id: number;
  question: string;
  options: Record<'କ' | 'ଖ' | 'ଗ' | 'ଘ', string>;
  answer: 'କ' | 'ଖ' | 'ଗ' | 'ଘ';
  answerText: string;
}

export interface OdiaChapter {
  id: string;
  repo: string;
  sourceUrl: string;
  titleOdia: string;
  titleEn: string;
  category: 'poetry' | 'prose' | 'story';
  categoryOdia: string;
  authorOdia: string;
  subtitle: string;
  questionCount: number;
  questions: OdiaMCQ[];
}

export const CREATOR_INFO = {
  nameEnglish: 'Roshan Barik',
  nameOdia: 'ରୋଶନ ବାରିକ',
  classLabelOdia: 'ଶ୍ରେଣୀ - ଦଶମ',
  subjectLabelOdia: 'MIL ଓଡ଼ିଆ',
} as const;

export const ODIA_CHAPTERS: OdiaChapter[] = ${JSON.stringify(chapters, null, 2)};

export const getChapterById = (id: string) => ODIA_CHAPTERS.find((c) => c.id === id);
export const getAllQuestionsCount = () => ODIA_CHAPTERS.reduce((sum, c) => sum + c.questionCount, 0);
`;
fs.writeFileSync(path.join(BASE, 'chapters.ts'), ts, 'utf8');

console.log(`\n=== SUMMARY: ${chapters.length} unique chapters, ${totalMcqs} canonical MCQs (+ ${archiveSets.reduce((s, a) => s + a.questionCount, 0)} in 2 alternate archive repos) ===`);
