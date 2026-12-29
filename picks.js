/* =====================================================================
   RECCE'S: "help me choose"
   Each chooser asks a few questions. Every answer is a tag (one word),
   and every option has a list of tags. The options that share the most
   tags with your answers win. That's the whole recommendation trick!
   ===================================================================== */
const CHOOSERS = [
  { id: "instrument", art: "🎷", color: "#c6a0ff", title: "Which instrument should I learn?",
    questions: [
      { ask: "How loud can it be?", answers: [["quiet", "Quiet, or with headphones"], ["loud", "Loud is fine"]] },
      { ask: "What can you spend to start?", answers: [["cheap", "As little as possible"], ["mid", "Some money"]] },
      { ask: "What sounds most fun?", answers: [["chords", "Playing songs to sing with"], ["tune", "Playing melodies"], ["rhythm", "Hitting things"]] }
    ],
    options: [
      { name: "Ukulele", tags: ["quiet", "cheap", "chords"], why: "Four soft strings and easy chord shapes. You can play a song in an afternoon.", guide: "ukulele-song" },
      { name: "Electronic keyboard", tags: ["quiet", "mid", "tune", "chords"], why: "Plays in tune from the first press, and takes headphones.", guide: "piano-start" },
      { name: "Guitar", tags: ["loud", "mid", "chords"], why: "Endless songs to play. Your fingertips need a few weeks to toughen up.", guide: "guitar-chords" },
      { name: "Recorder or tin whistle", tags: ["loud", "cheap", "tune"], why: "Costs very little, and teaches you to read music.", guide: "read-music" },
      { name: "Cajón (box drum)", tags: ["loud", "cheap", "mid", "rhythm"], why: "A whole drum kit in a box you sit on.", guide: "beat" },
      { name: "Electronic drum pads", tags: ["quiet", "mid", "rhythm"], why: "Real drumming that only you can hear.", guide: "beat" },
      { name: "Practice pad and sticks", tags: ["quiet", "cheap", "rhythm"], why: "How many drummers start. Small, cheap and quiet.", guide: "beat" },
      { name: "Harmonica", tags: ["loud", "cheap", "chords", "tune"], why: "Fits in a pocket, and every breath plays a chord." },
      { name: "Violin", tags: ["loud", "mid", "tune"], why: "A beautiful sound that takes patience. You can often rent one first.", guide: "read-music" },
      { name: "Kalimba (thumb piano)", tags: ["quiet", "cheap", "tune"], why: "Sounds lovely straight away and fits in a bag." }
    ] },
  { id: "sport", art: "⚽", color: "#5fd08c", title: "Which sport would suit me?",
    questions: [
      { ask: "With other people?", answers: [["team", "Yes, a team"], ["own", "On my own, or with one friend"]] },
      { ask: "Inside or outside?", answers: [["in", "Inside"], ["out", "Outside"]] },
      { ask: "What do you enjoy?", answers: [["fast", "Going fast"], ["skill", "Getting a move just right"], ["calm", "Something calm"]] }
    ],
    options: [
      { name: "Climbing", tags: ["own", "in", "skill"], why: "Every wall is a puzzle. Indoor centres lend shoes and teach the ropes." },
      { name: "Football", tags: ["team", "out", "fast"], why: "Easy to find a team, and a ball is all you need to practise." },
      { name: "Basketball", tags: ["team", "in", "fast", "skill"], why: "Quick, and you can practise shooting alone." },
      { name: "Ultimate frisbee", tags: ["team", "out", "skill", "fast"], why: "Friendly to beginners, and players referee themselves.", guide: "throw-frisbee" },
      { name: "Orienteering", tags: ["own", "out", "skill", "fast"], why: "Running, or walking, with a map.", guide: "read-map" },
      { name: "Cycling", tags: ["own", "out", "fast"], why: "Gets you places while you train.", guide: "ride-bike" },
      { name: "Swimming", tags: ["own", "in", "calm", "fast"], why: "Works the whole body and is gentle on joints.", guide: "float" },
      { name: "Yoga", tags: ["own", "in", "calm"], why: "Strength and balance at your own pace.", guide: "stretch" },
      { name: "Volleyball", tags: ["team", "in", "skill"], why: "Teamwork on every single point." },
      { name: "Hiking with a group", tags: ["team", "out", "calm"], why: "Good views, good talk and no score.", guide: "pack-hike" },
      { name: "Curling", tags: ["team", "in", "calm", "skill"], why: "Slow, clever and very sociable." },
      { name: "Open-water paddling", tags: ["own", "out", "calm"], why: "Kayak or paddleboard. Start with a lesson and a buoyancy aid." }
    ] },
  { id: "book", art: "📚", color: "#ff9bcb", title: "What should I read next?",
    questions: [
      { ask: "Who is it for?", answers: [["kid", "About 8 to 12"], ["teen", "Teenager"], ["adult", "Grown-up"]] },
      { ask: "What mood?", answers: [["adventure", "Adventure"], ["funny", "Something funny"], ["think", "Something to think about"]] }
    ],
    options: [
      { name: "The Hobbit, J. R. R. Tolkien", tags: ["kid", "teen", "adult", "adventure"], why: "A homebody gets dragged on a quest with dwarves and a dragon." },
      { name: "Matilda, Roald Dahl", tags: ["kid", "funny"], why: "A very clever girl against a terrible headmistress." },
      { name: "The Phantom Tollbooth, Norton Juster", tags: ["kid", "think", "funny"], why: "A bored boy drives into a land built from words and numbers." },
      { name: "Hatchet, Gary Paulsen", tags: ["kid", "teen", "adventure"], why: "Alone in the wild with one tool. Has some tense moments." },
      { name: "The Hitchhiker's Guide to the Galaxy, Douglas Adams", tags: ["teen", "adult", "funny"], why: "Earth is knocked down for a space road, and it gets sillier from there." },
      { name: "The Giver, Lois Lowry", tags: ["teen", "think"], why: "A perfect world with something missing. Short and hard to forget." },
      { name: "Wonder, R. J. Palacio", tags: ["kid", "think"], why: "A boy who looks different starts school, told by several voices." },
      { name: "Sapiens, Yuval Noah Harari", tags: ["adult", "think"], why: "A big, argued-over tour of human history." },
      { name: "Treasure Island, Robert Louis Stevenson", tags: ["teen", "adult", "adventure"], why: "The pirate story the others copied. Free online." },
      { name: "Three Men in a Boat, Jerome K. Jerome", tags: ["adult", "teen", "funny"], why: "A holiday where everything goes wrong. Free online." },
      { name: "Project Hail Mary, Andy Weir", tags: ["adult", "teen", "adventure"], why: "A man wakes alone on a spaceship and has to work out why." }
    ] },
  { id: "game", art: "🎲", color: "#6cabff", title: "Which game should we play?",
    questions: [
      { ask: "How many of you?", answers: [["two", "Two"], ["few", "Three to five"], ["crowd", "Six or more"]] },
      { ask: "How long have you got?", answers: [["short", "Under half an hour"], ["long", "An evening"]] },
      { ask: "What kind?", answers: [["clever", "Make me think"], ["silly", "Make me laugh"]] }
    ],
    options: [
      { name: "Pokémon card game", tags: ["two", "short", "long", "clever"], why: "Build a deck, evolve your team, and collect while you play.", guide: "pokemon-cards" },
      { name: "Catan", tags: ["few", "long", "clever"], why: "Trade, build and block each other. For 3 or 4 players.", guide: "catan" },
      { name: "Risk", tags: ["few", "crowd", "long", "clever"], why: "Take over the world one dice roll at a time. For up to 6, and it can take hours.", guide: "risk" },
      { name: "A fantasy role-playing game", tags: ["few", "long", "silly", "clever"], why: "Tell a story together with dice. Dragon Table helps you run one for free.", guide: "role-playing" },
      { name: "Chess", tags: ["two", "short", "long", "clever"], why: "Free to play anywhere, and never used up.", guide: "chess" },
      { name: "Uno", tags: ["two", "few", "crowd", "short", "silly"], why: "Two minutes to learn, with plenty of revenge.", guide: "uno" },
      { name: "Mario Kart", tags: ["two", "few", "short", "long", "silly"], why: "Everyone can play, and nobody is safe in first place.", guide: "mario-kart" },
      { name: "Ticket to Ride", tags: ["two", "few", "long", "clever"], why: "Easy to teach, with train routes and quiet sabotage.", guide: "ticket-to-ride" },
      { name: "Scrabble", tags: ["two", "few", "long", "clever"], why: "For people who like words, and like arguing about them.", guide: "scrabble" },
      { name: "Monopoly", tags: ["two", "few", "long", "silly"], why: "Everyone knows it. Play by the real rules and it's much shorter.", guide: "monopoly" },
      { name: "Cluedo (Clue)", tags: ["few", "long", "clever"], why: "Work out who did it before anyone else.", guide: "cluedo" },
      { name: "Codenames", tags: ["crowd", "few", "short", "clever"], why: "One-word clues for two teams. Best with six or more." },
      { name: "Charades", tags: ["few", "crowd", "short", "silly"], why: "Needs nothing at all." },
      { name: "Telephone drawing", tags: ["crowd", "long", "short", "silly"], why: "Write, draw, guess, pass it on. Only needs paper." },
      { name: "Werewolf", tags: ["crowd", "long", "clever", "silly"], why: "Find the liar in your group. A normal pack of cards is enough." },
      { name: "Jenga", tags: ["two", "few", "short", "long", "silly"], why: "Steady hands, big crash." }
    ] },
  { id: "video-game", art: "🎮", color: "#5cd6dc", title: "Which video game should I play?",
    questions: [
      { ask: "What will you play on?", answers: [["console", "A console"], ["phone", "A phone or tablet"], ["computer", "A computer"]] },
      { ask: "Who with?", answers: [["solo", "On my own"], ["others", "With other people"]] },
      { ask: "What sounds best?", answers: [["explore", "Exploring"], ["build", "Building things"], ["compete", "Winning"], ["calm", "Relaxing"]] }
    ],
    options: [
      { name: "A Pokémon adventure", tags: ["console", "solo", "explore"], why: "Travel, catch and train a team of six. Any of the main Nintendo games is a fine place to start.", guide: "pokemon-video" },
      { name: "Pokémon GO", tags: ["phone", "solo", "others", "explore"], why: "Catch Pokémon on real walks. Free to play, with things to buy, so agree a limit first.", guide: "pokemon-go" },
      { name: "Pokémon UNITE", tags: ["console", "phone", "others", "compete"], why: "Two teams of five battle to score. Matches take about 10 minutes. Free, with things to buy." },
      { name: "Minecraft", tags: ["console", "phone", "computer", "solo", "others", "build", "explore"], why: "An endless world made of blocks. Build anything you can think of.", guide: "minecraft" },
      { name: "Mario Kart", tags: ["console", "others", "compete"], why: "The easiest racing game to share with anyone.", guide: "mario-kart" },
      { name: "The Legend of Zelda: Breath of the Wild", tags: ["console", "solo", "explore"], why: "A huge land where you can go nearly anywhere you can see." },
      { name: "Animal Crossing: New Horizons", tags: ["console", "solo", "others", "calm", "build"], why: "Look after a little island, a few minutes each day." },
      { name: "Stardew Valley", tags: ["console", "phone", "computer", "solo", "calm", "build"], why: "Fix up a farm and get to know a village. You can play with friends on a console or computer." },
      { name: "Tetris", tags: ["console", "phone", "computer", "solo", "compete", "calm"], why: "Learn it in ten seconds and play it for forty years." },
      { name: "Rocket League", tags: ["console", "computer", "others", "compete"], why: "Football with flying cars. Free, with things to buy." },
      { name: "Chess online", tags: ["phone", "computer", "others", "compete"], why: "Free, and there's always someone at your level.", guide: "chess" },
      { name: "Roblox", tags: ["console", "phone", "computer", "others", "build", "explore"], why: "Millions of games made by players. Young ones should set up the chat and spending limits with a parent." },
      { name: "Fortnite", tags: ["console", "computer", "others", "compete", "build"], why: "Be the last one standing. It's rated for about 12 and up, depending on your country." }
    ] },
  { id: "pet", art: "🐶", color: "#acd94f", title: "Which pet fits my home?",
    questions: [
      { ask: "How much time each day?", answers: [["hours", "A couple of hours"], ["little", "Under an hour"]] },
      { ask: "How much space?", answers: [["big", "A garden, or a park nearby"], ["small", "A flat or small home"]] },
      { ask: "Do you want to cuddle it?", answers: [["cuddle", "Yes"], ["watch", "Watching is enough"]] }
    ],
    options: [
      { name: "Dog", tags: ["hours", "big", "cuddle"], why: "A real friend that needs walks, training and company every day for 10 years or more." },
      { name: "Cat", tags: ["little", "small", "big", "cuddle"], why: "Happy with more time alone, though it still wants play every day." },
      { name: "Two guinea pigs", tags: ["hours", "small", "cuddle"], why: "Chatty and gentle. They need a friend and a bigger cage than most shops show." },
      { name: "Two rabbits", tags: ["hours", "big", "watch", "cuddle"], why: "Funny and clever. They need room to run, and many dislike being picked up." },
      { name: "Fish", tags: ["little", "small", "watch"], why: "Calm to watch. Set up the tank weeks before you buy any fish." },
      { name: "A bird feeder", tags: ["little", "big", "watch"], why: "Wild visitors and no cage. Clean it often.", guide: "birdwatch" },
      { name: "Budgies", tags: ["hours", "small", "watch"], why: "Lively in a pair. They need time flying outside the cage, and they make noise." },
      { name: "Helping at a shelter", tags: ["hours", "little", "cuddle"], why: "Animal time without a promise for ten years. Ask about age limits." }
    ] }
];
