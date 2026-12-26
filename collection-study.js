for (const group of document.querySelectorAll('.plates')) {
  const views = [...group.querySelectorAll('figure')];
  const controls = document.createElement('div');
  controls.className = 'plate-switch';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', group.getAttribute('aria-label'));
  controls.style.setProperty('--views', views.length);
  let current = 0;

  function select(index) {
    current = (index + views.length) % views.length;
    controls.style.setProperty('--index', current);
    views.forEach((view, i) => {
      view.hidden = i !== current;
      controls.children[i].setAttribute('aria-pressed', String(i === current));
    });
  }

  views.forEach((view, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    const photo = view.querySelector('img');
    const preview = document.createElement('img');
    preview.alt = '';
    preview.loading = 'lazy';
    preview.draggable = false;
    preview.src = photo.src;
    const label = document.createElement('span');
    label.textContent = view.dataset.title;
    button.append(preview, label);
    button.setAttribute('aria-controls', view.id);
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: views.length - 1}[event.key];
      if (typeof target !== 'number') return;
      event.preventDefault();
      select(target);
      controls.children[current].focus({preventScroll: true});
    });
    controls.appendChild(button);

    let start;
    photo.addEventListener('pointerdown', event => {
      start = event.pointerType === 'touch' && event.isPrimary ? event : null;
    });
    photo.addEventListener('pointercancel', () => { start = null; });
    photo.addEventListener('pointerup', event => {
      if (!start || event.pointerId !== start.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(45, 1.6 * Math.abs(dy))) select(i + (dx < 0 ? 1 : -1));
    });
  });
  group.prepend(controls);
  group.dataset.ready = 'true';
  select(0);
}
