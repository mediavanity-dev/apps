// Writes musicians.html and geogeeks.html (for the website) and, with a folder, single-file previews: node make.cjs [folder]
const fs = require('fs'), path = require('path'), sharp = require('../DEV_LoudnessMeter/node_modules/sharp');
const S = 'https://mediavanity-dev.github.io/';
const musicians = { file: 'musicians', title: 'Apps for musicians',
  lead: 'Seven small apps, each for a different moment. Find what you’re trying to do, and start with that one.',
  desc: 'Seven iPhone apps for songwriters, singers, guitarists and jazz players, and when to use each: chords for a melody, the key of a song, why a chord change works, scales and jazz charts.',
  cost: 'All seven are free to download. Each has an optional Pro upgrade, which is a separate one-time purchase for that app and not a subscription. None has ads or needs an account.',
  guideTitle: 'Free guides, no app needed',
groups: [
  ['You have a tune', [
    ['alchemy', 'You have a melody and want chords for it', 'Alchemy: Melody to Chords', 6834088120, 'Sing, hum or play the melody. Alchemy finds the key it fits and builds a chord progression around it, which you can play back and change.', 'iPhone', S + 'alchemy-app/support.html'],
    ['singing', 'You want to know what key you’re singing in', 'What Key Am I Singing In', 6841682214, 'Sing for about ten seconds and see the key. It can also listen to a song that’s playing and name its key.', 'iPhone', S + 'singing-key-app/'],
  ]],
  ['You have some chords', [
    ['analyzer', 'You have the chords and want to know the key', 'Chord Progression Analyzer', 6844200641, 'Enter the chords and see every key they could belong to, with Roman numerals and the reason for each chord.', 'iPhone and iPad', S + 'progression-analyzer-app/'],
    ['changes', 'You want to know why a chord change sounds the way it does', 'Chord Changes: Harmony Guide', 6840470261, 'Look up a cadence, turnaround or borrowed chord, hear it, and read which notes pull where.', 'iPhone and iPad', S + 'chord-changes-support/'],
  ]],
  ['You want to play', [
    ['guitar', 'You play guitar and want progressions to learn from', 'Guitar Progressions', 6848692013, 'Pick a genre, then a concept. Each progression has chord diagrams, the move to the next chord, and why it works.', 'iPhone', S + 'guitar-progressions-app/'],
    ['standards', 'You’re learning jazz standards', 'Standards: Jazz Chord Charts', 6835298078, 'Chord charts in any key, with guitar and piano voicings or written parts for horns, and playback to practice over.', 'iPhone and iPad', S + 'standards-support/'],
    ['scale', 'You need to check a scale or a key', 'Scale Reference: Keys & Modes', 6848934410, 'Choose a scale and a key to see its notes, the chords that fit, and the keys close by.', 'iPhone and iPad', S + 'scale-reference-app/'],
  ]],
],
pairs: [
  ['Alchemy or What Key Am I Singing In?', 'Both listen to you sing. Choose Alchemy if you’re writing and want chords. Choose What Key Am I Singing In if you only need the key.'],
  ['Chord Progression Analyzer or Chord Changes?', 'The Analyzer starts from your own chords. Chord Changes is a guide you browse, one kind of change at a time.'],
  ['Guitar Progressions or Standards?', 'Guitar Progressions covers 15 genres and teaches one concept at a time. Standards covers whole jazz tunes, and suits piano and horns as well as guitar.'],
],
guides: [
  ['alchemy-app/find-key-of-hummed-song.html', 'How to find the key of a song you hummed'],
  ['singing-key-app/find-your-key.html', 'How to find what key you’re singing in'],
  ['progression-analyzer-app/find-key-of-chord-progression.html', 'How to find the key of a chord progression'],
  ['progression-analyzer-app/roman-numerals-for-chord-progressions.html', 'How to write Roman numerals for a progression'],
  ['guitar-progressions-app/guitar-chord-progressions-by-genre.html', 'Guitar chord progressions by genre'],
  ['guitar-progressions-app/how-to-change-key-with-a-capo.html', 'How to change key with a capo'],
  ['standards-support/voicings/', 'Guitar and piano voicings for 10 jazz standards'],
] };
const geogeeks = { file: 'geogeeks', title: 'Apps for geogeeks',
  lead: 'Three free iPhone apps made from real maps and real facts, for people who enjoy knowing where things are.',
  desc: 'Three free iPhone apps for geography fans: guess a country from clues each day, drive real streets anywhere on Earth, or turn a walk near home into an expedition.',
  cost: 'All three are free, with no ads and no account. Each has an optional tip if you’d like to support it. They use live map, weather or news data, so they need an internet connection.',
  guideTitle: 'On the web',
  groups: [['', [
    ['geographer', 'You like working out a country from clues', 'The Daily Geographer', 6842185737, 'One country or territory a day. Guess it from six clues, from its population to its flag, then see its map, the time and weather there now, and the news.', 'iPhone', 'https://dailygeographer.com/support.html'],
    ['earthracer', 'You want to drive around places you’ve never been', 'EarthRacer', 6836800392, 'Drive real streets and hills anywhere on Earth, in the weather and time of day they’re having. You carry on from where you parked.', 'iPhone', S + 'earthracer-app/'],
    ['openearth', 'You want to see more on a walk near home', 'OpenEarth', 6835607118, 'Follow riddles to real places, look for animals people have recorded nearby, and learn about the rock under your feet.', 'iPhone', S + 'openearth-app/'],
  ]]],
  pairs: [
    ['EarthRacer or OpenEarth?', 'Both build a 3D world from open map data. EarthRacer takes you driving in faraway places while you stay at home. OpenEarth is best on foot, where you are.'],
    ['Only a few minutes a day?', 'Start with The Daily Geographer. There’s one new place each day, and past days stay open to catch up on.'],
  ],
  guides: [
    ['https://dailygeographer.com/', 'Today’s place on The Daily Geographer website'],
    ['https://dailygeographer.com/teachers/', 'The Daily Geographer for teachers'],
    ['openearth-app/group-walk.html', 'OpenEarth for a group walk with family, friends or a class'],
  ] };
const css = `:root{color-scheme:light dark;--bg:#fff;--ink:#191919;--soft:#5d5d5d;--line:#dcdcdc;--link:#8a2c12;--band:#f4f1ea}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#151515;--ink:#f0eeea;--soft:#b0aca4;--line:#383634;--link:#f2a184;--band:#201f1d}}
:root[data-theme=dark]{color-scheme:dark;--bg:#151515;--ink:#f0eeea;--soft:#b0aca4;--line:#383634;--link:#f2a184;--band:#201f1d}
:root[data-theme=light]{color-scheme:light}
*{box-sizing:border-box;min-width:0}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
.wrap{max-width:860px;margin:auto;padding:0 20px}
h1,h2,h3{font-family:"Iowan Old Style","New York",Palatino,Georgia,serif;font-weight:600;text-wrap:balance}
h1{font-size:clamp(34px,7vw,48px);line-height:1.08;margin:0 0 12px}h2{font-size:25px;line-height:1.2;margin:44px 0 4px}h3{font-size:20px;line-height:1.3;margin:0 0 6px}
p{margin:0;max-width:66ch}a{color:var(--link)}
header{background:var(--band);padding:44px 0 36px}
.icons{display:flex;gap:10px;margin-top:26px;max-width:560px}.icons a{flex:0 1 72px}
img{display:block;border-radius:22%;height:auto}
img{width:100%}article{display:grid;grid-template-columns:72px 1fr;gap:18px;padding:22px 0;border-bottom:1px solid var(--line);scroll-margin-top:12px}
article:last-child{border:0}article .name{font-weight:650;margin-bottom:2px}.meta{color:var(--soft);font-size:15px;margin-top:4px}.meta span{white-space:nowrap}.meta a{display:inline-block;padding:9px 0;margin-right:18px}
.band{background:var(--band);padding:8px 0 40px;margin-top:30px}.band h2{margin-top:32px}dt{font-weight:650;margin-top:16px}dd{margin:2px 0 0;max-width:66ch}
ul{list-style:none;margin:10px 0 0;padding:0}li a{display:block;padding:10px 0}
footer{padding:28px 0 44px;color:var(--soft);font-size:15px}
a:focus-visible{outline:3px solid #2563eb;outline-offset:3px;border-radius:4px}
@media(max-width:480px){article{grid-template-columns:52px 1fr;gap:14px}.icons{gap:7px}}`;
const store = (id) => `https://apps.apple.com/app/id${id}`;
const page = ({ file, title, lead, desc, cost, guideTitle, groups, pairs, guides }, src, extra = '') => { const all = groups.flatMap((g) => g[1]); return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${extra}<meta name="description" content="${desc}">
<link rel="canonical" href="${S}apps/${file}.html">
<style>${css}</style>
</head>
<body>
<header><div class="wrap">
<h1>${title}</h1>
<p>${lead}</p>
<div class="icons">${all.map((a) => `<a href="#${a[0]}"><img src="${src(a[0])}" width="180" height="180" alt="${a[2].replace('&', '&amp;')}"></a>`).join('')}</div>
</div></header>
<main>
<div class="wrap">
${groups.map(([h, apps]) => `<section>${h ? `<h2>${h}</h2>` : ''}
${apps.map(([k, when, name, id, what, dev, help]) => `<article id="${k}"><img src="${src(k)}" width="180" height="180" alt=""><div><h3>${when}</h3><p class="name">${name.replace('&', '&amp;')}</p><p>${what}</p><p class="meta"><a href="${store(id)}">See it in the App Store</a><a href="${help}">Help</a><span>${dev}</span></p></div></article>`).join('\n')}</section>`).join('\n')}
</div>
<div class="band"><div class="wrap">
<h2>Choosing between two</h2>
<dl>${pairs.map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join('')}</dl>
<h2>What they cost</h2>
<p>${cost}</p>
</div></div>
<div class="wrap"><h2>${guideTitle}</h2>
<ul>${guides.map(([u, t]) => `<li><a href="${u.startsWith('http') ? u : S + u}">${t}</a></li>`).join('')}</ul></div>
</main>
<footer><div class="wrap">© 2026 Mediavanity</div></footer>
</body>
</html>
`; };
const from = { alchemy: 'LIVE_Alchemy', singing: 'LIVE_SingingKey', analyzer: 'LIVE_ChordProgressionAnalyzer', guitar: 'LIVE_GuitarProgressions', scale: 'LIVE_ScaleReference', changes: 'LIVE_ChordChanges', standards: 'LIVE_Standards', geographer: 'WEB_DailyGeographer', earthracer: 'LIVE_EarthRacer', openearth: 'LIVE_OpenWorld' };
(async () => {
  const data = {};
  for (const [k, f] of Object.entries(from)) { const b = await sharp(path.join(__dirname, '..', f, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')).resize(180, 180).jpeg({ quality: 88 }).toBuffer(); fs.writeFileSync(path.join(__dirname, 'assets', k + '.jpg'), b); data[k] = 'data:image/jpeg;base64,' + b.toString('base64'); }
  for (const p of [musicians, geogeeks]) {
    fs.writeFileSync(path.join(__dirname, p.file + '.html'), page(p, (k) => `assets/${k}.jpg`));
    if (process.argv[2]) fs.writeFileSync(path.join(process.argv[2], p.file + '.html'), page(p, (k) => data[k], `<meta name="claude:search" content="${p.title}: draft web page that helps people choose between apps by what they want to do, with app icons, App Store and help links, short comparisons and web guides. ${p.desc}">\n`));
  }
})();
