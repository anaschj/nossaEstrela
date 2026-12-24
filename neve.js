// Neve caindo no fundo da página
(() => {
  const c = document.getElementById('neve'), x = c.getContext('2d');
  const ajustar = () => { c.width = innerWidth; c.height = innerHeight; };
  ajustar(); addEventListener('resize', ajustar);
  const flocos = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5, f: Math.random() * 6 }));
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function quadro(t) {
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = '#ffffffb3';
    for (const p of flocos) {
      p.y = (p.y + p.r * .00045) % 1;
      x.beginPath();
      x.arc(p.x * c.width + Math.sin(t / 1500 + p.f) * 14, p.y * c.height, p.r, 0, 7);
      x.fill();
    }
    if (!parado) requestAnimationFrame(quadro);
  })(0);
})();
