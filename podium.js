// Pall-visning med konfetti, hoppende vinnere og klappende publikum
window.showPodium = function (app, results, meId) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const COLORS = ['#e63946','#2a9d8f','#e9c46a','#457b9d','#f4a261','#8e44ad','#06d6a0','#ef476f','#118ab2','#ff7f50'];
  const okP = x => typeof x === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x);
  const head = p => okP(p.photo) ? `<img class="phd" src="${p.photo}" alt="">` : esc(p.avatar);
  const col = n => { let h = 0; for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
  const r = [...results].sort((a, b) => b.score - a.score || String(a.ts).localeCompare(String(b.ts)));
  const fig = (p, cls, delay) => `<div class="pf ${cls}" style="--c:${col(p.name)};animation-delay:${delay}s">
    <div class="hd">${head(p)}</div>
    <svg class="bd" viewBox="0 0 60 64" aria-hidden="true">
      <rect x="18" y="2" width="24" height="32" rx="10"/>
      <g class="arm l"><rect x="-2" y="5" width="26" height="8" rx="4"/><circle cx="-2" cy="9" r="5" class="hand"/></g>
      <g class="arm r"><rect x="36" y="5" width="26" height="8" rx="4"/><circle cx="62" cy="9" r="5" class="hand"/></g>
      <rect class="leg" x="20" y="30" width="8" height="30" rx="4"/>
      <rect class="leg" x="32" y="30" width="8" height="30" rx="4"/>
    </svg>
    <div class="nm">${esc(p.name)}</div></div>`;
  // Delt plassering: lik poengsum deler pallplass, og ingen plasser utgår (1, 1, 2, 3 …)
  const scores = [...new Set(r.map(p => p.score))];
  const rank = p => scores.indexOf(p.score) + 1;
  const me = meId ? r.find(x => x.id && x.id === meId) : null;
  const groups = [0, 1, 2].map(i => r.filter(p => rank(p) === i + 1));
  const place = (i, h, medal) => groups[i].length ? `<div class="col"><div class="grp">${groups[i].slice(0, 6).map((p, k) => fig(p, 'jump' + (groups[i].length > 1 ? ' sm' : ''), i * 0.15 + k * 0.1)).join('')}</div>
    ${groups[i].length > 6 ? `<div class="more">+${groups[i].length - 6} til</div>` : ''}
    <div class="block" style="height:${h}px"><span class="md">${medal}</span><span class="pt">${esc(groups[i][0].score)} p</span>${groups[i].length > 1 ? `<span class="sh">delt</span>` : ''}</div></div>` : `<div class="col"></div>`;
  const crowd = r.filter(p => rank(p) > 3);
  app.innerHTML = `<style>
    .pod{position:relative;text-align:center;color:#fff}
    .pod h2{font-size:30px;margin:0 0 4px}
    .stage{display:flex;align-items:flex-end;justify-content:center;gap:6px;margin-top:16px}
    .col{flex:1;max-width:190px;display:flex;flex-direction:column;align-items:center}
    .block{width:100%;border-radius:10px 10px 0 0;background:linear-gradient(#fcbf49,#f77f00);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:8px;box-shadow:inset 0 -8px 0 #0002}
    .col:nth-child(1) .block{background:linear-gradient(#e5e7eb,#9ca3af)}
    .col:nth-child(3) .block{background:linear-gradient(#e7a96b,#b45309)}
    .md{font-size:26px;line-height:1.1}.pt{font-weight:800;color:#14213d;font-size:18px}
    .pf{display:flex;flex-direction:column;align-items:center;width:84px}
    .pf .hd{font-size:38px;line-height:1;margin-bottom:-6px;position:relative;z-index:1}
    .pf .hd .phd{width:46px;height:46px;border-radius:50%;object-fit:cover;border:3px solid var(--c);display:block;background:#fff}
    .pf .bd{width:48px;height:52px;overflow:visible}
    .pf .bd rect{fill:var(--c)}.pf .arm rect{fill:var(--c);filter:brightness(.8)}.pf .bd .hand{fill:#f5c9a8}.pf .bd .leg{fill:#264653}
    .pf .arm{transform-box:fill-box}
    .pf .arm.l{transform-origin:100% 50%}.pf .arm.r{transform-origin:0% 50%}
    .pf .nm{font-size:13px;font-weight:700;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .grp{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end}
    .pf.sm{width:52px;margin-top:6px}.pf.sm.jump{animation-name:jumps}@keyframes jumps{0%,100%{transform:translateY(0)}45%,55%{transform:translateY(-12px)}}.pf.sm .hd{font-size:27px}.pf.sm .hd .phd{width:34px;height:34px}.pf.sm .bd{width:34px;height:37px}.pf.sm .nm{font-size:10.5px;max-width:52px}
    .more{font-size:12px;opacity:.8}.sh{font-size:11px;font-weight:700;color:#14213d;opacity:.7}
    .jump{animation:jump .9s ease-in-out infinite}
    .jump .arm.l{transform:rotate(55deg)}.jump .arm.r{transform:rotate(-55deg)}
    .jump .arm{animation:wave .45s ease-in-out infinite alternate}
    @keyframes jump{0%,100%{transform:translateY(0)}45%{transform:translateY(-34px)}55%{transform:translateY(-34px)}}
    @keyframes wave{to{transform:rotate(var(--w,0deg))}}
    .jump .arm.l{--w:80deg}.jump .arm.r{--w:-80deg}
    .crowd{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 2px;margin-top:22px;padding:14px 4px 8px;background:#ffffff14;border-radius:16px}
    .clap .arm.l{animation:clapL .35s ease-in-out infinite alternate}
    .clap .arm.r{animation:clapR .35s ease-in-out infinite alternate}
    @keyframes clapL{from{transform:rotate(-20deg)}to{transform:rotate(-62deg)}}
    @keyframes clapR{from{transform:rotate(20deg)}to{transform:rotate(62deg)}}
    .clap{animation:bob .7s ease-in-out infinite}
    @keyframes bob{50%{transform:translateY(-4px)}}
    .list{margin-top:18px;background:#fff;color:#14213d;border-radius:16px;padding:8px 14px;text-align:left}
    .mine{display:inline-block;margin-top:10px;background:#fca311;color:#14213d;font-weight:800;padding:8px 16px;border-radius:99px;font-size:17px}
    .list div.me{background:#fff7e6;border-radius:10px;margin:0 -8px;padding-left:8px;padding-right:8px;font-weight:700}
    .list div{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #eee}.list div:last-child{border:0}
    .list b{width:28px}.list span:last-child{margin-left:auto;font-weight:700}
    #cf{position:fixed;inset:0;pointer-events:none;z-index:9}
    @media (prefers-reduced-motion:reduce){.jump,.clap,.jump .arm,.clap .arm{animation:none}}
  </style>
  <div class="pod"><h2>🏆 Resultater</h2><div>${r.length} deltagere</div>${me ? `<div class="mine">Du ble nr. ${rank(me)} av ${r.length}${r.filter(x => x.score === me.score).length > 1 ? ' (delt)' : ''} – ${esc(me.score)} poeng${rank(me) <= 3 ? ' 🎉' : ''}</div>` : ''}
    <div class="stage">${place(1, 105, '🥈')}${place(0, 140, '🥇')}${place(2, 82, '🥉')}</div>
    ${crowd.length ? `<div class="crowd">${crowd.map((p, i) => fig(p, 'clap', (i % 5) * 0.07)).join('')}</div>` : ''}
    <div class="list">${r.map((p, i) => `<div class="${p === me ? 'me' : ''}"><b>${rank(p)}.</b><span>${okP(p.photo)?`<img src="${p.photo}" style="width:24px;height:24px;border-radius:50%;object-fit:cover;vertical-align:middle" alt="">`:esc(p.avatar)} ${esc(p.name)}</span><span>${esc(p.score)} p</span></div>`).join('')}</div>
  </div>`;
  // Konfetti
  const cv = document.createElement('canvas'); cv.id = 'cf'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); let W, H;
  const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; rs(); addEventListener('resize', rs);
  const P = Array.from({ length: 160 }, () => ({ x: Math.random() * W, y: -Math.random() * H, s: 5 + Math.random() * 7, v: 1.5 + Math.random() * 3, a: Math.random() * 6, w: .05 + Math.random() * .1, c: COLORS[Math.floor(Math.random() * COLORS.length)] }));
  let t = 0; const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function draw() {
    ctx.clearRect(0, 0, W, H); t++;
    for (const p of P) {
      p.y += p.v; p.a += p.w; p.x += Math.sin(p.a) * 1.2;
      if (p.y > H + 10 && t < 600) { p.y = -10; p.x = Math.random() * W; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    }
    if (!reduce && (t < 600 || P.some(p => p.y < H + 10))) requestAnimationFrame(draw); else cv.remove();
  })();
};
