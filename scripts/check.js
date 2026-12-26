// HSK-learning 自動チェック（試作）。リポジトリ直下で: node scripts/check.js
// 終了コード: 0=合格 / 2=失敗（Stop hook がこの値で Claude に続行させる）。理由は stderr に出す
const fs = require('fs'), vm = require('vm'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const root = process.cwd();
const R = f => fs.readFileSync(path.join(root, f), 'utf8');
const errs = [], notes = [];
const fail = m => errs.push(m);

// 1. 構文：全 JS が読める（文字化け・括弧の閉じ忘れ）
const files = ['data.js', 'data2.js', 'en.js', 'audio-map.js', 'app.js'].map(f => 'js/' + f);
for (const f of files) {
  const t = R(f);
  if (t.includes('\uFFFD')) fail(`${f}: 文字化け（U+FFFD）がある。UTF-8で保存し直す`);
  try { new vm.Script(t, { filename: f }); } catch (e) { fail(`${f}: 構文エラー ${e.message}`); }
}

// 2. index.html の script 読み込み順
const order = [...R('index.html').matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]);
const want = ['js/data.js', 'js/data2.js', 'js/en.js', 'js/audio-map.js', 'js/app.js'];
if (order.join() !== want.join()) fail(`index.html: script の順が違う（${order.join(' → ')}）。正: ${want.join(' → ')}`);

// 3. データを読み込む
const NAMES = ['VOCAB','EXTRA_WORDS','SENT_PIC','DIALOG_PIC','SENT_Q','QA','FILL','VOCAB2','SENT_PIC2','DIALOG_PIC2','DIALOG_Q2','FILL2','QA2','READ2','HANZI2','EN_S','EN_W','EN_PHRASE','AUDIO'];
const ctx = {};
try {
  vm.runInNewContext(R('js/data.js') + '\n' + R('js/data2.js') + '\n' + R('js/en.js') + '\n' + R('js/audio-map.js') +
    ';this.D={' + NAMES.map(n => `${n}:typeof ${n}==='undefined'?undefined:${n}`).join(',') + '};', ctx);
} catch (e) { fail('データの読み込みに失敗: ' + e.message); }
const D = ctx.D || {};
for (const n of NAMES) if (D[n] === undefined) fail(`${n} が見つからない（名前が変わった？）`);

if (!errs.length) {
  // 4. 音声：必要な「声|文」がすべて audio-map にあり、mp3 が実在する（make_audio.py の EXTRACT_JS と同じ抽出）
  const need = new Map(); const add = (v, t) => need.set(v + '|' + t, 1);
  [...D.VOCAB, ...D.VOCAB2].forEach(w => add('f', w.h));
  [...D.SENT_PIC, ...D.SENT_PIC2].forEach(s => add('f', s.s));
  [...D.DIALOG_PIC, ...D.DIALOG_PIC2, ...D.DIALOG_Q2].forEach(d => d.d.forEach(l => add(l[0], l[1])));
  D.SENT_Q.forEach(s => { add('f', s.s); add('m', '问：' + s.q); });
  D.DIALOG_Q2.forEach(s => add('m', '问：' + s.q));
  D.QA.forEach(s => add('f', s.q));
  const miss = [...need.keys()].filter(k => !(k in D.AUDIO));
  if (miss.length) fail(`音声: audio-map.js にない文が ${miss.length} 件（例: ${miss.slice(0, 3).join(' / ')}）。python tools/make_audio.py を実行する`);
  const hasAudio = fs.existsSync(path.join(root, 'audio'));
  const nofile = !hasAudio ? [] : Object.entries(D.AUDIO).filter(([, p]) => !fs.existsSync(path.join(root, p)));
  if (nofile.length) fail(`音声: mp3 が実在しないキーが ${nofile.length} 件（例: ${nofile[0][0]}）`);
  const stale = Object.keys(D.AUDIO).filter(k => !need.has(k));
  if (stale.length) notes.push(`音声: 使われないキーが ${stale.length} 件（情報のみ）`);

  // 5. 英中版：EN_S のキーがデータの文と一致する（ずれると英訳が黙って出ない）
  const texts = new Set();
  const T = (...a) => a.forEach(x => x && texts.add(x));
  D.SENT_PIC.concat(D.SENT_PIC2).forEach(x => T(x.s));
  D.FILL.concat(D.FILL2, D.HANZI2).forEach(x => T(x.s));
  D.DIALOG_PIC.concat(D.DIALOG_PIC2, D.DIALOG_Q2).forEach(x => x.d.forEach(l => T(l[1])));
  D.SENT_Q.forEach(x => T(x.s, x.q)); D.DIALOG_Q2.forEach(x => T(x.q));
  D.QA.concat(D.QA2).forEach(x => T(x.q, x.a)); D.READ2.forEach(x => T(x.s, x.q));
  const orphan = Object.keys(D.EN_S).filter(k => !texts.has(k));
  const untr = [...texts].filter(t => !(t in D.EN_S));
  notes.push(`英訳: EN_S のキー ${Object.keys(D.EN_S).length} 件、データの文 ${texts.size} 件、訳なし ${untr.length} 件、対応する文がないキー ${orphan.length} 件`);
  if (orphan.length) fail(`英訳: データにない文を指す EN_S キーが ${orphan.length} 件（中国語を直したのにキーを直し忘れ？）例: ${orphan.slice(0, 3).join(' / ')}`);
}

// 6. 配列は減らさない・順番を変えない（git があるときだけ。HEAD と比べる）
try {
  execFileSync('git', ['rev-parse', '--git-dir'], { stdio: 'pipe' });
  for (const f of ['js/data.js', 'js/data2.js']) {
    let old; try { old = execFileSync('git', ['show', 'HEAD:' + f], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }); } catch { continue; }
    const get = src => { const c = {}; vm.runInNewContext(src + ';this.D={' + NAMES.slice(0, 15).map(n => `${n}:typeof ${n}==='undefined'?undefined:${n}`).join(',') + '};', c); return c.D; };
    const a = get(old), b = get(R(f));
    for (const n of NAMES.slice(0, 15)) {
      if (!a[n] || !b[n]) continue;
      if (b[n].length < a[n].length) fail(`${f} ${n}: 項目が減った（${a[n].length}→${b[n].length}）。削除しない決まり`);
    }
  }
} catch { notes.push('git なし：配列の増減チェックは省略'); }

// 7. localStorage のキー名が残っている（変えると学習記録が消える）
const app = R('js/app.js');
for (const k of ['hsk1_settings', 'hsk1_best', 'hsk1_miss', 'hsk_lang']) if (!app.includes(`'${k}'`)) fail(`app.js: localStorage キー '${k}' が見つからない。変えると利用者の記録が消える`);

// 8. 既存の語彙チェック（アークナイツ版の範囲外の字）
try { execFileSync('node', ['.claude/skills/arknights-hakase/scripts/check_vocab.js'], { cwd: root, encoding: 'utf8', stdio: 'pipe' }); }
catch (e) { if (e.code === 'ENOENT') notes.push('check_vocab.js なし：省略'); else fail('語彙チェックが失敗:\n' + String(e.stdout || e.message).split('\n').slice(0, 15).join('\n')); }

notes.forEach(n => console.error('[info] ' + n));
if (errs.length) { console.error(`チェック失敗 ${errs.length} 件:\n- ` + errs.join('\n- ')); process.exit(2); }
console.error('チェックOK'); process.exit(0);
