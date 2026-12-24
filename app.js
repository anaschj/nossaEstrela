const $ = s => document.querySelector(s);
const modal = $('#modal'), conteudo = $('#conteudo'), ampliada = $('#ampliada');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Contas de datas (pelo calendário, sem erro de fuso ou horário de verão)
function diasDeHistoria(hoje = new Date()) {
  const i = CONFIG.inicio;
  return (Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(i.ano, i.mes - 1, i.dia)) / 864e5;
}
// Anos, meses e dias completos desde o início
function tempoJuntas(hoje = new Date()) {
  const i = CONFIG.inicio;
  let meses = (hoje.getFullYear() - i.ano) * 12 + hoje.getMonth() - (i.mes - 1);
  if (hoje.getDate() < i.dia) meses--;
  const marco = Date.UTC(i.ano, i.mes - 1 + meses, i.dia);
  const dias = (Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - marco) / 864e5;
  return [Math.floor(meses / 12), meses % 12, dias];
}

const telas = {
  estrela() {
    conteudo.innerHTML = `<h2>Nossa estrela ✦</h2><p class="grande">${CONFIG.estrela}</p>`;
  },
  carta() {
    const c = CONFIG.carta;
    conteudo.innerHTML = [c.nome, ...c.paragrafos].map((t, i) => `<p style="animation-delay:${i*.25}s">${t}</p>`).join('') +
      `<p class="fim">${c.assinatura.join('<br>')}</p>`;
  },
  historia() {
    const t = tempoJuntas();
    const nomes = [['ano','anos'], ['mês','meses'], ['dia','dias']];
    conteudo.innerHTML = `<svg class="icone" viewBox="-50 -50 100 100" aria-hidden="true"><path d="M0-42 11-14 42-12 18 8 26 38 0 21-26 38-18 8-42-12-11-14Z"/></svg>
      <h2>Nossa estrela brilha há</h2>
      <div class="tempo">${t.map((n, i) => `<p><b>${n}</b>${nomes[i][n === 1 ? 0 : 1]}</p>`).join('')}</div>
      <p class="desde">${CONFIG.desde}</p><p class="contando">E contando...</p><p><em>${CONFIG.frase}</em></p>`;
  },
  memorias() {
    conteudo.innerHTML = '<h2>Nossas memórias</h2><div class="album"></div>';
    CONFIG.fotos.forEach((f, i) => {
      const b = document.createElement('button');
      b.className = 'polaroid';
      b.innerHTML = `<span class="foto"><img loading="lazy" src="${f.arquivo}" alt="${f.legenda || 'Foto nossa ' + (i+1)}"></span><span class="legenda">${f.legenda}</span>`;
      b.onclick = () => {
        ampliada.querySelector('img').src = f.arquivo;
        ampliada.querySelector('figcaption').textContent = f.legenda;
        ampliada.showModal();
      };
      conteudo.querySelector('.album').append(b);
    });
  }
};

function abrir(nome) {
  modal.className = { carta: 'papel', historia: 'cartao' }[nome] || '';
  telas[nome]();
  modal.showModal();
  modal.scrollTop = 0;
}

$('#titulo').textContent = CONFIG.titulo;
$('#dica').textContent = CONFIG.dica;

$('#estrela').onclick = e => {
  const b = e.currentTarget;
  if (b.classList.contains('acesa')) return;
  b.classList.add('acesa');
  for (let i = 0; i < (calmo ? 0 : 16); i++) {
    const f = document.createElement('span'), a = i / 16 * 2 * Math.PI;
    f.className = 'faisca';
    f.style.cssText = `--x:${Math.cos(a)*90}px;--y:${Math.sin(a)*90}px`;
    $('.cena').append(f); setTimeout(() => f.remove(), 900);
  }
  setTimeout(() => { b.classList.remove('acesa'); abrir('estrela'); }, 700);
};
document.querySelectorAll('.presente').forEach(b => b.onclick = () => {
  if (b.classList.contains('abrindo')) return;
  b.classList.add('abrindo');
  setTimeout(() => { b.classList.remove('abrindo'); abrir(b.dataset.abre); }, 550);
});
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('.fechar').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
});
