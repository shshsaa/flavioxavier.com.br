{
  const cab = document.querySelector('.cab');
  const zap = document.querySelector('.zap');
  const onScroll = () => {
    const y = window.scrollY;
    if (cab) cab.classList.toggle('rolou', y > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let nomeVisivel = false;
  const marca = () => { if (cab) cab.classList.toggle('com-marca', !nomeVisivel || (nav && nav.classList.contains('aberta'))); };
  const botao = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (botao && nav) {
    const fechar = () => { nav.classList.remove('aberta'); botao.setAttribute('aria-expanded', 'false'); botao.textContent = 'Menu'; document.body.style.overflow = ''; marca(); };
    botao.addEventListener('click', () => {
      const abrir = !nav.classList.contains('aberta');
      nav.classList.toggle('aberta', abrir);
      botao.setAttribute('aria-expanded', String(abrir));
      botao.textContent = abrir ? 'Fechar' : 'Menu';
      document.body.style.overflow = abrir ? 'hidden' : '';
      marca();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) fechar(); });
  }

  const pedido = document.querySelector('main .pedido .btn');
  if (zap && pedido && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => zap.classList.toggle('ver', !e.isIntersecting)).observe(pedido);
  } else if (zap) { zap.classList.add('ver'); }

  const marcas = document.querySelectorAll('.mc, .pedido .visto, .traco, .doc, .linha, .recorte, .cal');
  const h1 = document.querySelector('.abre h1');
  if (cab && h1 && 'IntersectionObserver' in window) { nomeVisivel = true; new IntersectionObserver(([e]) => { nomeVisivel = e.isIntersecting; marca(); }).observe(h1); }
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entradas => {
      for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    marcas.forEach(m => obs.observe(m));
  } else {
    marcas.forEach(m => m.classList.add('on'));
  }
}
