// Shows the form of today's class at the top of the page, on Paris time.
(function () {
  const list = JSON.parse(document.getElementById('forms').textContent);
  const box = document.getElementById('today');
  const day = t => new Date(t).toLocaleDateString('en-US', { timeZone: 'Europe/Paris' });
  const hour = t => new Date(t).toLocaleTimeString('en-US', { timeZone: 'Europe/Paris', hour: 'numeric', minute: '2-digit' });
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
    const s = list.find(x => day(now) === day(x.open));
    const open = s && now >= Date.parse(s.open) && now < Date.parse(s.close);
    const anon = open && s.anon && now < Date.parse(s.anonClose);
    const state = s ? [s.open, now < Date.parse(s.open), open, anon].join() : '';
    if (state === shown) return;            // nothing to redraw
    shown = state;
    box.replaceChildren();
    box.hidden = !s;
    if (!s) return;
    add(box, 'h2', 'Form of today’s class');
    add(box, 'p', 'Chapter ' + s.chapter + ', ' + s.group);
    if (open) {
      const p = add(box, 'p', '');
      if (anon) link(p, s.anon, 'Open the anonymous form', 'go second');
      link(p, s.form, 'Open the chapter form', 'go');
      add(box, 'p', 'The chapter form closes at ' + hour(s.close) + '.', 'note');
    } else if (now < Date.parse(s.open)) {
      add(box, 'p', 'The link appears here at ' + hour(s.open) + '.', 'note');
    } else {
      add(box, 'p', 'The form is closed.', 'note');
    }
  }
  update();
  setInterval(update, 15000);
})();
