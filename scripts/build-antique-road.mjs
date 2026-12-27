// node scripts/build-antique-road.mjs : writes antique-road.html. Edit the texts here, then run it again. The pictures and films come from scripts/prepare-antique-road.py.
// TRAILER and STORES are switched on when they exist. Nothing on this page may give away an ending, the solution of a riddle, or who comes along the road at dusk.
import fs from 'node:fs'
const root = new URL('../', import.meta.url), M = 'media/antique-road/', PLAY = 'play/antique-road/', V = 'v=4', CUT = { ride: 3 }, cut = id => `?v=${CUT[id] || 2}` // when a film is replaced, raise its number so that returning visitors get it
const TRAILER = fs.existsSync(new URL(M + 'trailer.mp4', root)), STORES = { apple: 'https://apps.apple.com/app/antique-road/id6852193891', google: 'https://play.google.com/store/apps/details?id=com.oanarinaldi.antiqueroad' }
// id, name, line on the scroll film, text, x and z in metres from the first house (east, south)
const ROAD = [
  ['rest', 'The Herdsman’s Rest', 'He lays two plates every evening', 'The innkeeper lays a table for two and can’t say who the second plate is for. Down in the cellar lie seven moments of one rainy night. Put them back in order, and he may get a name back.', 0, 0],
  ['labyrinth', 'The Green Labyrinth', 'The hedges close behind you', 'Every evening Marta calls her brother’s name at a hedge. He went in three winters ago. The paths won’t stay open, and you have three lengths of red thread to hold them, unpicked from the hem of your own coat.', 493, -107],
  ['roses', 'The Rose Gardens', 'One by one they lose their scent', 'Each rose here is named after a woman. When one loses its scent, the village forgets her. The gardener says that nothing is wrong, and a polite gentleman in white gloves is staying for tea.', 763, -95],
  ['church', 'The Burned Church', 'Somebody lit this fire', 'Two families haven’t spoken since San Lume burned, because each believes the other did it. Read the ash, the lead and a lock. Then hang the coloured glass back in the great window and look at what the light draws on the floor.', 1395, -418],
  ['acque', 'Castel Sette Acque', 'Seven waters, one castle', 'Two stone hands let a river run through their fingers and into a castle. Turn a wheel and a hall floods, a stair falls dry, and a door you’ve walked past stands open.', 1190, -505],
  ['vermiglia', 'Rocca Vermiglia', 'Nobody knows why they’re at war', 'One army camps in the poppies. The other counts it from the walls, every morning. Slide down the hill into the camp, talk your way past the gate and find out what both of them have forgotten.', 1220, -795],
  ['tufara', 'Tufara', 'The city is falling and says it’s fine', 'House by house, the golden city slips into its gorge. Everybody has a reason to stay for one more day. Go over the roofs, knock on the doors, and get them out before the next street goes.', -1694, 1085],
  ['morgana', 'Isola Morgana', 'Who is dancing under the water?', 'A ferry pilot, ten years old, rows you out to a ruined palace. In its reflection every candle is lit. Step into the pool in the great hall and you stand in the same room, four hundred years earlier.', 2123, 912],
  ['brina', 'Castel Brina', 'Ice keeps every sound', 'Somebody cut a castle out of a glacier, and the voices of that winter are still in its walls. Borrow a cloak, follow the bells through the snow, and play the ice like an instrument.', -696, -2724],
  ['seat', 'The White Seat', 'They have been expecting you', 'White gardens without a scent, statues without faces, a palace in the shape of an empty throne. Tonight there’s a masked ball, and every guest at it has sold a memory.', 3026, 2692]
]
const q = t => `<q>${t}</q>`
const PEOPLE = [
  ['isaura', 'Isaura', 'mends roads, and is looking for her mother', q('I have to find her first. From up there I saw a cliff, with seven white lines on it. She would have liked a place like that.')],
  ['bastiano', 'Bastiano', 'innkeeper, asked who the second plate is for', q('I hoped you might tell me. I lay it every evening. My hands know why. I do not.')],
  ['viola', 'Viola', 'grows three hundred roses', q('Three hundred roses. I know every one of them in the dark, by her thorns. People think I am showing off.')],
  ['ginevra', 'Ginevra', 'glazier. Isaura says she’ll want her rope back in the spring', q('In the spring I will buy a new one.')],
  ['tullia', 'Captain Tullia', 'commands the red fortress', q('You have crossed two armies to stand in front of me. Sit down, then, and tell me which one sent you.')],
  ['nerina', 'Nerina', 'ferry pilot, ten years old', q('I can take you across. You have to sit in the middle, and you are not allowed to laugh at the ducks.')]
]
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>'
const play = `<a class="play" href="${PLAY}" target="_blank" rel="noopener" aria-label="Play in browser (opens in a new tab)">Play in browser ${arrow}</a>`
const stores = [['apple', 'App Store'], ['google', 'Google Play']].filter(([k]) => STORES[k]).map(([k, n]) => `<a class="plain" href="${STORES[k]}" target="_blank" rel="noopener">${n} ${arrow}</a>`).join('')
const soon = STORES.apple ? '' : '<p class="soon">Coming to the App Store</p>'
const reel = (id, name) => `<div class="reel"><video width="1280" height="720" muted loop playsinline preload="none" data-src="${M}${id}.mp4${cut(id)}" data-poster="${M}${id}.webp${cut(id)}" aria-label="${name}, filmed in the game"></video><button type="button" class="sound" aria-pressed="false" aria-label="Sound for ${name}"></button></div>`
const BOX = [-2300, -3300, 5900, 6600], roads = fs.readFileSync(new URL('antique-road-roads.txt', import.meta.url), 'utf8').trim()
const pct = (v, o, s) => ((v - o) / s * 100).toFixed(2) + '%'
// Where the names stand on the map, so that none covers another: offset of the picture from the true spot, in metres.
const PIN = { rest: [-760, 160], labyrinth: [-100, 900], roses: [560, 395], church: [900, -200], acque: [-330, -520], vermiglia: [330, -960], tufara: [0, 0], morgana: [380, 90], brina: [0, 0], seat: [-60, 0] }
const small = id => `${M}map-${id}.webp`
const html = `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Antique Road — Oana Rinaldi</title>
    <meta name="description" content="An open-world story game about a road that remembers everyone who walked it, and a daughter who is losing her mother’s face. Play in your browser or download Antique Road on the App Store or Google Play.">
    <meta property="og:title" content="Antique Road">
    <meta property="og:description" content="The road remembers everyone who walked it. Now it is forgetting your mother.">
    <meta property="og:image" content="https://oanarinaldi.com/${M}share.jpg">
    <meta property="og:type" content="website">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="img/core-img/favicon.ico">
    <link rel="preload" as="image" href="${M}opening-wide.webp" media="(min-aspect-ratio: 1/1)">
    <link rel="preload" as="image" href="${M}opening-tall.webp" media="(max-aspect-ratio: 1/1)">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="css/music-navigation.css?v=20261217-shared">
    <link rel="stylesheet" href="css/antique-road.css?${V}">
    <script defer data-games src="js/films.js?v=6"></script>
    <script defer src="js/antique-road.js?${V}"></script>
</head>
<body class="antique">
    <script src="js/site-menu.js"></script>

    <section class="opening" aria-label="Antique Road">
        <picture><source media="(max-aspect-ratio: 1/1)" srcset="${M}opening-tall.webp"><img src="${M}opening-wide.webp" width="1920" height="1080" alt="A woman in a red coat walks through poppies towards a lit house under an old aqueduct" fetchpriority="high"></picture>
        <video id="film" muted loop playsinline preload="none" data-opening="${M}opening" tabindex="-1" aria-hidden="true"></video>
        <div class="over">
            <h1>Antique Road</h1>
            <p>The road remembers everyone who walked it. Now it is forgetting your mother.</p>
            <div class="acts">${play}${stores}<a class="plain" id="watch" href="#trailer">Watch the trailer</a></div>${soon}
        </div>
    </section>

    <main class="road">
    <section class="trailer" id="trailer" aria-label="Trailer">
        <video playsinline preload="none" width="1920" height="1080" poster="${M}road-acque-wide.webp" data-src="${M}trailer.mp4${cut('trailer')}" data-small="${M}trailer-small.mp4${cut('trailer')}" aria-label="Antique Road trailer, three minutes, with sound"></video>
        <button type="button"${TRAILER ? '' : ' disabled'}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 11l21 13-21 13z"/></svg><span>${TRAILER ? 'Watch the trailer' : 'The trailer is still to come'}</span></button>
    </section>

    <section class="mother" aria-label="The story">
        <figure><div class="sheet"><img class="gone" src="${M}mother-gone.webp" width="900" height="1200" alt="" loading="lazy"><img class="drawn" src="${M}mother.webp" width="900" height="1200" alt="Pencil portrait of Oriana Vell, a woman of about sixty with a braid around her head" loading="lazy"></div>
            <figcaption>Oriana Vell. My mother.<br>So that I do not forget.</figcaption></figure>
        <div class="tale">
            <p>Three winters ago Oriana Vell walked away along the old road. Since then the whole valley has been forgetting: names, streets, each other.</p>
            <p>Her daughter Isaura mends roads for a living. She has a staff, a red coat and one page in her journal with a drawing on it.</p>
            <p>On the first evening, the drawing loses its face.</p>
            <p>So she follows the road from place to place, mending what she can, to reach her mother while there is still somebody to remember.</p>
        </div>
    </section>

    <section class="stone">
        <img src="${M}stone.webp" width="1920" height="860" alt="Isaura listening at a milestone in the evening light" loading="lazy">
        <div class="words">
            <h2>Every milestone keeps what happened beside it</h2>
            <p>Mend one, stand close, and it tells you. This is the first stone on her way.</p>
            <button type="button" class="play" id="listen">Listen to the stone</button>
            <p class="said" aria-live="polite"></p>
        </div>
    </section>

    <section class="walk" data-film="${M}road" aria-label="One road through ten places">
        <div class="hold">
            <picture><source media="(max-aspect-ratio: 1/1)" srcset="${M}road-rest-tall.webp"><img src="${M}road-rest-wide.webp" width="1600" height="900" alt="" loading="lazy"></picture>
            <video muted playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
            <a class="past" href="#places">Go on to the places</a>
            <div class="sign">
                <div class="disc" aria-hidden="true"><i data-land="${M}land.webp"><svg viewBox="-4096 -4096 8192 8192"><path class="bed" d="${roads}"/><path class="top" d="${roads}"/></svg></i><svg class="me" viewBox="0 0 20 20"><path d="M10 2l6 15-6-4-6 4z"/></svg></div>
                <ol>
${ROAD.map(([id, name, line, , x, z], i) => `                    <li data-x="${x}" data-z="${z}"${i ? '' : ' class="on"'}><b>${name}</b><span>${line}</span></li>`).join('\n')}
                </ol>
            </div>
        </div>
    </section>

    <section class="places" id="places" aria-label="The ten places">
${ROAD.map(([id, name, , text]) => `        <article id="${id}" class="${id}">
            ${reel(id, name)}
            <div class="words"><h2>${name}</h2><p>${text}</p></div>
        </article>`).join('\n')}
    </section>

    <section class="people">
        <header><h2>Everybody has lost somebody</h2><p>All of them speak, and most of them would rather talk about something else. Choose a face to hear one.</p></header>
        <div class="faces">
${PEOPLE.map(([id, name, who, line]) => `            <button type="button" class="face" aria-label="Hear ${name}, ${who}"><video width="960" height="540" playsinline preload="none" data-src="${M}person-${id}.mp4${cut('person-' + id)}" data-poster="${M}person-${id}.webp${cut('person-' + id)}" tabindex="-1" aria-hidden="true"></video><span class="name"><b>${name}</b> ${who}</span>${line}</button>`).join('\n')}
        </div>
    </section>

    <section class="valley">
        <div class="map">
            <img src="${M}map.webp" width="1475" height="1650" alt="Painted map of Valmora with mountains in the north, a lake in the east and the sea in the south" loading="lazy">
            <svg viewBox="${BOX.join(' ')}" aria-hidden="true"><path class="bed" d="${roads}"/><path class="top" d="${roads}"/><path class="ferry" d="M1293 996L2123 912"/>${ROAD.map(([id, , , , x, z]) => { const [a, b] = PIN[id]; return a || b ? `<path class="thread" d="M${x} ${z}L${x + a} ${z + b}"/><circle cx="${x}" cy="${z}" r="26"/>` : '' }).join('')}</svg>
${ROAD.map(([id, name, , , x, z]) => `            <a href="#${id}" style="left:${pct(x + PIN[id][0], BOX[0], BOX[2])};top:${pct(z + PIN[id][1], BOX[1], BOX[3])}"><img src="${small(id)}" width="320" height="320" alt="" loading="lazy"><span>${name}</span></a>`).join('\n')}
        </div>
        <div class="words">
            <h2>One valley, on foot or on a grey mare</h2>
            <p>The map is painted, but the land under it is real: every road on it can be walked, from the snow down to the sea. Choose a place to see it.</p>
            <div class="ways">
                <div>${reel('ride', 'Riding the grey mare')}<p><b>Ride.</b> She comes home every night, saddled, with fresh clay on her hooves. Nobody knows who still brushes her.</p></div>
                <div>${reel('climb', 'Climbing and sliding')}<p><b>Climb.</b> Haul yourself up ladders and ruins, swing on a rope, slide down a hill of poppies.</p></div>
            </div>
        </div>
    </section>

    <section class="music">
        <button type="button" id="theme" aria-pressed="false" aria-label="Play the theme"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="go" d="M18 12l20 12-20 12z"/><path class="rest" d="M16 12h6v24h-6zM27 12h6v24h-6z"/></svg></button>
        <div><h2>The Road Remembers</h2><p>The theme of the game, written for harp, flute, strings, voices, horn and frame drum.</p><div class="line"><i></i></div></div>
    </section>

    <section class="begin">
        <div>
            <h2>Take up the staff</h2>
            <p>The game is free to play, from the first stone to the last, and it keeps your place. It looks best on a computer with a recent Chrome, Edge or Safari. Phones and tablets have touch controls. Headphones are worth it.</p>
            <p>The riddles wait for you. If you’re stuck for a while, Isaura says what she notices.</p>
            <div class="acts">${play}${stores}</div>${soon}
        </div>
        <dl>
            <div><dt>Walk</dt><dd>WASD or arrows</dd></div><div><dt>Run</dt><dd>Shift</dd></div><div><dt>Look around</dt><dd>Mouse</dd></div><div><dt>Speak, mend, ride</dt><dd>E</dd></div><div><dt>Ask the way</dt><dd>Q</dd></div><div><dt>Map and journal</dt><dd>M</dd></div>
        </dl>
        <p class="small"><a href="antiqueroadprivacy.html">Privacy and support</a><a href="${PLAY}credits.txt">Credits and licences</a></p>
    </section>
    </main>
${fs.readFileSync(new URL('afterlight.html', root), 'utf8').match(/    <footer class="footer-area">[\s\S]*$/)[0]}`
fs.writeFileSync(new URL('antique-road.html', root), html); console.log('antique-road.html', html.length, TRAILER ? 'with trailer' : 'WITHOUT TRAILER')
