/* =====================================================================
   RECCE'S: the pages
   There is one HTML file. The part of the address after # (like
   #/guide/pancakes) decides what to show. That's called "routing".
   ===================================================================== */
const page = document.getElementById("page");
const COST_WORDS = ["Free", "Low cost", "Some money"];
const LEVEL_WORDS = ["", "Easy", "Medium", "Takes practice"];
const WHERE_WORDS = { in: "Inside", out: "Outside", both: "Anywhere" };

/* ---------- Small helpers ---------- */

// Makes one piece of page: el("p", { className: "hint" }, "Hello").
// Text always goes in as plain text, so nobody's words can turn into code.
function el(tag, settings = {}, ...children) {
  const element = Object.assign(document.createElement(tag), settings);
  element.append(...children.filter(child => child !== null && child !== undefined));
  return element;
}

// Saving in the browser. If saving is blocked, the app still works; it just forgets.
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

let punches = load("reccesPunches", {});     // { "pancakes": [0, 2] } = steps 1 and 3 are done
let ownGuides = load("reccesOwnGuides", []);

const allGuides = () => [...GUIDES, ...ownGuides];
const findGuide = id => allGuides().find(guide => guide.id === id);
const subjectName = id => SUBJECTS.find(subject => subject.id === id)?.name || "Other";
const punchesFor = id => punches[id] || [];
const isFinished = guide => punchesFor(guide.id).length >= guide.steps.length;

function timeWords(minutes) {
  if (!minutes) return "Your pace";
  if (minutes < 60) return minutes + " min";
  const hours = minutes / 60;
  return (Number.isInteger(hours) ? hours : hours.toFixed(1)) + (hours === 1 ? " hour" : " hours");
}

const subjectColor = id => SUBJECTS.find(subject => subject.id === id)?.color || "#ffd21f";
const artFor = guide => ART[guide.id] || (guide.own ? "📝" : SUBJECTS.find(subject => subject.id === guide.subject)?.art) || "⭐";

// A picture. Screen readers skip it, because the words next to it say the same thing.
const picture = art => el("span", { className: "art", ariaHidden: "true", textContent: art });

// The coloured band across the top of a page
function banner(color, art, ...words) {
  return el("div", { className: "banner", style: "--tile: " + color },
    el("div", { className: "wrap" }, el("div", { className: "words" }, ...words), art ? picture(art) : null));
}

// Banners go right across the screen; everything else sits in the middle
function show(title, ...parts) {
  document.title = title ? title + " · Recce's" : "Recce's";
  const real = parts.filter(Boolean);
  const isBanner = part => part.classList.contains("banner");
  page.replaceChildren(...real.filter(isBanner), el("div", { className: "wrap" }, ...real.filter(part => !isBanner(part))));
}

// A row of picture cards. Each card is { link, art, color, title, small, part } and part is how much is done, 0 to 1.
function cardGrid(cards) {
  return el("ul", { className: "covers" }, ...cards.map(card => el("li", { style: "--tile: " + card.color },
    el("a", { href: card.link }, picture(card.art), el("b", { textContent: card.title }), el("small", { textContent: card.small }),
      card.part ? el("span", { className: "meter" }, el("i", { style: `width: ${card.part * 100}%` })) : null))));
}

function guideList(guides) {
  return cardGrid(guides.map(guide => {
    const done = punchesFor(guide.id).length;
    const small = isFinished(guide) ? "Finished" : done ? `${done} of ${guide.steps.length} steps done`
      : guide.own ? "Written by you" : timeWords(guide.minutes) + ", " + LEVEL_WORDS[guide.level].toLowerCase();
    return { link: "#/guide/" + guide.id, art: artFor(guide), color: subjectColor(guide.subject), title: guide.title, small, part: done / guide.steps.length };
  }));
}

/* ---------- Search ---------- */
const SKIP_WORDS = ["how", "to", "do", "a", "an", "the", "i", "my", "learn", "want", "can", "you", "and", "of", "for", "with", "in",
  "play", "best", "good", "fun", "what", "which", "is", "are", "some", "like", "similar", "me", "find"];

// "Baking" and "bakes" should both find "bake", so we trim common endings
const trimWord = word => word.length > 4 ? word.replace(/(ing|es|s|e)$/, "").replace(/([bdgmnprt])\1$/, "$1") : word;   // knitting -> knitt -> knit
// Tidy the text first: "Pokémon" = "pokemon", "D&D" = "dnd", "3-D" = "3d"
const tidyText = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replace(/\bd\s*(&|\+|and|n|'n'?|’n’?)\s*d\b/g, "dnd").replace(/\b3[\s-]*d\b/g, "3d");
const toWords = text => tidyText(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

function searchGuides(text) {
  const typed = toWords(text);
  const wanted = typed.filter(word => !SKIP_WORDS.includes(word)).map(trimWord);
  if (!wanted.length) return [];
  const scored = allGuides().map(guide => {
    const titleWords = toWords(guide.title + " " + subjectName(guide.subject));
    const extraWords = toWords(KEYWORDS[guide.id] || "");
    const otherWords = toWords(guide.needs.join(" ") + " " + guide.steps.map(step => step[0]).join(" "));
    let score = 0;
    for (const word of wanted) {
      if (titleWords.some(other => other.startsWith(word))) score += 3;
      else if (extraWords.some(other => other.startsWith(word))) score += 2;
      else if (otherWords.some(other => other.startsWith(word))) score += 1;
      else return { guide, score: 0 };      // every word has to be found somewhere
    }
    return { guide, score };
  });
  return scored.filter(item => item.score).sort((a, b) => b.score - a.score).map(item => item.guide);
}

// The three games that share the most keywords with this one
function similarGames(guide) {
  const mine = toWords(KEYWORDS[guide.id] || "");
  const shared = other => toWords(KEYWORDS[other.id] || "").filter(word => mine.includes(word)).length;
  return GUIDES.filter(other => other.subject === "games" && other !== guide && shared(other))
    .sort((a, b) => shared(b) - shared(a)).slice(0, 3);
}

// Which of our recommended apps fit this search? Short words must match exactly,
// so typing the "dr" of "draw" doesn't bring up dragons.
function friendsForSearch(text) {
  const typed = toWords(text).map(trimWord);
  return FRIENDS.filter(friend => friend.words.some(word =>
    typed.some(part => part === word || (part.length >= 4 && word.startsWith(part)))));
}
function friendCard(friend) {
  return el("section", { className: "friend", style: "--tile: " + friend.color }, picture(friend.art), el("div", {},
    el("h2", { textContent: "Try " + friend.name }), el("p", { textContent: friend.text }),
    el("a", { className: "button", href: friend.link, target: "_blank", rel: "noopener", textContent: "Open " + friend.name }),
    el("p", { className: "hint", textContent: "Made by the same person as Recce's." })));
}

function nothingFound(text) {
  const query = encodeURIComponent("how to " + text.replace(/^\s*how to\s+/i, ""));
  const outside = (name, address) => el("a", { href: address, target: "_blank", rel: "noopener noreferrer", textContent: name });
  return el("div", {},
    el("h2", { textContent: "No guide for that yet" }),
    el("p", { textContent: `There's no guide here for “${text}”. You can look on another site, or work it out and write the guide yourself.` }),
    el("p", {}, "Search ", outside("YouTube", "https://www.youtube.com/results?search_query=" + query), ", ",
      outside("wikiHow", "https://www.wikihow.com/wikiHowTo?search=" + query), " or ",
      outside("Wikipedia", "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(text)), "."),
    el("a", { className: "button", href: "#/write/" + encodeURIComponent(text), textContent: "Write this guide" }));
}

/* ---------- First page ---------- */
let lastSearch = "";       // remembered so the Back button returns to your results

// One guide from each subject. The date picks them, so they change every day.
function todaysGuides() {
  const day = Math.floor(Date.now() / 86400000);
  return SUBJECTS.map((subject, index) => {
    const guides = GUIDES.filter(guide => guide.subject === subject.id);
    return guides[(day + index * 3) % guides.length];
  }).filter((guide, index) => (index + day) % 9 < 5);
}

function showHome() {
  const box = el("input", { type: "search", value: lastSearch, placeholder: "Try pancakes, guitar or chess", ariaLabel: "What do you want to do?", autocomplete: "off" });
  const surprise = el("button", { type: "button", textContent: "Surprise me" });
  surprise.addEventListener("click", () => {
    const choices = GUIDES.filter(guide => !isFinished(guide));
    const list = choices.length ? choices : GUIDES;
    location.hash = "#/guide/" + list[Math.floor(Math.random() * list.length)].id;
  });
  const top = banner("#ffd21f", null, el("h1", { textContent: "What do you want to do?" }), el("div", { className: "search" }, box, surprise));
  top.classList.add("home");
  top.firstChild.append(el("div", { className: "art", ariaHidden: "true" }, ...["🥞", "🎸", "🚲", "🐉", "🎨", "🔥"].map(art => el("span", { textContent: art }))));
  const below = el("div");
  show("", top, below);

  function fill() {
    lastSearch = box.value;
    const text = box.value.trim();
    if (text) {
      const found = searchGuides(text);
      const alike = found.length === 1 && found[0].subject === "games" ? similarGames(found[0]) : [];
      below.replaceChildren(...friendsForSearch(text).map(friendCard),
        found.length ? el("div", {}, el("h2", { textContent: found.length === 1 ? "1 guide" : found.length + " guides" }), guideList(found)) : nothingFound(text),
        ...(alike.length ? [el("h2", { textContent: "Similar games" }), guideList(alike)] : []));
      return;
    }
    const subjects = el("nav", { className: "subjects", ariaLabel: "Subjects" }, ...SUBJECTS.map(subject => {
      const count = allGuides().filter(guide => guide.subject === subject.id).length;
      return el("a", { href: "#/subject/" + subject.id, style: "--tile: " + subject.color }, picture(subject.art), el("b", { textContent: subject.name }), el("span", { textContent: count + " guides" }));
    }));
    const started = allGuides().filter(guide => punchesFor(guide.id).length && !isFinished(guide));
    below.replaceChildren(...(started.length ? [el("h2", { textContent: "Carry on" }), guideList(started)] : []), subjects,
      el("h2", { textContent: "Try one today" }), guideList(todaysGuides()),
      el("h2", { textContent: "Help me choose" }), chooserList());
  }
  box.addEventListener("input", fill);
  fill();
}

/* ---------- One subject ---------- */
function showSubject(id) {
  const subject = SUBJECTS.find(item => item.id === id);
  if (!subject) return showMissing();
  const guides = allGuides().filter(guide => guide.subject === id);
  show(subject.name, banner(subject.color, subject.art, el("h1", { textContent: subject.name }), el("p", { textContent: guides.length + " guides" })),
    el("h2", { textContent: "Pick one" }), guideList(guides), id === "games" ? gamesNote() : null);
}

const gamesNote = () => el("p", { className: "hint", style: "margin-top: 24px", textContent: "Game names belong to their owners, who didn't make or approve Recce's. Rules can change between versions, so check your own box." });

/* ---------- One guide ---------- */
function showGuide(id) {
  const guide = findGuide(id);
  if (!guide) return showMissing();
  const color = subjectColor(guide.subject);

  const ending = el("p", { ariaLive: "polite" });
  const bar = el("i");
  const updateEnding = () => {
    const done = punchesFor(id).length, total = guide.steps.length;
    ending.className = done >= total ? "ending done" : "ending";
    ending.textContent = done >= total ? "🎉 You did it!" : done ? `${done} of ${total} steps done` : "";
    bar.style.width = done / total * 100 + "%";
  };

  const steps = guide.steps.map(([title, text], index) => {
    const number = el("span", { className: "number" });
    const tick = el("input", { type: "checkbox", checked: punchesFor(id).includes(index), ariaLabel: `Step ${index + 1} done: ${title}` });
    const showNumber = () => { number.textContent = tick.checked ? "✓" : index + 1; };
    tick.addEventListener("change", () => {
      const others = punchesFor(id).filter(step => step !== index);
      punches[id] = tick.checked ? [...others, index] : others;
      if (!punches[id].length) delete punches[id];
      save("reccesPunches", punches);
      showNumber();
      updateEnding();
    });
    showNumber();
    return el("li", {}, el("label", {}, tick, number, el("div", {}, el("h3", { textContent: title }), text ? el("p", { textContent: text }) : null)));
  });
  updateEnding();

  const facts = guide.own ? ["Written by you"] : [timeWords(guide.minutes), COST_WORDS[guide.cost], LEVEL_WORDS[guide.level], WHERE_WORDS[guide.where]];
  const side = el("aside", { className: "side" },
    guide.needs.length ? el("div", {}, el("h2", { textContent: "You need" }), el("ul", {}, ...guide.needs.map(need => el("li", { textContent: need })))) : null,
    guide.slip ? el("div", { className: "slip" }, el("h2", { textContent: "Easy mistake" }), el("p", { textContent: guide.slip })) : null);

  const nextGuide = guide.next && findGuide(guide.next);
  const after = el("div", {});
  after.append(...FRIENDS.filter(friend => friend.guides.includes(id)).map(friendCard));
  const alike = guide.subject === "games" && !guide.own ? similarGames(guide) : [];
  if (alike.length) after.append(el("h2", { textContent: "Similar games" }), guideList(alike), gamesNote());
  else if (nextGuide) after.append(el("h2", { textContent: "Try next" }), guideList([nextGuide]));
  if (guide.own) {
    const remove = el("button", { className: "plain", type: "button", textContent: "Delete this guide" });
    remove.addEventListener("click", () => {
      if (!confirm(`Delete “${guide.title}”? This can't be undone.`)) return;
      ownGuides = ownGuides.filter(item => item.id !== id);
      delete punches[id];
      save("reccesOwnGuides", ownGuides);
      save("reccesPunches", punches);
      location.hash = "#/card";
    });
    after.append(el("div", { className: "row" }, remove));
  }

  show(guide.title,
    banner(color, artFor(guide), el("a", { className: "crumb", href: "#/subject/" + guide.subject, textContent: subjectName(guide.subject) }),
      el("h1", { textContent: guide.title }), el("ul", { className: "chips" }, ...facts.map(fact => el("li", { textContent: fact })))),
    el("div", { className: "guide", style: "--tile: " + color },
      el("div", {}, el("span", { className: "meter", style: "margin: 0 0 14px" }, bar), el("p", { className: "hint", textContent: "Tap a step when you've done it." }), el("ol", { className: "steps", style: "margin-top: 0" }, ...steps), el("div", { style: "margin-top: 16px" }, ending)), side),
    after);
}

/* ---------- Help me choose ---------- */

// The first chooser recommends from the guides themselves
const DO_CHOOSER = { id: "do", art: "🎯", color: "#ffd21f", title: "What can I do right now?",
  questions: [
    { ask: "How much time have you got?", answers: [["short", "20 minutes"], ["medium", "Up to an hour"], ["long", "Half a day"]] },
    { ask: "Where?", answers: [["in", "Inside"], ["out", "Outside"]] },
    { ask: "With someone?", answers: [["solo", "Just me"], ["together", "With others"]] },
    { ask: "What do you feel like?", answers: [["create", "Making something"], ["active", "Moving about"], ["learn", "Learning something useful"], ["play", "Playing a game"]] }
  ] };

function guideAsOption(guide) {
  const tags = [];
  if (guide.minutes <= 20) tags.push("short");
  if (guide.minutes <= 60) tags.push("medium");
  if (guide.minutes >= 45) tags.push("long");
  tags.push(...(guide.where === "both" ? ["in", "out"] : [guide.where]));
  tags.push(...(guide.who === "both" ? ["solo", "together"] : [guide.who]));
  const moods = { cook: ["create"], make: ["create"], art: ["create"], music: ["create", "learn"], move: ["active"], outside: ["active", "learn"], tech: ["learn"], life: ["learn"], games: ["play"] };
  tags.push(...moods[guide.subject]);
  return { name: guide.title, tags, guide: guide.id, why: guide.steps.length + " steps. " + timeWords(guide.minutes) + " for a first go." };
}
const doOptions = () => GUIDES.filter(guide => !isFinished(guide)).map(guideAsOption);

const allChoosers = () => [DO_CHOOSER, ...CHOOSERS];

function chooserList() {
  return cardGrid(allChoosers().map(chooser => ({ link: "#/choose/" + chooser.id, art: chooser.art, color: chooser.color, title: chooser.title, small: chooser.questions.length + " questions" })));
}

function showChoosers() {
  show("Help me choose", banner("#ffd21f", "🤔", el("h1", { textContent: "Help me choose" }), el("p", { textContent: "Answer a few questions and get three recommendations, with the reasons." })),
    el("h2", { textContent: "What are you choosing?" }), chooserList());
}

function showChooser(id) {
  const chooser = allChoosers().find(item => item.id === id);
  if (!chooser) return showMissing();
  const chosen = {};          // question number -> tag
  let shift = 0;              // "Show me others" moves down the list
  const results = el("div", { className: "results", ariaLive: "polite" });

  const questions = chooser.questions.map((question, number) => el("fieldset", {},
    el("legend", { textContent: question.ask }),
    el("div", { className: "answers" }, ...question.answers.map(([tag, words]) => {
      const choice = el("input", { type: "radio", name: "question" + number });
      choice.addEventListener("change", () => { chosen[number] = tag; shift = 0; recommend(); });
      return el("label", {}, choice, el("span", { textContent: words }));
    }))));

  function recommend() {
    const left = chooser.questions.length - Object.keys(chosen).length;
    if (left) { results.replaceChildren(el("p", { className: "hint", textContent: left === 1 ? "1 question left" : left + " questions left" })); return; }

    // Count how many answers each option matches; most matches first
    const options = chooser.options || doOptions();
    const ranked = options.map(option => {
      const fits = [], misses = [];
      chooser.questions.forEach((question, number) => {
        const words = question.answers.find(([tag]) => tag === chosen[number])[1];
        (option.tags.includes(chosen[number]) ? fits : misses).push(words.toLowerCase());
      });
      return { option, fits, misses };
    }).sort((a, b) => b.fits.length - a.fits.length);

    if (shift >= ranked.length) shift = 0;
    const cards = ranked.slice(shift, shift + 3).map(({ option, fits, misses }, place) => el("section", { className: place || shift ? "result" : "result best" },
      picture(ART[option.guide] || chooser.art),
      el("div", {}, el("h3", { textContent: option.name }), el("p", { textContent: option.why }),
        el("p", { className: "match", textContent: (fits.length ? "Fits: " + fits.join("; ") + "." : "") + (misses.length ? " Doesn't fit: " + misses.join("; ") + "." : "") }),
        option.guide ? el("a", { href: "#/guide/" + option.guide, textContent: chooser.options ? "Guide: " + findGuide(option.guide).title : "Open the guide" }) : null)));
    const more = el("button", { className: "plain", type: "button", textContent: "Show me others" });
    more.addEventListener("click", () => { shift += 3; recommend(); });
    results.replaceChildren(el("h2", { textContent: shift ? "Other ideas" : "Recommended for you" }), ...cards, ranked.length > 3 ? more : "");
  }
  show(chooser.title, banner(chooser.color, chooser.art, el("h1", { textContent: chooser.title })),
    el("div", { style: "--tile: " + chooser.color }, ...questions, results));
  recommend();
}

/* ---------- My guides ---------- */
function showCard() {
  const started = allGuides().filter(guide => punchesFor(guide.id).length && !isFinished(guide));
  const finished = allGuides().filter(isFinished);
  const section = (title, guides) => guides.length ? [el("h2", { textContent: title }), guideList(guides)] : [];
  const empty = !started.length && !finished.length && !ownGuides.length;
  show("My guides", banner("#ffd21f", "🏅", el("h1", { textContent: "My guides" }), el("p", { textContent: finished.length === 1 ? "1 finished" : finished.length + " finished" })),
    empty ? el("h2", { textContent: "Nothing here yet" }) : null,
    empty ? el("p", { textContent: "Open a guide and tap its first step, and it will show up here." }) : null,
    empty ? el("a", { className: "button", href: "#/choose/do", textContent: "Find something to do" }) : null,
    ...section("In progress", started), ...section("Finished", finished), ...section("Written by me", ownGuides),
    empty ? null : el("p", { className: "hint", style: "margin-top: 24px", textContent: "This is saved in this browser only." }));
}

/* ---------- Write a guide ---------- */
function showWrite(title = "") {
  const name = el("input", { type: "text", id: "w-title", value: title, required: true, maxLength: 80 });
  const subject = el("select", { id: "w-subject" }, ...SUBJECTS.map(item => el("option", { value: item.id, textContent: item.name })));
  const needs = el("textarea", { id: "w-needs", rows: 3 });
  const steps = el("textarea", { id: "w-steps", rows: 7, required: true });
  const problem = el("p", { role: "alert" });
  const field = (words, input) => [el("label", { htmlFor: input.id, textContent: words }), input];
  const form = el("form", { className: "form" }, ...field("What does it teach?", name), ...field("Subject", subject),
    ...field("What you need, one per line", needs), ...field("Steps, one per line", steps),
    el("div", { className: "row" }, el("button", { type: "submit", textContent: "Save guide" })), problem);
  form.addEventListener("submit", event => {
    event.preventDefault();      // stop the browser from reloading the page
    const lines = input => input.value.split("\n").map(line => line.trim()).filter(Boolean);
    if (!name.value.trim() || !lines(steps).length) { problem.textContent = "Add a title and at least one step."; return; }
    const guide = { id: "my-" + Date.now(), own: true, subject: subject.value, title: name.value.trim(), needs: lines(needs), steps: lines(steps).map(line => [line, ""]) };
    if (!save("reccesOwnGuides", [...ownGuides, guide])) { problem.textContent = "This browser wouldn't save it. Turn off private browsing and try again."; return; }
    ownGuides.push(guide);
    location.hash = "#/guide/" + guide.id;
  });
  show("Write a guide", banner("#ffd21f", "✏️", el("h1", { textContent: "Write a guide" }), el("p", { textContent: "It's saved in this browser, and shows up in search and in My guides." })), form);
}

function showMissing() {
  show("Page not found", banner("#ffd21f", "🙈", el("h1", { textContent: "That page isn't here" }), el("p", { textContent: "It may have been deleted." })),
    el("div", { className: "row" }, el("a", { className: "button", href: "#/", textContent: "Go to the first page" })));
}

/* ---------- Routing: look at the address, show the right page ---------- */
function route(event) {
  const [name = "", rawDetail] = location.hash.replace(/^#\/?/, "").split("/");
  let detail = rawDetail;
  try { detail = rawDetail && decodeURIComponent(rawDetail); } catch { /* keep it as typed */ }
  const pages = { "": showHome, subject: showSubject, guide: showGuide, choose: detail ? showChooser : showChoosers, card: showCard, write: showWrite };
  (Object.hasOwn(pages, name) ? pages[name] : showMissing)(detail);

  for (const link of document.querySelectorAll(".bar nav a")) {
    if (link.getAttribute("href") === "#/" + name) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  }
  if (event) { window.scrollTo(0, 0); page.focus({ preventScroll: true }); }
}
window.addEventListener("hashchange", route);

route();
