// Reserved sample values. Replace these and add verified profile URLs before launch.
const contact = {
  email: 'hello@sisu.example',
  phone: '+1 202 555 0148',
  handle: '@sisu.learnverse',
};
const channels = [
  [
    'Instagram',
    'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.5 6.7v.6',
  ],
  [
    'YouTube',
    'M2 12Q2 6 5 5.5Q12 4.5 19 5.5Q22 6 22 12Q22 18 19 18.5Q12 19.5 5 18.5Q2 18 2 12ZM10 9L15 12L10 15Z',
  ],
  ['Facebook', 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 22V10q0-4 4-4h1M9 12h7'],
  ['TikTok', 'M13 3h3q1 4 5 5v3q-3 0-5-2v7a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z'],
];
export function aboutFooter() {
  return `<footer class="aboutFooter">
    <svg class="footGarden" viewBox="0 0 390 148" aria-hidden="true">
      <defs>
        <g id="bloom">
          <path fill="currentColor" d="M0-9C-17-36-33-7-11-3C-42 0-19 30-6 10C-15 37 17 34 7 9C27 30 38-2 10-3C38-15 8-39 0-9Z"/>
          <circle r="7.2" fill="#372351"/><circle cx="-2" cy="-2" r="1.8" fill="#fff6dc"/>
        </g>
      </defs>
      <path fill="#9ed4bb" d="M0 43Q48 71 51 143Q61 61 106 61Q104 121 59 148H0ZM250 148Q270 54 319 46Q319 111 265 148Z"/>
      <path d="M7 148Q34 62 73 26M113 148Q99 95 133 64M258 148Q245 91 231 66M306 148Q302 97 339 87" fill="none" stroke="#146454" stroke-width="4"/>
      <path fill="#137661" d="M23 111Q-2 73 6 31Q45 55 23 111M24 126Q41 84 82 91Q73 118 24 126M47 66Q60 43 95 50Q88 74 47 66M107 119Q90 81 71 80Q73 115 107 119M113 111Q129 79 157 94Q138 117 113 111M250 103Q241 75 265 45Q280 82 250 103M309 132Q274 122 287 89Q310 92 309 132M307 142Q325 116 371 122Q353 149 307 142"/>
      <use href="#bloom" color="#f4ae26" transform="translate(71 28) rotate(12)"/>
      <use href="#bloom" color="#a994e4" transform="translate(128 61) rotate(-16) scale(1.3)"/>
      <use href="#bloom" color="#f37d54" transform="translate(231 65) scale(.86)"/>
      <use href="#bloom" color="#ffbd32" transform="translate(340 86) rotate(9) scale(.86)"/>
      <path fill="#7844b4" d="M62 147Q69 118 93 115Q101 137 85 148M129 148Q137 107 178 98L176 148Z"/>
      <path fill="#ef7950" d="M132 107L219 117L280 101L286 135Q240 133 207 148Q182 135 133 142Z"/>
      <path fill="#fff8db" stroke="#582c6a" stroke-width="2.5" d="M130 100Q174 87 206 124Q222 97 273 94L278 128Q236 127 207 143Q166 125 133 134Z"/>
      <path d="M207 141L206 123M143 111Q161 104 192 122M144 120Q163 115 192 130M219 122Q238 108 261 107M220 131Q243 118 263 117" fill="none" stroke="#9779c1" stroke-width="2.3" stroke-linecap="round"/>
    </svg>
    <div class="footGrid">
      <div class="footIdentity">
        <a href="#home" aria-label="Sisu Learnverse home"><img src="assets/brand1.webp" width="136" alt="Sisu"></a>
        <p>© ${new Date().getFullYear()} Sisu Learnverse</p>
      </div>
      ${document.getElementById('footerProducts').innerHTML}
      <div><h3>Contact us</h3>
        <p>${contact.email}</p><p>${contact.phone}</p><p>WhatsApp · ${contact.phone}</p>
      </div>
      <div><h3>Social media</h3><p>${contact.handle}</p>
        <ul class="footSocial">${channels.map(([name, path]) => `<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>${name}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="footEnd"><small>Sample contact details and social handles for this preview.</small>
    <div><button data-act="privacy">Privacy policy</button><button data-act="terms">Terms of use</button><button data-act="access">Accessibility</button></div></div>
  </footer>`;
}
export const policies = {
  privacy: `<h2>Privacy policy</h2>
    <p>This preview stores nicknames, class settings, whiteboard conversations, credit balances, demo subscriptions, activity history, puzzle progress and rewards in this browser. Anyone using the same browser can open local preview profiles. Choose a nickname that doesn't identify you.</p>
    <p>When Google sign-in is enabled, Google verifies your identity. The Sisu server uses your account ID, name and email for a sign-in session lasting up to 24 hours. Your account ID links you to your profile in this browser. Your learning history stays on this device. Sign out of Sisu after using a shared computer.</p>
    <p>We use your device clock to show the local date and time. The local classroom server generates answers on this computer. You can delete conversations from My Work. Files are processed locally. When you request captions, the local server contacts YouTube using the video ID. My Work stores source names or links with your questions and explanations. Microphone input is optional. If you use it, your browser may send speech to its recognition service. You can always type instead. We don’t upload your learning progress or use advertising trackers.</p>
    <p>Clear this site's data in your browser settings to remove all saved profiles and progress on this device. This also removes guest rewards. If storage is unavailable, progress lasts until the page reloads.</p>`,
  terms: `<h2>Terms of use</h2>
    <p>This is a free learning preview. Set up a profile to join a class. You can try Practical World as a guest. Practical World subject purchases and Virtual Classroom subscriptions are simulated. No payment details are collected and no money is taken.</p>
    <p>Credits, badges and points are for practice. They carry no cash value or academic credit. The activities are simulations for use on screen.</p>`,
  access: `<h2>Accessibility</h2>
    <p>Use the arrow keys to move between scenes, Home for the first scene and End for the posters. Use Tab to reach links and controls, Enter to select and Escape to close a dialog.</p>
    <p>Open the student profile menu to reduce motion. The preview also reads your system's reduced motion setting. Background sound is optional.</p>`,
};
