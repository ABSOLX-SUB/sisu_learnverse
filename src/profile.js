import { library } from './catalog.js';
import { balanceButton } from './membership.js';
import { teachers, settings } from './faculty.js';
import { levels } from './light.js';
import { approaches, learningPreferences } from './learning.js';
import { preferences, choices, profileCourses } from './subjects.js';
import { streamField, streamPreview, streamPicker } from './streamPicker.js';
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
  if (!editing) delete draft.catalog.stream;
  let move = canMove && !user;
  let dispose;
  function details() {
    dispose?.();
    dispose = null;
    window.scrollTo(0, 0);
    page.innerHTML = `<section class="shelf studentPane">
      <div class="studentEditor">
        <div class="studentTools">
          <button class="catalogBack" type="button">${ui.icon('left')} Back</button>
          ${editing ? '' : '<span>Step 1 of 2 · Profile details</span>'}
        </div>
        <h1>${editing ? 'Edit profile' : 'Create your profile'}</h1>
        <p class="studentIntro">${editing ? 'Set your name and default subject filters.' : 'Choose your study details. You’ll select a teacher in the next step.'}</p>
        <form class="studentCard studentDetails">
          ${user ? `<p>Signed in as ${ui.safe(user.email)}</p>` : ''}
          <label>Nickname<input name="alias" type="text" required maxlength="19" autocomplete="nickname" placeholder="Choose a nickname" value="${ui.safe(draft.name)}"></label>
          <div class="studentPair">${select('syllabus', 'Syllabus', draft.catalog)}${select('level', 'Level', draft.catalog)}</div>
          <div class="studentPair studyOptions">
            ${select('medium', 'Teaching language', draft.catalog)}
            ${streamField}
            ${streamPreview}
          </div>
          ${canMove ? `<label class="studentCarry"><input type="checkbox" name="migrate" ${move ? 'checked' : ''}>Move my guest credits, bookmarks, boards and progress to this profile</label>` : ''}
          <p>${!ui.storage() ? 'Storage is unavailable. Your profile will last until you reload.' : user ? 'Your profile and progress stay in this browser for this Google account.' : 'Anyone using this browser can access this local profile.'}</p>
          <div class="studentActions">
            <button type="button" class="studentButton cancelEdit">Cancel</button>
            <button class="studentButton saveStudent">${editing ? 'Save changes' : 'Choose your teacher' + ui.icon('right')}</button>
          </div>
        </form>
      </div></section>`;
    page.querySelector('.cancelEdit').onclick = ui.back;
    const form = page.querySelector('form');
    const readCatalog = streamPicker(form, draft.catalog);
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
      draft.catalog = readCatalog();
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
  const { medium, syllabus, level, stream } = preferences(learner);
  const showLightLab = profileCourses(learner).some((s) => s.source === 'physics');
  const { teacher, difficulty } = settings(learner);
  const { focus, fontSize } = learningPreferences(learner);
  const t = teachers[teacher];
  const count = learner.solved.length;
  const initials = (name) =>
    name
      .trim()
      .split(/\s+/u)
      .slice(0, 2)
      .map((s) => Array.from(s)[0])
      .join('')
      .toUpperCase();
  page.innerHTML = `<section class="shelf studentPane">
    <div class="studentTools">
      <button type="button" class="catalogBack">${icon('left')} Back</button>
      ${profiles.length > 2 && hasProfile ? `<label>Switch learner<select id="learner">${profiles.map((p, i) => (i ? `<option value="${i}" ${active === i ? 'selected' : ''}>${safe(p.name)}</option>` : '')).join('')}</select></label>` : ''}
      ${profiles.length && hasProfile ? `<button class="studentButton" data-act="create">${icon('plus')} New profile</button>` : ''}
      ${user || hasProfile ? '<button class="studentButton" data-act="logout">Sign out</button>' : '<button class="studentButton saveStudent" data-act="account">Log in / Sign up</button>'}
    </div>
    <div class="studentCard studentIdentity">
      <div class="studentRow">
        <span class="studentInitial" aria-hidden="true">${safe(initials(learner.name))}</span>
        <div><h1>${safe(learner.name)}</h1><p>${user ? safe(user.email) : hasProfile ? 'Local profile' : 'Guest profile'}</p></div>
        <div class="identityActions">
          ${balanceButton(learner)}
          ${hasProfile ? '<a class="studentButton" href="#edit-profile">Edit profile</a>' : ''}
        </div>
      </div>
      <dl class="studentFacts">
        <div><dt>Syllabus</dt><dd>${choices.syllabus[syllabus]}</dd></div>
        <div><dt>Level</dt><dd>${choices.level[level]}</dd></div>
        ${level === 'al' ? `<div><dt>A/L stream</dt><dd>${stream ?? 'All subjects'}</dd></div>` : ''}
        <div><dt>Teaching language</dt><dd>${choices.medium[medium]}</dd></div>
      </dl>
    </div>
    <div class="studentColumns">
      <section class="studentCard studentSubjects">
        <div class="studentRow"><h2>My subjects</h2><a href="#library">View all ${icon('right')}</a></div>
        ${library(learner, 3)}
      </section>
      <aside>
        <section class="studentCard">
          <h2>My classroom</h2>
          <div class="studentRow tutorName">
            <span class="studentInitial" aria-hidden="true">${initials(t.name)}</span>
            <div><h3>${t.name}</h3><p>${t.style}</p></div>
          </div>
          <dl class="studentList">
            <div><dt>Difficulty</dt><dd>${difficulty}</dd></div>
            <div><dt>Learning focus</dt><dd>${approaches[focus].label}</dd></div>
            <div><dt>Board text</dt><dd>${fontSize} pt</dd></div>
          </dl>
          <button class="studentButton saveStudent" data-act="${hasProfile ? 'preferences' : 'account'}">${hasProfile ? 'Personalize your class' : 'Set up your profile'} ${icon('right')}</button>
        </section>
        <section class="studentCard studentProgress" ${showLightLab ? '' : 'hidden'}>
          <div class="studentRow"><h2>Light Lab</h2><strong>${count * 100} XP</strong></div>
          <div class="studentRow"><progress aria-label="Light Lab levels completed" max="${levels.length}" value="${count}"></progress><span>${count} of ${levels.length} levels</span></div>
          <dl class="studentList">${milestones.map(([n, label]) => `<div class="${count >= n ? 'completed' : ''}"><dt>${icon(count >= n ? 'tick' : 'star')}${label}</dt><dd>${count >= n ? 'Earned' : 'Level ' + n}</dd></div>`).join('')}</dl>
          ${count ? `<details><summary>Personal bests</summary><dl class="studentList">${learner.solved.map((n) => `<div><dt>${levels[n].title}</dt><dd>${learner.best[n]} move${learner.best[n] === 1 ? '' : 's'}</dd></div>`).join('')}</dl></details>` : ''}
        </section>
      </aside>
    </div>
    <div class="studentRow studentFoot"><p>${!stored ? 'Storage is unavailable. Your progress will last until you reload.' : user ? 'Your profile and progress are saved in this browser. Sign out on shared devices.' : 'Anyone using this browser can access local profiles and progress.'}</p>
    <button id="profileMotion" data-act="pause">${paused ? 'Enable motion' : 'Reduce motion'}</button></div>
  </section>`;
  page
    .querySelector('#learner')
    ?.addEventListener('change', (e) => switchLearner(Number(e.target.value)));
  page.querySelector('.catalogBack').onclick = back;
}
