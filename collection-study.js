for (const group of document.querySelectorAll('.plates')) {
  const views = [...group.querySelectorAll('figure')];
  const tools = document.createElement('div');
  tools.className = 'inline plate-switch';
  tools.setAttribute('role', 'group');
  tools.setAttribute('aria-label', group.getAttribute('aria-label'));
  function select(index) {
    views.forEach((view, i) => {
      view.hidden = i !== index;
      tools.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  views.forEach((view, i) => {
    const button = document.createElement('button');
    button.textContent = view.dataset.title;
    button.setAttribute('aria-controls',view.id);
    button.onclick = () => select(i);
    tools.appendChild(button);
  });
  group.prepend(tools);
  group.dataset.ready = 'true';
  select(0);
}
