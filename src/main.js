import { profileWizard, learnerProfile } from './profile.js';
import { hostedPreview } from './hosting.js';
import { workspace } from './workspace.js';
import './workspace.css';
import './student.css';
import './activities.css';
import './devices.css';
import './modules.css';
import './visuals.css';
import './lessonBoard.css';
import {
  currentProfile,
  headerAccount,
  addProfile,
  requiresSignIn,
  getSession,
  endSession,
  signInDialog,
} from './account.js';
import { localized } from './medium.js';
import { showBalance, confirmPlan, planPage } from './membership.js';
import { wallet, loadPreview, previewActive, previewUntil } from './credits.js';
import { catalog, activity, libraryPage } from './catalog.js';
import { contents } from './contents.js';
import { personalize, classroom } from './classroom.js';
import { selection, products, preferences } from './subjects.js';
import { aboutFooter, policies } from './footer.js';
import { ambience } from './ambience.js';
import { productMarkup } from './products.js';
import { world } from './world.js';
import { play } from './light.js';
import { engineering } from './et/game.js';
import { benches } from './et/benches.js';
import { motorLink } from './et/motor-state.js';
import { subjectCampus } from './sft/game.js';
import { biosystems } from './bst/game.js';
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const icons = {
  folder: 'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18',
  clip: 'M20 11 12 19a6 6 0 0 1-8-9l7-7a4 4 0 0 1 6 6l-7 7a2 2 0 0 1-3-3l7-7',
  video: 'M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4zM10 9l5 3-5 3z',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  user: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  down: 'M12 3v17m-7-7 7 7 7-7',
  up: 'M5 19 19 5M5 5h14v14',
  close: 'm5 5 14 14M5 19 19 5',
  plus: 'M12 4v16M4 12h16',
  play: 'M5 4v16l14-8z',
  bulb: 'M9 18c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9zM10 22h4',
  reset: 'M4 4v6h6M4 10a8 8 0 1 1 1 7',
  star: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  tick: 'm4 12 5 5L20 6',
};
export const icon = (id) =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[id] + '"/></svg>';
const safe = (s) => String(s).replace(/[<>&"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
all('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const speck = document.createElement('canvas');
speck.width = speck.height = 128;
const c = speck.getContext('2d');
for (let i = 0; i < 16384; i++) {
  c.fillStyle = Math.random() < 0.5 ? '#000' : '#fff';
  c.fillRect(i % 128, Math.floor(i / 128), 1, 1);
}
$('.grain').style.backgroundImage = 'url(' + speck.toDataURL() + ')';
const panel = $('#pop'),
  page = $('#page'),
  body = document.body;
const pref = matchMedia('(prefers-reduced-motion: reduce)');
let paused = pref.matches;
document.body.classList.toggle('still', paused);
const key = hostedPreview ? 'sisu_learnverse.pages.classroom.v2' : 'sisu.classroom.v2';
const fresh = (name) => ({ name, solved: [], best: {} });
const initialSession = Promise.all([getSession(), loadPreview(location)]);
let session = { unavailable: true };
let data = { active: 0, profiles: [fresh('Guest')] },
  stored = true;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.profiles?.[saved.active]) data = saved;
} catch {
  stored = false;
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    stored = true;
  } catch {
    stored = false;
  }
  updateHeader();
}
function student() {
  return currentProfile(data, session) ?? data.profiles[0];
}
function updateHeader() {
  const button = $('header .profile');
  const current = currentProfile(data, session);
  const action = headerAccount(
    session,
    current,
    scenes.includes(route),
    route === 'create',
    route === 'game' && course?.subject,
  );
  const learner = action === 'profile' && current;
  const label =
    action === 'profile'
      ? 'Profile'
      : action === 'logout'
        ? 'Sign out'
        : session.user
          ? 'Finish setup'
          : hostedPreview
            ? 'Local profile'
            : 'Log in / Sign up';
  button.hidden = action === 'hidden';
  button.dataset.act = action;
  button.classList.toggle('hasLearner', !!learner);
  button.setAttribute('aria-label', label);
  button.title = learner ? 'Profile · ' + learner.name : label;
  $('#who').textContent = learner && body.classList.contains('workspace') ? learner.name : label;
  const avatar = button.querySelector('i');
  if (learner) avatar.textContent = Array.from(learner.name.trim())[0]?.toUpperCase() || 'S';
  else avatar.innerHTML = icon('user');
  shell.update(student(), route, course);
}
data.profiles.forEach(wallet);
// Refresh open balance views when another tab changes the local profile or its credits.
window.addEventListener('storage', (event) => {
  if (event.key !== key || !event.newValue) return;
  const saved = JSON.parse(event.newValue);
  if (!saved?.profiles?.[saved.active]) return;
  data = saved;
  updateHeader();
  if (panel.open) panel.close();
  refreshAccess();
});
// Recheck the server cookie when a Google session changes in another tab.
const authChanges =
  !hostedPreview && typeof BroadcastChannel === 'function'
    ? new BroadcastChannel('sisu.account')
    : null;
async function syncSession() {
  const previous = session;
  const next = await getSession();
  if (session !== previous || next.unavailable) return;
  if (next.user?.id === previous.user?.id && next.clientId === previous.clientId) return;
  session = next;
  navigate();
}
if (authChanges) authChanges.onmessage = syncSession;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && session.clientId) syncSession();
});
const { tone, toggle } = ambience($('[data-act="audio"]'), $('#soundtext'));
const scenes = ['home', 'why', 'experiment', 'teacher', 'world', 'products'];
const shell = workspace(icon);
$('#choices').innerHTML = productMarkup();
let scene = 0,
  route = '',
  changed = 0,
  room = null;
const link = (url, text, dir = 'right') =>
  '<a class="primary" href="#' + url + '">' + text + ' ' + icon(dir) + '</a>';
const close =
  '<button class="close" data-act="close" aria-label="Close">' + icon('close') + '</button>';
const tag = (s) => '<div class="tag">' + s + '</div>';
const stories = [
  null,
  [
    'Why Sisu',
    'A new way to <em>learn.</em>',
    'Sisu Learnverse brings an AI teacher and virtual labs together in one place. We built it for the moment when you remember the formula but still wonder why it works. Ask your question, then test the idea yourself.',
    '<button class="primary" data-act="why">How it works ' +
      icon('plus') +
      '</button><a class="minor" href="#experiment">Explore the labs ' +
      icon('right') +
      '</a>',
  ],
  [
    'Practical World',
    'A lab of <em>your own.</em>',
    'Lab time is often short. In Practical World, you can run experiments in your browser without special equipment. Predict what will happen, change one thing and watch the result. Try again as many times as you need.',
    link('game', 'Explore virtual labs'),
  ],
  [
    'Virtual Classroom',
    'Learn at <em>your pace.</em>',
    'Sometimes the class moves on while you’re still working through a step. Here, you can choose an AI teacher, ask questions in Sinhala or English and follow the explanation on the board. Ask for another example or save the lesson for later.',
    '<button class="primary" data-act="joinLesson">Join the classroom</button>',
  ],
  [
    'Beyond the classroom',
    'Use what <em>you learn.</em>',
    'How do the gears on your bicycle make a steep hill easier to climb? We want you to recognise the science in things you use every day. Bring a question from your life into class, explore it in the lab and explain it in your own words.',
    link('products', 'Explore both experiences') +
      '<a class="minor" href="#about">About us ' +
      icon('right') +
      '</a>',
  ],
];
let zoomStep = 0;
const go = (i, delta = 0.25) => {
  if (body.classList.contains('pullback') && (i === 4 || i === 6)) {
    room.scrub(Math.sign(i - 5) * delta);
    return;
  }
  if (scene === 4 && i === 5 && room && !paused) {
    zoomStep = delta;
  }
  location.hash = scenes[(i + scenes.length) % scenes.length];
};
function story(n, first) {
  const off = $('#room').hidden;
  scene = n;
  $('#room').hidden = false;
  page.hidden = true;
  page.innerHTML = '';
  page.onclick = null;
  if (!room && !body.classList.contains('flat')) initRoom();
  else if (off) room?.resize();
  if (room && !tourFrame) tourFrame = requestAnimationFrame(tick);
  if (room) room.move(n, first || paused || off, zoomStep);
  else {
    $('#choices').hidden = n !== 5;
    body.classList.toggle('products', n === 5);
  }
  zoomStep = 0;
  $('#room').dataset.scene = n;
  $('.chalk').inert = n !== 0;
  $('#scrolltext').textContent =
    body.classList.contains('pullback') || (n === 4 && !paused && room)
      ? 'Scroll to zoom out'
      : n === 5
        ? 'Back to classroom'
        : n === 4
          ? 'Explore both experiences'
          : 'Scroll to explore';
  $('#copy').innerHTML =
    n && stories[n]
      ? `<article>${tag(stories[n][0])}<h2>${stories[n][1]}</h2><p>${stories[n][2]}</p><div class="inline">${stories[n][3]}</div></article>`
      : '';
  $('#spots').innerHTML = n
    ? ''
    : [
        ['Globe', 4],
        ['Practical World', 2],
        ['Virtual Classroom', 3],
      ]
        .map(
          ([name, i]) =>
            '<a href="#' +
            scenes[i] +
            '" class="hot hot' +
            i +
            '" aria-label="' +
            name +
            '">' +
            icon('plus') +
            '<span>' +
            name +
            '</span></a>',
        )
        .join('');
}
function show(html) {
  $('#inside').innerHTML = close + html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('.close').focus({ preventScroll: true });
}
panel.addEventListener('click', (e) => {
  if (e.target === panel || e.target.closest('a')) panel.close();
});
let profileOrigin = 'lesson';
let editOrigin = 'profile';
let setupIntent;

function arrive({ destination, resume }) {
  if (panel.open) panel.close();
  if (location.hash === '#' + destination) {
    navigate();
    resume?.();
  } else {
    if (resume) window.addEventListener('hashchange', resume, { once: true });
    location.hash = destination;
  }
}

function create(intent = { destination: 'profile' }) {
  setupIntent = { ...intent, back: location.hash.slice(1) || 'home' };
  // Both preference screens are already included in first-time setup.
  if (['personalize', 'edit-profile'].includes(intent.destination))
    setupIntent.destination = 'lesson';
  if (panel.open) panel.close();
  location.hash = 'create';
}

function account(resume, destination = route === 'game' ? 'game' : 'lesson') {
  const intent = { destination, resume };
  if (session.user) return create(intent);
  signInDialog({
    panel,
    show,
    icon,
    safe,
    profiles: data.profiles,
    activeProfile: session.clientId === null ? data.active : 0,
    onSession(next) {
      session = next;
      authChanges?.postMessage('login');
      if (currentProfile(data, session)) arrive(intent);
      else create(intent);
    },
    onLocal(index) {
      session = { clientId: null, user: null };
      data.active = index;
      persist();
      arrive(intent);
    },
    onCreate() {
      session = { clientId: null, user: null };
      create(intent);
    },
  });
}

async function logout() {
  if (session.user) {
    try {
      await endSession();
    } catch {
      show(
        '<h2>Still signed in</h2><p>Check your connection, then try signing out again.</p><button class="primary" data-act="logout">Try again</button>',
      );
      return;
    }
    session = { clientId: session.clientId, user: null };
    authChanges?.postMessage('logout');
  } else {
    data.active = 0;
    persist();
  }
  setupIntent = null;
  profileOrigin = 'lesson';
  location.replace('#teacher');
}

function switchLearner(index) {
  if (session.clientId !== null || !data.profiles[index]) return;
  data.active = index;
  persist();
  refreshAccess();
}
function profile() {
  if (panel.open) panel.close();
  if (route === 'profile') return;
  if (!['create', 'personalize', 'edit-profile'].includes(route))
    profileOrigin = location.hash.slice(1) || 'home';
  location.hash = 'profile';
}
function dashboard() {
  learnerProfile(page, {
    learner: student(),
    profiles: session.clientId === null ? data.profiles : [],
    active: data.active,
    user: session.user,
    hasProfile: !!currentProfile(data, session),
    stored,
    safe,
    icon,
    paused,
    switchLearner,
    back: () => {
      location.hash = profileOrigin;
    },
  });
}
function profilePage() {
  const intent = setupIntent ?? { destination: 'lesson', back: 'teacher' };
  const editing = route === 'edit-profile';
  const ui = {
    student,
    persist,
    safe,
    icon,
    still: () => paused,
    storage: () => stored,
    back: () => {
      location.hash = route === 'create' ? intent.back : editing ? editOrigin : 'profile';
    },
  };
  if (route === 'personalize') {
    disposeClass = personalize(page, ui);
    return;
  }
  const source = student();
  const canMove =
    source === data.profiles[0] &&
    !!(
      source.boards?.length ||
      source.savedSubjects?.length ||
      source.solved.length ||
      source.unlocks?.length ||
      wallet(source).history.length
    );
  disposeClass = profileWizard(page, ui, {
    canMove,
    editing,
    user: session.user,
    taken: (name) =>
      !session.user &&
      data.profiles.some(
        (p) => (!editing || p !== source) && p.name.toLowerCase() === name.toLowerCase(),
      ),
    save(draft, move) {
      if (editing) {
        Object.assign(source, draft);
        persist();
        location.replace('#' + editOrigin);
        return;
      }
      addProfile(data, session, draft, move);
      persist();
      setupIntent = null;
      if (intent.resume) window.addEventListener('hashchange', intent.resume, { once: true });
      location.replace('#' + intent.destination);
    },
  });
}
function menu() {
  show(
    tag('Sisu Learnverse') +
      '<div class="menu"><a href="#home">Classroom</a>' +
      $('header nav').innerHTML +
      '<a href="#products">Explore both experiences</a><a href="#game">Subjects</a></div><button class="minor" data-act="pause">' +
      (paused ? 'Enable motion' : 'Reduce motion') +
      '</button>',
  );
}
function managePlan(changeRenewal) {
  confirmPlan(
    { student, panel, show, safe, persist, refresh: refreshAccess, tone, storage: () => stored },
    changeRenewal,
  );
}
const actions = {
  ...Object.fromEntries(
    Object.entries(policies).map(([name, html]) => [
      name,
      () => show(tag('Sisu Learnverse · Preview') + html),
    ]),
  ),
  joinLab: () => goCatalog('game'),
  joinLesson: () => goCatalog('lesson'),
  account: () => account(),
  logout,
  credits: () => showBalance(student(), show, safe),
  subscribe: () => managePlan(false),
  renewal: () => managePlan(true),

  why,
  menu,
  profile,
  preferences: () => {
    location.hash = 'personalize';
  },
  create: () => create(),
  audio: toggle,
  close: () => panel.close(),
  pause: () => {
    paused = !paused;
    body.classList.toggle('still', paused);
    room?.setStill(paused);
    if (route === 'profile')
      $('#profileMotion').textContent = paused ? 'Enable motion' : 'Reduce motion';
    panel.close();
  },
};
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-act]')?.dataset.act;
  if (action) actions[action]?.();
});
const sideLink = '<a href="#home" class="return">' + icon('left') + ' Classroom</a>';
function pricing() {
  planPage(page, student(), icon);
}
function why() {
  show(`${tag('Why Sisu')}<h2>What makes Sisu <em>different?</em></h2>
 <p>You might have a question long after class ends, or an idea you didn’t get time to try in the lab. Sisu gives you a place to do both, whenever you study.</p>
 <h3>Start where you need help</h3>
 <p>Choose your stream, language and teacher. In the Virtual Classroom, ask about the exact step that lost you. You can start with the basics, work through examples or focus on revision.</p>
 <h3>Find out by doing</h3>
 <p>In Practical World, you control the experiment. Make a prediction and compare it with what happens on screen. If the result surprises you, you have a new question to take back to your teacher.</p>
 <h3>See how far you’ve come</h3>
 <p>Return to a saved lesson and try explaining the idea without looking at the board. Can you use it to solve a different problem? That’s the goal behind Sisu.</p>
 <div class="inline">${link('game', 'Practical World')}${link('lesson', 'Virtual Classroom')}</div>`);
}
function about() {
  page.innerHTML = `<section class="sheet about">${sideLink}
    <div class="split aboutIntro">
      <article>${tag('About Sisu Learnverse')}
        <h2>Technology<br>for <em>everyone.</em></h2>
        <p class="lead">We’re building Sisu Learnverse to make technology simple to understand and give every student a chance to try it for themselves.</p>
      </article>
      <img src="assets/classroom.png" width="1080" height="660" alt="Three classmates learning together at a laptop">
    </div>
    <div class="split purpose">
      <article>
        <h3>Why we do this</h3>
        <p>A student can memorise the law of reflection and still wonder how a driver sees the road behind them. Sometimes the missing piece is a chance to move the mirror.</p>
        <p>Lab time is limited. Equipment can be expensive. And a good explanation can get lost when it’s in a language you’re still learning. We want students to be able to ask again, practise at their own pace and make mistakes without worrying about breaking anything.</p>
        <p>We’re starting with light and mirrors. Our goal is to bring this way of learning to more subjects, with AI teachers who can explain the same idea in different languages.</p>
        ${link('products', 'Explore both experiences')}
      </article>
      <article class="road"><h3>From class to real life</h3>
        <section><span>01</span><div><b>Ask how it works</b><p>Why does a small turn of a car’s mirror change so much of the view? In Virtual Classroom, start with the path light takes from the road to your eyes.</p></div></section>
        <section><span>02</span><div><b>Try it in Practical World</b><p>In Light Lab, predict where a beam will land. Turn the mirror a little and compare the result with your prediction.</p></div></section>
        <section><span>03</span><div><b>See it for yourself</b><p>Hold a small mirror still and find a doorway in its reflection. Tilt the mirror slightly. Can you bring a window into view without moving your head?</p></div></section>
      </article>
    </div>
  </section>${aboutFooter()}`;
}
let course = null;
function goCatalog(product) {
  if (product === 'lesson' && !currentProfile(data, session)) return account(undefined, 'lesson');
  location.hash = product;
}
function refreshAccess() {
  if (course || body.classList.contains('workspace')) navigate();
}
let disposeClass;
function browse() {
  const ui = {
    student,
    show,
    account,
    icon,
    persist,
    tone,
    panel,
    safe,
    storage: () => stored,
    guest: () => data.profiles[0],
    still: () => paused,
  };
  if (route === 'library') libraryPage(page, ui);
  else if (course.contents) contents(page, course.subject, ui);
  else if (course.product === 'lesson' && course.subject)
    disposeClass = classroom(page, course.subject, ui, course.module);
  else catalog(page, course.product, ui);
}
function sharedWorkbench() {
  return benches.find(({ id }) => motorLink(location, id))?.open;
}
function practical() {
  const { medium } = preferences(student());
  if (!course.subject) {
    browse();
    const preview = sharedWorkbench();
    if (preview) {
      // A shared sample runs on top of the catalogue, outside the scored workshop.
      disposeClass = preview({
        t: (en, si) => medium === 'si' ? si : en,
        back() {
          const url = new URL(location.href);
          url.searchParams.delete('play');
          history.replaceState(history.state, '', url);
        },
      });
    }
    return;
  }
  const subject = localized(course.subject, medium);
  const campus = { engineering, biosystems }[subject.source] ?? subjectCampus;
  const bonus = (host) => subject.source === 'physics'
    ? play(host, student(), persist, tone, icon, medium)
    : activity(host, subject, icon, tone, medium);
  if (location.protocol !== 'file:' || campus === subjectCampus) {
    disposeClass = campus(page, {
      subject, bonus, rain: subject.lab,
      learner: student(), medium, persist, tone, safe, still: () => paused, storage: () => stored,
    });
    return;
  }
  bonus(page);
}
const pages = {
  library: browse,
  profile: dashboard,
  create: profilePage,
  'edit-profile': profilePage,
  personalize: profilePage,
  pricing,
  about,
  game: practical,
  lesson: browse,
};
function navigate() {
  disposeClass?.();
  page.onclick = null;
  disposeClass = null;
  if (panel.open) panel.close();
  const first = !route;
  let hash = sharedWorkbench() ? 'game/engineering' : location.hash.slice(1);
  const learner = currentProfile(data, session);
  const requested = requiresSignIn(hash, session, learner) ? hash : null;
  if (requested) {
    hash = 'teacher';
    history.replaceState(null, '', '#teacher');
  } else if (hash === 'create' && session.user && learner) {
    hash = 'profile';
    history.replaceState(null, '', '#profile');
  }
  if (hash !== 'create') setupIntent = null;
  if (hash === 'edit-profile' && route !== hash) editOrigin = course?.product ?? 'profile';
  course = selection(hash, student());
  // A bookmarked lesson or game must never spend credits on its own.
  if (course) {
    const canonical =
      course.product +
      (course.subject ? '/' + course.subject.id : '') +
      (course.module ? '/' + course.module.number : course.ask ? '/ask' : '');
    if (location.hash !== '#' + canonical) history.replaceState(null, '', '#' + canonical);
  }
  if (course?.subject) {
    const { level, syllabus } = course.subject;
    const pref = preferences(student());
    if (pref.level !== level || pref.syllabus !== syllabus) {
      student().catalog = { ...pref, level, syllabus };
      persist();
    }
  }
  const key = hash === 'contact' ? 'about' : (course?.product ?? hash);
  route = Object.hasOwn(pages, key) || scenes.includes(key) ? key : 'home';
  const n = scenes.indexOf(route);
  shell.navigate(
    n < 0 && route !== 'about' && !(route === 'lesson' && course?.subject && !course.contents),
  );
  changed = performance.now();
  body.classList.toggle('pageOpen', n === -1);
  body.classList.toggle('inner', n > 0);
  body.classList.toggle(
    'catalogOpen',
    ['pricing', 'create', 'personalize', 'edit-profile', 'profile'].includes(route) ||
      (!!course && (!course.subject || route !== 'game')),
  );
  body.classList.toggle('inLesson', route === 'lesson' && !!course.subject && !course.contents);
  body.classList.toggle('gameOpen', route === 'game' && course?.subject?.source === 'physics');
  updateHeader();
  all('header nav a').forEach((el) => el.classList.toggle('selected', el.hash === '#' + route));
  window.scrollTo(0, 0);
  if (n < 0) {
    cancelAnimationFrame(tourFrame);
    tourFrame = 0;
    body.classList.remove('pullback', 'products');
    $('#room').hidden = true;
    page.hidden = false;
    page.onclick = null;
    pages[route]();
    if (location.hash === '#contact') $('.aboutFooter').scrollIntoView();
  } else {
    story(n, first);
  }
  document.title =
    'Sisu Learnverse — ' +
    (course
      ? (course.module ? course.module.title + ' · ' : '') +
        (course.subject?.name ?? 'Subjects') +
        ' · ' +
        products[course.product].name
      : {
          home: 'The classroom',
          why: 'Why Sisu',
          experiment: 'Practical World',
          world: 'Beyond the classroom',
          products: 'Learning experiences',
          teacher: 'Virtual Classroom',
          about: 'About us',
          pricing: 'Pricing',
          profile: 'My profile',
          library: 'My subjects',
          create: 'Create your profile',
          'edit-profile': 'Edit profile',
          personalize: 'Personalize your class',
        }[route]);
  if (!first) tone(1);
  if (requested) account(undefined, requested === 'create' ? 'lesson' : requested);
}
$('#go').onclick = () => go(scene + 1);

const splash = $('#splash');
const roomVisible = () => !panel.open && !$('#room').hidden;
const active = () => roomVisible() && !splash.isConnected;

async function revealPage() {
  if (route === 'home' && room) {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    // Count network and startup time towards the intro, even on a slow connection.
    await Promise.all([
      Promise.race([room.ready, wait(5000)]),
      wait(paused ? 0 : Math.max(0, 1250 - performance.now())),
    ]);
  }
  // Let the render loop draw the loaded models before revealing the canvas.
  requestAnimationFrame(() => {
    if (paused || route !== 'home') return splash.remove();
    splash.classList.add('leaving');
    setTimeout(() => splash.remove(), 450);
  });
}
let lastWheel = 0,
  sum = 0,
  start;
function scrollingContent(target) {
  const region = target.closest?.('#copy article, .flatStart, .flat #choices');
  return region && region.scrollHeight > region.clientHeight;
}
window.addEventListener(
  'wheel',
  (e) => {
    if (!active() || e.ctrlKey || scrollingContent(e.target)) return;
    const t = performance.now();
    if (t - lastWheel > 170) sum = 0;
    lastWheel = t;
    const delta = e.deltaY * (e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? innerHeight : 1);
    if (body.classList.contains('pullback')) {
      room.scrub(Math.sign(delta) * Math.min(Math.abs(delta) / 850, 0.23));
      return;
    }
    if (t - changed < 850) return;
    sum += delta;
    if (Math.abs(sum) > 45) {
      go(
        Math.max(0, Math.min(scenes.length - 1, scene + Math.sign(sum))),
        Math.min(Math.abs(sum) / 850, 0.23),
      );
      sum = 0;
    }
  },
  { passive: true },
);
window.addEventListener(
  'touchstart',
  (e) => {
    start = active() && e.touches.length === 1 && !scrollingContent(e.target) ? e.touches[0] : null;
  },
  { passive: true },
);
window.addEventListener(
  'touchend',
  (e) => {
    if (!active() || !start) return;
    const a = e.changedTouches[0],
      dx = start.clientX - a.clientX,
      dy = start.clientY - a.clientY;
    if (room?.didSpin() && e.target === $('#stage')) {
      start = null;
      return;
    }
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 48)
      go(scene + Math.sign(Math.abs(dx) > Math.abs(dy) ? dx : dy));
    start = null;
  },
  { passive: true },
);
window.addEventListener('keydown', (e) => {
  if (splash.isConnected || e.altKey || e.ctrlKey || e.metaKey || panel.open || scrollingContent(e.target)) return;
  if (
    e.key === 'Escape' &&
    !document.querySelector('dialog[open]') &&
    !body.classList.contains('inLesson') &&
    !active() &&
    !e.target.matches('input,textarea,select')
  )
    go(0);
  if (!active()) return;
  const dest = {
    ArrowDown: scene + 1,
    ArrowRight: scene + 1,
    ArrowLeft: scene - 1,
    ArrowUp: scene - 1,
    Home: 0,
    End: scenes.length - 1,
  }[e.key];
  if (dest != null) {
    e.preventDefault();
    go(dest);
  }
});
// Direct links to the dashboard, lab or board never need the tour's models or GPU context.
let tourFrame = 0;
function initRoom() {
  try {
    room = world($('#stage'), (i) => {
      if (i === scene) {
        if (i === 2) location.hash = 'game';
        else if (i === 3 && !course) goCatalog('lesson');
        else if (i === 4) location.hash = 'about';
      } else go(i);
    });
    room.setStill(paused);
  } catch (err) {
    body.classList.add('flat');
    const fit = () =>
      body.style.setProperty(
        '--fit',
        Math.min(innerWidth / (innerWidth / innerHeight < 1.03 ? 680 : 1050), innerHeight / 730),
      );
    fit();
    window.addEventListener('resize', fit);
    console.warn('3D not available. Showing the accessible chalkboard.', err);
  }
}
initialSession.then(([initial]) => {
  session = initial;
  window.onhashchange = navigate;
  navigate();
  revealPage();
  // Refresh the catalogue at expiry without discarding an open exercise or draft.
  if (previewActive())
    setTimeout(() => {
      if ((course && !course.subject) || route === 'library' || route === 'pricing')
        refreshAccess();
      else updateHeader();
    }, previewUntil - Date.now());
});
function tick(t) {
  if (roomVisible()) room?.update(t);
  tourFrame = requestAnimationFrame(tick);
}
