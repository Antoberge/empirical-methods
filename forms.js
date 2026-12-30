// Shows the forms of today's class at the top of the page, all day long, on Paris time.
(function () {
  const list = JSON.parse(document.getElementById('forms').textContent);
  const box = document.getElementById('today');
  const day = t => new Date(t).toLocaleDateString('en-US', { timeZone: 'Europe/Paris' });
  const add = (parent, tag, text, cls) => {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return parent.appendChild(e);
  };
  const link = (parent, code, text, cls) => {
    const a = add(parent, 'a', text, cls);
    a.href = atob(code);
    a.target = '_blank';
    a.rel = 'noopener';
  };
  // Registration of the pairs: each button disappears after the deadline of its group.
  function pairs(now) {
    document.querySelectorAll('#pairs a').forEach(a => {
      if (now < Date.parse(a.dataset.until)) return;
      const e = document.createElement('span');
      e.className = 'closed';
      e.textContent = a.textContent.split(':')[0] + ': registration is closed.';
      a.replaceWith(e);
    });
  }
  let shown = null;
  function update() {
    const now = Date.now();
    pairs(now);
    const s = list.find(x => day(now) === day(x.day));
    const state = s ? s.day : '';
    if (state === shown) return;            // nothing to redraw
    shown = state;
    box.replaceChildren();
    box.hidden = !s;
    if (!s) return;
    const several = s.forms.length + (s.anon ? 1 : 0) > 1;
    add(box, 'h2', several ? 'Forms of today’s class' : 'Form of today’s class');
    add(box, 'p', s.group);
    const p = add(box, 'p', '');
    if (s.anon) link(p, s.anon, 'Open the anonymous form', 'go second');
    s.forms.forEach(f => link(p, f.form, 'Chapter ' + f.chapter + ' form', 'go'));
    add(box, 'p', (several ? 'Each form is open only during the class, when the professor opens it.'
      : 'The form is open only during the class, when the professor opens it.')
      + ' If a form is still closed, reload it once the professor has opened it.', 'note');
  }
  update();
  setInterval(update, 15000);
})();
