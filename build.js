// ONN Agency site derleyicisi (düz klasör yapısı).
// Depodaki dosyaları toplar, fiyatlar.json / sss.json / iletisim.json içeriğini
// ana sayfaya yerleştirir ve yayınlanacak siteyi dist/ klasörüne yazar.
// GitHub Actions her değişiklikte bunu çalıştırır: "node build.js". Ek paket gerektirmez.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const put = (from, to) => {
  const dst = path.join(DIST, to);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, from), dst);
};

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// **kalın** yazımı <strong> olur, gerisi düz metin.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const iletisim = read('iletisim.json');
const wa = (text) => `https://wa.me/${String(iletisim.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="#0DBCC7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function cell(v) {
  const no = /^(yok|-|—)?$/i.test(String(v || '').trim());
  return `<td class="${no ? 'no' : 'yes'}">${esc(v || 'Yok')}</td>`;
}

function renderPricing(f) {
  const plans = (f.paketler || []).map((p) => `      <article class="plan${p.one_cikan ? ' featured' : ''} reveal">
        ${p.rozet ? `<span class="badge">${esc(p.rozet)}</span>\n        ` : ''}<h3>${esc(p.ad)}</h3>
        <p class="for">${esc(p.kimin_icin)}</p>
        <ul>${(p.ozellikler || []).map((o) => `<li>${CHECK}<span>${esc(o)}</span></li>`).join('')}</ul>
        <a class="btn ${p.one_cikan ? 'btn-turk' : 'btn-ghost'}" href="${esc(wa(`Merhaba, ${p.ad} paketi hakkında bilgi almak istiyorum.`))}">Teklif alın</a>
      </article>`).join('\n');

  const names = (f.paketler || []).map((p) => p.ad);
  const rows = (f.karsilastirma || []).map((r) =>
    `<tr><td>${esc(r.ozellik)}</td>${cell(r.vitrin)}${cell(r.sahne)}${cell(r.prestij)}</tr>`).join('');

  const extras = (f.ek_hizmetler || []).map((x) =>
    `      <div class="extra reveal"><h3>${esc(x.ad)}</h3><p>${esc(x.aciklama)}</p><a href="${esc(wa(`Merhaba, ${x.ad} için bilgi almak istiyorum.`))}">${esc(x.buton_yazisi || 'Teklif alın')} →</a></div>`).join('\n');

  const notes = (f.notlar || []).map((n) => `      <li>${esc(n)}</li>`).join('\n');

  return `    <div class="plans">
${plans}
    </div>

    <p class="common reveal">${esc(f.ortak_not)}</p>

    <div class="compare reveal">
      <h3>Paketlerde neler var</h3>
      <table>
        <thead><tr><th scope="col"><span class="visually-hidden">Özellik</span></th>${names.slice(0, 3).map((n) => `<th scope="col">${esc(n)}</th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <div class="extras">
${extras}
    </div>

    <ul class="notes">
${notes}
    </ul>`;
}

function renderFaq(s) {
  return (s.sorular || []).map((q) =>
    `<details class="qa reveal"><summary>${esc(q.soru)}<span class="pm" aria-hidden="true"></span></summary><p>${esc(q.cevap)}</p></details>`).join('');
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Ana sayfa şablonu: içinde <!--CMS:fiyatlar--> işareti olan html dosyası.
// Diğer küçük index dosyası panele yönlendirme sayfasıdır (/admin).
let template = null;
for (const name of fs.readdirSync(ROOT)) {
  if (!/\.html$/i.test(name) || name === 'gizlilik.html' || name === 'sahne.html' || name === 'performans.html') continue;
  const html = fs.readFileSync(path.join(ROOT, name), 'utf8');
  if (html.includes('<!--CMS:fiyatlar-->')) template = html;
  else if (/pagescms/i.test(html)) put(name, 'admin/index.html');
}
if (!template) throw new Error('Ana sayfa şablonu bulunamadı (<!--CMS:fiyatlar--> işareti olan html).');

for (const name of fs.readdirSync(ROOT)) {
  const full = path.join(ROOT, name);
  if (!fs.statSync(full).isFile()) continue;
  if (/\.webp$|\.jpe?g$/i.test(name)) put(name, 'assets/img/' + name);
  else if (/\.(png|svg)$/i.test(name)) put(name, 'assets/' + name);
  else if (['gizlilik.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'CNAME'].includes(name)) put(name, name);
  else if (name === 'onn-sahne.js') put(name, 'assets/' + name); // giriş sahnesi
  if (name === 'favicon.ico' || name === 'apple-touch-icon.png') put(name, name); // tarayıcıların kökte aradığı ikonlar
}
// Panelden yüklenen görseller
if (exists('yuklemeler')) {
  for (const name of fs.readdirSync(path.join(ROOT, 'yuklemeler'))) put('yuklemeler/' + name, 'assets/img/yuklemeler/' + name);
}

let html = template
  .replace('<!--CMS:fiyatlar-->', renderPricing(read('fiyatlar.json')))
  .replace('<!--CMS:sss-->', renderFaq(read('sss.json')));
fs.writeFileSync(path.join(DIST, 'index.html'), html);

// Sahne sayfası (onn.agency/sahne/): paket ve SSS verisi panelden gelir.
if (exists('sahne.html')) {
  const j = (p) => JSON.stringify(read(p)).replace(/<\//g, '<\\/');
  const sahne = fs.readFileSync(path.join(ROOT, 'sahne.html'), 'utf8')
    .replace('__FIYAT__', () => j('fiyatlar.json'))
    .replace('__SSS__', () => j('sss.json'))
    .replace('<!--CMS:fiyatlar-->', () => renderPricing(read('fiyatlar.json')));
  fs.mkdirSync(path.join(DIST, 'sahne'), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'sahne', 'index.html'), sahne);
}
// Performans pazarlama sayfası (onn.agency/performans/)
if (exists('performans.html')) {
  fs.mkdirSync(path.join(DIST, 'performans'), { recursive: true });
  put('performans.html', 'performans/index.html');
}
console.log('Site derlendi: dist/');
