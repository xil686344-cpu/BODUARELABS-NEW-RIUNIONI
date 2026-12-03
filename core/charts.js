/* ★ BoduareLabs Core/charts — barre/linee/torta su canvas. MIT 2026. Zero dipendenze. */
(function(){
function setup(cv, h){ const dpr = window.devicePixelRatio || 1; const w = cv.clientWidth || 600;
  cv.width = w * dpr; cv.height = h * dpr; const c = cv.getContext("2d"); c.scale(dpr, dpr); return [c, w, h]; }
BL.chart = function(sel, o){
  const cv = typeof sel === "string" ? document.querySelector(sel) : sel; if (!cv) return;
  const type = o.type || "bar", labels = o.labels || [], vals = o.values || [];
  const col = o.color || "#0B6E6D"; const H = o.height || 180; const setupR = setup(cv, H); const c = setupR[0], W = setupR[1];
  c.clearRect(0, 0, W, H); c.font = "11px system-ui,sans-serif";
  if (!vals.length){ c.fillStyle = "#888"; c.fillText("--", 10, 20); return; }
  if (type === "pie"){ const tot = vals.reduce((a,b)=>a+b,0) || 1; let a0 = -Math.PI/2;
    const pal = ["#0B6E6D","#E9A426","#3A86FF","#E4572E","#7A5CFA","#2CA58D","#F08700","#8E8E93"];
    vals.forEach((v,i)=>{ const a1 = a0 + (v/tot)*Math.PI*2; c.beginPath(); c.moveTo(W/2,H/2); c.arc(W/2,H/2,Math.min(W,H)/2-8,a0,a1); c.closePath();
      c.fillStyle = pal[i%pal.length]; c.fill(); a0 = a1; });
    c.fillStyle = "#222"; labels.forEach((l,i)=>c.fillText(String(l).slice(0,14), 8, 14+i*14)); return; }
  const max = Math.max.apply(null, vals.concat([1])); const pad = 26; const iw = (W-pad-8)/vals.length;
  const Hh = v => (H-34)*(v/max);
  c.strokeStyle = "#C9CDD4"; c.beginPath(); c.moveTo(pad, 4); c.lineTo(pad, H-24); c.lineTo(W-4, H-24); c.stroke();
  vals.forEach((v,i)=>{ const x = pad+6+i*iw, w = Math.max(2, iw-10);
    if (type === "bar"){ c.fillStyle = col; c.fillRect(x, H-24-Hh(v), w, Hh(v)); }
    else { c.fillStyle = col; c.beginPath(); c.arc(x+w/2, H-24-Hh(v), 3, 0, 7); c.fill();
      if (i){ const px = pad+6+(i-1)*iw+w/2, py = H-24-Hh(vals[i-1]); c.strokeStyle = col; c.beginPath(); c.moveTo(px,py); c.lineTo(x+w/2,H-24-Hh(v)); c.stroke(); } }
    c.fillStyle = "#555"; c.fillText(String(labels[i] ?? "").slice(0,8), x, H-10); });
};
})();
