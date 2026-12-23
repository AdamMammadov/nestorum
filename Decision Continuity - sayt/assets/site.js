'use strict';
// No cookies, no statistics, nothing is sent anywhere: this file only moves things on the page.
{
  const all = (css, root = document) => [...root.querySelectorAll(css)];

  // Questions to the sample archive: the chosen answer and the year it rests on.
  const tabs = all('[role=tab]');
  const show = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('on', on);
    }
    for (const li of all('.years li')) li.classList.toggle('on', li.classList.contains('y' + tab.dataset.year));
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) show(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });

  // The menu names the part that is on the screen, and closes after a choice.
  const links = all('.top nav a[href^="#"]');
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of links) {
          if (a.hash === '#' + e.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  all('section[id]').forEach((s) => seen.observe(s));
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', (e) => e.target.closest('nav a') && (menu.open = false));
  addEventListener('keydown', (e) => e.key === 'Escape' && (menu.open = false));

  // The form writes a message; the visitor's own WhatsApp or mail program sends it.
  const form = document.querySelector('form');
  const [name, company, text] = form.elements;
  const whatsapp = form.querySelector('[data-to=whatsapp]');
  const mail = form.querySelector('[data-to=mail]');
  const write = () => {
    const who = [name.value.trim(), company.value.trim()].filter(Boolean).join(', ');
    const message = [form.dataset.hello, text.value.trim(), who].filter(Boolean).join('\n\n');
    whatsapp.href = 'https://wa.me/994706331441?text=' + encodeURIComponent(message);
    mail.href = `mailto:mammadovadem842@gmail.com?subject=Decision%20Continuity&body=${encodeURIComponent(message)}`;
  };
  form.addEventListener('input', write);
  form.addEventListener('submit', (e) => e.preventDefault());
  write();
}
