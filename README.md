# Sisu Learnverse

[Open the live site](https://absolx-sub.github.io/sisu_learnverse/) · [Virtual Classroom](https://absolx-sub.github.io/sisu_learnverse/#lesson) · [Practical World](https://absolx-sub.github.io/sisu_learnverse/#game)

On GitHub Pages, type a question below the board and press Enter or the up arrow. Try “Explain this”, “Give me an example” or “Why is the second gear slower?” for instant lesson help in English or Sinhala. Revisit answers in Topics or My Work. Profiles and progress stay in your browser.

Questions beyond the built-in lessons offer an optional on-device AI teacher. The first use asks before downloading [Qwen3 0.6B](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF) and the WebAssembly runtime (about 407 MB combined). It uses browser storage and runs locally via Wllama. Typed questions are kept on the device. Browser dictation and speech depend on your system. Small models can be slow or give incorrect answers, especially in Sinhala.

Remove the downloaded teacher from Class settings on the board to free browser storage. Saved lessons stay available.

The Pages workflow tests and builds every push to `main`. Only the static app and its assets are published. The Node server, model files and temporary preview settings stay out of the deployment.

Open the classroom in a current browser with WebGL 2 enabled. The local server provides the full AI teacher, file and YouTube explanations, timed English speech and optional Google sign-in. The HTML export previews the interface and recorded introductions.

## Engineering Technology campus

Choose a district on the campus or use a direct game link.

- [01 · Construction Yard](https://absolx-sub.github.io/sisu_learnverse/?play=construction#game/engineering) has 14 jobs worth 42 stars. Practise ten core activities, a bill of quantities and three mock tasks.
- [02 · Auto Workshop](https://absolx-sub.github.io/sisu_learnverse/?play=automobile#game/engineering) has nine jobs worth 27 stars. Fit a piston pin, compare ignition gaps, check a belt and cap, inspect a pump, assemble a tandem cylinder and switch a relay. Two extra skills and an ignition mock exam follow.
- [03 · DC Circuits](https://absolx-sub.github.io/sisu_learnverse/?play=dc#game/engineering) · [04 · AC Measurements](https://absolx-sub.github.io/sisu_learnverse/?play=ac#game/engineering) · [05 · Installation](https://absolx-sub.github.io/sisu_learnverse/?play=installation#game/engineering)
- [06 · Manufacturing](https://absolx-sub.github.io/sisu_learnverse/?play=manufacturing#game/engineering) · [07 · Electrical Machines](https://absolx-sub.github.io/sisu_learnverse/?play=machines#game/engineering) · [08 · Analogue Electronics](https://absolx-sub.github.io/sisu_learnverse/?play=analogue#game/engineering)
- [09 · Digital Electronics](https://absolx-sub.github.io/sisu_learnverse/?play=digital#game/engineering) · [10 · Fluid Machinery](https://absolx-sub.github.io/sisu_learnverse/?play=fluid#game/engineering) · [11 · Land Surveying](https://absolx-sub.github.io/sisu_learnverse/?play=survey#game/engineering)
- [12 · Water Supply](https://absolx-sub.github.io/sisu_learnverse/?play=water#game/engineering) has three jobs worth nine stars. Fit two pipe runs, isolate a leak, compare measured flow rates and prepare a cut list for Station H. The valves show which paths are open. The separate collection exercise uses simulated times for a fixed volume.

[Open Day Challenge](https://absolx-sub.github.io/sisu_learnverse/?play=challenge#game/engineering) combines one instrument task and one applied question from each district. Complete both to unlock the next district. The best score in each round counts toward 36 challenge stars. Workshop stars and handbook XP stay separate.

Start with job 01 in any district. Complete a job with any star rating to unlock the next. Continue opens the first unfinished job. Completed jobs remain playable, including earlier scores earned out of order. Each district progresses independently on your local learner profile.

Select **Explore vehicle lessons** or **Explore construction lessons** on a district menu for the introductory chapters. Each job opens with a lesson and an example. Select **Start practical** when ready. During a job, **Lesson** and **Resume practical** let you review a concept without resetting the bench. Lessons and self-checks are unscored. The diagrams are simplified teaching models. Use the crank angle slider or Play to explore the four strokes of a petrol engine.

The vehicle lessons draw on the US Department of Energy's [engine overview](https://www.energy.gov/cmei/vehicles/articles/internal-combustion-engine-basics) and its guides to [electric](https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work), [hybrid](https://afdc.energy.gov/vehicles/how-do-hybrid-electric-cars-work) and [plug-in hybrid vehicles](https://afdc.energy.gov/vehicles/how-do-plug-in-hybrid-electric-cars-work). Construction examples include [BIM clash detection](https://www.autodesk.com/support/technical/article/caas/tsarticles/ts/aTSGtNsYi8NCeDgYtDS6l.html), [offsite construction](https://www.huduser.gov/portal/sites/default/files/pdf/Offsite-Construction-for-Housing-Research-Roadmap.pdf) and [concrete extrusion](https://www.nist.gov/publications/3d-printing-using-concrete-extrusion-roadmap-research).

English and Sinhala are available for the game instructions, hints and explanations. Choose an operation, adjust a measurement or press a placement marker on the model. The numbered buttons provide an alternative to the markers. Drag the Lite bench horizontally to adjust a value. In Godot, drag to rotate and tap either side to adjust.

Each job awards three stars with no mistakes, two with one or two mistakes, and one on completion after further attempts. You can retry without losing your best result. Stars are separate from handbook XP. These simplified virtual models use exercise values and exaggerated gaps for visibility. Run `node --test` to check the jobs, progression and models.

In [Practical World](https://absolx-sub.github.io/sisu_learnverse/#game), choose Engineering Technology and select a numbered district or its name. Lite view runs all the activities. **Enter 3D** loads the Godot player on demand (about 32 MB). Select a building, drag to rotate a district, and tap the left or right half of a bench to adjust the input. The slider and buttons also work with the keyboard.

The 12 districts cover the ET practical handbook's 36 Grade 12 and 30 Grade 13 activities, plus 12 skills and eight mock stations. Each uses one of seven shared instruments to explore an aspect of the practical. Arrange four steps for 30 XP, reach a target for 40 XP and predict another reading for 30 XP. The profile stores the highest stage per station in this browser, up to 8,600 XP. Replays earn only missing points. These are simulated exercises for revision. They do not assess hands-on competence or award exam marks.

Navigation and station names support English and Sinhala. Detailed methods and formulas are in English. **Explain this** and **Hint** use local station content. After choosing a station you can type a question about the current experiment. GitHub Pages uses the optional browser model described above.

The web export is checked in. Run `npm run build` for JavaScript or CSS changes and `node --test engineering.test.js` for the station checks. The standalone file version keeps the gear exercise. To regenerate the 3D world from the project root, use Blender 5.3 and Godot 4.8 stable. Put the official single-threaded `web_nothreads_release.zip` template at `.local/et/web.zip` first.

```sh
blender -b --factory-startup --python model/et-campus.py
godot --headless --path engineering --import
godot --headless --path engineering --export-release Web
```

## Local development

Use Node.js 22.12 or newer. Tested with Node 24 on Windows. The preview server listens only on this computer.

```sh
npm ci
npm run model
npm run build
node --test
npm start
```

Open http://127.0.0.1:4217/ and reload after rebuilding. Run `npm run model` once on a fresh installation. It downloads and verifies the 2.50 GB Qwen3-4B-Instruct-2507 Q4_K_M model from unsloth on Hugging Face. Model weights stay in `.local/tutor.gguf` outside the public folder and source archive. The server loads the model on demand using node-llama-cpp with Vulkan or CPU and releases it after five idle minutes. Allow extra time on the first question.

For temporary access to all lessons and labs, run `node preview-access.cjs` and reload the local site. This writes a 24-hour deadline to the Git-ignored `public/.local/preview.json`. Reloading does not extend it. No credits or trials are used. Sign-in and learner profiles work as usual, and open activities can be finished. To end the preview early, run `node preview-access.cjs off` and reload.

## Exploring the classroom

- Scroll, swipe, use arrow keys or use the bottom centre prompt to move between chapters. Home and End jump to the first and last shots.
- Select the desks, crystal, globe or teacher from the opening shot. Drag the globe or crystal sideways to spin it. The account control lets you reduce motion.
- Choose Practical World, then Physics. Choose Light Lab as a free game or activate the full demo plan. Rotate mirrors to redirect the beam. The first hint explains the puzzle. Ask again to get a specific move.
- Each first solve awards 100 XP. Badges unlock at one, three and five levels. Replay unlocked levels to improve personal bests.
- Select Virtual Classroom and choose Join the classroom to sign in and browse lessons by subject. Sound controls the original oscillator score and filtered room sound in src/ambience.js.

## Subject catalogue

Open `#game` for Practical World or `#lesson` for Virtual Classroom. Both views remember the syllabus, level and medium for the current learner on this device. O/L offers Science and Maths. The local A/L catalogue has nine subjects. Maths includes Combined Maths, Physics, Chemistry and IT. Engineering Technology (ET) and Biosystems Technology (BT) are separate streams. Each pairs its main subject with Science for Technology (SFT) and offers IT or Agriculture as a third subject. The Science stream keeps Chemistry, Physics, Bio Science and Agriculture.

The international preview has five A/L subjects. It shares the corresponding sample activities with the local syllabus and has no board-specific material. Each subject has an open whiteboard and a practical activity. Physics includes the five Light Lab levels.

## Virtual classroom

**Join the classroom** and **Log in / Sign up** open the same sign-in dialog. First-time learners choose a nickname, syllabus, level and language, then a teacher, difficulty, learning focus and board text size. **Create profile** saves the choices together. Returning learners on this browser go straight to subject selection.

Use **Class settings** in the sidebar or **Personalize your class** in your profile to change teachers or learning preferences. **Edit profile** changes the nickname and study details. The profile also includes credits, saved subjects, Light Lab rewards and sign-out. Practical World still supports guest play.

Search by subject or topic, filter by subject area and switch between grid and list views. Bookmark a class or lab to keep it in **My subjects** (`#library`) without spending credits or using a trial. Removing a bookmark leaves active access intact. The saved list and view preference are stored for each learner in this browser.

Choose a subject under `#lesson` to review the credit cost or open a free replay. Older `#setup/physics` links now use the normal lesson access checks. The 24-hour replay window applies across difficulty and teacher changes within the same medium.

### Enable Google sign-in

Without a configured client ID, the preview offers **Create a local profile** and existing device profiles. Anyone on this browser can use them. The standalone HTML export always runs in local preview mode.

1. Create a **Web application** OAuth client using [Google’s setup guide](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid). Add the exact authorized JavaScript origin you open in the browser, such as `http://127.0.0.1:4217`. For localhost testing, register `http://localhost` and `http://localhost:4217`. Each origin has its own browser storage.
2. Paste only the public client ID ending in `.apps.googleusercontent.com` into `.local/google-client-id.txt` and reload the page. Create the folder and file if needed. Alternatively, set `GOOGLE_CLIENT_ID` before starting Node. No client secret or redirect URI is required for this popup flow.
3. Choose **Join the classroom → Continue with Google**. Once enabled, sign-in replaces the local picker. The server verifies Google's ID token against the client ID and a one-time challenge, then issues a session cookie. Sessions expire after 24 hours, on sign-out or on server restart. The tutor endpoints require a valid session when Google is configured.

Each Google account gets a separate profile on this browser, keyed by its verified Google account ID. Profiles, boards and demo balances stay in local storage. They do not sync across devices. Existing local preview profiles are kept separately and are available again in local mode. Treat the preview as a single-device demo. A production deployment needs server-side profile storage and credit enforcement.

### Learning board

Theory first starts with the reasoning behind a concept. Worked examples shows how to apply it, and Revision focuses on key facts and common mistakes. Use Class settings (the sliders in the top right) to switch focus for the next explanation and change the board text size from 10 to 15 pt. The default is 14 pt.

- Only the teacher writes on the board. Each new question produces concise notes and a separate spoken explanation. The current point is highlighted as the teacher explains it. The opening diagrams also have their own guided explanations.
- Use Topics to reopen a previous explanation or return to the opening example. A follow-up uses the selected topic as context.
- Save bookmarks the current lesson in My Work in this browser. Recent boards also includes conversations saved automatically.
- Use **Explain** under the avatar to hear the whole lesson. **Pause**, **Resume** and **Replay** control the voice and mouth together. The speaker icon mutes the teacher, pauses the explanation and remembers your preference for new questions. Unmuting resumes playback. Older boards generate their spoken explanations the first time you select Explain and keep their original notes.
- **Class settings** includes Teacher voice, Show transcript and Idle animation. Disabling idle movement keeps the mouth active during speech. You can still move or hide the teacher. Downloads include the spoken script when available.

Type a question and press Enter. Use Shift+Enter for a line break. Beginner uses simple steps, Medium explains the reasoning and Hard asks for detailed reasoning. New board starts a fresh conversation. My Work reopens, downloads or deletes boards for this profile, subject and medium. The local teacher receives the current model details or up to four recent turns along the selected branch, with length limits. An attached source reduces the available context. Boards remain in this browser until deleted or browser storage is cleared.

The + menu contains only Attach file. Use one source at a time. You can also drop a file on the question box or paste a YouTube link there. Send a source on its own for an explanation or type a specific question. The source stays attached for follow-ups until you remove it, change boards or leave the classroom.

- Supported files up to 8 MB include selectable-text PDFs (up to 120 pages), DOCX, UTF-8 TXT, MD, CSV, SRT and VTT. Files are read locally. Scanned images require text extraction first.
- YouTube explanations use captions. The local server requests captions from YouTube using the video ID. You can supply a transcript to skip that request. Long materials are sampled for relevant excerpts to fit the local model.
- Download saves the board as UTF-8 text, including the lesson, source labels, questions and answers. Downloads also include text annotations, pins and recall drafts from older boards. The app keeps older drawings in browser storage but no longer displays them. Original files, transcripts and videos are excluded from both. Reattach the source after reopening a board to ask about it again.

The preview serves one model request at a time on loopback. The server and wallet are for a local demo. They have no production authentication, content moderation, billing or factual verification. Model responses can be wrong. Sinhala is experimental and may include poor translations or repetition. Microphone input depends on the browser and may involve a remote recognition service. Check the transcript before sending.

- Open `model/Sisu Faculty.blend` to edit the ten standing teachers. Press Space at frame 1 to play the ten introductions. The camera markers cut between teachers, each with packed audio and keyed expressions. Select a Lips object to inspect Open, Round, Wide, Closed, Bite, Tongue, Purse and Grin. Head and Beard contain Jaw keys. Lids contain Blink and Squint. The browser and Blender share speech curves through model/bake.mjs. A separate Three.js stage runs the head, eyes, arms and speech in the browser.
- To rebuild the model and portraits with Blender 5.3 and Node on your PATH run `blender --background --factory-startup --python model/faculty.py`. The script uses geometry functions from `model/teacher.py`. Output goes to `public/assets/faculty.glb` and ten mentor PNGs.
- The English audio uses two Windows synthetic voices, ten introductions and per-profile delivery speeds. Use Windows PowerShell 5.1 with the David and Zira desktop voices, Node and FFmpeg to regenerate the clips with `powershell.exe -File .\model\speech.ps1 -Encoder ffmpeg`. The paired timing data in `src/voices.json` drives the mouth shapes at playback time. New English responses use the same desktop voices and timestamped mouth cues through model/read.ps1. Browser speech uses approximate mouth cues. Sinhala narration requires a Sinhala device voice.
- Use `node --test subjects.test.js` to check access, lesson answers, audio, teacher profiles and the exported GLB.

## Independent purchases and subscriptions

- Practical World costs USD 20 once per subject. Purchase covers both languages and any syllabus sharing the same activity. New learners can try two different subjects for 24 hours each. Prior permanent picks remain available and the previous bundle runs to its original end date.
- Virtual Classroom starts with 300 free credits. USD 15 monthly provides 10,000 classroom credits. The demo resets the balance on the UTC monthly anniversary, clamping to the last day in shorter months. Cancel or resume renewal in My credits. When a cancelled period ends, leftover free credits become available again.
- Review a lesson before spending credits. English uses one credit per token and Sinhala uses three. This preview retains the fixed access estimate per subject based on the length of a sample lesson in the chosen language. Follow-up questions are included during the replay window. It does not measure live model tokens. Replays of the same activity in that language are free for 24 hours. Direct links never spend credits.
- Pricing and allowances are configured in `src/credits.js`. The balance and subscription controls are in `src/membership.js`. A guest can transfer their entire wallet and progress to a new local learner profile.
- `src/subjects.js` defines products, subjects, teaching content and local access checks. `src/medium.js` provides Sinhala teaching text and `src/light.js` provides the bilingual Physics activity. `src/catalog.js` renders the catalogue, activity confirmations, profile links and practical activities.
- `src/workspace.js` and `src/workspace.css` define the student dashboard. `src/subjectArt.js` draws flat SVG diagrams for each subject. The web build outputs `public/sisu.js` and `public/sisu.css` together.

## Project guide

- `src/world.js` handles camera shots, lighting, animation and object picking.
- `src/room.js`, `src/tutor.js` and `src/studio.js` build the geometry and materials. The globe uses land outlines in `src/earth.json` derived from world-atlas.
- `src/main.js` handles story text, routing, audio, profiles, pricing and contact.
- `src/light.js` holds the five puzzles and their reflection rules. The tests check the solutions and all possible mirror orientations.
- `public/index.html` and `public/style.css` define the accessible interface. Rebuild `public/sisu.js` after editing JavaScript sources.
- `public/assets` includes the supplied Sisu branding, fonts, third-party notices and an unused voice sample kept with the original assets. The standalone exporter embeds the required assets and notices.

## Blender and web animation

Open the separate Sisu Classroom - LED.blend project in Blender 5.3. At frame 1 the animated camera shows the whole room. Press Space over the 3D viewport to play 480 frames at 30 fps. Timeline markers identify the reading, page turn and typing segments. Camera 04 is a stationary wide view. For the full lighting and textures, render a frame with F12. Solid view uses material colors and simplified lighting.

The model folder contains the teacher-only Blender source and the exported teacher.glb. The meshes are animated as named parts. This is a seated performance with keyed object transforms. The web version uses src/tutor.js to drive the head, eyes, hands and page, with a focus response in the Virtual Classroom chapter. Keep those object names on re-export. The teacher.py script was authored for Blender 4.5. Run it only in a fresh background process as it resets the scene and regenerates the files in its directory.

Run `npm run build` after changing the models. The build copies the tour models to `public/assets` and splits `faculty.glb` into one file per teacher. Serve that directory alongside the scripts. Direct links to lessons skip the tour downloads, and the board loads only the selected teacher. The standalone HTML export embeds the combined faculty model for offline use.

The room is built in Three.js. The separate classroom project includes its editable geometry, packed textures, a green board with Caveat lettering, a teacher, lighting and four cameras. Changes made in the Blender project are separate from the web scene. The font and map notices are in public/assets.

The first classroom project includes four pupils, an editable trigonometry lesson and a shallow relief using the supplied portrait. The web version uses model/classmates.glb and src/classmates.js. The Blender construction script model/classmates.py takes the earlier shelf scene as its input. Do not run it on the finished project. The browser reads the visitor’s device clock and local date without a network request. Blender uses a decorative clock and the date of export.

## Full classroom and products

The classroom has a compact menu next to the profile button. The painted wordmark is centred between the wall trim and the green board. The classroom and its wide shot no longer load the wooden navigation beam. Earlier Blender projects retain the original model. Later story chapters show only the logo and account control.

From the globe (#world), use the wheel to zoom out, pause, or reverse. Scroll again from the wide view to back through the open doors, then turn along the veranda to the two posters. Arrow keys, swipes and the bottom button advance in steps. The link on the globe jumps directly to the two posters. Direct links to #products and reduced motion also bypass the transition.

The walkway in src/campus.js has two illustrated paper posters taped directly to the wall. The two transparent stills are rendered with Blender from model/poster_art.py. Typography and decoration are drawn in src/campaign.js, printed in src/print.js and mounted in src/notices.js. Each poster and its Join now line open the corresponding subject catalogue. The pricing page remains separate. The posters stack on phones.

The students in src/walkway.js use smooth custom heads from src/student-head.js and articulated standing bodies with tailored meshes from src/uniform.js. Two students stop, turn to read the notices and continue down the corridor. Two others pass by. Reduced motion holds the scene still.

Sisu Full Classroom.blend is the separate updated Blender scene. It opens on the wide view. Start playback at frame 1 for the globe-to-classroom camera move. The product interface and cut are in the website. The Blender script model/full_class.py takes the previous Sisu Learnverse Classroom.blend as input and writes to the SISU_EXPORT directory. The browser reuses the four original rigs for the twelve seats with individual poses and animation phases.

## Typography

Plus Jakarta Sans is used for headings, Inter for interface text and reading, and Noto Sans Sinhala for Sinhala text. Caveat is reserved for chalk and poster artwork. The fonts are served locally.

## Demo scope

Profiles, credit balances, demo plan dates, recent activity, subject unlocks, scores and medals are saved in localStorage under `sisu.classroom.v2`. A new host, port or file path may have separate storage. If browser storage is blocked, progress lasts for the current session only.

Purchases and subscriptions are simulated. No money is collected. Balances, dates and access are editable browser data that use the local clock. Before accepting real payments, use authenticated accounts, verify payments with a payment provider on the server and enforce access there. This preview bundles all sample content and has no live AI service, cloud account or analytics. Production billing would require a server-side credit ledger, provider usage records and verified renewal events. The About us footer uses sample contact and social details. Replace them in src/footer.js before publishing.

If WebGL is unavailable the story text, audio, profiles and puzzle remain accessible using the scene controls and navigation.

## Updating the About Us footer

In public/index.html, find the footerProducts template and add href attributes to the LMS and Exam Labs anchors. They remain plain text until their websites are set. The single-file HTML contains the same template. Contact examples and social handles live in src/footer.js. Rebuild after editing the JavaScript.

The website uses the original letter contours from model/classmates.glb as matte purple paint on the classroom wall. The paint follows the plaster texture and receives room shadows. The separate historical Blender files retain their original lettering.
