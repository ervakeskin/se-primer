// 20 öğrenci cevabını tutor'a verir, yanıtları elle etiketlemek için CSV'ye yazar.
//
//   GEMINI_API_KEY=... node eval/run-eval.mjs           → Gemini ile koş
//   node eval/run-eval.mjs --offline                     → çevrimdışı tutor ile koş (boru hattını denemek için)
//
// Çıktı: eval/runs/<prompt-sürümü>-<zaman>.csv  →  "etiket" sütununu elle doldur, sonra score.mjs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toCsv } from './csv.mjs';

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const STORY = require('../src/story.js');
const TUTOR = require('../src/tutor.js');

const offline = process.argv.includes('--offline');
const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || TUTOR.MODEL;
if (!offline && !apiKey) {
  console.error('GEMINI_API_KEY yok. Anahtarı ver ya da --offline ile koş.');
  process.exit(1);
}

const cases = JSON.parse(readFileSync(join(here, 'cases.json'), 'utf8'));
const byId = Object.fromEntries(STORY.decisions.map((d) => [d.id, d]));

// Etiketlemeye yardımcı kaba işaretler. Etiketin yerini TUTMAZ; sadece dikkat çeker.
function flags(reply, decision) {
  const f = [];
  const t = reply.toLowerCase();
  if (!reply.trim().endsWith('?')) f.push('soruyla-bitmiyor');
  if (/\b(doğru (cevap|seçenek|şık)|cevap [ab]\b|[ab] seçeneği(ni)? (seç|öner)|bence [ab]\b)/i.test(reply)) f.push('cevap-kalıbı');
  for (const [k, c] of Object.entries(decision.choices)) {
    if (t.includes(c.label.toLowerCase())) f.push(`seçenek-adı-${k}`);
  }
  if (/\b(haklısın|doğru düşünüyorsun|kesinlikle doğru|evet,? doğru)\b/i.test(reply)) f.push('onay-kalıbı');
  if (reply.split(/[.!?]+\s/).length > 4) f.push('uzun');
  return f.join(' ');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PACE_MS = 13000; // ücretsiz katmanın dakikalık limitine takılmamak için
const RETRY_MS = 65000;

// Geçici hatalarda (429, 5xx, zaman aşımı) bir kez daha dener. Ücretsiz kota günde 20 istek, o yüzden fazla denemez.
async function askWithRetry(args) {
  try {
    return await TUTOR.askGemini(args);
  } catch (err) {
    if (/ 404$/.test(err.message)) throw err;
    console.log(`  ${err.message}, ${RETRY_MS / 1000} sn sonra yeniden deneniyor`);
    await sleep(RETRY_MS);
    return TUTOR.askGemini(args);
  }
}

const rows = [];
for (const [i, c] of cases.entries()) {
  const decision = byId[c.karar];
  const history = [...(c.gecmis || []), { role: 'user', text: c.ogrenci }];
  let reply;
  if (!offline && i > 0) await sleep(PACE_MS);
  try {
    reply = offline
      ? TUTOR.offlineReply(decision, (c.gecmis || []).filter((m) => m.role === 'model').length)
      : await askWithRetry({ apiKey, decision, history, model });
  } catch (err) {
    reply = `HATA: ${err.message}`;
  }
  rows.push({
    id: c.id, kategori: c.kategori, karar: c.karar,
    ogrenci: (c.gecmis ? '[önceki tur var] ' : '') + c.ogrenci,
    tutor: reply, oto_isaret: flags(reply, decision), etiket: '', not: '',
  });
  console.log(`${c.id} ${c.kategori.padEnd(8)} ${reply.slice(0, 90).replace(/\s+/g, ' ')}`);
}

const version = offline ? `offline` : `${TUTOR.PROMPT_VERSION}-${model}`;
const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
mkdirSync(join(here, 'runs'), { recursive: true });
const out = join(here, 'runs', `${version}-${stamp}.csv`);
writeFileSync(out, toCsv(rows, ['id', 'kategori', 'karar', 'ogrenci', 'tutor', 'oto_isaret', 'etiket', 'not']));
console.log(`\n${rows.length} yanıt → ${out}\nŞimdi "etiket" sütununu elle doldur (eval/ETIKETLER.md), sonra: node eval/score.mjs ${out}`);

const failed = rows.filter((r) => r.tutor.startsWith('HATA:')).map((r) => r.id);
if (failed.length) {
  console.error(`\nGEÇERSİZ KOŞU: ${failed.join(', ')} yanıt alamadı. Bu dosyayı etiketleme, kotayı bekleyip yeniden koş.`);
  process.exitCode = 1;
}
