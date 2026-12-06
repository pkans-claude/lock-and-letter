import { chmodSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Lock & Letter: Echo Vault
// A self-contained browser word game. Running this file writes the playable
// index.html to MAKEFUN_OUTPUT_DIR (or the current directory) and prints a
// deterministic self-check. `node main.ts --html` prints the page instead.

const WORD_TEXT = `
able about above abroad absent absorb abstract absurd accent accept access accident account accuse achieve acid acknowledge acquire across action active actor actress adapt addition address adjust admire admit adopt advance advantage adventure advice advise affair afraid after again age agency agenda agent agile agree ahead alarm album alert alike alive alley allow almond alone alpha alter always amber amount amuse anchor ancient angel angle angry animal ankle answer antique anxiety apart apex apology apple apply apron arch area arena argue arise armor aroma around arrive arrow art artist ash ask asleep aspect asset atlas atom attack attempt attic attract audio audit august aunt author autumn avenue avoid awake award aware awful axis
baby bachelor badge bag balance balcony ball bamboo banana band bank banner barber bargain barn barrier base basic basket bath battle bay beach beam bean bear beast beat beauty become bed bee beef before begin behave behind belief bell belong below belt bench benefit berry beside best betray better between beyond bicycle bid big bill biology bird birth bishop bit bite bitter blade blame blanket blast blaze blend bless blind block blood bloom blossom blow blue blur board boat body boil bold bolt bomb bond bone bonus book boost boot border borrow boss bottle bottom bounce bound bowl brain branch brave bread break breath breeze brick bridge brief bright bring brisk broad broken brook broom brother brown brush bubble bucket budget bug build bulb bulk bullet bundle burden burn burst bus bush business busy butter button buyer buzz
cabin cable cactus cage cake calm camel camera camp canal candle candy cannon canvas canyon capable capital captain capture caramel carbon card care career carpet carry cart cartoon carve case cash castle casual cat catalog catch cattle cause cave ceiling celebrate cell cement center century cereal certain chain chair chalk chamber chance change chaos chapter charge charm chart chase cheap check cheese chef chemical cherry chess chest chicken chief child chimney choice choose chronic chuckle cinema circle citizen civil claim class claw clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue coach coast coconut code coffee coil coin cold collect color column combat come comedy comfort comic command comment common company compare compass compete complain complete compose compound computer concert concrete condition conduct cone confidence confirm conflict connect consent consist constant consult contact contain content contest context control convert cook cool copper copy coral core corn corner correct cost cotton couch count county couple course cousin cover crack craft crash crater crawl crazy cream credit creek crew cricket crime crisp critic crop cross crowd crucial cruise crumb crunch crush crystal culture cup curious current curtain curve cushion custom cycle
daily dairy daisy damage dance danger dare dark dawn deadline deal debate debris decade decide declare decorate decrease deep deer defeat defend define degree delay delight deliver demand demo dense dental deny depart depend deposit depth deputy derive describe desert design desk despite detail detect develop device devote diagram dial diamond diary dice differ digest dignity dilemma dinner dinosaur direct dirt discover discuss disease dish dismiss display distance ditch dive divide doctor dog doll domain donate door dose double doubt dove dozen draft dragon drain drama dream dress drift drill drink drive drop drum dry duck dune dust duty dwarf dynamic
eager eagle early earn earth ease east easy eat echo ecology edge edit effort egg either elbow elder elect elegant element elephant elevator elite else embark emerge emotion empire employ empty enable enact end enemy energy engine enjoy enough enter entire entry envelope episode equal equip era erase error erupt escape essay estate estimate ethics even event every evidence evil exact exam example excess exchange excite excuse exercise exhibit exile exist exit exotic expand expect expense expert explain explode export expose express extend extra eye
fabric face factor fade fail faint faith fall false fame family famous fancy farm fashion fast fate father faucet fault favor fear feather feature february federal fee feed feel fellow fence festival fetch fever fiber fiction field fierce figure file film filter final finance find fine finger finish fire firm first fiscal fish fitness fix flag flame flash flat flavor flee fleet flesh flight float flock floor flour flow fluent fluid flush fly foam focus fog foil fold folk follow food fool foot force forest forget fork form formal format fortune forward fossil foster found fountain fox frame frequent fresh friend frog front frost fruit fuel full fun function fundamental funny fur furniture future
gain galaxy gallery game gap garage garden garlic garment gas gate gather gaze gear gem gender general genius genre gentle genuine gesture ghost giant gift giggle ginger giraffe girl give glad glance glare glass glide glimpse globe glory glove glow goal goat gold golf good goose gorge govern grab grace grade grain grand grant grape graph grasp grass gravity great green greet grid grief grin grip grocery ground group grove grow guard guess guest guide guilty guitar gun gust gym
habit hair half hall hammer hamster hand handle hang happen happy harbor hard harm harvest hat have hazard head health hear heart heat heaven heavy hedge height hello helmet help herb herd hero hesitate hidden high highway hill hint hip hire history hit hobby hockey hold hole holiday hollow home honest honey honor hope horizon horn horse hospital host hotel hour house hover however huge human humble humor hungry hunt hurry hurt husband hybrid
ice icon idea ideal identify idle ignore ill image imagine immense immune impact implant import impose improve impulse inch include income increase index indoor industry infant inform ingredient initial injury inner input insect inside insist inspect inspire install instant instead instrument intact intake integer intend intense interact interest internal invent invest invite involve iron island issue item ivory
jacket jaguar jam jar jazz jeans jelly jewel job join joint joke journal journey joy judge juice jump jungle junior junk just
kangaroo keen keep kettle key kick kid kidney kind kingdom kiss kitchen knee knife knock know koala
label labor ladder lady lake lamp land lane language lantern lap large laser last late laugh laundry lava law lawn lawsuit layer lazy leader leaf league lean learn leather leave lecture left leg legal leisure lemon lend length lens lesson letter level liberty library license lid life lift light like limb limit line link lion liquid list listen little live lizard load loan lobby lobster local lock logic lonely long look loose lord lose loss lot loud lounge love loyal luck luggage lumber lunar lunch lung luxury lyric
machine mad magic magnet maid mail main major make mammal manage mango manner mansion manual maple marble march margin marine market marriage mask mass master match material math matter maximum maze meadow meal mean measure meat mechanic medal media melody melon melt member memory mental mention menu mercy merge merit merry metal method middle might mild milk mill mind mine minimum minor mint minute miracle mirror miss mistake mix mobile model modern modest moment monitor monkey monster month mood moon moral morning mosquito mother motion motor mount mouse mouth move movie much mud muffin museum mushroom music must mutual mystery myth
nail name narrow nation native nature near neat neck need negative neglect neighbor neither nerve nest net network neutral never new news next nice night noble noise nomad none noodle noon normal north nose notable note nothing notice notion novel now nuclear number nurse nut
oak obey object obligate obscure observe obtain obvious occasion ocean october odd offer office often oil old olive olympic omit once onion online only open opera opinion opponent option orange orbit orchard order organ origin other otter ought ounce outcome outdoor outer output outside oval oven over owl own owner oxygen oyster
pace pack paddle page pain paint pair palace palm panda panel panic paper parade parcel parent park parrot part partner party pass past patch path patient patrol pattern pause pave pay peace peach peak peanut pear pearl peasant pencil people pepper perfect perform perfume perhaps period permit person pet phase phone photo piano pick picnic picture piece pig pigeon pile pilot pine pink pioneer pipe pirate pitch pizza place plain plan plane planet plant plastic plate play plaza pleasant please pledge plenty plot plus pocket poem poet point polar police policy polish polite poll pond pony pool popular portion pose position possess post potato pottery pound pour powder power praise predict prefer premise prepare present preserve president press pretty prevent price pride priest primary prime prince print prior prison private prize problem process produce profit program project promise proof proper protect proud prove provide public pudding pull pulp pulse pumpkin pupil purchase purity purpose purse push puzzle pyramid
quality quantum quarter queen question quick quiet quilt quit quota quote quiz quiver
rabbit raccoon race radar radio rail rain raise rally ramp ranch random range rapid rare rate rather raven raw reach react read ready real realm reason rebel recall receive recent recipe record recycle reduce reflect reform refuse region regret regular rehearse reign relax release relief rely remain remark remedy remember remind remote remove render rent repair repeat replace report rescue resemble reserve reset resist resort resource respect respond rest result resume retain retire return reveal revenue review reward rhythm rib ribbon rice rich ride ridge rifle right rigid ring riot ripe rise risk rival river road roast robot robust rock rocket rogue role roll roof rookie room root rope rose rotate rough round route royal rub rude rug rule run rural rust
sack sacred saddle safe sail salad salary sale salon salt salute same sample sand satisfy sauce save scale scan scare scene scheme school science scissors score scout scrap screen script scrub sea search season seat secret section secure seed seek segment select sell seminar senior sense sentence separate series serious serve session set settle seven several severe shade shadow shaft shake shallow share shark sharp shed shell sheriff shield shift shine ship shirt shock shoe shoot shop shore short shout show shower shrimp shut shy sick side sigh sight sign signal silence silk silly silver similar simple since sing single sink sir sister site six size skate sketch ski skill skin skirt sky slave sleep slice slide slight slim slogan slot slow small smart smell smile smoke smooth snack snail snake snap snow soap soccer social sock soda sofa soft soil solar soldier solid solution solve some song soon sophisticated sorry sort soul sound soup source south space spare spark speak special species speech speed spell spend sphere spice spider spill spin spirit split sponsor spoon sport spot spring square squeeze stability stable stadium staff stage stair stake stamp stand star stare start state station statue stay steady steak steal steam steel steep steer stem step stick still sting stock stomach stone stool story stove straight strange strategy stream street stress stretch strict strike string strip strong structure student studio study stuff style subject submit suburb succeed such sudden suffer sugar suggest suit summer sun super supply support supreme sure surface surge surprise surround survey survive suspect sustain swallow swan swap swarm swear sweat sweep sweet swell swim swing switch sword symbol symptom syrup system
table tackle tactic tail take tale talent talk tall tame tank tape target task taste tattoo taxi teach team tear technical teddy teen telescope tell temple tempo tenant tennis tense tent term terrace test text thank theater theme theory therapy thick thief thin thing think third thirst thirty thought thousand thread threat three thrill thrive throat throne through throw thumb thunder ticket tide tiger tight tile till timber time tin tiny tire tissue title toast today toddler toe together tomato tomorrow tone tongue tonight tool tooth top topic torch tornado tortoise toss total touch tough tour toward towel tower town toy trace track trade traffic trail train transfer transform translate travel tray treasure treat tree trend trial tribe trick trigger trim trip trophy trouble truck true truly trumpet trust truth try tube tuition tumble tuna tunnel turkey turn turtle tutor twelve twenty twice twin twist two type typical
ugly umbrella unable unaware uncle uncover under undo uniform union unique unit universe unknown unlock until unusual update upgrade upon upper urban urge usage use useful usual utility utmost
vacant vacuum vague valid valley value valve van various vary vast vegetable vehicle velvet vendor venture venue verb verdict version very vessel veteran via vibrant victory video view village vintage violin virtual virus visible vision visit visual vital vivid vocal voice volcano volume vote voyage vulnerable
wage wagon waist wait wake walk wall walnut wander want war warm warn wash waste watch water wave way wealth weapon wear weather weave wedding week weigh weird welcome west wet whale what wheat wheel when where whip whisper whistle white who whole whose wide wife wild will win window wine wing winner winter wipe wire wisdom wise wish witness wolf woman wonder wood wool word work world worry worth wrap wreck wrestle wrist write wrong
xray xenon xylem xylophone xerox
yard year yellow yield yoga yogurt young youth
zebra zero zigzag zipper zone zoo zombie zucchini
`;

const WORDS: string[] = Array.from(new Set(WORD_TEXT.trim().split(/\s+/))).sort();
const WORD_SET = new Set(WORDS);

function wordsStartingWith(letter: string): string[] {
  return WORDS.filter((word) => word.startsWith(letter));
}

function validateChain(chain: string[]): boolean {
  return chain.every((word, index) => {
    if (!WORD_SET.has(word)) return false;
    if (index === 0) return true;
    return chain[index - 1].endsWith(word[0]);
  });
}

function selfCheck(): string[] {
  const demo = ["apple", "echo", "ocean", "night", "tiger", "river", "rabbit", "tree", "eagle", "elephant"];
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
  const thinLetters = alphabet.filter((letter) => wordsStartingWith(letter).length < 5);
  if (!validateChain(demo)) throw new Error("demo chain is invalid");
  if (thinLetters.length > 0) throw new Error("dictionary is too thin for: " + thinLetters.join(", "));
  return [
    "Lock & Letter: Echo Vault",
    "Dictionary: " + WORDS.length + " words",
    "Demo chain: " + demo.join(" -> "),
    "Play: open index.html in a browser (no network or build step needed).",
  ];
}

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lock &amp; Letter: Echo Vault</title>
<style>
  :root { color-scheme: dark; --bg:#10131f; --panel:#1b2033; --panel2:#252b45; --ink:#f4f1e8; --muted:#b9bdd1; --gold:#f2c14e; --mint:#63d6a4; --rose:#ff7a90; --line:#3a4166; }
  * { box-sizing: border-box; }
  body { margin:0; min-height:100vh; font-family: ui-rounded, system-ui, -apple-system, "Segoe UI", sans-serif; background: radial-gradient(900px 500px at 20% -10%, #33406e 0, transparent 60%), radial-gradient(800px 500px at 110% 10%, #5b2a4a 0, transparent 55%), var(--bg); color:var(--ink); }
  main { width:min(920px, 94vw); margin:0 auto; padding:28px 0 44px; }
  header { text-align:center; margin-bottom:18px; }
  h1 { margin:0; font-size:clamp(2rem, 6vw, 3.6rem); letter-spacing:.02em; }
  h1 .amp { color:var(--gold); }
  .tag { color:var(--muted); margin:.35rem 0 0; }
  .card { background:linear-gradient(180deg, var(--panel2), var(--panel)); border:1px solid var(--line); border-radius:22px; padding:20px; box-shadow:0 24px 60px rgba(0,0,0,.35); }
  .stats { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:16px; }
  .stat { background:rgba(255,255,255,.05); border:1px solid var(--line); border-radius:14px; padding:10px; text-align:center; }
  .stat b { display:block; font-size:1.35rem; }
  .stat span { color:var(--muted); font-size:.78rem; text-transform:uppercase; letter-spacing:.08em; }
  .lockrow { display:flex; align-items:center; justify-content:center; gap:18px; flex-wrap:wrap; margin:8px 0 14px; text-align:center; }
  .lock { width:104px; height:104px; border-radius:28px; display:grid; place-items:center; background:radial-gradient(circle at 35% 30%, #ffe9a8, var(--gold) 55%, #b97f16); color:#241a02; font-size:3.4rem; font-weight:900; box-shadow:0 14px 34px rgba(242,193,78,.28); }
  .vault { min-width:190px; border:1px dashed var(--gold); border-radius:16px; padding:12px 14px; color:var(--muted); }
  .vault strong { color:var(--gold); font-size:1.5rem; }
  .bar { height:12px; background:rgba(255,255,255,.08); border-radius:99px; overflow:hidden; margin:12px 0 18px; }
  .bar i { display:block; height:100%; width:100%; background:linear-gradient(90deg, var(--mint), var(--gold), var(--rose)); transition:width .12s linear; }
  form { display:flex; gap:10px; }
  input { flex:1; min-width:0; font-size:1.35rem; padding:14px 16px; border-radius:14px; border:2px solid var(--line); background:#0d1020; color:var(--ink); text-transform:lowercase; }
  input:focus { outline:3px solid rgba(99,214,164,.45); border-color:var(--mint); }
  button { border:0; border-radius:14px; padding:13px 18px; font-size:1rem; font-weight:800; cursor:pointer; background:var(--mint); color:#06251a; }
  button.secondary { background:rgba(255,255,255,.1); color:var(--ink); border:1px solid var(--line); }
  button:disabled, input:disabled { opacity:.45; cursor:not-allowed; }
  .actions { display:flex; gap:10px; flex-wrap:wrap; margin-top:12px; }
  #feedback { min-height:1.6em; margin:14px 2px 0; font-weight:700; }
  #feedback.good { color:var(--mint); } #feedback.bad { color:var(--rose); }
  .chain { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; }
  .chip { background:rgba(255,255,255,.08); border:1px solid var(--line); border-radius:99px; padding:6px 11px; }
  .chip b { color:var(--gold); }
  details { margin-top:16px; color:var(--muted); }
  summary { cursor:pointer; color:var(--ink); font-weight:800; }
  .end { display:none; margin-top:16px; border:1px solid var(--gold); border-radius:16px; padding:16px; background:rgba(242,193,78,.08); }
  @media (max-width:640px) { .stats{grid-template-columns:repeat(2,1fr)} form{flex-direction:column} .lock{width:84px;height:84px;font-size:2.7rem} }
</style>
</head>
<body>
<main>
  <header>
    <h1>Lock <span class="amp">&amp;</span> Letter</h1>
    <p class="tag">Echo Vault — every word you play locks the next word's first letter.</p>
  </header>
  <section class="card" aria-label="Game">
    <div class="stats">
      <div class="stat"><b id="time">90</b><span>seconds</span></div>
      <div class="stat"><b id="score">0</b><span>score</span></div>
      <div class="stat"><b id="combo">x1</b><span>combo</span></div>
      <div class="stat"><b id="count">0</b><span>words</span></div>
    </div>
    <div class="lockrow">
      <div>
        <div class="lock" id="lock" aria-label="Locked starting letter">?</div>
        <p>Start with this letter</p>
      </div>
      <div class="vault" id="vault">Vault rounds appear every fourth word.<br>Then your word must also contain the golden key letter.</div>
    </div>
    <div class="bar" aria-hidden="true"><i id="bar"></i></div>
    <form id="form">
      <input id="word" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type a word…" aria-label="Your word" disabled>
      <button id="submit" type="submit" disabled>Unlock</button>
    </form>
    <div class="actions">
      <button id="start" type="button">Start 90 seconds</button>
      <button id="hint" class="secondary" type="button" disabled>Hint (-15)</button>
      <button id="skip" class="secondary" type="button" disabled>Pick the lock (-5s)</button>
    </div>
    <p id="feedback" aria-live="polite">Press start. Longer words and rare letters score more; answer within 6 seconds to grow your combo.</p>
    <div class="chain" id="chain" aria-label="Your word chain"></div>
    <div class="end" id="end"></div>
    <details>
      <summary>Rules</summary>
      <p>Play a real dictionary word of at least three letters. It must start with the locked letter and cannot repeat. Its final letter becomes the new lock. Every fourth word is a Vault word: it must also contain the golden key letter. A hint costs 15 points. Picking the lock changes the starting letter and costs 5 seconds. If a lock lands on a letter with almost no words, the vault springs open to a friendlier letter.</p>
    </details>
  </section>
</main>
<script>
"use strict";
var WORDS = ${JSON.stringify(WORDS)};
var WORD_SET = new Set(WORDS);
var COMMON_LOCKS = "etaoinsrlducmpbfghwyvk".split("");
var RARE = { j:8, k:5, q:12, v:6, x:14, y:4, z:12 };
var state = null;
var timer = null;
var sessionBest = 0;
function el(id) { return document.getElementById(id); }
function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
function candidates(lock, key, used) {
  return WORDS.filter(function (w) {
    return w[0] === lock && !used.has(w) && (!key || w.indexOf(key) !== -1);
  });
}
function friendlyLock(letter) {
  if (WORDS.filter(function (w) { return w[0] === letter; }).length >= 8) return letter;
  return pick(COMMON_LOCKS.slice(0, 12));
}
function chooseKey(lock, used) {
  var keys = "aeiounrstlmpcd".split("").filter(function (k) { return candidates(lock, k, used).length >= 3; });
  return keys.length ? pick(keys) : null;
}
function render() {
  el("time").textContent = Math.max(0, Math.ceil(state.left));
  el("score").textContent = state.score;
  el("combo").textContent = "x" + state.combo;
  el("count").textContent = state.chain.length;
  el("lock").textContent = state.lock.toUpperCase();
  el("bar").style.width = Math.max(0, state.left / 90 * 100) + "%";
  var cycle = state.chain.length % 4;
  var dots = "●".repeat(cycle) + "○".repeat(4 - cycle);
  el("vault").innerHTML = state.key
    ? "VAULT WORD " + dots + "<br>Also contain <strong>" + state.key.toUpperCase() + "</strong>"
    : "Vault cycle " + dots + "<br>Every fourth word must also contain a golden key letter.";
  el("chain").innerHTML = state.chain.map(function (w) {
    return '<span class="chip"><b>' + w[0] + "</b>" + w.slice(1, -1) + "<b>" + w[w.length - 1] + "</b></span>";
  }).join("");
}
function say(message, kind) {
  var f = el("feedback");
  f.textContent = message;
  f.className = kind || "";
}
function setPlaying(on) {
  el("word").disabled = !on;
  el("submit").disabled = !on;
  el("hint").disabled = !on;
  el("skip").disabled = !on;
  el("start").disabled = on;
}
function finish() {
  clearInterval(timer);
  setPlaying(false);
  el("start").textContent = "Play again";
  var best = state.chain.slice().sort(function (a, b) { return b.length - a.length; })[0] || "—";
  sessionBest = Math.max(sessionBest, state.score);
  var end = el("end");
  end.style.display = "block";
  end.innerHTML = "<h2>Vault sealed</h2><p>Score <strong>" + state.score + "</strong> · session best <strong>" + sessionBest + "</strong> · " +
    state.chain.length + " words · longest word <strong>" + best + "</strong>.</p><p>" +
    (state.chain.length >= 18 ? "A master locksmith run." : state.chain.length >= 12 ? "A strong chain. Chase the combo next time." : "Warm up those fingers and run it back.") + "</p>";
  say("Time. Your chain is sealed above.", "good");
}
function start() {
  state = { left: 90, score: 0, combo: 1, chain: [], used: new Set(), lock: pick(COMMON_LOCKS.slice(0, 14)), key: null, lastAt: Date.now() };
  el("end").style.display = "none";
  el("word").value = "";
  setPlaying(true);
  render();
  say("Go. Start with " + state.lock.toUpperCase() + ".", "good");
  el("word").focus();
  clearInterval(timer);
  timer = setInterval(function () {
    state.left -= 0.1;
    if (state.left <= 0) { state.left = 0; render(); finish(); return; }
    render();
  }, 100);
}
function reject(message) {
  state.combo = 1;
  say(message, "bad");
  render();
  el("word").select();
}
function submit(event) {
  event.preventDefault();
  if (!state || state.left <= 0) return;
  var word = el("word").value.trim().toLowerCase();
  if (!/^[a-z]{3,}$/.test(word)) return reject("Use at least three letters, letters only.");
  if (word[0] !== state.lock) return reject("Locked: this word must start with " + state.lock.toUpperCase() + ".");
  if (state.used.has(word)) return reject("Already in your chain. Find a fresh echo.");
  if (!WORD_SET.has(word)) return reject("That is not in this vault's dictionary.");
  if (state.key && word.indexOf(state.key) === -1) return reject("Vault word: it must also contain " + state.key.toUpperCase() + ".");
  var now = Date.now();
  state.combo = now - state.lastAt <= 6000 ? Math.min(8, state.combo + 1) : 1;
  state.lastAt = now;
  var rare = word.split("").reduce(function (sum, ch) { return sum + (RARE[ch] || 0); }, 0);
  var gained = (word.length * word.length + rare + (state.key ? 35 : 0)) * state.combo;
  state.score += gained;
  state.chain.push(word);
  state.used.add(word);
  var rawLock = word[word.length - 1];
  state.lock = friendlyLock(rawLock);
  var sprung = state.lock !== rawLock;
  state.key = state.chain.length % 4 === 3 ? chooseKey(state.lock, state.used) : null;
  el("word").value = "";
  render();
  say("+" + gained + " for " + word + "." + (sprung ? " The " + rawLock.toUpperCase() + " lock sprang open to " + state.lock.toUpperCase() + "." : "") + (state.key ? " Vault next: include " + state.key.toUpperCase() + "." : ""), "good");
  el("word").focus();
}
el("form").addEventListener("submit", submit);
el("start").addEventListener("click", start);
el("hint").addEventListener("click", function () {
  if (!state) return;
  var options = candidates(state.lock, state.key, state.used);
  if (!options.length) return reject("No hint fits this lock. Pick the lock instead.");
  state.score = Math.max(0, state.score - 15);
  say("Hint: try “" + pick(options) + "”. (-15)", "");
  render();
  el("word").focus();
});
el("skip").addEventListener("click", function () {
  if (!state) return;
  state.left = Math.max(0, state.left - 5);
  state.combo = 1;
  state.lock = pick(COMMON_LOCKS.filter(function (l) { return l !== state.lock; }).slice(0, 16));
  state.key = state.chain.length % 4 === 3 ? chooseKey(state.lock, state.used) : null;
  render();
  say("You picked the lock. New start: " + state.lock.toUpperCase() + " (-5s).", "bad");
  el("word").focus();
});
</script>
</body>
</html>
`;

const args = process.argv.slice(2);
if (args.includes("--html")) {
  process.stdout.write(PAGE);
} else {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
  const outputPath = join(outputDir, "index.html");
  writeFileSync(outputPath, PAGE, { mode: 0o644 });
  chmodSync(outputPath, 0o644);
  console.log(selfCheck().join("\n"));
}
