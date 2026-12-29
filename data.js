// projects listed in chronological order (newest first)
const PROJECTS = [
{
  id: "playtestiq", title: "PlaytestIQ", cat: "software", year: "Summer 2026–now",
  role: "Solo developer", team: "Just me", tools: "Next.js, TypeScript, Prisma, PostgreSQL, Zod, Recharts, Docker",
  status: "Runs locally with simulated players", img: "a/playtestiq.webp", whole: true,
  line: "A playtest dashboard that shows where players die, where they quit, and what each run looked like.",
  what: "After a year of running QA, I wanted better playtest data than handwritten notes. A game sends events to PlaytestIQ, and the dashboard shows which level stops the most players, where on the map they died, and a replay of any session.",
  links: [["Source on GitHub", "https://github.com/suvnset/playtestiq"]],
  mine: ["All of it: the data model, the event API, accounts, the dashboard, and the simulated game that fills the demo."],
  crew: [],
  steps: [
    ["Start with the event", "Before any charts, I worked out what one event has to know: which game, which player, which session, what happened, and whatever else that game cares about."],
    ["Open the door", "A game can POST an event with its project key. Bad data gets told exactly what’s wrong with it. An unknown key gets turned away."],
    ["Fill it with fake people", "I wrote five small platformer levels and a simulated player. The seed script runs 72 of them through it, which gives me 113 sessions and 2,900 events to look at."],
    ["Find the level that stops people", "The overview opens with the level where the most players are stuck. In the demo it’s level 3, where 55 of the 71 deaths happen around the same pit."],
    ["Watch it back", "Any session can be replayed along the positions the game sent, next to a list of every event.", "a/playtestiq-replay.webp", "A session replay: a line climbing across a level map, paused where the player died, beside a timed event list."],
    ["Next", "Connect it to a real game build. The setup page already has code to paste into Unity, Godot or JavaScript."]
  ],
  nuts: [["All or nothing", "Player, session and event are saved together in one transaction, so a crash can’t leave an event that belongs to nobody."], ["Everyone talks at once", "A new player’s game can send several events in the same instant. Some of those used to fail, so now the first one creates the player and the rest wait for it."], ["Bring your own IDs", "Games already have player IDs. PlaytestIQ keeps them, unique per project, and refuses to let one session belong to two players."], ["Room for weird games", "Every event carries free-form properties. Deaths, retries, potions brewed: your game decides what matters."]],
  learned: ["Getting the data model right mattered more than the charts."]
},
{
  id: "parcel-guard", title: "Parcel Guard", cat: "software", year: "Fall 2026",
  role: "Project and Integration Lead", team: "Three people", tools: "Python, Webots, JavaScript",
  status: "Tested in simulation", vid: "parcel",
  line: "A simulated delivery lockbox that won’t say “secured” until the door, the bolt and the parcel all agree.",
  what: "Picture a courier shutting the box and walking off while the bolt is still jammed. The app says delivered. The box is wide open. For our cyber-physical systems class, we built a lockbox in Webots that checks what actually happened before it claims anything.",
  links: [["Team repo and setup", "https://github.com/joejimenez-lab/parcel-guard-webots"], ["Evaluation report", "https://github.com/joejimenez-lab/parcel-guard-webots/blob/main/results/REPORT.md"]],
  mine: ["Led planning and integration, and set up the original repo.", "Mapped each step of a delivery so the 3D box, the controller and the control panel all meant the same thing by “secured.”", "Ran the demo, the presentation and the report."],
  crew: ["Joe Jimenez led the simulation model and test scenarios.", "Brandon Lopez led the controller, control panel and automated tests."],
  steps: [
    ["Agree on one word", "We each had a slightly different idea of what “secured” meant. I wrote out the sequence (access, parcel, door, bolt, message) and we built toward that.", "a/parcel-box.webp", "Closed lockbox in the simulator with keypad, handle and status light."],
    ["Make it prove it", "Delivery only counts once the door sensor reads closed and the bolt sensor reads locked. Until then the box admits it isn’t secured.", "a/parcel-inside.webp", "Open lockbox with a parcel sitting inside."],
    ["Break it on purpose", "Jammed bolts, blocked doors, lost messages, a parcel sitting right on the sensor’s edge. We scripted the failures so we could run them again exactly the same way."],
    ["Let the owner recover", "The first build used fixed PINs. The next one has one-use codes from the owner, a lockdown after tampering, and a proper way out of it.", "a/parcel-lockdown.webp", "Control panel showing the box in lockdown after a hard hit."]
  ],
  nuts: [["Is there a box in the box?", "A 5 × 5 grid of sensors looks down from above, and five beams look across from the side. The box only believes there’s a parcel when both views agree, so one stuck sensor can’t fake a delivery."], ["No internet, no problem", "If the connection drops, alerts wait in a local queue and retry. The receiver recognizes repeats, so a lost reply doesn’t turn into five notifications."]],
  nums: [["50 / 50", "parcel checks correct"], ["100 / 100", "queued alerts delivered once, over 10 simulated outages"], ["35", "security checks across 11 scenario groups"]],
  numNote: "Team results from scripted simulations. A physical box would need its own testing.",
  learned: ["Read the bolt sensor as well as the door sensor. A closed door can still be unlocked.", "Most of our integration problems came from the three of us using the same word differently."],
  full: [["v/full/parcel.mp4", "a/parcel-inside.webp", "One-minute demo recorded in the simulator"]],
  toy: "lockbox"
},
{
  id: "picknic", title: "Picknic", cat: "software", year: "Fall 2026",
  role: "Project Lead", team: "Five people, 404 Group Not Found", tools: "HTML, CSS, JavaScript",
  status: "Working prototype", vid: "picknic",
  line: "A food ordering prototype that shows what you can change, what it costs, and what might trigger an allergy.",
  what: "At a restaurant counter I can ask to swap a side. Most ordering apps only give me a notes box. Picknic is our accessible ordering prototype, and it follows one meal from the menu all the way to the kitchen ticket.",
  links: [["Source on GitHub", "https://github.com/suvnset/picknic"]],
  mine: ["Led the group and split the work so five people could build at once.", "Set up the repo and app shell, and wrote the shared data format everyone built against.", "Built the checkout flow and brought the pieces together at the end."],
  crew: ["Camrynne Paul, Matthew Moc, Michael Asante and Miguel Gallardo Garibay built discovery, menu rules, customization and the dietary profile."],
  steps: [
    ["Find where it breaks", "Menus list a dozen options in the store and three in the app. The rest go into a text box and become the kitchen’s problem."],
    ["Agree on what an order is", "Before anyone styled a button, we settled what an ingredient, an option and a replacement look like as data. That’s how an allergy note can survive all the way to checkout.", "a/picknic-change.webp", "Cheeseburger screen with priced options for onions, cheese and pickles."],
    ["Say “we don’t know” out loud", "“Contains milk” and “the restaurant didn’t tell us” are different answers, so they get different messages.", "a/picknic-allergy.webp", "Hazelnut mocha with an allergy warning that matches a tree nut entry."],
    ["Ask before you swap", "If the kitchen wants to replace something, the order doesn’t change until you say yes. Saying no keeps everything as it was.", "a/picknic-ok.webp", "A staff request asking to replace Swiss cheese, with Approve and Keep mine buttons."]
  ],
  nuts: [["Built for keyboards and screen readers first", "Real radio groups, real labels, visible focus, and a live region that announces price changes. It’s plain HTML doing its job."], ["Money to the cent", "Totals are rounded to the cent after every change, so the order total always matches the lines above it."]],
  learned: ["I started out wanting to show more options. The bigger problem was changing someone’s order without asking them.", "Next I’d test the same order with a customer and a line cook and compare what each of them needs."],
  toy: "ticket"
},
{
  id: "deer-survey", title: "Deer Population Monitoring", cat: "software", year: "Fall 2026",
  role: "Deer behavior and drone sensing", team: "Four people", tools: "Python, Webots, NumPy",
  status: "Simulation and offline experiments", vid: "deer",
  line: "A simulated drone survey that counts mule deer on Catalina Island.",
  what: "Fly a drone over an island and count the deer. Easy, until the same deer walks through twice, one hides under a tree, and a warm rock looks convincingly deer-like. We built the survey in simulation so we could study those mistakes on repeat.",
  links: [["Team repo", "https://github.com/Martinez474/DeerPopulationMonitoring"], ["My thermal commit", "https://github.com/Martinez474/DeerPopulationMonitoring/commit/6e301df778e6ed8c61b521d512af1a7d545bf517"], ["My recognition commit", "https://github.com/Martinez474/DeerPopulationMonitoring/commit/e50c10818d9b209044d0243f565c667897c64855"]],
  mine: ["Wrote the deer: they idle, graze, get alert and wander off.", "Built the recognition and recording code for the hand-flown drone.", "Made the simulated thermal camera and the detector that looks for warm spots."],
  crew: ["Teammates built the Catalina terrain and forest, the patrol route, the YOLO detector and a dashboard prototype."],
  steps: [
    ["Put deer on an island", "The team turned real elevation data into terrain, and I gave the deer something to do on it.", "a/deer-map.webp", "Color-coded elevation map of Catalina Island."],
    ["Count what the camera sees", "The first tracker counted labeled deer in frame and saved the photo, position and heading.", "a/deer-rgb.webp", "Drone camera view of deer on a green hillside, with a counter reading six deer visible."],
    ["Look for heat instead", "A real camera doesn’t get labels. I simulated surface temperature and searched for patches warmer than the ground around them. Shrubs in the sun were a problem.", "a/deer-thermal.webp", "The simulated thermal view: warm deer in yellow against purple ground."],
    ["Same deer, or new deer?", "I tried linking sightings across passes. Fewer tracks felt like progress until I checked them, and some had quietly merged two different deer."]
  ],
  nuts: [["Local contrast beats a fixed number", "Hot ground at noon is warmer than a deer at dawn, so a minimum temperature isn’t enough. A patch also has to be warmer than the ground around it."], ["Undecided is an answer", "When two matches were close, the linker left them open and flagged them for a person."]],
  nums: [["82 → 5", "unmatched heat spots after tuning, over 203 frames"], ["73 → 39 ms", "thermal processing per frame"], ["25 → 18", "tracks after linking, for 9 actual deer"]],
  numNote: "All results are from simulation or offline tests.",
  full: [["v/full/deer.mp4", "a/deer-thermal.webp", "Screen recording of the drone view, switching between color and thermal (no sound)"]],
  learned: ["Fewer tracks looked like an improvement until I checked them. Some had merged two different deer.", "This would need real field data before anyone relied on it."]
},
{
  id: "makibaka", title: "Makibaka", cat: "production", year: "Fall 2026",
  role: "Director of PACE", team: "Co-directed with Bianca Garcia and Cheyenne Simon", tools: "",
  status: "Performed Fall 2026", img: "a/makibaka.webp", tall: true,
  line: "The 2026 Fall Pilipinx American Culture Festival (PACF): a Tagalog Mass, six dances, a choir and dinner.",
  what: "The full theme was “Makibaka, Huwag Matakot,” or “Fight, do not be afraid.” Its argument was that celebrating who you are can be an act of resistance on its own. I came back to Troy Philippines to help direct it, and ended up in the show.",
  links: [["Watch the festival", "https://youtu.be/o8HX_QI-2ts"]],
  mine: ["Co-directed the festival that opens Troy Philippines’ culture season and Pilipinx American History Month (PAHM).", "Led marketing and recruitment on the directing team.", "Coordinated La Jota, a partner dance performed with bamboo castanets.", "Danced in Singkil."],
  crew: ["Each dance had its own coordinators and a cast of students who learned it for the night.", "Troy Phi Voices sang, and the Caruso Catholic Center hosted."],
  steps: [], nuts: [], learned: []
},
{
  id: "photo-diary", title: "Photo Diary", cat: "software", year: "2024, rebuilt 2026",
  role: "Full-stack developer, front-end focus", team: "Class team, then a solo rebuild", tools: "Java, Tomcat, MySQL, Leaflet, Docker",
  status: "Runs locally", vid: "photodiary",
  line: "A photo diary you browse on a map.",
  what: "This started as a group project for USC’s software development class. Two years later I rebuilt the front end and packaged it so it starts with one command and sample data.",
  links: [["Source on GitHub", "https://github.com/suvnset/Photo-Diary"]],
  mine: ["Front-end work on the original, plus Java and JDBC for posts and accounts.", "The 2026 rebuild: new interface, map, list, filters and privacy states.", "A Docker setup with sample accounts and real photos."],
  crew: ["My CSCI 201 teammates and I built the first version together: accounts, uploads, database and pages."],
  steps: [
    ["2024: the class version", "Login, upload, privacy, done. The create page asked you to type in your own latitude and longitude.", "a/pd-old-create.webp", "The original create page: a pink bar, bare inputs and fields for longitude and latitude."],
    ["2026: start from the map", "I kept the idea and most of the logic, then made the map the front door. Pins are colored by who can see them.", "a/pd-pin.webp", "Rebuilt map with a selected pin opening a photo preview."],
    ["Add sample data", "The new version ships with real posts, so you can look around before you sign up.", "a/pd-list.webp", "List of recent memories with photos, captions and filters."],
    ["Fix the form", "A “use current location” button replaced the coordinate fields.", "a/pd-create.webp", "Rebuilt create page with photo preview, location button and privacy choices."]
  ],
  nuts: [["Who gets to see this?", "Public, friends or just me. The map and the list leave out posts you’re not meant to see, and guests only get public ones."], ["One command", "Maven builds it, Tomcat serves it, MySQL loads its own schema and sample data."]],
  learned: ["Starting from a map made old photos easier to find than a list did.", "Going back to old code showed me how much my front-end work had changed."],
  shots: [["a/pd-login.webp", "Rebuilt login page with a graduation photo.", "Rebuilt login page"], ["a/pd-entry.webp", "A single diary entry with photo and caption.", "A single entry"]]
},
{
  id: "glorgo", title: "Glorgo’s Microplastics Mine", cat: "game", year: "2025–26",
  role: "QA Engineer Lead", team: "Nearly 80 people, USC Advanced Games Project", tools: "Unity, Python, Google Cloud, Apps Script",
  status: "Free on Steam", vid: "glorgo",
  line: "I led QA on a year-long alien mining game and built the Discord bot that kept its bugs from getting lost.",
  what: "An incremental game about running an alien mining operation while plastic beasts live underneath it. I ran QA for the whole year: test plans, bug triage, and notes from faculty reviews every two weeks.",
  links: [["Glorgo on Steam", "https://store.steampowered.com/app/4246790/Glorgos_Microplastics_Mine/"]],
  mine: ["Led weekly QA: assigned testing, taught people to write reports an engineer could use, and retested every fix.", "Built the Glorgo bot in Python, hosted it on Google Cloud, and wired it to our bug sheet through Apps Script.", "Root-caused and fixed bugs alongside engineering instead of only filing them.", "Took notes at faculty and industry reviews, then turned them into tasks."],
  crew: ["Engineering, design, art, audio and production were each their own department.", "I worked with the usability lead on play metrics and the engineering lead on causes and fixes."],
  steps: [
    ["Reporting a bug took too long", "You had to leave Discord, find a Google Form and fill out every field. It was easier to mention the bug in chat, and chat scrolls away.", "a/glorgo-sheet.webp", "Bug tracker spreadsheet with IDs, timestamps and reproduction steps."],
    ["So I moved the form into the chat", "Type !bug, describe it, attach a screenshot. Glorgo replies with an ID and adds the row to the sheet. The bar for reporting dropped to one sentence.", "a/glorgo-bug.webp", "A teammate reports skeleton limbs rendering behind fog, and the Glorgo bot replies that bug B86 is logged."],
    ["Then the bot closed the loop", "!buglist shows what’s still open and !bugfix B84 marks it done. Engineers could update the tracker without ever opening the tracker.", "a/glorgo-list.webp", "The !buglist command returning a list of open bugs."],
    ["And we shipped", "The team released it on Steam and presented at USC Games Expo in May 2026.", "a/glorgo-team.webp", "The Glorgo team on stage in front of the game’s title at USC Games Expo."]
  ],
  nuts: [["The build pipeline, from QA’s side", "Every build went through intake, a smoke test, regression, focused testing, then a green light. Tying each bug to a build version is how we could tell a new bug from an old one coming back."], ["Bot plumbing", "Discord command, Python handler, Apps Script endpoint, Sheets row. The sheet stayed the source of truth so producers could sort and filter it."]],
  learned: ["Bug reporting has to happen where the team already talks. For us that was Discord.", "Fixing bugs myself taught me which details belong in a report."],
  full: [["v/full/glorgo.mp4", "a/glorgo-cover.webp", "Official USC Games Expo 2026 trailer"]],
  toy: "bugbot"
},
{
  id: "pagkakaisa", title: "Pagkakaisa", cat: "production", year: "2025–26",
  role: "Co-writer and rehearsal support", team: "Co-written with Angelica Baclig", tools: "Google Docs",
  status: "Performed in the 2025–26 season", img: "a/pagkakaisa.webp",
  line: "A play about a Filipino Studies class, and who gets to decide what’s in it.",
  what: "The year after Pamana, I came back as a writer. Pagkakaisa (solidarity) follows a group of friends when their university launches its first Filipino Studies class without really asking the Filipinos. Other people directed this one.",
  links: [["Watch the full show", "https://youtu.be/tZUCbq2vEcY"], ["Read the script (PDF)", "assets/pacn/docs/pagkakaisa-full-script.pdf"]],
  mine: ["Co-wrote all nine scenes with Angelica.", "Wrote character notes and audition sides.", "Helped in rehearsal with pacing and transitions."],
  crew: ["Angelica Baclig co-wrote the script.", "That year’s PACE Directors directed the show."],
  steps: [
    ["Pick an argument", "We wanted a story where everyone loves the same culture and still disagrees about it. That felt true."],
    ["Give everyone a reason", "JP worries about belonging. Raf is tired of Mindanao being an afterthought. Krys is learning to speak up. Nobody is the villain."],
    ["Write around the dances", "Tinikling, singkil, cariñosa, hip-hop: each scene had to end where the next dance could begin, with enough time for someone to change a whole outfit."],
    ["Support, don’t steer", "I’d directed the year before, so my job in rehearsal was to be useful and then get out of the way.", "a/pagkakaisa.webp", "Pagkakaisa art: people carrying a house together under hand-drawn lettering."]
  ],
  nuts: [["The picture on the poster", "Neighbors carrying a house together is bayanihan, a Filipino image of community and solidarity."]],
  learned: ["After directing the year before, I had to learn to stay out of the directors’ way.", "Co-writing meant explaining every line out loud, and plenty of mine got cut."]
},
{
  id: "routing-lab", title: "Reliable Routing Lab", cat: "software", year: "Spring 2026",
  role: "Systems programmer", team: "Just me, for CSCI 353", tools: "C++11, TCP sockets, pthreads, Linux",
  status: "Course lab, source kept private", vid: "routing",
  line: "A small network of programs that find routes to each other and deliver messages reliably.",
  what: "Each node is its own program. They say hello to their neighbors, gossip about who’s connected, work out a route, and then deliver messages one byte at a time through a network that’s allowed to lose them.",
  links: [],
  mine: ["All of the lab: connections, link-state flooding, routing, reliable delivery, traceroute and an echo app."],
  crew: [],
  steps: [
    ["Say hello", "Every node both listens and connects. I had to handle two programs calling each other at the same time.", "a/routing.webp", "Linux desktop with C++ source and several terminals running network nodes."],
    ["Spread the word", "When something changes, tell your neighbors, who tell theirs. Remember what you’ve already heard, or the gossip never ends."],
    ["Pick a route", "Each node runs a breadth-first search over what it knows and keeps only the next hop."],
    ["Assume it got lost", "Number each message, wait for a reply, and send it again if none comes. Then make sure a late reply doesn’t deliver it twice."]
  ],
  nuts: [["Dropping offline nodes", "A node that goes offline has to be pruned from the graph, or the others keep sending messages to it."], ["Debug commands", "Commands like netgraph, forwarding and traceroute ask a node what it believes. Most of my bugs came from a node holding outdated information."]],
  learned: ["One missing lock caused bugs that only showed up some of the time.", "Clear logs were the only way to follow several programs at once."],
  toy: "terminal"
},
{
  id: "qbert", title: "Q*bert Engine", cat: "game", year: "Spring 2026",
  role: "Gameplay and engine programmer", team: "Just me, for TAC 485", tools: "C++, SDL3, HLSL, CMake",
  status: "Course final, source kept private", vid: "qbert",
  line: "A Q*bert remake in C++, built on the engine we wrote that semester.",
  what: "For our game engines final we were handed models, textures and an engine we’d been building on all semester. I wrote the game: the pyramid, the hops, the color changes, the falling, and the enemies.",
  links: [],
  mine: ["All gameplay code: board, movement, hazards, snake, collisions, win and reset.", "Matched cube colors to the board state in a shader."],
  crew: ["The course supplied the art and the engine’s starting framework."],
  steps: [
    ["Seven rows, 28 cubes", "The board is generated, and each cube knows its row, column and color. Everything else asks the board."],
    ["Hop, don’t slide", "Movement is a straight line plus a sine wave for height. It’s a few lines of code and most of the game’s feel."],
    ["Let you fall", "Jumping off the edge isn’t blocked. You fall and respawn."],
    ["Release the snake", "A purple ball bounces to the bottom, waits a beat and hatches. From then on it always picks the hop that lands closest to you.", "v/qbert.webp", "The cube pyramid mid-game with the player, red balls and changed tiles."]
  ],
  nuts: [["States all the way down", "Balls and snake each move through waiting, jumping, falling and hatching. When something misbehaved, I only had to ask which state it was in."], ["Reusing the balls", "Red balls are recycled instead of created and destroyed, so the pyramid never runs out or slows down."]],
  learned: ["Writing engine code helped me understand what Unity does for me.", "Having every system use the same coordinates prevented a lot of bugs."],
  full: [["v/full/qbert.mp4", "v/qbert.webp", "Gameplay recording (no sound)"]]
},
{
  id: "neuromancer", title: "Neuromancer", cat: "game", year: "Fall 2025",
  role: "Gameplay Programmer", team: "Open Alpha cohort, 20+ developers", tools: "Unity, C#, GitHub",
  status: "Playable on itch.io", vid: "neuromancer",
  line: "You play an evil wizard who counsels his defeated minions.",
  what: "Each day, defeated monsters sit down in your office and tell you what’s wrong. You pick a response from the book or mix them a potion to raise their morale. (No relation to the William Gibson novel.)",
  links: [["Play it on itch.io", "https://open-alpha-usc.itch.io/neuromancer"]],
  mine: ["Built the settings: a volume mixer, sound effects manager, and video options.", "Worked on the dialogue pages and got audio playing in the dialogue scene.", "Helped newer programmers with Unity, C# and merge conflicts."],
  crew: ["Other programmers built potions, the day cycle, XP and endings.", "Designers, artists and writers made the monsters worth listening to."],
  steps: [
    ["Volume first", "I started with the volume settings."],
    ["Give the game ears", "Then a mixer and a small sound manager, so anyone on the team could play an effect without setting up their own audio source.", "a/neuro-room.webp", "Sunlit wizard’s office with a chest, shelves of potions and a broom."],
    ["Get the monsters talking", "Next came dialogue pages: long lines split up, advanced one at a time, with sound underneath."],
    ["Finish the shell", "Resolution, fullscreen and quality settings went in during November, and the cohort wrapped in December.", "a/neuro-ending.webp", "Good ending comic: heroes and monsters hugging and laughing together."]
  ],
  nuts: [["One place for sound", "Effects go through a single manager and volumes go through a mixer. One slider, every sound, no hunting through scenes."], ["Pages, not paragraphs", "Dialogue is split into pages, so a monster with a lot of feelings never runs off the edge of its speech bubble."]],
  learned: ["Players mostly notice settings when they’re missing, so I plan for them early now.", "When I mentor, I ask what someone expected their code to do before I say anything else."],
  full: [["v/full/neuromancer.mp4", "a/neuro-cover.webp", "Official trailer"]]
},
{
  id: "cafe-noir", title: "Cafe Noir", cat: "game", year: "Fall 2025",
  role: "Solo developer", team: "Just me", tools: "Unity, C#",
  status: "Playable build (coming soon)", img: "a/cafe-cover.webp",
  line: "A pixel-art murder mystery in a small town, played over three days and nights.",
  what: "Three days, three nights, nine locals with opinions. You wander around, talk to everybody, and accuse someone at the end. I made it alone for a mobile games class, with one commit message that just says “Almost Done Omg.”",
  links: [],
  mine: ["Everything in code: movement, doors, dialogue, the clock, music, menus, the accusation and both endings.", "38 dialogue assets, so everyone has something different to say each night."],
  crew: [],
  steps: [
    ["Build a town you want to walk around", "Tile movement, doors that lead somewhere, and a cafe in the middle of it all.", "a/cafe-town.webp", "Player standing outside the cafe at 9:06 AM on day one, with joystick and interact button."],
    ["Teach it to tell time", "A clock drives everything: light, music, who’s around and what they’ll admit to."],
    ["Let people change their story", "Each character has a line for the day and one for each night. The bartender on night one is not the bartender on night three."],
    ["Make you commit", "Accusing someone asks if you’re sure. Then it plays the ending you earned.", "a/cafe-cover.webp", "Cafe Noir title screen: chunky pixel letters over an autumn storefront."]
  ],
  nuts: [["Finding the right line", "Dialogue is looked up by character and time of day, so adding a conversation means adding a file."], ["Thumb or keyboard", "The on-screen joystick and the arrow keys feed the same movement code, so it plays the same on a phone or a laptop."]],
  learned: ["Working alone, I had to pick features by how long they would take.", "The culprit is the same every time. Randomizing it is the first thing I’d add."]
},
{
  id: "earthline-protocol", title: "Earthline Protocol", cat: "game", year: "Summer 2025",
  role: "Game Designer and Programmer", team: "Six people, remote", tools: "Unity, C#, Git",
  status: "Released on itch.io", img: "a/earth-cover.webp",
  line: "Tower defense where the towers are animals and the enemy is extreme weather.",
  what: "Six weeks, six people, one climate jam. You protect a city from tornadoes and wildfires with animals running clean-energy gadgets, while the global temperature creeps up behind you.",
  links: [["Play it on itch.io", "https://ibrower.itch.io/earthline-protocol"], ["Design document (PDF)", "assets/earthline-protocol/tower-defense-design-document.pdf"]],
  mine: ["Worked on tower placement and abilities, menus, the tutorial, and camera controls.", "Made the interface show all three ways you can lose.", "Helped get more than six playable builds out in six weeks."],
  crew: ["The six of us split programming, design, art and audio."],
  steps: [
    ["Pick a familiar shape", "Climate change is a lot. Tower defense is something people already know how to play, so we let the genre do the explaining."],
    ["Give each animal a job", "The beaver blocks, the wasp stings, the polar bear handles air conditioning. You can tell what a tower does by how it moves."],
    ["Show the pressure", "City health, waves and temperature are all on screen all the time, because losing should never be a surprise."],
    ["Ship it", "Our prototype ranked #2 in Use of Themes and #2 in Well Planned Production in IndieCade’s Climate Jam prototype round."]
  ],
  nuts: [["Temperature as a timer", "The world starts at 56 degrees and keeps warming, so it works as a timer that players can slow down."], ["Areas of effect", "Some towers hit one target and some hit everyone nearby, and both use the same projectile code with a different idea of “nearby.”"]],
  learned: ["Putting climate change into the mechanics worked better than explaining it in text.", "A shared plan kept six remote people moving."],
  sprites: [["a/tw-beaver.png", "Barricading Beaver", 5], ["a/tw-carbon.png", "Carbon Capture", 5], ["a/tw-planter.png", "Flying Planter", 5], ["a/tw-polar.png", "Polar Air Solutions", 5], ["a/tw-purifier.png", "Saltwater Purifier", 5], ["a/tw-wasp.png", "W.A.S.P.", 5]]
},
{
  id: "open-your-browser", title: "Open Your Browser", cat: "game", year: "Spring 2025",
  role: "Gameplay Programmer", team: "Open Alpha cohort, 20+ developers", tools: "Unity, C#, Azure DevOps",
  status: "Playable on itch.io", vid: "oyb",
  line: "A point-and-click game set on a crashing computer. You sent the wrong portfolio to your dream school and have to get it back.",
  what: "The whole game happens on a collapsing desktop: popups, CAPTCHAs, a RAM bar that keeps filling up. I programmed the start of the cookie game, where “Accept all cookies?” turns into cookies being thrown at you in time with a song.",
  links: [["Play it on itch.io", "https://open-alpha-usc.itch.io/open-your-browser"]],
  mine: ["Wrote the cookie game’s core: cookies launch at timestamps read from a text file and checked against the song’s own playback time.", "Set up the toss physics and the click detection the rest of the minigame grew from.", "Worked on the desktop clock and fixed late-production bugs."],
  crew: ["Teammates added scoring, more throwing patterns, the cookies splitting in half, and the link between clicked cookies and RAM.", "Other groups built the runner, CAPTCHA, popup and boss fight minigames."],
  steps: [
    ["Start with the joke", "Everyone clicks “accept all cookies” without reading it. We wanted that to have consequences.", "a/oyb-prompt.webp", "A browser popup asking to accept all cookies, with cookies around it."],
    ["Get cookies on the beat", "My first version read a list of times from a file, watched the audio source, and threw a cookie whenever the song passed the next time. The script was called FruitNinja.cs.", "a/oyb-toss.webp", "Cookies flying across the pastel field of the cookie minigame."],
    ["Hand it over", "Because the timing lived in one small loop, teammates could stack scoring and new throw patterns on top of it over the next month without touching the clock."],
    ["Everything feeds the RAM bar", "By the end, each clicked cookie gave you memory back. Everything on screen affected the same meter, and the meter was what ended the run.", "a/oyb-popups.webp", "The fake desktop buried in popup windows."]
  ],
  nuts: [["Why the song keeps time", "Counting frames drifts. If the game hitches, the music keeps going, and after a minute the cookies are behind the song. Asking the audio source “where are you?” every frame means a hitch can’t add up."], ["Timestamps in a text file", "Retiming the level meant editing numbers in a text file. Nobody had to open my code to change the beat, which was better for everyone."]],
  learned: ["Reading the beat times from a file let other people retime the level without touching my code.", "Eight teammates ended up extending that script, so keeping it small paid off."],
  full: [["v/full/oyb.mp4", "v/oyb.webp", "Official trailer"]],
  shots: [["a/oyb-boss.webp", "A boss made of taped-together fan art with googly eyes and dotted tentacles.", "The final boss, built from the fan art you submitted"]],
  toy: "cookies"
},
{
  id: "pamana", title: "Pamana", cat: "production", year: "2024–25",
  role: "PACE Director and Playwright", team: "Co-directed with Derek Ann and Ivan Recinto", tools: "A 36-page script and a cue sheet",
  status: "Performed April 2025", vid: "pamana",
  line: "I wrote and directed the play at the center of USC’s Pilipinx American Culture Night.",
  what: "PACN is a full evening of dance, music and theater that Troy Philippines puts on every spring. For the organization’s 50th year, our theme was pamana: heritage, the things handed down to you. I wrote the play, ran rehearsals, and helped run the whole season, starting with our fall culture festival.",
  links: [["Watch the full show", "https://youtu.be/O_1Z_HDG8jw"], ["Watch the fall festival", "https://youtu.be/WH2e4sWeCoQ"], ["Read the script (PDF)", "assets/pacn/docs/pamana-full-script.pdf"], ["Show program (PDF)", "assets/pacn/docs/pamana-full-program.pdf"]],
  mine: ["Wrote the 36-page script, from childhood friends in Tagaytay to a homecoming.", "Directed weekly rehearsals and gave actors goals to play instead of lines to recite.", "Mapped the script to lights, sound, entrances and dance transitions.", "Co-ran the season: venues, funding, casting, schedules, and handoff notes for whoever came next."],
  crew: ["My co-directors, our interns and the dance coordinators carried a huge share of this.", "The dances and vocal pieces belong to the coordinators and performers who built them."],
  steps: [
    ["Open with a festival", "PACF, our fall festival, introduced the theme months before the show.", "a/pacf.webp", "Dancers in barong and white dresses performing at the fall culture festival."],
    ["Write for a stage that has to dance", "The story follows Carlos and AJ, two kids who grow up and apart across an ocean. Eight scenes, with room between them for full dance numbers and quick changes.", "a/pamana-program.webp", "Pamana program cover: yellow script lettering over a bright Philippine landscape."],
    ["Rehearse the people, then the lines", "I’d ask what a character wanted from the other person in the scene. The line readings mostly fixed themselves after that."],
    ["Plan the show night", "We ran it from a cue sheet and scene plan, with one tech rehearsal before the live show.", "a/pamana-stage.webp", "Performers lined up on the Pamana stage under spotlights, seen from behind the audience."]
  ],
  nuts: [["The cue map", "Every scene had its setting, light, sound and transitions written down in one document, from golden-hour childhood to the last sunrise. The crew could follow the story without having to memorize the play."], ["Handoff", "Student leadership turns over quickly, so we left templates, timelines and notes for the next directors."]],
  learned: ["Directing used the same skills as QA: watch closely, describe exactly what I saw, and run it again.", "I joined Troy Philippines as an intern because I felt far from Filipino culture. Working on this show changed that."],
  shots: [["a/pamana-flyer.webp", "PACN 2025 flyer with two illustrated dancers.", "The invitation"], ["a/pamana-letter.webp", "Letter from the directors in the printed program.", "Our letter in the program"], ["a/pacf-program.webp", "PACF 24 program designed as a postage stamp.", "The fall festival program"]]
},
{
  id: "scythe-of-sidereal", title: "Scythe of Sidereal", cat: "game", year: "Fall 2024",
  role: "Game Developer", team: "Myself and Riki Lopez, plus composers at Berklee", tools: "Unity, C#, Perforce",
  status: "Playable on itch.io", vid: "scythe",
  line: "A 2D action game about an exorcist who can throw his scythe, but has to go and get it back.",
  what: "A 2D action survival game a partner and I made in one semester. You’re Scylax, clearing a mansion wave by wave. You can swing the scythe up close or throw it across the room, and while it’s gone you’re stuck with a much smaller blade.",
  links: [["Play it on itch.io", "https://suvnset.itch.io/scythe-of-sidereal"]],
  mine: ["Built the combat loop: scythe swing, scythe throw, the backup blade, and a beam you charge with kills.", "Animated the player: idle, run, roll and float.", "Wrote the audio notes for our Berklee collaborators and hooked their sounds into combat.", "Turned playtest feedback into a list we could actually finish."],
  crew: ["Between the two of us, levels, enemies, art and UI were shared.", "Our Berklee collaborators made the music and sound effects."],
  steps: [
    ["Find the decision", "A scythe that only swings is just a sword. Once you could throw it, every attack became a question: big hit now, or keep it in hand?"],
    ["Put it in front of people", "Sixteen people filled out our playtest survey. They liked the combat. They also couldn’t always tell what they were aiming at, or whether they’d hit it."],
    ["Fix the feeling", "We put the last stretch into clearer cues, stronger hits and health that comes back."],
    ["Cut the scope", "The pitch had more bosses and deeper progression. We had one semester, so we cut both and finished the game.", "a/scythe-title.webp", "Scythe of Sidereal title screen: a moonlit mansion with a scythe through the logo."]
  ],
  nuts: [["Being without your weapon", "The player script tracks whether the scythe is missing. That one flag switches your attack, your risk and your next ten seconds."], ["Four movements, four shapes", "Idle, run, roll and float each have their own silhouette, so you can tell what Scylax is doing even when the screen is full of demons."]],
  nums: [["4.29 / 5", "“I felt able to beat the enemies”"], ["4.15 / 5", "enjoyed playing"], ["4.00 / 5", "enjoyed the combat"]],
  numNote: "Averages from 16 playtest surveys.",
  learned: ["Watching people play without explaining anything was the fastest way to find the unclear parts.", "We finished the game because we were willing to cut features."],
  full: [["v/full/scythe.mp4", "a/scythe-title.webp", "Release candidate trailer"]],
  sprites: [["a/sp-idle.png", "Idle", 4], ["a/sp-running.png", "Run", 4], ["a/sp-rolling.png", "Roll", 13], ["a/sp-float.png", "Float", 4]]
},
{
  id: "yokai-paradox", title: "Yokai Paradox", cat: "game", year: "Fall 2023",
  role: "Game Designer, playtest and usability lead", team: "Four people", tools: "Paper prototyping",
  status: "Tabletop prototype", img: "a/yokai-cover.webp",
  line: "A two-sided board game about a haunted museum. Flip the board and the rules change.",
  what: "Three underpaid exorcists are stuck in a museum with a yokai named Aiko. The board flips over and the rules change with it. The second part took a few weeks to get right.",
  links: [["Rulebook (PDF)", "assets/board-games/yokai/yokai-paradox-rules.pdf"], ["Presentation (PDF)", "assets/board-games/yokai/yokai-paradox-presentation.pdf"]],
  mine: ["Ran the playtests, took the notes, and turned confusion into changes.", "Rewrote rules, setup steps and diagrams until strangers could start without us."],
  crew: ["Designed and built with Ray Pan, Chloe Wang and Annie Yan."],
  steps: [
    ["Week 12: six hours, zero games", "We built the first prototype from 6 p.m. to midnight and then discovered it couldn’t be played. The two sides of the board had nothing to do with each other."],
    ["Week 13: let people be confused", "Our first class playtest confirmed it. I wrote down every spot where someone got stuck."],
    ["Week 14: “finally playable!”", "That’s a direct quote from our slides. Simpler rules, a real setup guide, diagrams and a backstory that explained why you were there."],
    ["Final class", "The version we put in front of everyone at the end, with the setup guide doing the talking instead of us.", "a/yokai-final.webp", "Players laughing and reaching over the final board."]
  ],
  nuts: [["The rulebook is the interface", "A board game can’t block an illegal move the way software can, so the rulebook has to prevent the confusion."]],
  learned: ["My takeaway from our final presentation was to run as many playtests as possible and take people’s feedback seriously. I still run QA that way."]
},
{
  id: "hansel-vs-gretel", title: "Hansel vs. Gretel", cat: "game", year: "Fall 2023",
  role: "Game Designer and Artist", team: "Four people", tools: "Cards, a table, thumbs",
  status: "Tabletop prototype", img: "a/hansel-cover.webp",
  line: "Escape the witch’s house by being better than your sibling at thumb war.",
  what: "We rolled dice for our design constraints and got: one versus one, physical dexterity, based on a fairy tale, solved by a guess. This is what happens when you take all four of those seriously.",
  links: [["Card set (PDF)", "assets/board-games/hansel-vs-gretel/hansel-vs-gretel-cards.pdf"], ["Presentation (PDF)", "assets/board-games/hansel-vs-gretel/hansel-vs-gretel-mechanics-presentation.pdf"]],
  mine: ["Game design and art for the cards and board.", "Helped run two rounds of playtests and rework what they broke."],
  crew: ["Designed and built with David Han, Ray Pan and Anooj Vadodkar."],
  steps: [
    ["Roll four constraints", "Dexterity and deduction don’t obviously go together. We made the physical challenges earn you hints for the guess.", "a/hansel-table.webp", "Three classmates talking over cards at a table."],
    ["First playtest: push-ups were a mistake", "People had fun, just not with those. Push-ups, planks and arm wrestling test strength, and we’d promised dexterity.", "a/hansel-floor.webp", "Players resting on the floor after the physical challenges."],
    ["Second playtest: show, don’t tell", "Not everyone grew up with the same playground games. We added pictures, and the rules mostly explained themselves.", "a/hansel-second.webp", "Players leaning over the prototype during the second playtest."],
    ["Tune the comeback", "We gave better hints late so losing players had a chance. It overcorrected, and the last hint pretty much gave it away. Noted for next time."]
  ],
  nuts: [["We kept score on ourselves", "Both playtests used the same questions, so we could compare enjoyment, clarity and difficulty instead of arguing about vibes."]],
  learned: ["Players skip reading, so we added pictures.", "Starting with too many ideas made cutting easier."]
},
{
  id: "race-against-thieves", title: "Race Against Thieves", cat: "game", year: "Fall 2023",
  role: "Game Designer, art support", team: "Class team", tools: "Board and cards",
  status: "Board game mod", img: "a/race-cover.webp",
  line: "A museum heist board game where players fight over one jewel.",
  what: "A mod of the board game Up the River. You’re all thieves racing out of a museum with one jewel between you. The first version had no tension.",
  links: [["Presentation (PDF)", "assets/board-games/race-against-thieves/race-against-thieves-presentation.pdf"]],
  mine: ["Helped design the mechanics and make the board and cards.", "Observed playtests and helped revise the rules between them."],
  crew: ["Designed and built with my team in CTIN 488."],
  steps: [
    ["Sketch it", "Lasers, guards and a jewel, drawn on whatever paper was closest."],
    ["Play it ourselves", "We had fun. We were also the designers, so that didn’t count."],
    ["Watch the class play it", "Everyone understood it. Nobody was nervous. For a heist, that’s a problem."],
    ["Let people fight over the jewel", "New rules let you battle for it. We took that version to strangers outside of class, and the tension finally showed up."]
  ],
  nuts: [["The disguise card incident", "One card was so strong that it caused real frustration and real laughter, sometimes in the same turn. Next time we’d limit how many are in the deck."]],
  learned: ["The game needed ways for players to interfere with each other.", "Strangers gave us more honest feedback than classmates did."]
}
];

// smaller projects
const LABS = [
  ["Bloom pipeline", "Bright-pass, downsample, two-way blur, add it back."],
  ["Job system", "Four worker threads and a queue, animating skeletons in parallel without stepping on each other."],
  ["Skeletal animation", "Reads bones and keyframes from JSON and blends them into a moving character."],
  ["Portal-style lab", "Turrets, energy pellets, and a cooldown so you don’t teleport forever."],
  ["Clash-style AI", "Troops that pick a target by value and distance, then go after it."],
  ["Noise monitor", "Learns how loud a room normally is and complains when you’re louder."],
  ["Game sales explorer", "Cleans 8,896 games and guesses how well a new one would sell."]
];

// photo and poster gallery
const DESIGN = [
  { key: "posters", label: "Posters", items: [
    ["dream-ivory", 1080, 1350, "Black-and-white tracklist poster with torn paper, halftone portraits and ink splatter."],
    ["beabadoobee", 1545, 2000, "Editorial layout of beabadoobee in a white fur hat with stacked black type and red marks."],
    ["hirono", 1080, 1350, "Kraft-paper poster with three cutout Hirono figures and taped notes."],
    ["tokyo", 1545, 2000, "Red risograph-style poster of Tokyo Tower, a torii gate and a pagoda."] ] },
  { key: "esports", label: "Esports", items: [
    ["ow-tryouts", 1080, 1350, "Tryout poster with five Overwatch heroes in black and white on orange."],
    ["lol-irvine", 1080, 1350, "Red match graphic with a glowing League of Legends champion and the date Feb 10."],
    ["razer", 1080, 1350, "Guest speaker poster for Mateus Portilho in Razer green."],
    ["vct", 1440, 1080, "Red, black and white watch party graphic with outlined type."],
    ["lcs", 1920, 960, "League of Legends watch party banner with four champion panels."],
    ["video:starting", 1920, 1080, "Animated stream screen for USC versus UCLA that reads Starting Soon."],
    ["video:intermission", 1920, 1080, "Animated stream screen for USC versus UCLA that reads Intermission."],
    ["ow-map", 1920, 1080, "Broadcast overlay with five map slots in red and blue."],
    ["rivals-select", 1920, 1080, "Broadcast overlay splitting Team USC and Team UCLA."] ] },
  { key: "community", label: "Community", items: [
    ["kasibulan", 1545, 2000, "Cream event poster with ornate lettering and line-drawn flowers."],
    ["harana", 1506, 2155, "Street-lit poster reading Harana Across the Multiverse in stretched, chrome-colored letters with googly eyes."],
    ["larry-itliong", 1080, 1350, "Notebook collage for Larry Itliong Day with taped photos, a small television and a map of the Philippines."],
    ["mid-autumn", 1080, 1350, "Mid-Autumn Moon Celebration poster with paper lanterns, rabbits and torn-paper photos."],
    ["larry-vendors", 1080, 1350, "Illustration of a street food cart under a red umbrella with customers around it."],
    ["baybayin", 1080, 1350, "Invitation card for a Baybayin event sliding out of a wax-sealed envelope."],
    ["eboard", 1080, 1350, "Old-desktop collage with a group photo in a browser window and koi swimming past."],
    ["pacn-headshot", 1600, 2400, "Portrait of a cast member in a white top in a warm arcade."] ] },
  { key: "photos", label: "Photos", items: [
    ["blue-shadow", 1400, 1782, "Figure curled up in blue light with a hand’s shadow above."],
    ["tunnel-night", 2400, 1600, "Cars in an orange-lit tunnel with streaking lights."],
    ["giya", 1600, 2400, "Portrait of a woman leaning on a tree in golden light."],
    ["mist", 2400, 1600, "Low fog over dark trees and a field."],
    ["sunset", 2400, 1600, "Palm trees and a traffic light against an orange sunset."],
    ["durnast", 2400, 1800, "Quiet village road with a house and a yellow town sign."],
    ["solar", 2400, 1568, "Clouds over a hillside of solar panels."],
    ["tunnel-day", 2400, 1483, "View out of a tunnel toward green hills and traffic."] ] }
];

// endless collages
const SPREADS = [
  { label: "Sophomore year", items: [
    ["soph-1", 1440, 1080, "Guico in a fitting room mirror, taking a photo."],
    ["soph-2", 1440, 1080, "The word YEAR in tall outlines with SOPHOMORE warped across it."],
    ["soph-3", 1440, 1080, "Friends in a burger shop, white silhouettes cut out of a photo, and the edge of an In-N-Out."],
    ["soph-4", 1440, 1080, "Friends facing an In-N-Out in negative, two white silhouettes and a light leak."],
    ["soph-5", 1440, 1080, "Two people cut out against black film grain."],
    ["soph-6", 1440, 1080, "Two people in hoodies from behind, burning into an orange light leak."],
    ["soph-7", 1440, 1080, "Five friends on a hillside inside a hand-drawn star."]] },
  { label: "Junior year", items: [
    ["junior-1", 5400, 1350, "A mirror portrait, photos on a negative of a pond, a page about the word guap, a page titled FITS with three outfits, and PACF contact sheets."],
    ["junior-2", 5400, 1350, "Film burns, a contact sheet of friends, four cafes, and Semester Five beside a stack of old TVs."]] },
  { label: "Graduation", items: [
    ["grad-1", 5400, 1350, "Guico leaning back in an office chair, five graduates in gowns, a close-up of a Class of 2026 stole, and Guico on a staircase."],
    ["grad-2", 5400, 1350, "Friends circling a statue inside a film frame, two graduates running with motion blur, Guico by tall doors, and graduates asleep in a lecture hall."],
    ["grad-3", 5400, 1350, "Guico on a bench, five friends spraying champagne in a fountain, a double exposure at the statue, and a cap in the air inside a film frame."]] },
  { label: "Japan", items: [
    ["japan-1", 5400, 1350, "Guico on stone steps, a bamboo grove with JAPAN written across it, denim outfits, and cutouts of three friends."],
    ["japan-2", 5400, 1350, "An open scrapbook with group photos, a train ticket, a receipt and red patterned paper, beside torn film frames."],
    ["japan-3", 2160, 1350, "A black-and-white notebook page with a film strip and handwriting that reads: a bit of everything, a lot of nothing."]] }
];

// Videos under Montages [file name, description]
const MONTAGES = [
  ["pgrad", "Montage for the Troy Philippines class of 2026: group photos on polaroids and film strips, then each senior’s graduation portrait. Music, no speech."],
  ["pace", "PACE recap for 2026 to 2027: a film projector starts, then photos of rehearsals and performances, ending on Performer Apps Live. Music, no speech."]
];

// "Where I've worked" [when, job, where, what I did]
const EXPERIENCE = [
  ["2026–now", "Program Coordinator Assistant", "Asian and Pacific Islander Student Resource Center, Cal State LA", "I help run events and make the graphics that get people to them."],
  ["2025–26", "QA Engineer Lead", "Glorgo’s Microplastics Mine, USC Games", "Ran weekly testing, triage and bug tracking for a team of nearly 80."],
  ["2026", "Student Assistant, Digital Media Workshop", "USC Games", "Office hours for students making games in Unity, Roblox and Minecraft."],
  ["2025–26", "Orientation Leader", "USC", "20 sessions and about 600 new students."],
  ["2025", "Game Design and Programming Intern", "IndieCade", "Earthline Protocol, start to finish in six weeks."],
  ["2025", "Software Engineering Intern", "Sports Media Inc.", "Travel booking forms that behave on phones."],
  ["2024–26", "Center Assistant", "Asian Pacific American Student Services, USC", "Events, front desk, and a newsletter to about 10,000 people."],
  ["2023–24", "Web Development Intern", "U.S. Department of Veterans Affairs (VSFS)", "Reorganized WordPress so students could find things."]
];

// "What I've helped run" [group, my role, what we did]
const LEADERSHIP = [
  ["Makers of Entertaining Games Association", "President", "Co-ran USC’s Global Game Jam for 100+ people."],
  ["Troy Philippines", "Programming Director, culture night director", "200+ members, two retreats, one banquet."],
  ["Open Alpha", "Programmer and mentor", "Two finished games and a lot of code reviews."],
  ["USC Esports", "Graphic designer", "Match graphics and stream screens for Overwatch, League and Marvel Rivals."],
  ["Academic Cultural Assembly", "Director of Media", "Built the brand kit and shot the events."],
  ["SC Live", "Graphics chair", "Posters, stickers and hoodies."]
];

// "What I work with" [kind, list]
const SKILLS = [
  ["Code", "C++, C#, Python, JavaScript, TypeScript, Java, SQL, HLSL"],
  ["Games", "Unity, Unreal, Godot, Roblox Studio, SDL, Perforce"],
  ["Web and data", "Next.js, Node, PostgreSQL, MySQL, Prisma, Docker, Google Cloud"],
  ["Design", "Photoshop, After Effects, Illustrator, InDesign, Lightroom"],
  ["People", "Playtesting, QA, scriptwriting, directing, scheduling volunteers"]
];

const COMMITS = "2023-08-29:1 2023-09-01:4 2023-09-03:4 2023-09-08:3 2023-09-14:2 2023-09-15:1 2023-09-18:2 2023-09-22:3 2023-09-24:6 2023-09-29:1 2023-09-30:2 2023-10-03:2 2023-10-06:1 2023-10-07:1 2023-10-08:2 2023-10-14:1 2023-10-19:1 2023-10-20:3 2023-10-21:1 2023-10-27:1 2023-10-28:4 2023-11-03:1 2023-11-15:1 2023-11-17:2 2023-11-18:4 2023-12-01:1 2023-12-06:1 2023-12-07:1 2024-01-14:1 2024-01-15:1 2024-01-17:3 2024-01-24:2 2024-01-27:2 2024-01-30:5 2024-01-31:3 2024-02-02:2 2024-02-05:1 2024-02-06:3 2024-02-07:5 2024-02-09:1 2024-02-12:2 2024-02-13:3 2024-02-15:1 2024-02-27:1 2024-02-28:2 2024-02-29:4 2024-03-04:2 2024-03-05:1 2024-03-09:1 2024-03-19:1 2024-03-20:2 2024-03-26:3 2024-03-27:7 2024-03-30:3 2024-04-01:3 2024-04-04:3 2024-04-10:1 2024-04-11:4 2024-04-14:1 2024-04-16:3 2024-04-17:2 2024-04-23:1 2024-04-24:3 2024-04-26:5 2024-05-01:1 2024-09-16:4 2024-09-19:1 2024-09-20:5 2024-10-12:11 2024-10-24:1 2025-01-13:1 2025-01-29:2 2025-01-30:2 2025-02-12:1 2025-03-05:1 2025-04-02:1 2025-07-19:1 2025-07-20:3 2025-07-22:1 2025-08-25:1 2025-08-29:1 2025-09-03:1 2025-09-04:1 2025-09-10:2 2025-09-12:1 2025-09-15:2 2025-09-18:1 2025-09-22:5 2025-09-30:1 2025-10-01:2 2025-10-05:3 2025-10-06:1 2025-10-08:4 2025-10-13:1 2025-10-14:2 2025-10-15:3 2025-10-20:4 2025-10-21:1 2025-10-27:1 2025-11-02:3 2025-11-03:2 2025-11-04:1 2025-11-09:3 2025-11-10:1 2025-11-13:1 2025-11-17:2 2025-11-19:4 2025-12-02:1 2025-12-03:4 2025-12-05:1 2025-12-15:5 2026-01-12:1 2026-01-26:1 2026-02-02:1 2026-02-08:2 2026-02-09:2 2026-02-18:1 2026-02-22:2 2026-02-26:1 2026-03-02:1 2026-03-03:4 2026-03-04:1 2026-03-25:1 2026-03-30:1 2026-04-06:1 2026-04-07:1 2026-04-08:1 2026-04-15:1 2026-04-20:1 2026-04-28:1 2026-04-29:2 2026-05-10:1 2026-05-12:1 2026-06-29:3 2026-07-03:5 2026-07-06:5 2026-07-08:1 2026-07-14:1 2026-08-27:1 2026-09-03:1 2026-09-10:1 2026-10-07:2 2026-10-20:2 2026-10-21:1 2026-11-16:1 2026-11-18:1 2026-12-04:1 2026-12-08:1 2026-12-09:1 2026-12-10:1";
