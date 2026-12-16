import { library } from './catalog.js';
import { balanceButton } from './membership.js';
import { teachers, settings } from './faculty.js';
import { levels } from './light.js';
import { approaches, learningPreferences } from './learning.js';
import { preferences, choices } from './subjects.js';
import { personalize } from './classroom.js';

function select(key, label, selected) {
  return `<label>${label}<select name="${key}">${Object.entries(choices[key])
    .map(
      ([value, name]) =>
        `<option value="${value}" ${selected[key] === value ? 'selected' : ''}>${name}</option>`,
    )
    .join('')}</select></label>`;
}

// Both steps share an unsaved draft. Changing a teacher or going back never
// creates a profile, moves a guest balance or starts a lesson.
export function profileWizard(page, ui, { canMove, taken, save, user, editing }) {
  const source = ui.student();
  const draft = {
    name: editing ? source.name : (user?.name?.split(' ')[0] ?? '').slice(0, 19),
    catalog: preferences(source),
    classroom: (canMove && !user) || editing ? { ...source.classroom } : {},
  };
  let move = canMove && !user;
  let dispose;
  function details() {
    dispose?.();
    dispose = null;
    window.scrollTo(0, 0);
    page.innerHTML = `<section class="shelf profilePage">
      <div class="planTop"><button class="catalogBack" type="button">${ui.icon('left')} ${editing ? 'Profile' : 'Back'}</button><span>${editing ? 'Profile details' : 'Step 1 of 2 · Profile details'}</span></div>
      <div class="profileLayout">
        <aside><h2>Learn your way<span>.</span></h2><p>${editing ? 'Update your name and the subjects you see when you open your classroom.' : 'Choose what you study, then pick your teacher and how you want to learn.'}</p>
          <img src="assets/classroom.png" alt="" width="1080" height="660"></aside>
        <form class="createLearner">
          <h1>${editing ? 'Edit your profile' : 'Create your profile'}<span>.</span></h1>
          ${user ? `<p class="accountEmail">Signed in as ${ui.safe(user.email)}</p>` : ''}
          <label>Nickname<input name="alias" type="text" required maxlength="19" autocomplete="nickname" placeholder="Choose a nickname" value="${ui.safe(draft.name)}"></label>
          <div class="profilePair">${select('syllabus', 'Syllabus', draft.catalog)}${select('level', 'Level', draft.catalog)}</div>
          ${select('medium', 'Teaching language', draft.catalog)}
          ${canMove ? `<label class="carry"><input type="checkbox" name="migrate" ${move ? 'checked' : ''}>Move my guest credits, boards and progress to this profile</label>` : ''}
          <p>${!ui.storage() ? 'Storage is unavailable. Your profile will last until you reload.' : user ? 'Your profile and progress are saved in this browser for this Google account.' : 'This local profile is available to anyone using this browser.'}</p>
          <button class="classAction">${editing ? 'Save changes' : 'Choose your teacher'} ${ui.icon('right')}</button>
        </form>
      </div></section>`;
    const form = page.querySelector('form');
    const input = form.elements.alias;
    page.querySelector('.catalogBack').onclick = ui.back;
    input.oninput = () => input.setCustomValidity('');
    form.onsubmit = (event) => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name || taken(name)) {
        input.setCustomValidity(name ? 'Choose another nickname.' : 'Enter a nickname.');
        input.reportValidity();
        return;
      }
      if (!draft.classroom.name || draft.classroom.name === draft.name) draft.classroom.name = name;
      draft.name = name;
      move = !!form.elements.migrate?.checked;
      for (const key of ['syllabus', 'level', 'medium'])
        draft.catalog[key] = form.elements[key].value;
      if (editing) return save(draft, false);
      window.scrollTo(0, 0);
      dispose = personalize(page, ui, {
        draft,
        back: details,
        finish() {
          if (source !== ui.student() || taken(draft.name)) return details();
          save(draft, move);
        },
      });
      page.querySelector('#backProfile').focus({ preventScroll: true });
    };
  }
  details();
  return () => dispose?.();
}

const milestones = [
  [1, 'First Spark'],
  [3, 'Mirror Maker'],
  [5, 'Light Master'],
];
export function learnerProfile(
  page,
  { learner, profiles, active, user, hasProfile, stored, icon, safe, paused, switchLearner, back },
) {
  const { medium, syllabus, level } = preferences(learner);
  const { teacher, difficulty } = settings(learner);
  const { focus, fontSize } = learningPreferences(learner);
  const t = teachers[teacher];
  const count = learner.solved.length;
  page.innerHTML = `<section class="shelf dashboard">
    <div class="planTop">
      <button class="catalogBack">${icon('left')}Back</button>
      ${user ? `<span class="accountEmail">${safe(user.email)}</span>` : ''}
      ${profiles.length > 2 && hasProfile ? `<label>Switch learner<select id="learner">${profiles.map((p, i) => (i ? `<option value="${i}" ${active === i ? 'selected' : ''}>${safe(p.name)}</option>` : '')).join('')}</select></label>` : ''}
      ${profiles.length && hasProfile ? `<button data-act="create">${icon('plus')} New profile</button>` : ''}
      ${user || hasProfile ? '<button data-act="logout">Sign out</button>' : '<button data-act="account">Log in / Sign up</button>'}
    </div>
    <div class="studentBanner">
      <div>
        <span>Student profile</span>${hasProfile ? `<a class="editProfile" href="#edit-profile">Edit profile ${icon('right')}</a>` : ''}
        <h1>${safe(learner.name)}</h1>
        <p>${choices.syllabus[syllabus]} · ${level === 'al' ? 'A/L' : 'O/L'} · ${choices.medium[medium]}</p>
        ${balanceButton(learner)}
      </div>
      <img src="assets/classroom.png" alt="">
    </div>
    <div class="profileSections">
      <section class="studentSubjects">
        <div class="profileHeading"><h2>My subjects</h2><a href="#lesson">Browse subjects ${icon('right')}</a></div>
        ${library(learner)}
      </section>
      <aside>
        <section class="classSummary">
          <h2>My classroom</h2>
          <div class="teacherInfo">
            <img alt="" src="${t.portrait}" style="background:${t.tint}">
            <div><h3>${t.name}</h3><p>${difficulty} · ${approaches[focus].label} · ${fontSize} pt</p></div>
          </div>
          <button class="primary" data-act="${hasProfile ? 'preferences' : 'account'}">${hasProfile ? 'Personalize your class' : 'Set up your profile'} ${icon('right')}</button>
        </section>
        <section class="labProgress">
          <div class="profileHeading"><h2>Light Lab</h2><strong>${count * 100} XP</strong></div>
          <div class="labMeter"><progress aria-label="Light Lab levels completed" max="${levels.length}" value="${count}"></progress><span>${count} of ${levels.length} levels</span></div>
          <div class="badges">${milestones.map(([n, label]) => `<div class="${count >= n ? 'earned' : ''}">${icon('star')}<b>${label}</b><small>${count >= n ? 'Earned' : 'Level ' + n}</small></div>`).join('')}</div>
          ${count ? `<details><summary>Personal bests</summary>${learner.solved.map((n) => `<p>${levels[n].title}<b>${learner.best[n]} move${learner.best[n] === 1 ? '' : 's'}</b></p>`).join('')}</details>` : ''}
        </section>
      </aside>
    </div>
    <div class="profileFoot"><span>${!stored ? 'Storage is unavailable. Your progress will last until you reload.' : user ? 'Your profile and progress are saved in this browser. Sign out on shared devices.' : 'Local profiles and progress are available to anyone using this browser.'}</span>
    <button id="profileMotion" data-act="pause">${paused ? 'Enable motion' : 'Reduce motion'}</button></div>
  </section>`;
  page
    .querySelector('#learner')
    ?.addEventListener('change', (e) => switchLearner(Number(e.target.value)));
  page.querySelector('.catalogBack').onclick = back;
}
