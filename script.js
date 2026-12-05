const WHATSAPP = '573156900066';
const MENSAJE = 'Hola, quiero reservar una moto acuática en El Makinon.';

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(MENSAJE);
  a.target = '_blank';
  a.rel = 'noopener';
});

const cabecera = document.querySelector('.top');
const marcar = () => cabecera.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', marcar, { passive: true });
marcar();

const video = document.querySelector('.hero video');
video.muted = true;
video.play().catch(() => {});
video.addEventListener('error', () => console.log('El video no se pudo cargar', video.error));
const ICONO_SILENCIO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
const ICONO_SONIDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

const clips = document.querySelectorAll('.clip');

function pintarBoton(clip) {
  const v = clip.querySelector('video');
  const b = clip.querySelector('.sonido');
  b.innerHTML = v.muted ? ICONO_SILENCIO : ICONO_SONIDO;
  b.setAttribute('aria-pressed', String(!v.muted));
  b.setAttribute('aria-label', v.muted ? 'Activar sonido' : 'Silenciar');
}

clips.forEach(clip => {
  const v = clip.querySelector('video');
  v.muted = true;
  pintarBoton(clip);
  clip.querySelector('.sonido').addEventListener('click', () => {
    const activar = v.muted;
    clips.forEach(c => {
      c.querySelector('video').muted = true;
      pintarBoton(c);
    });
    if (activar) {
      v.muted = false;
      v.play().catch(() => {});
      pintarBoton(clip);
    }
  });
});

const vigilante = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    const v = e.target.querySelector('video');
    if (e.isIntersecting) v.play().catch(() => {});
    else v.pause();
  });
}, { threshold: 0.35 });
clips.forEach(c => vigilante.observe(c));
