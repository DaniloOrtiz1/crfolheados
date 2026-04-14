// ===================== SHOWCASE =====================
let slideAtual = 0;
const total = 3;
let autoTimer;
let progressTimer;
const DURACAO = 6000;

function atualizarSlide() {
  document.querySelectorAll('.slide').forEach((s, i) => {
    s.classList.toggle('ativo', i === slideAtual);
  });
  document.querySelectorAll('.showcase-dot').forEach((d, i) => {
    d.classList.toggle('ativo', i === slideAtual);
  });
  document.getElementById('showcase-num').textContent = String(slideAtual + 1).padStart(2, '0');
  iniciarProgress();
}

function trocarSlide(dir) {
  slideAtual = (slideAtual + dir + total) % total;
  atualizarSlide();
  resetAuto();
}

function irParaSlide(i) {
  slideAtual = i;
  atualizarSlide();
  resetAuto();
}

function resetAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => trocarSlide(1), DURACAO);
}

// Barra de progresso
function iniciarProgress() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  setTimeout(() => {
    bar.style.transition = `width ${DURACAO}ms linear`;
    bar.style.width = '100%';
  }, 30);
}

// Inicia
atualizarSlide();
resetAuto();

// ===================== NAVBAR SCROLL =====================
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ===================== REVEAL AO SCROLL =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
      // Inicia contador se tiver
      const counter = entry.target.querySelector('.counter');
      if (counter) animarContador(counter);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===================== CONTADOR ANIMADO =====================
function animarContador(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duracao = 1800;
  const inicio = performance.now();
  function atualizar(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const easing = 1 - Math.pow(1 - progresso, 3);
    el.textContent = '+' + Math.floor(easing * target);
    if (progresso < 1) requestAnimationFrame(atualizar);
    else el.textContent = '+' + target;
  }
  requestAnimationFrame(atualizar);
}


// ===================== SWIPE MOBILE =====================
let touchX = 0;
const showcase = document.querySelector('.showcase');
showcase.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
showcase.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) trocarSlide(dx < 0 ? 1 : -1);
});

// ===================== FORMULÁRIO WHATSAPP =====================
function enviarForm(e) {
  e.preventDefault();
  const nome = e.target[0].value;
  const wpp  = e.target[1].value;
  const msg  = e.target[3].value;
  const texto = encodeURIComponent(`Olá! Meu nome é ${nome}. ${msg}${wpp ? ' — WhatsApp: ' + wpp : ''}`);
  window.open(`https://wa.me/seunumeroaqui?text=${texto}`, '_blank');
}

// ===================== CURSOR PERSONALIZADO (opcional) =====================
// Se quiser ativar o cursor dourado, descomente o bloco abaixo:
/*
const cursor = document.createElement('div');
cursor.style.cssText = `
  width:8px;height:8px;border-radius:50%;
  background:var(--ouro,#c9a84c);
  position:fixed;pointer-events:none;z-index:9999;
  transform:translate(-50%,-50%);
  transition:width 0.2s,height 0.2s,opacity 0.2s;
  mix-blend-mode:difference;
`;
document.body.appendChild(cursor);
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.width='20px';cursor.style.height='20px'; });
  el.addEventListener('mouseleave', () => { cursor.style.width='8px';cursor.style.height='8px'; });
});
*/