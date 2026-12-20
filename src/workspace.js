import { balance, number, previewActive } from './credits.js';
import { balanceButton } from './membership.js';

import { glyph } from './glyphs.js';
const labels = {
  lesson: 'Virtual Classroom',
  game: 'Practical World',
  library: 'My subjects',
  profile: 'My profile',
  personalize: 'Class settings',
  pricing: 'Plans & pricing',
  create: 'Create profile',
  'edit-profile': 'Edit profile',
};

export function workspace(icon) {
  const header = document.querySelector('header');
  const main = document.querySelector('#page');
  const compact = matchMedia('(max-width: 960px)');
  const rail = document.createElement('aside');
  rail.id = 'workRail';
  rail.setAttribute('aria-label', 'Workspace navigation');
  rail.hidden = true;
  function group(title, routes) {
    return `<div class="railSection" role="group" aria-label="${title}"><p>${title}</p>${routes
      .map((key) =>
        key === 'profile'
          ? `<button data-act="profile" data-route="profile">${icon('user')}${labels.profile}</button>`
          : `<a href="#${key}" data-route="${key}">${glyph(key)}${labels[key]}</a>`,
      )
      .join('')}</div>`;
  }
  rail.innerHTML = `<div class="railBrand"><a href="#home" aria-label="Sisu Learnverse home"><img src="assets/brand1.webp" width="104" alt="Sisu"></a>
    <button aria-label="Close navigation">${icon('close')}</button></div>
    <div role="navigation" aria-label="Student workspace">
      ${group('Learning', ['lesson', 'game', 'library'])}
      <div class="railTools"></div>
      ${group('Account', ['profile', 'personalize', 'pricing'])}
    </div>
    <div class="railBottom"><button class="planMeter" data-act="credits" aria-haspopup="dialog"></button>
    <a href="#products">${icon('left')}Back to experiences</a></div>`;
  const scrim = document.createElement('div');
  scrim.className = 'railScrim';
  scrim.hidden = true;
  document.body.append(scrim, rail);
  const close = rail.querySelector('.railBrand button');
  const tools = rail.querySelector('.railTools');
  const trail = document.createElement('div');
  trail.className = 'workTrail';
  trail.innerHTML = `<button aria-controls="workRail" aria-label="Toggle navigation">${glyph('panel')}${glyph('menu')}</button>
    <span>Workspace</span>${glyph('chevron')}<b></b>`;
  header.prepend(trail);
  const toggle = trail.querySelector('button');
  const allowance = document.createElement('div');
  allowance.className = 'workAllowance';
  header.querySelector('.right').prepend(allowance);
  let enabled = false,
    collapsed = false;
  function display(open = false) {
    const drawer = enabled && compact.matches && open;
    rail.hidden = !enabled || (compact.matches ? !drawer : collapsed);
    document.body.classList.toggle('railClosed', enabled && !compact.matches && collapsed);
    document.body.classList.toggle('railOpen', drawer);
    main.inert = header.inert = drawer;
    scrim.hidden = !drawer;
    toggle.setAttribute('aria-expanded', String(!rail.hidden));
    if (drawer) close.focus({ preventScroll: true });
    else if (open && compact.matches) toggle.focus();
  }
  function dismiss() {
    display();
    toggle.focus({ preventScroll: true });
  }
  toggle.onclick = () => {
    if (!compact.matches) collapsed = !collapsed;
    display(true);
  };
  close.onclick = scrim.onclick = dismiss;
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && compact.matches) {
      e.stopPropagation();
      dismiss();
    }
  });
  // Restore the main content before a tool opens a modal there.
  rail.addEventListener('click', (e) => {
    if (compact.matches && e.target.closest('a,button')) dismiss();
  }, true);
  compact.addEventListener('change', () => display());
  return {
    mountTools(section) {
      tools.replaceChildren(section);
      return () => {
        if (!compact.matches) collapsed = false;
        display(true);
        section.open = true;
        section.querySelector('summary').focus({ preventScroll: true });
        section.scrollIntoView({ block: 'start' });
      };
    },
    navigate(active) {
      enabled = active;
      tools.replaceChildren();
      rail.scrollTop = 0;
      document.body.classList.toggle('workspace', enabled);
      display();
    },
    update(learner, route, course) {
      if (!enabled) return;
      const active = route === 'edit-profile' ? 'profile' : route;
      for (const link of rail.querySelectorAll('[data-route]')) {
        if (link.dataset.route === active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
      trail.querySelector('b').textContent = course?.subject?.name ?? labels[route];
      const b = balance(learner);
      allowance.innerHTML =
        route === 'game' || (route === 'lesson' && previewActive())
          ? balanceButton(learner, route)
          : '';
      rail.querySelector('.planMeter').innerHTML =
        `<span>${b.full ? 'Monthly' : 'Free'} plan ${glyph('chevron')}</span>
        <progress max="${b.capacity}" value="${b.credits}" aria-label="Classroom credits remaining"></progress>
        <small>${number(b.credits)} of ${number(b.capacity)} credits left</small>`;
    },
  };
}
