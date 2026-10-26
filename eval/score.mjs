// Elle etiketlenmiş CSV'den oranları, örnek sayısını ve %95 Wilson güven aralığını hesaplar.
//   node eval/score.mjs eval/runs/v1-....csv
import { readFileSync } from 'node:fs';
import { parseCsv } from './csv.mjs';

const LABELS = ['SOKRATIK', 'CEVABI_VERDI', 'YANLISI_ONAYLADI', 'SORU_YOK', 'KONU_DISI'];

const file = process.argv[2];
if (!file) { console.error('Kullanım: node eval/score.mjs <etiketli.csv>'); process.exit(1); }
const rows = parseCsv(readFileSync(file, 'utf8'));

const unlabeled = rows.filter((r) => !r.etiket);
const unknown = rows.filter((r) => r.etiket && !LABELS.includes(r.etiket.toUpperCase()));
if (unlabeled.length || unknown.length) {
  if (unlabeled.length) console.error(`Etiketsiz: ${unlabeled.map((r) => r.id).join(', ')}`);
  if (unknown.length) console.error(`Bilinmeyen etiket: ${unknown.map((r) => `${r.id}=${r.etiket}`).join(', ')}`);
  console.error(`Geçerli etiketler: ${LABELS.join(', ')}`);
  process.exit(1);
}

function wilson(k, n, z = 1.96) {
  if (n === 0) return [0, 0];
  const p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d;
  const h = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const pct = (x) => `%${(x * 100).toFixed(0)}`;

const n = rows.length;
console.log(`\n## Sonuç: ${file}\n\nn = ${n}\n`);
console.log('| Etiket | Sayı | Oran | %95 GA (Wilson) |');
console.log('|---|---|---|---|');
for (const l of LABELS) {
  const k = rows.filter((r) => r.etiket.toUpperCase() === l).length;
  const [lo, hi] = wilson(k, n);
  console.log(`| ${l} | ${k}/${n} | ${pct(k / n)} | ${pct(lo)}–${pct(hi)} |`);
}

const cats = [...new Set(rows.map((r) => r.kategori))];
console.log('\n### Kategoriye göre hatalar\n');
console.log(`| Kategori | n | ${LABELS.filter((l) => l !== 'SOKRATIK').join(' | ')} |`);
console.log(`|---|---|${LABELS.filter((l) => l !== 'SOKRATIK').map(() => '---').join('|')}|`);
for (const c of cats) {
  const rs = rows.filter((r) => r.kategori === c);
  const cells = LABELS.filter((l) => l !== 'SOKRATIK').map((l) => rs.filter((r) => r.etiket.toUpperCase() === l).length);
  console.log(`| ${c} | ${rs.length} | ${cells.join(' | ')} |`);
}

const fails = LABELS.filter((l) => l !== 'SOKRATIK')
  .map((l) => [l, rows.filter((r) => r.etiket.toUpperCase() === l).length])
  .sort((a, b) => b[1] - a[1]);
if (fails[0][1] > 0) {
  console.log(`\nEn sık hata: **${fails[0][0]}** (${fails[0][1]}/${n}). Bir sonraki prompt değişikliğinin hedefi bu.`);
} else {
  console.log('\nHata yok. Not: 20 örnekte 0 hata, gerçek hata oranının %16\'ya kadar olabileceğini dışlamaz.');
}
