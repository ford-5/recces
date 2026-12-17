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

function show(title, ...parts) {
  document.title = title ? title + " · Recce's" : "Recce's";
  page.replaceChildren(...parts.filter(Boolean));
}

function guideList(guides) {
  return el("ul", { className: "sheet" }, ...guides.map(guide => {
    const done = punchesFor(guide.id).length;
    const last = isFinished(guide) ? "Finished" : done ? `${done} of ${guide.steps.length} done` : LEVEL_WORDS[guide.level] || "Your guide";
    return el("li", {}, el("a", { href: "#/guide/" + guide.id },
      el("b", { textContent: guide.title }),
      el("span", { textContent: timeWords(guide.minutes) }),
      el("span", { textContent: COST_WORDS[guide.cost] ?? "" }),
      el("span", { textContent: last })));
  }));
}

/* ---------- Search ---------- */
const SKIP_WORDS = ["how", "to", "do", "a", "an", "the", "i", "my", "learn", "want", "can", "you", "and", "of", "for", "with", "in"];

// "Baking" and "bakes" should both find "bake", so we trim common endings
const trimWord = word => word.length > 4 ? word.replace(/(ing|es|s|e)$/, "").replace(/([bdgmnprt])\1$/, "$1") : word;   // knitting -> knitt -> knit
const toWords = text => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

function searchGuides(text) {
  const typed = toWords(text);
  const wanted = typed.filter(word => !SKIP_WORDS.includes(word)).map(trimWord);
  if (!wanted.length) return [];
  const scored = allGuides().map(guide => {
    const titleWords = toWords(guide.title + " " + subjectName(guide.subject));
    const otherWords = toWords(guide.needs.join(" ") + " " + guide.steps.map(step => step[0]).join(" "));
    let score = 0;
    for (const word of wanted) {
      if (titleWords.some(other => other.startsWith(word))) score += 3;
      else if (otherWords.some(other => other.startsWith(word))) score += 1;
      else return { guide, score: 0 };      // every word has to be found somewhere
    }
    return { guide, score };
  });
  return scored.filter(item => item.score).sort((a, b) => b.score - a.score).map(item => item.guide);
}

function nothingFound(text) {
  const query = encodeURIComponent("how to " + text.replace(/^\s*how to\s+/i, ""));
  const outside = (name, address) => el("a", { href: address, target: "_blank", rel: "noopener noreferrer", textContent: name });
  return el("div", {},
    el("h2", { textContent: "Not mapped yet" }),
    el("p", { textContent: `There's no guide here for “${text}”. You can look on another site, or work it out and write the guide yourself.` }),
    el("p", {}, "Search ", outside("YouTube", "https://www.youtube.com/results?search_query=" + query), ", ",
      outside("wikiHow", "https://www.wikihow.com/wikiHowTo?search=" + query), " or ",
      outside("Wikipedia", "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(text)), "."),
    el("a", { className: "button", href: "#/write/" + encodeURIComponent(text), textContent: "Write this guide" }));
}

/* ---------- First page ---------- */
let lastSearch = "";       // remembered so the Back button returns to your results

function showHome() {
  const box = el("input", { type: "search", value: lastSearch, placeholder: "Try bread, guitar or puncture", ariaLabel: "What do you want to do?", autocomplete: "off" });
  const below = el("div");
  show("", el("h1", { textContent: "What do you want to do?" }), box, below);

  function fill() {
    lastSearch = box.value;
    const text = box.value.trim();
    if (text) {
      const found = searchGuides(text);
      below.replaceChildren(found.length ? el("div", {}, el("h2", { textContent: found.length === 1 ? "1 guide" : found.length + " guides" }), guideList(found)) : nothingFound(text));
      return;
    }
    const map = el("div", { className: "map" });
    const started = allGuides().filter(guide => punchesFor(guide.id).length && !isFinished(guide));
    below.replaceChildren(map, ...(started.length ? [el("h2", { textContent: "Carry on" }), guideList(started)] : []),
      el("h2", { textContent: "Help me choose" }), chooserList());
    drawMap(map);
  }
  box.addEventListener("input", fill);
  fill();
}

/* ---------- One subject ---------- */
function showSubject(id) {
  const subject = SUBJECTS.find(item => item.id === id);
  if (!subject) return showMissing();
  show(subject.name, el("h1", { textContent: subject.name }), guideList(allGuides().filter(guide => guide.subject === id)));
}

/* ---------- One guide ---------- */
const START_SHAPE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6L43 39H5Z"/></svg>';
const FINISH_SHAPE = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle cx="24" cy="24" r="14"/></svg>';

function showGuide(id) {
  const guide = findGuide(id);
  if (!guide) return showMissing();

  const ending = el("div", { className: "end", ariaLive: "polite" });
  const updateEnding = () => {
    const left = guide.steps.length - punchesFor(id).length;
    ending.textContent = left <= 0 ? "Finished. It's on your card." : left === 1 ? "1 checkpoint to go" : left + " checkpoints to go";
  };

  const steps = guide.steps.map(([title, text], index) => {
    const tick = el("input", { type: "checkbox", checked: punchesFor(id).includes(index), ariaLabel: `Step ${index + 1} done: ${title}` });
    tick.addEventListener("change", () => {
      const others = punchesFor(id).filter(step => step !== index);
      punches[id] = tick.checked ? [...others, index] : others;
      if (!punches[id].length) delete punches[id];
      save("reccesPunches", punches);
      updateEnding();
    });
    return el("li", {}, el("label", {}, tick, el("span", { className: "ring", textContent: index + 1 }),
      el("div", {}, el("h3", { textContent: title }), text ? el("p", { textContent: text }) : null)));
  });
  updateEnding();

  const fact = (name, value) => el("div", {}, el("dt", { textContent: name }), el("dd", { textContent: value }));
  const facts = guide.own ? null : el("dl", { className: "facts" }, fact("First go", timeWords(guide.minutes)), fact("Cost", COST_WORDS[guide.cost]),
    fact("Level", LEVEL_WORDS[guide.level]), fact("Where", WHERE_WORDS[guide.where]));

  const side = el("aside", { className: "side" },
    ...(guide.needs.length ? [el("h2", { textContent: "You need" }), el("ul", {}, ...guide.needs.map(need => el("li", { textContent: need })))] : []),
    guide.slip ? el("div", { className: "slip" }, el("h2", { textContent: "Easy mistake" }), el("p", { textContent: guide.slip })) : null);

  const nextGuide = guide.next && findGuide(guide.next);
  const after = el("div", {});
  if (nextGuide) after.append(el("h2", { textContent: "Try next" }), guideList([nextGuide]));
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

  const course = el("ol", { className: "course" },
    el("li", {}, el("span", { innerHTML: START_SHAPE }), el("div", { className: "end", textContent: "Press a circle when you've done that step" })),
    ...steps,
    el("li", {}, el("span", { innerHTML: FINISH_SHAPE }), ending));

  show(guide.title, el("p", {}, el("a", { href: "#/subject/" + guide.subject, textContent: subjectName(guide.subject) })),
    el("h1", { textContent: guide.title }), facts, el("div", { className: "guide" }, course, side), after);
}

/* ---------- Help me choose ---------- */

// The first chooser recommends from the guides themselves
const DO_CHOOSER = { id: "do", title: "What can I do right now?",
  questions: [
    { ask: "How much time have you got?", answers: [["short", "20 minutes"], ["medium", "Up to an hour"], ["long", "Half a day"]] },
    { ask: "Where?", answers: [["in", "Inside"], ["out", "Outside"]] },
    { ask: "With someone?", answers: [["solo", "Just me"], ["together", "With others"]] },
    { ask: "What do you feel like?", answers: [["create", "Making something"], ["active", "Moving about"], ["learn", "Learning something useful"]] }
  ] };

function guideAsOption(guide) {
  const tags = [];
  if (guide.minutes <= 20) tags.push("short");
  if (guide.minutes <= 60) tags.push("medium");
  if (guide.minutes >= 45) tags.push("long");
  tags.push(...(guide.where === "both" ? ["in", "out"] : [guide.where]));
  tags.push(...(guide.who === "both" ? ["solo", "together"] : [guide.who]));
  const moods = { cook: ["create"], make: ["create"], art: ["create"], music: ["create", "learn"], move: ["active"], outside: ["active", "learn"], tech: ["learn"], life: ["learn"] };
  tags.push(...moods[guide.subject]);
  return { name: guide.title, tags, guide: guide.id, why: guide.steps.length + " checkpoints. " + timeWords(guide.minutes) + " for a first go." };
}
const doOptions = () => GUIDES.filter(guide => !isFinished(guide)).map(guideAsOption);

const allChoosers = () => [DO_CHOOSER, ...CHOOSERS];

function chooserList() {
  return el("ul", { className: "sheet" }, ...allChoosers().map(chooser =>
    el("li", {}, el("a", { href: "#/choose/" + chooser.id }, el("b", { textContent: chooser.title }),
      el("span", { textContent: chooser.questions.length + " questions" })))));
}

function showChoosers() {
  show("Help me choose", el("h1", { textContent: "Help me choose" }), el("p", { textContent: "Answer a few questions and get three recommendations, with the reasons." }), chooserList());
}

function showChooser(id) {
  const chooser = allChoosers().find(item => item.id === id);
  if (!chooser) return showMissing();
  const chosen = {};          // question number -> tag
  let shift = 0;              // "Show me others" moves down the list
  const results = el("div", { ariaLive: "polite" });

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
    const cards = ranked.slice(shift, shift + 3).map(({ option, fits, misses }) => el("section", { className: "result" },
      el("h3", { textContent: option.name }),
      el("p", { textContent: option.why }),
      el("p", { className: "match", textContent: (fits.length ? "Fits: " + fits.join("; ") + "." : "") + (misses.length ? " Doesn't fit: " + misses.join("; ") + "." : "") }),
      option.guide ? el("a", { href: "#/guide/" + option.guide, textContent: chooser.options ? "Guide: " + findGuide(option.guide).title : "Open the guide" }) : null));
    const more = el("button", { className: "plain", type: "button", textContent: "Show me others" });
    more.addEventListener("click", () => { shift += 3; recommend(); });
    results.replaceChildren(el("h2", { textContent: shift ? "Other ideas" : "Recommended for you" }), ...cards, ranked.length > 3 ? more : "");
  }
  show(chooser.title, el("h1", { textContent: chooser.title }), ...questions, results);
  recommend();
}

/* ---------- My card ---------- */
function showCard() {
  const started = allGuides().filter(guide => punchesFor(guide.id).length && !isFinished(guide));
  const finished = allGuides().filter(isFinished);
  const section = (title, guides) => guides.length ? [el("h2", { textContent: title }), guideList(guides)] : [];
  const empty = !started.length && !finished.length && !ownGuides.length;
  show("My card", el("h1", { textContent: "My card" }),
    empty ? el("p", { textContent: "Nothing here yet. Open a guide and press its first circle, and it will show up here." }) : null,
    empty ? el("a", { className: "button", href: "#/choose/do", textContent: "Find something to do" }) : null,
    ...section("In progress", started), ...section("Finished", finished), ...section("Written by me", ownGuides),
    empty ? null : el("p", { className: "hint", style: "margin-top: 24px", textContent: "Your card is saved in this browser only." }));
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
  show("Write a guide", el("h1", { textContent: "Write a guide" }), el("p", { textContent: "It's saved in this browser, and shows up in search and on your card." }), form);
}

function showMissing() {
  show("Off the map", el("h1", { textContent: "Off the map" }), el("p", { textContent: "That page isn't here. It may have been deleted." }), el("a", { className: "button", href: "#/", textContent: "Back to the map" }));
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

// Redraw the map when the window changes width, or between day and night colours
let mapWidth = window.innerWidth, waiting;
function redrawMap() { const map = document.querySelector(".map"); if (map) drawMap(map); }
window.addEventListener("resize", () => {
  if (window.innerWidth === mapWidth) return;      // phones "resize" when the address bar hides
  mapWidth = window.innerWidth;
  clearTimeout(waiting);
  waiting = setTimeout(redrawMap, 150);
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redrawMap);

route();
