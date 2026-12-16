const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { toggle?.setAttribute('aria-expanded', 'false'); toggle?.setAttribute('aria-label', 'Open navigation'); nav?.classList.remove('open'); }
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let count = 0;
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'All projects' && card.dataset.category !== button.dataset.filter;
    if (!card.hidden) count++;
  });
  document.querySelector('#filter-status').textContent = `${count} projects shown`;
}));
document.querySelector('#quote-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hi KikiKubs! I'd like to discuss a custom plush project.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nBrand: ${data.get('company') || 'Not specified'}\nProject: ${data.get('type')}\nQuantity: ${data.get('quantity') || 'To discuss'}\nDestination: ${data.get('destination')}\nTarget date: ${data.get('date') || 'Flexible'}\n\n${data.get('message')}`;
  const email = event.submitter?.value === 'email';
  const url = email ? `mailto:vinay.me223@gmail.com?subject=${encodeURIComponent('Custom plush enquiry — '+data.get('name'))}&body=${encodeURIComponent(message)}` : `https://wa.me/919654181308?text=${encodeURIComponent(message)}`;
  const status = document.querySelector('#form-status');
  status.replaceChildren(document.createTextNode(`Your enquiry is prepared. Review and send it in ${email ? 'your email app' : 'WhatsApp'}. If it did not open, `));
  const fallback = document.createElement('a'); fallback.href = url; fallback.textContent = 'open your prepared enquiry here';
  if (!email) { fallback.target = '_blank'; fallback.rel = 'noopener'; }
  status.append(fallback, '.');
  if (email) window.location.href = url; else window.open(url, '_blank', 'noopener,noreferrer');
});

// Real product angles, with ordinary links to the complete project as a fallback.
document.querySelectorAll('[data-plush-view]').forEach(button => button.addEventListener('click', () => {
  const showcase = button.closest('.craft-showcase');
  const image = showcase.querySelector('.view-plush');
  const name = button.dataset.plushView;
  image.srcset = `assets/${name}-small.webp 600w, assets/${name}.webp 1200w`;
  image.src = `assets/${name}.webp`;
  image.alt = `Custom peacock plush — ${button.dataset.viewLabel.toLowerCase()} view`;
  showcase.querySelectorAll('[data-plush-view]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  showcase.querySelector('.view-caption').textContent = `${button.dataset.viewLabel} view · A real project from our portfolio`;
}));

// Decorative motion: no gyroscope access, no 3D library and no mobile scroll interception.
if (typeof window.matchMedia === 'function') {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionButtons = document.querySelectorAll('.motion-toggle');
  const surfaces = document.querySelectorAll('.hero-photo, .project-card .project-image, .plush-turntable');
  let paused = reduced.matches;
  const reset = element => {
    element.style.setProperty('--tilt-x', '0deg');
    element.style.setProperty('--tilt-y', '0deg');
  };
  const syncMotion = () => {
    document.body.classList.toggle('motion-paused', paused || reduced.matches);
    motionButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(paused || reduced.matches));
      button.textContent = reduced.matches ? 'Motion reduced' : paused ? 'Play magic' : 'Pause magic';
      button.disabled = reduced.matches;
    });
    surfaces.forEach(reset);
  };
  motionButtons.forEach(button => button.addEventListener('click', () => { paused = !paused; syncMotion(); }));
  reduced.addEventListener('change', () => { paused = reduced.matches; syncMotion(); });
  pointer.addEventListener('change', () => surfaces.forEach(reset));
  surfaces.forEach(element => {
    element.classList.add('tilt-surface');
    let frame = 0;
    element.addEventListener('pointermove', event => {
      if (paused || reduced.matches || !pointer.matches || event.pointerType === 'touch') return;
      const bounds = element.getBoundingClientRect();
      const x = Math.max(-.5, Math.min(.5, (event.clientX - bounds.left) / bounds.width - .5));
      const y = Math.max(-.5, Math.min(.5, (event.clientY - bounds.top) / bounds.height - .5));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--tilt-x', `${-y * 13}deg`);
        element.style.setProperty('--tilt-y', `${x * 16}deg`);
      });
    });
    element.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); reset(element); });
    element.addEventListener('pointercancel', () => { cancelAnimationFrame(frame); reset(element); });
  });
  syncMotion();
}
