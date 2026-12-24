// Só abre o conteúdo com a senha certa
document.getElementById('porta').onsubmit = async e => {
  e.preventDefault();
  const erro = document.getElementById('erro'), botao = e.target.querySelector('button');
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const senha = document.getElementById('senha').value.trim().toLowerCase();
  botao.disabled = true; erro.textContent = 'Abrindo...';
  try {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
    const chave = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(COFRE.sal), iterations: COFRE.voltas },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const aberto = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(COFRE.iv) }, chave, bytes(COFRE.dados));
    window.CONFIG = JSON.parse(new TextDecoder().decode(aberto));
    e.target.hidden = true;
    document.querySelector('main').hidden = false;
    const s = document.createElement('script'); s.src = 'app.js'; document.body.append(s);
  } catch {
    erro.textContent = 'Ainda não é essa. Tenta de novo 💛';
    botao.disabled = false;
  }
};
