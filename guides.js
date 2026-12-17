/* =====================================================================
   RECCE'S: the guides
   This file is only information, no page code. To add a guide, copy one
   guide(...) block, give it a new id, and change the words.
   ===================================================================== */

// The eight hills on the map. x and y say where each one sits
// (0 = left or top, 1 = right or bottom), for wide screens and for phones.
const SUBJECTS = [
  { id: "cook",    name: "Cook",          wide: [0.21, 0.27], phone: [0.60, 0.13] },
  { id: "make",    name: "Make and fix",  wide: [0.33, 0.68], phone: [0.22, 0.24] },
  { id: "move",    name: "Move",          wide: [0.44, 0.24], phone: [0.64, 0.34] },
  { id: "music",   name: "Music",         wide: [0.53, 0.60], phone: [0.22, 0.45] },
  { id: "art",     name: "Draw and write",wide: [0.64, 0.22], phone: [0.48, 0.55] },
  { id: "tech",    name: "Computers",     wide: [0.70, 0.74], phone: [0.20, 0.65] },
  { id: "outside", name: "Outdoors",      wide: [0.81, 0.40], phone: [0.60, 0.75] },
  { id: "life",    name: "Everyday life", wide: [0.82, 0.82], phone: [0.20, 0.85] }
];

const GUIDES = [];

// minutes: how long the first go takes.   cost: 0 free, 1 a little, 2 some money.
// level: 1 easy, 2 medium, 3 takes practice.   where: "in", "out" or "both".
// who: "solo", "together" or "both".
function guide(id, subject, title, minutes, cost, level, where, who, needs, steps, slip, next) {
  GUIDES.push({ id, subject, title, minutes, cost, level, where, who, needs, steps, slip, next });
}

/* ---------- Cook ---------- */
guide("scrambled-eggs", "cook", "Make soft scrambled eggs", 10, 1, 1, "in", "solo",
  ["2 or 3 eggs", "A knob of butter", "Non-stick pan", "Salt"],
  [["Beat the eggs", "Crack them into a bowl, add a pinch of salt and whisk until you can't see any white."],
   ["Melt the butter on low", "Low heat is the whole trick. The butter should melt quietly, not sizzle."],
   ["Pour and push", "Pour in the eggs. Every few seconds, push them slowly from the edge to the middle."],
   ["Stop while they look a bit wet", "Take the pan off the heat early. The hot pan finishes the cooking."],
   ["Eat straight away", "Put them on toast. They go rubbery if they wait."]],
  "Heat too high. Fast eggs turn dry and tough.", "pancakes");
guide("pancakes", "cook", "Make fluffy pancakes", 30, 1, 1, "in", "both",
  ["200 g plain flour", "2 teaspoons baking powder", "1 egg", "300 ml milk", "Butter for the pan"],
  [["Mix the dry things", "Stir the flour, baking powder and a pinch of salt in a big bowl."],
   ["Add the wet things", "Beat the egg into the milk, pour it in and stir until just mixed. Small lumps are fine."],
   ["Let it rest for 5 minutes", "The batter thickens and starts to bubble while the pan warms on medium."],
   ["Cook the first side", "Use a small ladle for each one. Wait until bubbles on top pop and leave holes."],
   ["Flip once", "Cook the other side for about a minute, until golden. Don't press it down."]],
  "Stirring until perfectly smooth. Too much mixing makes pancakes chewy.", "bread");
guide("bread", "cook", "Bake your first loaf of bread", 180, 1, 2, "in", "both",
  ["500 g strong bread flour", "7 g sachet of fast yeast", "10 g salt", "320 ml lukewarm water", "Oven and tray"],
  [["Mix a rough dough", "Stir everything together until no dry flour is left. It will look messy."],
   ["Knead for 10 minutes", "Push, fold, turn. Stop when it is smooth and springs back when poked."],
   ["Let it rise", "Cover the bowl and leave it somewhere warm for about an hour, until doubled in size."],
   ["Shape and rise again", "Make a ball, put it on the tray, cover, and wait another 40 minutes."],
   ["Bake", "Bake at 220 °C for about 30 minutes. It's done when the bottom sounds hollow when tapped."],
   ["Cool before cutting", "Wait at least 30 minutes. The inside is still setting."]],
  "Hot water. It kills yeast. It should feel barely warm on your wrist.", "tomato-pasta");
guide("tomato-pasta", "cook", "Cook pasta with real tomato sauce", 30, 1, 1, "in", "both",
  ["Pasta", "1 tin of chopped tomatoes", "2 garlic cloves", "Olive oil", "Salt"],
  [["Warm the garlic", "Slice it and cook it gently in oil for a minute. Pale gold is right, brown is bitter."],
   ["Simmer the tomatoes", "Tip them in with a pinch of salt and bubble softly for 15 to 20 minutes."],
   ["Boil the pasta in salty water", "Use a big pan. Start tasting 2 minutes before the packet says."],
   ["Save a cup of pasta water", "Scoop it out before you drain. The starch in it makes sauce cling."],
   ["Finish it in the sauce", "Toss the pasta in the sauce for a minute with a splash of the water."]],
  "Draining the pasta and pouring sauce on top. Mixing them in the pan tastes much better.", "knife-skills");
guide("knife-skills", "cook", "Chop vegetables safely and fast", 20, 1, 2, "in", "solo",
  ["A sharp kitchen knife", "A chopping board", "A damp cloth", "An onion and a carrot"],
  [["Stop the board sliding", "Lay the damp cloth flat under it. If you're young, do this guide with an adult."],
   ["Hold the knife properly", "Pinch the blade where it meets the handle, and wrap your other fingers round the handle."],
   ["Make a claw", "Curl the fingertips of your other hand under, so your knuckles guide the blade."],
   ["Make a flat side", "Cut the carrot in half lengthways and lay it flat. Round things roll, flat things don't."],
   ["Rock, don't chop", "Keep the tip near the board and roll the knife forward and down. Go slowly: speed comes by itself."]],
  "Using a blunt knife. It needs more force, so it slips.", "scrambled-eggs");

/* ---------- Make and fix ---------- */
guide("sew-button", "make", "Sew a button back on", 15, 1, 1, "in", "solo",
  ["Needle", "Thread", "The button", "A matchstick or toothpick"],
  [["Thread the needle", "Use about 50 cm, double it over and knot the ends together."],
   ["Start from the back", "Push up through the cloth where the old button was, so the knot hides behind."],
   ["Put the matchstick on top", "Lay it across the button. Sewing over it leaves room for the buttonhole."],
   ["Go through the holes 5 or 6 times", "Copy the pattern of the other buttons: crossed or parallel."],
   ["Make the stem", "Slide out the matchstick, wrap the thread round underneath the button 5 times, and knot it at the back."]],
  "Sewing it flat and tight, so it won't go through the hole.", "friendship-bracelet");
guide("bike-puncture", "make", "Fix a bike puncture", 40, 1, 2, "both", "solo",
  ["Puncture repair kit", "2 tyre levers", "Pump", "A bowl of water"],
  [["Take the wheel off", "Let out the rest of the air, then undo the axle and lift the wheel out."],
   ["Lever off one side of the tyre", "Hook in one lever, then the next a few centimetres along. Pull out the inner tube."],
   ["Find the hole", "Pump up the tube and push it through the water. Bubbles show the spot. Mark it."],
   ["Patch it", "Dry it, rub it with sandpaper, spread glue, wait until tacky, then press the patch on hard."],
   ["Check the tyre", "Feel carefully along the inside for the thorn or glass, or it will go flat again."],
   ["Put it back and check the brakes", "Tuck the tube in, push the tyre on with your thumbs, pump up. Test the brakes before riding."]],
  "Sticking the patch on while the glue is still wet.", "ride-bike");
guide("friendship-bracelet", "make", "Make a braided bracelet", 25, 1, 1, "both", "both",
  ["3 colours of embroidery thread", "Scissors", "Tape"],
  [["Cut the thread", "Cut 2 strands of each colour, about 40 cm long."],
   ["Knot and tape", "Knot them all together 5 cm from one end, and tape the knot to a table."],
   ["Make three groups", "One colour in each group."],
   ["Braid", "Right group over the middle, then left group over the middle. Repeat, pulling evenly."],
   ["Finish", "Stop when it goes round the wrist with a little spare. Knot it and tie it on."]],
  "Pulling one side harder, which makes it curl.", "origami-crane");
guide("origami-crane", "make", "Fold a paper crane", 30, 0, 2, "both", "both",
  ["1 square of thin paper, 15 cm or bigger"],
  [["Crease both ways", "Fold both diagonals and unfold. Turn over, fold in half both ways and unfold."],
   ["Collapse it into a small square", "Bring three corners down to the fourth. The creases do the work."],
   ["Make the kite", "With the open end towards you, fold the two lower edges to the middle, and fold the top down. Unfold all three."],
   ["Petal fold", "Lift the top layer from the open end and let the sides fall inwards into a long diamond. Do the back too."],
   ["Make the legs thin", "Fold the lower edges to the middle again, front and back."],
   ["Neck, tail, wings", "Fold both thin points up between the layers. Bend one for a head. Pull the wings down gently."]],
  "Soft creases. Run your fingernail along every fold.", "sew-button");
guide("hang-picture", "make", "Hang a picture straight", 20, 1, 1, "in", "both",
  ["Hammer", "Picture hook", "Pencil", "Tape measure", "Spirit level, or a phone with one"],
  [["Pick the height", "The middle of the picture looks best around 145 to 150 cm from the floor."],
   ["Measure the drop", "Pull the string tight as if it's hanging. Measure from there to the top of the frame."],
   ["Mark the wall", "Mark where the top of the frame goes, then measure down by the drop and mark the hook."],
   ["Check what's behind", "Never nail directly above, below or beside a socket or switch: cables run there."],
   ["Hook and level", "Tap in the hook, hang the picture and straighten it with the level."]],
  "Marking the top of the frame and putting the hook there.", "tidy-room");

/* ---------- Move ---------- */
guide("ride-bike", "move", "Learn to ride a bike", 90, 0, 2, "out", "together",
  ["A bike that fits", "Helmet", "A flat, empty, car-free space", "A helper if you can"],
  [["Lower the saddle", "Both feet should sit flat on the ground. Check that the brakes work."],
   ["Walk it", "Sit and walk the bike along. Practise stopping with the brakes, not your feet."],
   ["Scoot and glide", "Push off with both feet and lift them. Look ahead, not down."],
   ["Glide for 5 seconds", "Keep going until this feels easy. This is balance, and it's the hard part."],
   ["Add the pedals", "Set one pedal high, push down on it and keep pedalling. Speed keeps you up."],
   ["Turn and stop", "Make big, wide turns first, then stop at a line you choose."]],
  "Looking at the front wheel. You steer towards whatever you look at.", "run-5k");
guide("run-5k", "move", "Go from no running to 5 km", 30, 1, 2, "out", "both",
  ["Running shoes that fit", "3 free half hours a week", "About 9 weeks"],
  [["Week 1: mostly walking", "Run 1 minute, walk 90 seconds, 8 times. Three days a week, with rest days between."],
   ["Run slower than you think", "You should be able to talk in full sentences. If you can't, slow down."],
   ["Stretch the runs", "Each week, run a little longer and walk a little less. Repeat a week whenever you need to."],
   ["Reach 20 minutes without stopping", "Usually around week 5 or 6. Go gently for the first half."],
   ["Run for 30 minutes", "That's near 5 km for many people. Distance matters less than finishing."],
   ["Do a 5 km", "Pick a local event or your own route. Stop and get advice if something hurts sharply."]],
  "Sprinting at the start. Nearly everyone does it.", "stretch");
guide("stretch", "move", "Stretch in 10 minutes", 10, 0, 1, "in", "solo",
  ["A bit of floor", "Comfy clothes"],
  [["Warm up for 2 minutes", "March on the spot and swing your arms. Cold muscles don't like stretching."],
   ["Legs", "Put a heel on a low step, keep your back straight and lean forward. 30 seconds each leg."],
   ["Hips", "Kneel on one knee with the other foot in front, and ease forward. 30 seconds each side."],
   ["Chest and shoulders", "Put your forearm on a door frame and turn away gently. 30 seconds each side."],
   ["Back", "On hands and knees, arch your back up, then let it sink. 8 slow times."]],
  "Bouncing, or pushing into pain. A mild pull is enough.", "run-5k");
guide("juggle", "move", "Juggle three balls", 45, 0, 2, "both", "solo",
  ["3 small balls, beanbags or rolled-up socks", "A bed to stand in front of"],
  [["One ball", "Throw it from hand to hand in an arc that peaks at eye level. Keep your elbows in."],
   ["Two balls", "Throw the first. When it's at the top, throw the second underneath it. Catch, catch."],
   ["Start with the other hand", "Do 10 clean tries starting from each side."],
   ["Three balls, three throws", "Hold two in one hand. Throw, throw, throw, then catch them all and stop."],
   ["Keep it going", "Add one throw at a time. Standing at a bed saves a lot of bending down."]],
  "Passing the second ball across sideways instead of throwing it up.", "cartwheel");
guide("cartwheel", "move", "Do a cartwheel", 30, 0, 2, "out", "both",
  ["Soft grass or a mat", "Plenty of space"],
  [["Warm up your wrists", "Circle them, then lean on your hands on the ground for 30 seconds."],
   ["Small hops over a line", "Put both hands on the ground and hop your feet from one side to the other."],
   ["Learn the order", "Hand, hand, foot, foot. Say it out loud as you go along a line."],
   ["Kick higher", "Start in a lunge, reach forward, and kick your back leg up over your head."],
   ["Straighten up", "Push through your shoulders and stretch your legs wide. Land in a lunge facing back."]],
  "Bending your arms. Lock them straight before they touch the ground.", "juggle");

/* ---------- Music ---------- */
guide("guitar-chords", "music", "Play your first guitar song", 60, 2, 2, "in", "solo",
  ["A guitar", "A tuner, or a free tuner app"],
  [["Tune it", "From the thickest string: E, A, D, G, B, E. Do this every time you play."],
   ["Learn Em", "Two fingers on fret 2: the A and D strings. Strum all six."],
   ["Learn G, C and D", "Look up each chord shape. Press just behind the fret and pluck each string to check it rings."],
   ["Practise changing", "Swap between two chords for one minute. Count the changes and try to beat it."],
   ["Strum slowly", "Four steady downward strums for each chord. Keep the beat even if the chord isn't perfect."],
   ["Play a song", "Hundreds of songs use only G, C, D and Em. Search for a favourite with those chords."]],
  "Giving up when your fingertips hurt. That passes in a few weeks of short sessions.", "read-music");
guide("piano-start", "music", "Play a tune on the piano", 30, 1, 1, "in", "solo",
  ["A piano, a keyboard or a free piano app"],
  [["Find middle C", "Black keys come in twos and threes. C is the white key just left of each pair."],
   ["Name the white keys", "From C: C, D, E, F, G, A, B, then C again."],
   ["Place your right hand", "Thumb on C, then one finger on each key up to G."],
   ["Play Ode to Joy", "E E F G, G F E D, C C D E, E D D. Slowly and evenly."],
   ["Add the left hand", "Hold a low C under the first part and a low G under the ending."]],
  "Flat fingers. Curve them as if you're holding a small ball.", "read-music");
guide("read-music", "music", "Read simple sheet music", 40, 0, 2, "in", "solo",
  ["Paper and pencil", "An easy piece of music"],
  [["The five lines", "In the treble clef, the lines from the bottom are E, G, B, D, F."],
   ["The four spaces", "From the bottom they spell F, A, C, E."],
   ["How long notes last", "Whole note: 4 beats. Half note: 2. Quarter note: 1. Eighth note: half a beat."],
   ["The two numbers", "The top one says how many beats are in each bar. 4/4 means count to four."],
   ["Clap first", "Clap the rhythm of your piece while counting out loud."],
   ["Then play it", "Name the notes, then play very slowly with the same rhythm."]],
  "Writing the letter under every note. You'll read the letters and not the music.", "piano-start");
guide("sing-tune", "music", "Sing in tune", 20, 0, 2, "in", "solo",
  ["Somewhere you don't mind being loud", "A piano app or tuner app"],
  [["Stand and breathe low", "Your belly should move when you breathe in, not your shoulders."],
   ["Warm up", "Hum, then slide from low to high and back like a siren. Don't push."],
   ["Match one note", "Play a note, listen, hum it quietly, then sing it. Adjust until they blend."],
   ["Sing five steps", "Sing up and down five notes: do re mi fa so fa mi re do."],
   ["Record yourself", "Sing one verse and listen back. Pick one spot to fix and sing it again."]],
  "Choosing a song that's too high. Start it lower and it's often fixed.", "beat");
guide("beat", "music", "Make a beat with your hands", 15, 0, 1, "both", "both",
  ["A table, or just your knees"],
  [["Count to four", "Say 1, 2, 3, 4 steadily and tap your foot on each number."],
   ["Add the low sound", "Thump with your palm on 1 and 3."],
   ["Add the high sound", "Clap or tap with fingertips on 2 and 4. You now have a rock beat."],
   ["Fill the gaps", "Say 'and' between the numbers: 1 and 2 and. Tap one finger on every word."],
   ["Change one thing", "Add an extra thump just after 3 and see how it feels."]],
  "Speeding up. Let your foot be the boss.", "guitar-chords");

/* ---------- Draw and write ---------- */
guide("draw-face", "art", "Draw a face that looks right", 30, 0, 2, "in", "solo",
  ["Pencil", "Eraser", "Paper"],
  [["Egg shape", "Draw it lightly, with the narrow end at the bottom."],
   ["Eyes halfway down", "Draw a line across the exact middle. Eyes go there, one eye's width apart."],
   ["Nose and mouth", "The nose ends halfway between the eyes and chin. The mouth is a third of the way below that."],
   ["Ears and hair", "Ears run from the eyebrows to the bottom of the nose. Hair starts above the top of the egg."],
   ["Shade one side", "Choose where the light comes from and darken the other side softly."]],
  "Putting the eyes too high. They really are in the middle of the head.", "perspective");
guide("perspective", "art", "Draw a street with depth", 35, 0, 2, "in", "solo",
  ["Pencil", "Ruler", "Paper"],
  [["Horizon line", "Draw a line straight across. That's the height of your eyes."],
   ["Vanishing point", "Put one dot on it. Everything going away from you aims at this dot."],
   ["The road", "Draw two lines from the bottom corners up to the dot."],
   ["Buildings", "Draw a tall upright line on each side, and run its top and bottom to the dot."],
   ["Details", "Windows and doors follow the same lines, and get smaller and closer together."]],
  "Tilting the upright lines. They stay straight up and down.", "comic");
guide("comic", "art", "Make a one-page comic", 60, 0, 1, "in", "both",
  ["Paper", "Pencil and a dark pen"],
  [["One small idea", "Someone wants something, something goes wrong, there's a surprise."],
   ["Simple hero", "Use shapes you can draw again and again. Give them one clear thing, like a hat."],
   ["Thumbnails", "Sketch the page tiny, with stick people. Use 4 to 6 boxes."],
   ["Words first", "Write the speech before you draw its bubble, so it fits."],
   ["Draw and ink", "Pencil it full size, go over it in pen, and rub out the pencil when it's dry."]],
  "Too many words. If the picture shows it, cut the sentence.", "short-story");
guide("short-story", "art", "Write a short story", 90, 0, 2, "in", "solo",
  ["Something to write with", "A timer"],
  [["Who wants what?", "Write one sentence: a person, the thing they want, and what's in the way."],
   ["Start late", "Begin as close to the trouble as you can. Skip the waking up and breakfast."],
   ["Write badly for 25 minutes", "Set the timer and don't fix anything until it rings."],
   ["Make it worse, then end it", "The hero tries, it gets harder, and they make a choice."],
   ["Read it out loud", "Wherever you trip, rewrite. Cut anything you'd skip as a reader."]],
  "Polishing the first paragraph for ever instead of reaching the end.", "comic");
guide("handwriting", "art", "Get neater handwriting", 15, 0, 1, "in", "solo",
  ["Lined paper", "A pen you like"],
  [["Write a before line", "Write one sentence at normal speed and put the date on it."],
   ["Loosen your grip", "Rest the pen on your middle finger. If your hand aches, you're squeezing."],
   ["Same height", "Make all the small letters exactly half as tall as the tall ones."],
   ["Same lean", "Pick upright or tilted and draw faint guide lines to match."],
   ["Ten minutes a day", "Copy something you enjoy. After two weeks, compare with your before line."]],
  "Trying to change every letter at once. Fix the worst two first.", "short-story");

/* ---------- Computers ---------- */
guide("first-webpage", "tech", "Make your first web page", 30, 0, 1, "in", "solo",
  ["A computer", "A plain text editor", "A web browser"],
  [["Make the file", "Create a file called index.html. On a Mac in TextEdit, choose Format, then Make Plain Text."],
   ["Add a heading", "Type <h1>Hello!</h1> and save. The bits in < > are called tags."],
   ["Open it", "Double-click the file. Your browser shows it as a page."],
   ["Add more", "Try <p>for a paragraph</p> and <button>for a button</button>. Save and reload."],
   ["Add colour", "Put <style>body { background: gold; }</style> at the top. That's CSS."]],
  "Saving as .txt by accident, so the browser shows the code instead.", "learn-code");
guide("learn-code", "tech", "Start learning to code", 45, 0, 2, "in", "solo",
  ["A computer", "One small thing you'd love to make"],
  [["Pick one language", "Scratch for games with blocks, JavaScript for web pages, Python for nearly anything else."],
   ["Learn the four bricks", "Variables, if, loops and functions. Almost all programs are made from these."],
   ["Type it, don't paste it", "Typing examples yourself is how the shapes stick."],
   ["Break it on purpose", "Change a number or delete a line, and guess what happens before you run it."],
   ["Build something tiny", "A dice roller or a quiz. Finish it, even if it's ugly."],
   ["Read errors slowly", "The message usually tells you the line. Start there."]],
  "Watching lots of lessons without making anything.", "first-webpage");
guide("type-fast", "tech", "Type without looking", 15, 0, 2, "in", "solo",
  ["A keyboard", "10 minutes a day"],
  [["Find the bumps", "Your first fingers rest on F and J. The other fingers sit on the keys beside them."],
   ["One finger, one column", "Each finger reaches up and down for its own keys, then comes home."],
   ["Home row only", "Type words like sad, fall, glass and flask until you can do it without looking."],
   ["Add the rest", "Add the top row, then the bottom row. Cover your hands with a cloth if you peek."],
   ["Accuracy first", "Slow down until you make almost no mistakes. Speed follows."]],
  "Going back to the old way when you're in a hurry.", "learn-code");
guide("safe-passwords", "tech", "Make your accounts safer", 30, 0, 1, "in", "solo",
  ["Your phone or computer", "A list of your important accounts"],
  [["Start with email", "Your email can reset every other password, so protect it first."],
   ["Use a password manager", "Phones and browsers have one built in. It remembers so you don't have to."],
   ["A different password everywhere", "Let the manager invent long ones. Change any you've used twice."],
   ["Turn on two-step sign-in", "Look in the account's security settings. An app or passkey is better than text messages."],
   ["Spot the tricks", "Nobody real asks for your password or code. Go to the site yourself instead of using the link."]],
  "One clever password used on every site.", "back-up");
guide("back-up", "tech", "Back up your photos and files", 40, 1, 1, "in", "solo",
  ["Your device", "An external drive or cloud storage"],
  [["Decide what would hurt to lose", "Photos, school or work files, projects. Start there."],
   ["Make copy one", "Turn on your device's own backup: Time Machine, File History, or your phone's cloud backup."],
   ["Make copy two", "Keep another copy somewhere else, so one accident can't take both."],
   ["Test it", "Open one file from each backup. A backup you've never opened is only a hope."],
   ["Make it automatic", "Switch on the schedule, or put a monthly reminder in your calendar."]],
  "Thinking that moving files to a drive is a backup. One copy is still one copy.", "safe-passwords");

/* ---------- Outdoors ---------- */
guide("read-map", "outside", "Find your way with a map and compass", 60, 1, 2, "out", "both",
  ["A paper map of somewhere near", "A compass", "A friend"],
  [["Learn the symbols", "Find the key. Look up five things you can see around you."],
   ["Read the hills", "Brown contour lines join points of the same height. Close together means steep."],
   ["Turn the map", "Lay the compass on it and turn the map until its north matches the needle."],
   ["Use your thumb", "Keep your thumb on where you are, and move it each time you pass something."],
   ["Pick a catching feature", "Choose something you can't miss, like a road or stream, that tells you you've gone too far."],
   ["Walk a short loop", "Do it somewhere familiar, and tell someone where you're going."]],
  "Only looking at the map once you're lost.", "pack-hike");
guide("pack-hike", "outside", "Plan a day hike", 45, 1, 1, "out", "together",
  ["Comfortable shoes", "Waterproof jacket", "Water and food", "Map", "Charged phone"],
  [["Choose a kind route", "Plan about 4 km an hour, and add 10 minutes for every 100 m you climb."],
   ["Check the weather", "Look at the forecast for the top of the hill, not only the town."],
   ["Pack layers", "Two thin layers beat one thick one. Add a hat, snacks and a small first-aid kit."],
   ["Tell someone", "Give them your route and when you'll be back."],
   ["Set a turn-around time", "When it comes, turn back, even if the top looks close."]],
  "Starting late. Know when it gets dark.", "read-map");
guide("grow-herbs", "outside", "Grow herbs on a windowsill", 20, 1, 1, "in", "solo",
  ["A pot with holes in the bottom", "Potting compost", "Basil, mint or chive seeds or a small plant"],
  [["Find the light", "Most herbs want a bright window. Mint manages with less."],
   ["Plant", "Fill the pot, scatter the seeds, and cover them with a thin layer of compost."],
   ["Water gently", "Keep it damp, not soaked. Seeds take one to three weeks to show."],
   ["Thin them out", "Leave a few centimetres between the strongest seedlings."],
   ["Pick from the top", "Snip just above a pair of leaves. The plant grows bushier."]],
  "Watering on a timetable. Push a finger in, and water only if it feels dry.", "compost");
guide("compost", "outside", "Start a compost heap", 30, 1, 1, "out", "solo",
  ["A bin or a corner of garden", "Kitchen peelings", "Dry leaves or cardboard"],
  [["Pick a spot", "Put it on bare soil if you can, so worms can move in."],
   ["Start with browns", "Put a layer of twigs, dry leaves or torn cardboard at the bottom."],
   ["Add greens", "Fruit and vegetable scraps, grass, coffee grounds. No meat, dairy or cooked food."],
   ["Keep the mix", "Add about two handfuls of brown for each handful of green."],
   ["Turn it", "Mix it every couple of weeks. It's ready in 6 to 12 months, when it's dark and smells of earth."]],
  "Only adding kitchen scraps. It goes slimy without browns.", "grow-herbs");
guide("stargaze", "outside", "Find your way around the night sky", 45, 0, 1, "out", "both",
  ["A clear, dark night", "Warm clothes", "A red light, or a dimmed phone"],
  [["Wait 20 minutes", "Your eyes need that long to get used to the dark. No bright screens."],
   ["Find the big pattern", "In the north, look for the Plough, also called the Big Dipper. In the south, the Southern Cross."],
   ["Find your direction", "In the north, follow the two end stars of the Plough's bowl to the North Star."],
   ["Spot a planet", "Planets shine steadily while stars twinkle."],
   ["Come back next week", "Same time, same place. Notice what has moved."]],
  "Going out at full moon. It hides the faint stars.", "read-map");

/* ---------- Everyday life ---------- */
guide("budget", "life", "Make a simple budget", 30, 0, 1, "in", "solo",
  ["Paper or a spreadsheet", "A month of spending, as best you know it"],
  [["Write what comes in", "Pocket money, pay, gifts. Use a normal month."],
   ["Write what goes out", "Put it in two lists: must have, and nice to have."],
   ["Take one from the other", "If there's less than nothing left, trim the nice-to-have list first."],
   ["Name your saving", "Pick one thing to save for and move that money as soon as you're paid."],
   ["Check weekly", "Five minutes to compare the plan with what happened. Change the plan, not the facts."]],
  "Making it so strict that it lasts four days.", "tidy-room");
guide("study", "life", "Study so it sticks", 45, 0, 1, "in", "solo",
  ["What you need to learn", "Blank paper or cards", "A timer"],
  [["Work in short bursts", "25 minutes on, 5 off, with your phone in another room."],
   ["Read, then close the book", "Write down everything you remember. This feels hard, and it's why it works."],
   ["Check the gaps", "Open the book and fill in what you missed in another colour."],
   ["Come back later", "Test yourself again tomorrow, in 3 days and in a week."],
   ["Teach it", "Explain it out loud in simple words. Where you get stuck is what to study next."]],
  "Highlighting and re-reading. It feels like learning, but little stays.", "new-language");
guide("new-language", "life", "Start a new language", 30, 0, 2, "both", "both",
  ["20 minutes a day", "A dictionary app", "Headphones"],
  [["Learn the sounds", "Spend the first days listening and copying, before reading much."],
   ["Get 100 useful words", "Learn I, you, want, go, eat, where, today. Skip the zoo animals for now."],
   ["Learn whole phrases", "'Can I have...' and 'How do you say...' work from day one."],
   ["Listen every day", "Use songs, cartoons or slow podcasts. Understanding a little is enough."],
   ["Speak in week one", "Talk to yourself, a friend or a teacher. Mistakes are the practice."]],
  "Waiting until you're ready to speak.", "study");
guide("tidy-room", "life", "Tidy a messy room", 45, 0, 1, "in", "both",
  ["A rubbish bag", "A laundry basket", "Music"],
  [["Rubbish first", "Walk round once and only pick up rubbish."],
   ["Then clothes and cups", "Washing in the basket, dishes to the kitchen."],
   ["Make the bed", "A big clear surface makes everything look better at once."],
   ["One small area at a time", "For each thing: keep and put away, give away, or bin."],
   ["Give things a home", "If something is always on the floor, it needs a place that's easy to reach."]],
  "Pulling everything out of the cupboards before you start.", "budget");
guide("give-talk", "life", "Give a talk without panicking", 60, 0, 2, "in", "solo",
  ["Your topic", "A few small cards", "A timer"],
  [["Say it in one sentence", "What should people remember tomorrow? Everything else supports that."],
   ["Three points", "Beginning, three points, end. Put one small story or example with each."],
   ["Cards, not a script", "Write a few words on each card, so you look up and talk."],
   ["Practise out loud", "Do it standing, three times, with a timer. In your head doesn't count."],
   ["On the day", "Breathe out slowly, find a friendly face, and start slower than feels natural."]],
  "Memorising every word. One slip and you're lost.", "study");
