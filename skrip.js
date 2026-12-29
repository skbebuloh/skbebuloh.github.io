// Semua kandungan sudah ada dalam HTML. Skrip ini hanya menambah gerakan, menu, penapis dan menyorok tarikh lepas.
(() => {
  const semua = (s, a = document) => [...a.querySelectorAll(s)];
  const hariIni = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kuala_Lumpur' }).format(new Date());

  // Pengumuman dan acara yang sudah tamat
  semua('[data-tamat]').forEach(e => { if (e.dataset.tamat < hariIni) { e.dataset.lepas = ''; e.hidden = true; } });
  semua('.bar').forEach(b => { b.hidden = !b.querySelector('[data-tamat]:not([hidden])'); });
  semua('[data-had]').forEach(u => {
    const ada = semua('li:not([data-lepas])', u);
    ada.forEach((e, i) => { e.hidden = i >= +u.dataset.had; });
    const kosong = document.getElementById('tiada-acara');
    if (kosong) kosong.hidden = ada.length > 0;
  });

  // Menu telefon
  const nav = document.querySelector('nav'), mb = document.getElementById('mb');
  const buka = o => { nav.classList.toggle('op', o); mb.setAttribute('aria-expanded', o); };
  mb.onclick = () => buka(!nav.classList.contains('op'));
  document.getElementById('menu').onclick = () => buka(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('op')) { buka(false); mb.focus(); } });

  // Penapis takwim dan berita
  const susun = () => semua('.bulan').forEach(b => { b.hidden = !b.querySelector('li:not([hidden])'); });
  semua('.tapis').forEach(t => {
    t.hidden = false;
    t.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      semua('button', t).forEach(x => x.setAttribute('aria-pressed', x === b));
      semua('[data-jenis]').forEach(x => { x.hidden = 'lepas' in x.dataset || (b.value !== '' && x.dataset.jenis !== b.value); });
      susun();
    };
  });
  susun();

  // Carian Portal Guru
  const cari = document.getElementById('cari');
  if (cari) cari.oninput = () => {
    const q = cari.value.trim().toLowerCase(); let n = 0;
    semua('.kumpulan').forEach(k => {
      const padan = k.querySelector('h2').textContent.toLowerCase().includes(q); let ada = 0;
      semua('.par a', k).forEach(a => { a.hidden = !(padan || a.textContent.toLowerCase().includes(q)); if (!a.hidden) ada++; });
      k.hidden = !ada; n += ada;
    });
    document.getElementById('tiada-pautan').hidden = n > 0;
  };

  // Corak buluh
  const bam = document.getElementById('bam');
  const daun = (x, y, a, l) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q${l * .4} ${-l * .15} ${l} 0Q${l * .4} ${l * .12} 0 0Z" fill="currentColor"/>`;
  bam.innerHTML = [[250, 9, .35], [318, 16, .5], [382, 11, .4], [440, 24, .75], [505, 15, .55], [545, 28, .9]].map(([x, w, o], i) => {
    let s = ''; const j = 74 + i * 9;
    for (let y = 420 - i * 13; y > -j; y -= j) {
      s += `<rect x="${x - w / 2}" y="${y - j + 3}" width="${w}" height="${j - 3}" rx="2" fill="currentColor" opacity=".8"/>`;
      if (y < 330) s += daun(x, y, 28, 50 + w * 1.8) + daun(x, y, 152, 46 + w * 1.8) + daun(x, y, 4, 36 + w);
    }
    return `<g class="st" style="transform-box:fill-box" opacity="${o}">${s}</g>`;
  }).join('');

  if (!document.documentElement.classList.contains('gerak')) return;
  const pan = document.querySelector('.pan');
  bam.style.transition = 'translate .6s ease-out';
  pan.addEventListener('pointermove', e => { const r = pan.getBoundingClientRect(); bam.style.translate = ((e.clientX - r.left) / r.width - .5) * -26 + 'px 0'; });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const n = +e.target.textContent, dari = n > 1000 ? n - 60 : 0, t0 = performance.now();
    const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / 1300)); e.target.textContent = Math.round(dari + (n - dari) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: .6 });
  semua('dd[data-kira]').forEach(d => io.observe(d));
})();
