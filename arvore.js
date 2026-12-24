// Desenha a árvore, os enfeites, os pisca-piscas e o céu.
(() => {
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  let h = '<rect x="182" y="420" width="36" height="55" fill="#4a2c1a"/>';
  // camadas: topo, base, meia-largura
  [[250,440,180],[185,365,150],[120,290,120],[55,210,85]].forEach(([a,b,w]) => {
    h += `<path d="M200 ${a} L${200+w} ${b-12} Q200 ${b+22} ${200-w} ${b-12}Z" fill="#0f4a30"/>`;
    for (let i = 0; i < w * 2.6; i++) {
      const t = Math.sqrt(r()), y = a + (b-a)*t, x = 200 + (r()*2-1)*w*t;
      const d = x < 200 ? -1 : 1;
      h += `<path d="M${x} ${y}l${d*(6+r()*12)} ${4+r()*9}" stroke="${['#145c3a','#1d7248','#0c3d28','#2a8556'][i%4]}" stroke-width="3" stroke-linecap="round"/>`;
    }
  });
  [[180,150],[232,190],[160,235],[215,265],[120,320],[260,310],[190,345],[100,400],[300,395],[235,385]].forEach(([x,y],i) =>
    h += `<circle cx="${x}" cy="${y}" r="8" fill="${i%2?'#b3273c':'#d9a441'}"/><circle cx="${x-3}" cy="${y-3}" r="2.5" fill="#fff9"/>`);
  [[160,130,240,165],[135,205,265,250],[105,285,295,335],[65,370,335,410]].forEach(([x1,y1,x2,y2]) => {
    for (let i = 0; i <= 9; i++) {
      const t = i/9;
      h += `<circle class="luz" cx="${x1+(x2-x1)*t}" cy="${y1+(y2-y1)*t+Math.sin(t*Math.PI)*16}" r="3.5" fill="#ffe29a" style="animation-delay:-${r()*4}s;animation-duration:${1+r()*2.5}s"/>`;
    }
  });
  document.getElementById('arvore').innerHTML = h;
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('span'); p.className = 'ceu';
    p.style.cssText = `left:${r()*100}%;top:${r()*100}%;animation-delay:-${r()*8}s`;
    document.body.prepend(p);
  }
})();
