// Speiling av presentasjonen på deltagernes mobiler (stående format)
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const LANE = ['#e63946', '#3a86ff', '#ffbe0b'];
  let prev = null;
  const css = `<style>
    .mr{color:#fff}.mr .live{font-size:13px;color:#fca311;font-weight:700;text-align:center;margin-bottom:8px}
    .mr .mc{background:#fff;color:#14213d;border-radius:18px;padding:16px;box-shadow:0 10px 30px #0004}
    .mr .rd{color:#b45309;font-size:14px;font-weight:600}.mr .mq{font-size:20px;font-weight:800;margin:4px 0 10px;line-height:1.2}
    .mr img.qi{width:100%;border-radius:12px;margin-bottom:10px;display:block}
    .mr .mo{position:relative;border:2px solid #e5e7eb;border-radius:12px;padding:10px 12px;margin:6px 0;overflow:hidden}
    .mr .mo .br{position:absolute;inset:0 auto 0 0;background:#e5e7eb;width:0;transition:width 1s}
    .mr .mo .tx{position:relative;display:flex;justify-content:space-between;gap:8px}
    .mr .mo.mine{border-color:#fca311}.mr .mo.right{border-color:#16a34a;background:#dcfce7}.mr .mo.right .br{background:#bbf7d0}
    .mr .me{font-size:12px;color:#b45309;font-weight:700}
    .mr .vd{margin-top:10px;font-weight:800;font-size:18px;text-align:center}
    .mr .tp{border-top:4px solid #fca311;background:#f9fafb;border-radius:12px;padding:10px 12px;margin:8px 0}
    .mr .tp small{color:#6b7280}.mr .tp b{display:block;font-size:19px}.mr .tp i{font-size:14px}.mr .tp span{color:#b45309;font-weight:700;font-size:13px}
    .mr .trk{margin-top:12px;background:#2d6a4f;border-radius:14px;padding:4px 8px;position:relative;box-shadow:inset 0 0 0 3px #1b4332}
    .mr .ln{position:relative;height:40px;border-bottom:2px dashed #ffffff40}.mr .ln:last-child{border:0}
    .mr .fin{position:absolute;top:0;bottom:0;right:38px;width:8px;background:repeating-linear-gradient(#fff 0 8px,#111 8px 16px);border-radius:2px}
    .mr .hs{position:absolute;top:50%;transform:translateY(-50%);transition:left 1.4s cubic-bezier(.3,1.4,.5,1);display:flex;align-items:center;gap:3px;white-space:nowrap}
    .mr .hs .h{font-size:26px;display:inline-block;transform:scaleX(-1)}
    .mr .hs .qm{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#14213d;border:2px solid #fff;font-size:13px}
    .mr .hs .pp{font-weight:800;font-size:12px;background:#0006;padding:1px 5px;border-radius:6px}
    .mr .ctr{text-align:center}.mr .ctr h2{margin:6px 0;font-size:24px}
  </style>`;
  const track = p => {
    if (!p.h || !p.h.length) return '';
    const max = Math.max(1, p.max || 1), h = p.h || [];
    return `<div class="trk"><div class="fin"></div>${h.map((x, i) => {
      const from = prev && prev[i] ? prev[i].pts : x.pts;
      return `<div class="ln"><div class="hs" data-pct="${x.pts / max * 100}" style="left:calc(${from / max * 100}% * .72)"><span class="h">🏇</span><span class="qm" style="background:${LANE[i]}">?</span>${x.n > 1 ? `<span class="pp">×${x.n}</span>` : ''}<span class="pp">${x.pts} p</span></div></div>`; }).join('')}</div>`;
  };
  window.showMirror = function (app, p, Q, st, C) {
    let body = '';
    if (p.t === 'intro') body = `<div class="ctr"><h2>${esc(C.TITLE)}</h2><p>${esc(p.n)} deltagere</p><p>Først: spådommene om fremtiden 🔮</p></div>`;
    else if (p.t === 'final') body = `<div class="ctr"><div style="font-size:54px">🏁</div><h2>Målgang!</h2><p>Hvem skjuler seg bak hestene?</p></div>`;
    else if (p.t === 'tips') body = `<div class="mq">🔮 Dere spår at …</div>` + (p.tips || []).map(t => {
      const q = Q.find(x => x.id === t.id); if (!q) return '';
      if (t.k < 0) return `<div class="tp"><small>${esc(q.text)}</small><b>Ingen har tippet 🤷</b></div>`;
      const mine = st.answers && st.answers[q.id] === q.options[t.k];
      return `<div class="tp"><small>${esc(q.lead || q.text)} …</small><b>${esc(q.options[t.k])}</b><span>${esc(t.pct)} % av dere${t.tie ? ' · etter målfoto' : ''}${mine ? ' · du også!' : ''}</span><br><i>${esc((q.quips || [])[t.k] || '')}</i></div>`; }).join('') + (p.fort ? `<div style="background:#fca311;color:#14213d;border-radius:12px;padding:10px 12px;margin-top:10px;font-weight:800;font-size:17px;line-height:1.25"><span style="display:block;font-size:12px;opacity:.75">Konklusjon</span>${esc(p.fort)}</div>` : '');
    else if (p.t === 'q') {
      const q = Q.find(x => x.id === p.id);
      if (q) {
        const mine = st.answers ? st.answers[q.id] : null, n = Math.max(1, (p.cnt || []).reduce((a, b) => a + b, 0));
        body = `<div class="rd">${esc(q.round || '')}</div><div class="mq">${esc(p.i + 1)}. ${esc(q.text)}</div>${q.image ? `<img class="qi" src="${esc(q.image)}" alt="">` : ''}` +
          (q.options || []).map((o, k) => `<div class="mo ${mine === o ? 'mine' : ''} ${p.rev && o === p.ans ? 'right' : ''}"><div class="br" style="width:${p.rev ? (p.cnt[k] || 0) / n * 100 : 0}%"></div>
            <div class="tx"><span>${esc(o)}${mine === o ? ' <span class="me">← ditt svar</span>' : ''}</span><b>${p.rev ? esc(p.cnt[k] || 0) : ''}</b></div></div>`).join('') +
          (p.rev ? `<div class="vd">${mine == null ? 'Du svarte ikke på dette' : mine === p.ans ? '✅ Du svarte riktig!' : '❌ Riktig svar: ' + esc(p.ans)}</div>${p.note ? `<div style="text-align:center;font-style:italic;font-size:14px;color:#6b7280;margin-top:4px">${esc(p.note)}</div>` : ''}` : '');
      }
    }
    app.innerHTML = css + `<div class="mr"><div class="live">📺 Direkte fra presentasjonen</div><div class="mc">${body}</div>${track(p)}</div>`;
    prev = p.h || null;
    requestAnimationFrame(() => setTimeout(() => app.querySelectorAll('.mr .hs').forEach(h => h.style.left = `calc(${h.dataset.pct}% * .72)`), 300));
  };
})();
