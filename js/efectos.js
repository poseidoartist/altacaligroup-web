// Efectos visuales del sitio (compartidos por todas las páginas)
(() => {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Partículas doradas en la portada
  document.querySelectorAll('.particulas').forEach((caja) => {
    if (sinMovimiento) return;
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('span');
      const tam = 2 + Math.random() * 4;
      p.style.left = Math.random() * 100 + '%';
      p.style.width = p.style.height = tam + 'px';
      p.style.animationDuration = 7 + Math.random() * 9 + 's';
      p.style.animationDelay = -Math.random() * 14 + 's';
      caja.appendChild(p);
    }
  });

  // 2) Aparición suave al bajar + números que cuentan solos
  const contar = (el) => {
    const final = Number(el.dataset.contar);
    if (sinMovimiento) { el.textContent = final; return; }
    const inicio = performance.now();
    const dura = 1800;
    const paso = (t) => {
      const avance = Math.min(1, (t - inicio) / dura);
      el.textContent = Math.round(final * (1 - Math.pow(1 - avance, 3)));
      if (avance < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('[data-contar]').forEach(contar);
      observador.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.aparecer').forEach((el) => observador.observe(el));

  // 3) Tarjetas que se iluminan donde está el mouse
  document.querySelectorAll('.tarjeta').forEach((t) => {
    t.addEventListener('pointermove', (ev) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', ev.clientX - r.left + 'px');
      t.style.setProperty('--my', ev.clientY - r.top + 'px');
    });
  });

  // 4) Barra de progreso de lectura
  const barra = document.querySelector('.progreso');
  if (barra) {
    const actualizar = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', actualizar, { passive: true });
    actualizar();
  }

  // 5) Formulario de muestra: no envía nada, solo muestra un aviso
  document.querySelectorAll('form[data-muestra]').forEach((f) => {
    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      f.querySelector('.mensaje-enviado')?.classList.add('visible');
    });
  });

  // 6) Menú de celular (botón ☰)
  const barraNav = document.querySelector('.barra');
  const hamburguesa = barraNav?.querySelector('.barra__hamburguesa');
  if (barraNav && hamburguesa) {
    const cerrar = () => { barraNav.classList.remove('abierta'); hamburguesa.setAttribute('aria-expanded', 'false'); hamburguesa.setAttribute('aria-label', 'Abrir menú'); };
    hamburguesa.addEventListener('click', () => {
      const abierta = barraNav.classList.toggle('abierta');
      hamburguesa.setAttribute('aria-expanded', String(abierta));
      hamburguesa.setAttribute('aria-label', abierta ? 'Cerrar menú' : 'Abrir menú');
    });
    barraNav.querySelectorAll('.menu-movil a').forEach((a) => a.addEventListener('click', cerrar));
    addEventListener('keydown', (ev) => { if (ev.key === 'Escape') cerrar(); });
    matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) cerrar(); });
  }

  // 7) Año automático en el pie de página
  document.querySelectorAll('[data-anio]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
