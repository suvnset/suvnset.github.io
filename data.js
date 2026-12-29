// stores all portfolio content used by the static renderers.
window.PORTFOLIO_DATA = {
  // Shared labels and cover artwork for the discipline archives.
  categories: {
    software: {
      label: "Software Engineering",
      shortLabel: "Software",
      intro: "I like building software people can understand and use. Here you’ll find full-stack apps, accessible ordering flows, network systems, and simulations.",
      coverImage: "assets/photo-diary/photo-diary-rebuild-map-wide.jpg",
      coverAlt: "Photo Diary’s full-screen map with markers for saved entries.",
      coverCaption: "Photo Diary · Full-stack application"
    },
    game: {
      label: "Game Development",
      shortLabel: "Games",
      intro: "I build gameplay systems, lead playtests, and help teams get games over the finish line. This collection spans Unity projects and tabletop prototypes.",
      coverImage: "assets/open-your-browser/oyb-cover-landscape.png",
      coverAlt: "Open Your Browser artwork showing the fictional desktop and its paper collage details.",
      coverCaption: "Open Your Browser · Open Alpha"
    },
    design: {
      label: "Design & Photography",
      shortLabel: "Design",
      intro: "I make posters, photograph the moments between events, and turn trips and school years into photo spreads. This collection also includes motion and broadcast work for esports and campus events.",
      coverImage: "assets/design-gallery/dream-ivory.jpg",
      coverAlt: "Black-and-white tracklist poster with halftone portraits and scattered ink.",
      coverFormat: "poster"
    },
    production: {
      label: "Cultural Production",
      shortLabel: "Production",
      intro: "I’ve written, directed, and supported rehearsals for Pilipinx American Culture Events. These projects follow the work from the first script through show night.",
      coverImage: "assets/pacn/pamana-show-cover.jpg",
      coverAlt: "Performers on the Pamana stage under spotlights.",
      coverCaption: "Pamana · Pilipinx American Culture Night",
      coverPosition: "center 45%"
    }
  },

  // groups design items into jump-linked gallery sections.
  designGalleryGroups: [
    {
      key: "posters-editorial",
      label: "Posters & editorial",
      intro: "I use type, paper textures, and photography to explore music, products, and places."
    },
    {
      key: "esports-motion",
      label: "Esports + motion graphics",
      intro:
        "I make match graphics, recruitment posts, broadcast overlays, and motion screens for esports events."
    },
    {
      key: "semester-dumps",
      label: "Collage series",
      intro: "I use film strips, paper, and photographs to tell longer stories about travel, school, and the people I spent them with."
    },
    {
      key: "photography",
      label: "Photography",
      intro:
        "Portraits, landscapes, and travel photos where I let the camera do most of the work."
    },
    {
      key: "troy-philippines",
      label: "Troy Philippines + PACN",
      intro:
        "Graphics, headshots, and event visuals I made for cultural organizations and community productions."
    }
  ],

  designCollageSeries: [
    {
      key: "japan",
      label: "Japan",
      intro: "I brought our Japan photos, ticket stubs, and hand-drawn marks together across three spreads."
    },
    {
      key: "graduation",
      label: "Graduation",
      intro: "I laid out my USC graduation photos in film strips, from campus portraits to the candid moments around them."
    },
    {
      key: "junior-year",
      label: "Junior year",
      intro: "I put two semesters of everyday portraits, contact sheets, and notes into these spreads."
    },
    {
      key: "sophomore-year",
      label: "Sophomore year",
      intro: "I used portraits, film negatives, and light leaks for this panoramic semester recap."
    }
  ],

  // feeds the rendered design gallery, including videos and source files.
  designGallery: [
    {
      type: "image",
      group: "semester-dumps",
      series: "japan",
      page: 1,
      src: "assets/design-gallery/japan/spread-1.webp",
      preview: "assets/design-gallery/japan/spread-1-preview.webp",
      width: 5400,
      height: 1350,
      body: "A panorama with a portrait on stone steps, a bamboo grove with handwritten lettering, and cutout photos of friends."
    },
    {
      type: "image",
      group: "semester-dumps",
      series: "japan",
      page: 2,
      src: "assets/design-gallery/japan/spread-2.webp",
      preview: "assets/design-gallery/japan/spread-2-preview.webp",
      width: 5400,
      height: 1350,
      body: "A scrapbook spread with group photographs, train tickets, red paper patterns, and a nighttime portrait in a film frame."
    },
    {
      type: "image",
      group: "semester-dumps",
      series: "japan",
      page: 3,
      src: "assets/design-gallery/japan/spread-3.webp",
      preview: "assets/design-gallery/japan/spread-3-preview.webp",
      width: 5400,
      height: 1350,
      body: "A black-and-white spread with a film strip and a smiling portrait on a textured page beside empty white space."
    },
    {
      title: "Duo Starting Soon",
      type: "video",
      group: "esports-motion",
      src: "assets/design-gallery/duo-starting-soon.mp4",
      poster: "assets/design-gallery/duo-starting-soon-poster.webp",
      mime: "video/mp4",
      tag: "Motion package",
      body: "Animated stream screen for a paired broadcast package."
    },
    {
      title: "Duo Intermission",
      type: "video",
      group: "esports-motion",
      src: "assets/design-gallery/duo-intermission.mp4",
      poster: "assets/design-gallery/duo-intermission-poster.webp",
      mime: "video/mp4",
      tag: "Motion package",
      body: "Looping intermission screen built to sit between live segments."
    },
    {
      title: "PACN Grad Final",
      type: "video",
      group: "troy-philippines",
      src: "assets/design-gallery/p-gradfinal.mp4",
      poster: "assets/design-gallery/p-gradfinal-poster.webp",
      mime: "video/mp4",
      tag: "Video",
      body: "Final motion piece for cultural production and community storytelling."
    },
    {
      title: "Dream Ivory Tracklist",
      type: "image",
      group: "posters-editorial",
      src: "assets/design-gallery/dream-ivory.jpg",
      width: 1080,
      height: 1350,
      tag: "Music poster",
      body: "Black-and-white editorial tracklist with grain, blur, and collage texture."
    },
    {
      title: "Hirono Blind Box Poster",
      type: "image",
      group: "posters-editorial",
      src: "assets/design-gallery/hirono.jpg",
      width: 1080,
      height: 1350,
      tag: "Product poster",
      body: "Paper-collage product layout for a collectible blind box concept."
    },
    {
      title: "LCS Spring Watchparty",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/lcs-watchparty.jpg",
      width: 1920,
      height: 960,
      tag: "Esports social",
      body: "League of Legends watchparty graphic designed for fast event readability."
    },
    {
      title: "League vs Irvine Valley",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/lol-irvine.jpg",
      width: 1080,
      height: 1350,
      tag: "Match graphic",
      body: "Red-scale matchup graphic with high contrast social-first type."
    },
    {
      title: "PACN Kasibulan",
      type: "image",
      group: "troy-philippines",
      src: "assets/design-gallery/pacn-kasibulan.jpg",
      width: 1545,
      height: 2000,
      tag: "Event poster",
      body: "Formal PACN event announcement with serif type and floral linework."
    },
    {
      title: "Sophomore Year Collage",
      type: "image",
      group: "semester-dumps",
      series: "sophomore-year",
      page: 1,
      src: "assets/design-gallery/sophomore-collage.jpg",
      width: 1920,
      height: 240,
      tag: "Photo collage",
      body: "Long-form semester collage mixing portraits, negative treatments, and light leaks."
    },
    {
      title: "Tokyo Poster",
      type: "image",
      group: "posters-editorial",
      src: "assets/design-gallery/tokyo-poster.jpg",
      width: 1545,
      height: 2000,
      tag: "Travel poster",
      body: "Red risograph-style Tokyo poster with halftone texture and plastic wrap overlays."
    },
    {
      title: "USC Overwatch Tryouts",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/usc-overwatch-tryouts.jpg",
      width: 1080,
      height: 1350,
      tag: "Recruitment graphic",
      body: "Team recruitment poster with bold type, hero art, and USC color accents."
    },
    {
      title: "VCT Americas Finals Watch Party",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/valorant-watchparty.jpg",
      width: 1440,
      height: 1080,
      tag: "Esports social",
      body: "Valorant event graphic built around oversized type and a central character cutout."
    },
    {
      title: "Beabadoobee Editorial",
      type: "image",
      group: "posters-editorial",
      src: "assets/design-gallery/beabadoobee.png",
      width: 1545,
      height: 2000,
      tag: "Editorial layout",
      body: "Magazine-style artist spread with layered photography, type blocks, and red marks."
    },
    {
      title: "Mist",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/mist.jpg",
      width: 2000,
      height: 1333,
      tag: "Photography",
      body: "Soft landscape image with low-contrast fog and quiet negative space."
    },
    {
      title: "Junior Semester Five",
      type: "image",
      group: "semester-dumps",
      series: "junior-year",
      page: 2,
      src: "assets/design-gallery/junior-semester-five.png",
      width: 2000,
      height: 500,
      tag: "Photo collage",
      body: "Semester recap collage with contact-sheet panels, captions, and warm film burn."
    },
    {
      title: "Giya Portrait",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/giya-portrait.jpg",
      width: 1333,
      height: 2000,
      tag: "Portrait",
      body: "Golden-hour portrait with natural framing and warm outdoor color."
    },
    {
      title: "Solar",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/solar.jpg",
      width: 2000,
      height: 1307,
      tag: "Photography",
      body: "Landscape photograph balancing sky, clouds, solar panels, and green foreground."
    },
    {
      title: "Junior Semester Four",
      type: "image",
      group: "semester-dumps",
      series: "junior-year",
      page: 1,
      src: "assets/design-gallery/junior-semester-four.png",
      width: 2000,
      height: 500,
      tag: "Photo collage",
      body: "Wide semester spread with portraits, film strips, event notes, and editorial pacing."
    },
    {
      title: "Tunnel Exit",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/tunnel-day.jpg",
      width: 2000,
      height: 1235,
      tag: "Photography",
      body: "Road image framed by a tunnel mouth with cool daylight and motion haze."
    },
    {
      title: "Tunnel Lights",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/tunnel-night.jpg",
      width: 2000,
      height: 1333,
      tag: "Photography",
      body: "Warm tunnel photograph with repeated ceiling lights and motion blur."
    },
    {
      title: "Sunset",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/sunset.jpg",
      width: 2000,
      height: 1333,
      tag: "Photography",
      body: "Palm-lined sunset photograph with deep silhouettes and warm gradients."
    },
    {
      title: "Durnast",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/durnast.jpg",
      width: 2000,
      height: 1500,
      tag: "Photography",
      body: "Village road photograph with green edges, blue sky, and travel-documentary calm."
    },
    {
      title: "Blue Shadow Portrait",
      type: "image",
      group: "photography",
      src: "assets/design-gallery/blue-shadow-portrait.jpg",
      width: 1400,
      height: 1782,
      tag: "Experimental photo",
      body: "Low-key portrait experiment using projected shadow and blue monochrome light."
    },
    {
      title: "Marvel Rivals In-Game Overlay",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/mr-in-game-overlay.png",
      width: 1920,
      height: 1080,
      tag: "Broadcast overlay",
      body: "Transparent gameplay overlay with team bars and partner placement."
    },
    {
      title: "Marvel Rivals Map Selection",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/mr-map-selection-overlay.png",
      width: 1920,
      height: 1080,
      tag: "Broadcast overlay",
      body: "Map selection screen treatment with red/blue team sides and sponsor placement."
    },
    {
      title: "Rivals Character Select",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/rivals-character-select.png",
      width: 1920,
      height: 1080,
      tag: "Broadcast overlay",
      body: "Character select matchup screen with split team color fields and heavy texture."
    },
    {
      title: "Overwatch Map Pick",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/overwatch-map-pick.png",
      width: 1920,
      height: 1080,
      tag: "Broadcast overlay",
      body: "Map pick template for a best-of-five broadcast segment."
    },
    {
      title: "Overwatch In-Game Overlay",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/overwatch-in-game-overlay.png",
      width: 1920,
      height: 1080,
      tag: "Broadcast overlay",
      body: "Transparent in-game overlay with team headers and match metadata."
    },
    {
      title: "Mateus Porto Razer Panel",
      type: "image",
      group: "esports-motion",
      src: "assets/design-gallery/razer-panel.png",
      width: 1080,
      height: 1350,
      tag: "Esports poster",
      body: "Guest speaker panel graphic using Razer green, portrait compositing, and distressed event type."
    },
    {
      title: "PACN Headshot",
      type: "image",
      group: "troy-philippines",
      src: "assets/design-gallery/pacn-headshot.jpg",
      width: 1333,
      height: 2000,
      tag: "Portrait",
      body: "PACN headshot with warm hallway depth and soft portrait focus."
    },
    {
      title: "Troy Phi E-Board Applications",
      type: "image",
      group: "troy-philippines",
      src: "assets/design-gallery/troy-phi-eboard-applications.png",
      width: 1080,
      height: 1350,
      tag: "Org graphic",
      body: "Troy Philippines executive board application graphic with desktop-window nostalgia and bright community imagery."
    },
    {
      title: "USC Graduation Collage 1",
      type: "image",
      group: "semester-dumps",
      series: "graduation",
      page: 1,
      src: "assets/design-gallery/semester-seven-1.png",
      width: 2000,
      height: 500,
      tag: "Graduation collage",
      body: "Film-inspired graduation spread with stole details, campus portraits, and warm archival texture."
    },
    {
      title: "USC Graduation Collage 2",
      type: "image",
      group: "semester-dumps",
      series: "graduation",
      page: 2,
      src: "assets/design-gallery/semester-seven-2.png",
      width: 2000,
      height: 500,
      tag: "Graduation collage",
      body: "Wide graduation collage mixing action blur, classroom humor, and campus portrait fragments."
    },
    {
      title: "USC Graduation Collage 3",
      type: "image",
      group: "semester-dumps",
      series: "graduation",
      page: 3,
      src: "assets/design-gallery/semester-seven-3.png",
      width: 2000,
      height: 500,
      tag: "Graduation collage",
      body: "Contact-sheet style graduation strip with fountain portraits, film borders, and bright campus light."
    }
  ],

  // powers project cards, category grids, and full case-study pages.
  projects: [
    {
      slug: "parcel-guard",
      title: "Parcel Guard",
      category: "software",
      role: "Project & Integration Lead",
      year: "Fall 2026",
      type: "Robotics & Embedded Systems",
      status: "Evaluated Webots prototype",
      glyph: "ᜆᜈ᜔ᜇ",
      color: "terrace",
      coverImage: "assets/parcel-guard/delivery-demo.jpg",
      coverAlt: "An open Parcel Guard lockbox beside the control panel, which shows the measured door and bolt positions.",
      links: [
        { label: "Watch the baseline demo", url: "#media" },
        { label: "Team source and setup", url: "https://github.com/joejimenez-lab/parcel-guard-webots" },
        { label: "Progress Report 2 and restart evidence", url: "https://github.com/joejimenez-lab/parcel-guard-webots/blob/main/docs/PROGRESS_REPORT_2.md" },
        { label: "Read the evaluation report", url: "https://github.com/joejimenez-lab/parcel-guard-webots/blob/main/results/REPORT.md" },
        { label: "See the owner workflow", url: "#gallery" }
      ],
      summary: "A Webots lockbox that checks whether a parcel is actually secured, with one-use access codes and a recovery flow when something goes wrong.",
      what:
        "Imagine a courier closing the box and leaving while the bolt is still stuck. That was the gap we wanted to tackle in CS 5650. Our team built a single-parcel lockbox in Webots R2025a that checks the parcel, door, and bolt before confirming a delivery. We later added owner-issued codes for repeat deliveries and a way to recover after suspected tampering.",
      collaboration:
        "I led planning and integration for our three-person team and coordinated the demo, presentation, and report. I set up the original repo and helped map the scenarios that had to work across the enclosure, controller, and control panel. Joe Jimenez led simulation modeling and scenario design. Brandon Lopez led the controller, interface, and automated testing. We had to agree on what “secured” meant before those pieces could tell the same story.",
      goals: [
        "Confirm that the parcel is present and the enclosure has actually closed and locked before declaring a completed delivery.",
        "Keep local sensing and access decisions running when the simulated notification link goes down."
      ],
      constraints: [
        "Our evaluation used a single parcel, generated Webots scenarios, and a simulated notification endpoint.",
        "An interrupted access session can break the evidence of continuous custody, so the controller cancels pending delivery confirmation on restart."
      ],
      process: [
        { title: "Define the success sequence", body: "We mapped access, parcel placement, closure, bolt engagement, and notification into steps we could observe. I used that sequence to line up the simulation, control panel, and walkthrough." },
        { title: "Put the controller under stress", body: "A separate Webots Supervisor supplied the scenarios while the controller read simulated device feedback. We tried boundary placements, interrupted acknowledgments, failed motor movement, and unexpected activity during access." },
        { title: "Make the box recoverable", body: "The first build used fixed demo PINs. We moved to owner-issued codes, persistent lockdown, restart tests, and an explicit recovery flow. The video shows the baseline build. The updated diagram and report show what changed." }
      ],
      technical: [
        { eyebrow: "Sensing", title: "Decide from measured state", body: "A 5 × 5 distance-sensor grid estimates whether the parcel is present. The controller uses a 0.40 m entry threshold, a 0.43 m exit threshold, and three stable samples. It also checks door angle, bolt travel, acceleration, and the active access grant to distinguish delivery, collection, benign movement, and possible tampering." },
        { eyebrow: "Access", title: "Give each delivery its own authorization", body: "A verified owner can issue or revoke expiring, one-use codes. The controller retracts the bolt before opening the door. After an incident, it revokes outstanding codes and ends active sessions. Clearing lockdown requires fresh owner verification and measured closure and locking." },
        { eyebrow: "Recovery", title: "Queue alerts locally", body: "The controller keeps unacknowledged events in a local outbox and retries when the simulated link returns. The receiver deduplicates by session and event ID. A checksum and atomic replacement protect the local checkpoint. In the follow-up, the receiver wrote each receipt to SQLite before acknowledging it, so it could recognize a retry after both controllers restarted." },
        { eyebrow: "Evaluation", title: "Separate stimuli from decisions", body: "The Supervisor knows the scripted scene and expected result. The controller only sees device readings and requests. We froze thresholds and used separate development and evaluation seeds to make the trials repeatable." }
      ],
      solutions: [
        "We delivered a runnable Webots world, local control panel, scripted evaluation suite, and recorded walkthrough.",
        "Our evaluation covered 10 scenario groups and 28 assertions. In a separate dual-restart trial, one alert was stored and the sender cleared its queue after a dropped acknowledgment."
      ],
      metrics: [
        { value: "50 / 50", label: "Parcel-presence decisions in the baseline suite" },
        { value: "100 / 100", label: "Normal motor cycles in the baseline suite" },
        { value: "100 / 100", label: "Queued alerts received once across 10 simulated outages" },
        { value: "1.00", label: "Macro F1 across 60 simulated classification sequences" }
      ],
      media: {
        trailers: [
          {
            src: "assets/parcel-guard/final-demonstration.mp4",
            poster: "assets/parcel-guard/delivery-demo.jpg",
            title: "Baseline Webots walkthrough",
            eyebrow: "Recorded team demonstration",
            body: "Silent video with on-screen captions. It shows the original fixed-code workflow, the connected control panel, and recovery tests.",
            transcript: [
              "The courier requests access. The bolt retracts first, then the door opens. A parcel moves into the box. Delivery is recorded when the door sensor confirms closure and the bolt sensor confirms locking.",
              "A reused courier code is rejected. The owner opens the box, collects the parcel, and closes it. The panel confirms an empty, secured enclosure.",
              "With the alert link offline, impacts queue locally. Restoring the link drains the queue, and dropped acknowledgments trigger retries without duplicate receipts in the running endpoint.",
              "A blocked bolt leaves the box unsecured even after the door closes. Releasing the obstruction lets the bolt reach its target, clearing the fault and restoring secured status."
            ]
          }
        ]
      },
      takeaways: [
        "I learned to make “secured” something the whole system could verify. A closed door alone wasn’t enough when the bolt could still be stuck.",
        "Our classification score came from scripted simulations. A physical build would need calibrated sensors, wear testing, and a separate security assessment."
      ],
      gallery: [
        {
          image: "assets/parcel-guard/owner-workflow.png",
          alt: "Workflow diagram showing owner verification, issuing a delivery code, courier access, measured securing, tamper lockdown, and owner recovery.",
          eyebrow: "Progress Report 2",
          title: "From delivery authorization to incident recovery",
          body: "The revised workflow gives the owner control over each delivery. See Access under How It Works for the text walkthrough.",
          fit: "contain"
        },
        {
          image: "assets/parcel-guard/lockbox-overview.jpg",
          alt: "Closed Parcel Guard lockbox model with a keypad, handle, and status light in Webots.",
          eyebrow: "Simulation model",
          title: "Door, bolt, keypad, and status light",
          body: "The enclosure gives the controller measurable joints and sensors to work with throughout the delivery and retrieval sequences."
        }
      ],
      launchNote: "The walkthrough shows our baseline build. The versioned release includes the owner-managed workflow, Webots simulation, report, slides, and evaluation results.",
      cardNote: "Python · Webots · state machines · fault recovery"
    },
    {
      slug: "deer-population-monitoring",
      title: "Deer Population Monitoring",
      category: "software",
      role: "Deer Behavior & Drone Sensing Developer",
      year: "Fall 2026",
      type: "Robotics & Computer Vision",
      status: "Webots survey prototype with offline experiments",
      glyph: "ᜋᜈ᜔ᜌᜒᜇ᜔",
      color: "forest",
      coverImage: "assets/deer-population-monitoring/drone-survey.jpg",
      coverAlt: "A drone camera looks across several simulated deer on Catalina Island terrain.",
      links: [
        { label: "Team source and Webots setup", url: "https://github.com/Martinez474/DeerPopulationMonitoring" },
        { label: "Recognition and recording changes", url: "https://github.com/Martinez474/DeerPopulationMonitoring/commit/e50c10818d9b209044d0243f565c667897c64855" },
        { label: "Thermal implementation", url: "https://github.com/Martinez474/DeerPopulationMonitoring/commit/6e301df778e6ed8c61b521d512af1a7d545bf517" },
        { label: "Watch the paired survey replay", url: "#media" },
        { label: "Inspect RGB and thermal stills", url: "#screens" }
      ],
      summary: "A simulated Catalina Island deer survey that compares camera recognition, RGB detection, and thermal candidates, then explores how repeat sightings affect counts.",
      what:
        "A drone can spot the same deer twice, miss one under cover, or pick up warm ground that looks like an animal. We built a repeatable Webots survey to explore those problems. I started with moving deer and a recognition-based camera, then added a simulated thermal view and detector. Later, I looked at whether we could link sightings across passes without losing or double-counting animals.",
      collaboration:
        "I built the deer behavior states, recognition and recording code for the manual drone tracker, and the thermal scene and candidate detector. My teammates handled the Catalina terrain, waypoint patrol and forest, trained model artifacts, RGB YOLO integration, and a separate Adafruit IO dashboard prototype. Working in the same world let us compare the sensing approaches. The dashboard used mock counts, and our tracking experiments ran offline.",
      goals: [
        "Build a repeatable survey scene with controllable flight, moving deer, and evidence a teammate can inspect after a run.",
        "Compare label-based recognition, RGB detections, and thermal candidates while keeping their different assumptions visible."
      ],
      constraints: [
        "The thermal image is synthesized from simulated surfaces and illustrative temperatures. Occlusion and warm terrain still affect detection.",
        "A frame count measures what the camera sees in that moment. An island-wide estimate would also need animal identity, survey coverage, and independent validation."
      ],
      process: [
        { title: "Get an observable baseline", body: "I gave the deer idle, graze, alert, and walk states. The drone filtered Webots recognition objects by deer label and saved images with the count, position, and heading." },
        { title: "Build a thermal path", body: "I added a thermal renderer and a detector for warm regions. A teammate integrated RGB YOLO so we could compare it with a method that works from camera pixels. In a follow-up branch, I explored how the ground retains heat after sunset." },
        { title: "Test what happens between passes", body: "For the offline experiments, we projected detections into the scene using depth and camera pose, then tried linking sightings across gaps. We compared the resulting tracks with recognition IDs afterward so those IDs could serve as a reference." }
      ],
      technical: [
        { eyebrow: "Simulation", title: "Terrain, behavior, and flight", body: "The team turned Catalina elevation data into Webots terrain. I gave each deer state its own movement and transitions. At startup, the operator can choose a waypoint patrol or fly the survey drone manually with camera controls." },
        { eyebrow: "Capture", title: "Record what the camera saw", body: "The recorder saves JPEGs, flight telemetry in CSV, and a latest-detection JSON snapshot. Webots recognition returns labels, image bounds, and camera-relative positions. The integrated RGB mode also runs YOLO on camera pixels." },
        { eyebrow: "Thermal sensing", title: "Render surfaces, then look for local heat", body: "I used depth to select the first visible surface, segmentation to synthesize deer pixels, and material rules to approximate ground, shrub, fur, and sky temperatures. The detector groups pixels warmer than their local background, filters wide regions and edges, and marks candidates in the frame." },
        { eyebrow: "Offline tracking", title: "Link sightings conservatively", body: "Each captured frame includes synchronized RGB, thermal data, depth, camera pose, and time. Offline linking uses depth-projected positions and elapsed time. It leaves close alternatives unresolved and flags tentative links across longer gaps for review." }
      ],
      solutions: [
        "We integrated a runnable survey world with manual RGB and thermal views, moving deer, and recorded camera and flight data.",
        "On a separate 75-frame simulated route, the long-gap linker proposed seven joins and reduced provisional tracks from 25 to 18. The reference system saw nine distinct deer, and three IDs still split across tracks."
      ],
      metrics: [
        { value: "75 frames", label: "Separate simulated route used for the long-gap check" },
        { value: "25 → 18", label: "Provisional tracks before and after tentative linking" },
        { value: "9 deer", label: "Distinct Webots recognition IDs visible for comparison" }
      ],
      media: {
        trailers: [
          {
            src: "assets/deer-population-monitoring/survey-replay.mp4",
            poster: "assets/deer-population-monitoring/survey-replay.jpg",
            title: "RGB and thermal survey replay",
            eyebrow: "75 saved simulation frames",
            body: "Silent replay assembled from the offline capture set. Each pair shows the same viewpoint and simulation time in both sensors.",
            transcript: [
              "The video advances through 75 saved survey samples. The left view shows visible-light terrain and deer silhouettes. The right view maps the simulated apparent surface temperatures to a purple-to-yellow scale.",
              "The drone samples different viewpoints, so the camera position changes between passes. Warm patches in the thermal panel can come from animals or the environment. The replay shows the input frames used to compare detections and test links between sightings."
            ]
          }
        ]
      },
      screensTitle: "One survey frame in two sensors",
      screens: [
        {
          image: "assets/deer-population-monitoring/rgb-frame.jpg",
          alt: "A daylight RGB capture of a sloping simulated survey area on Catalina Island.",
          eyebrow: "Held-out route · Frame 22",
          title: "Visible-light capture",
          body: "This saved RGB frame provides scene context for reviewing a candidate. The offline capture also saves depth, time, and camera pose for this viewpoint.",
          fit: "contain"
        },
        {
          image: "assets/deer-population-monitoring/thermal-frame.jpg",
          alt: "The same simulated hillside in false-color thermal bands, with several small warm regions.",
          eyebrow: "Held-out route · Frame 22",
          title: "Simulated thermal capture",
          body: "The same viewpoint rendered at 384 × 216 for the offline experiment. The false-color scale maps approximately 18 °C to 42 °C in this frame.",
          fit: "contain"
        }
      ],
      gallery: [
        {
          image: "assets/deer-population-monitoring/herd-detection.jpg",
          alt: "Drone camera frame showing several simulated deer spread across the terrain.",
          eyebrow: "Recognition baseline",
          title: "Early survey frame",
          body: "The first tracker paired camera-visible deer counts with saved frames and flight telemetry."
        },
        {
          image: "assets/deer-population-monitoring/catalina-height-map.png",
          alt: "Color-coded Catalina Island elevation map used to prepare the simulation terrain.",
          eyebrow: "World building",
          title: "Catalina elevation map",
          body: "Elevation data gave the team a consistent landscape for testing camera angles and survey passes.",
          fit: "contain"
        }
      ],
      takeaways: [
        "The 72-frame follow-up taught me to look past the track count. Provisional tracks fell from 20 to 17, but tracks that combined several reference IDs rose from two to four.",
        "Next, I’d want independently reviewed identity references and survey coverage, then field observations to calibrate the thermal model."
      ],
      launchNote: "The team repo includes the Webots world and setup instructions. My two commit links show the recognition and thermal work. The paired captures come from the later offline study.",
      cardNote: "Python · Webots · computer vision · sensor data"
    },
    {
      slug: "accessible-food-customization",
      title: "Picknic",
      category: "software",
      role: "Project Lead & Starter Implementation",
      year: "Fall 2026",
      type: "Accessible Interaction Design",
      status: "Team research project with a working portfolio demo",
      demoLink: "food-demo.html",
      glyph: "ᜃᜁᜈ᜔",
      color: "clay",
      coverImage: "assets/accessible-food-customization/cover.webp",
      coverAlt: "Sample restaurant order screen with burger customization on the left and an itemized order on the right.",
      links: [
        { label: "Try the sample ordering flow", url: "food-demo.html" },
        { label: "Team starter repository", url: "https://github.com/suvnset/accessible-food-customization" },
        { label: "See the prototype screens", url: "#screens" }
      ],
      summary: "Picknic makes meal changes easier to understand, with a sample ordering flow for prices, ingredient information, and replacement approval.",
      what:
        "If I can swap a side at the counter, I want to know whether I can do the same in the app. A notes box leaves everyone guessing about what the kitchen can actually prepare. Our class project followed that gap from choosing a meal to reviewing the kitchen ticket, especially when ingredient information is incomplete.",
      collaboration:
        "I led 404 Group Not Found with Camrynne Paul, Matthew Moc, Michael Asante, and Miguel Gallardo Garibay. I drafted the role and interface plan, set up the HTML shell and starter repo, and split the work across discovery, menu rules, customization, dietary feedback, and checkout. We agreed on shared records early so, for example, an ingredient warning could carry through to order review.",
      goals: [
        "Make allowed changes, unavailable choices, price differences, and missing ingredient information visible before confirmation.",
        "Give kitchen staff a structured record and give customers an explicit choice when a replacement changes their order."
      ],
      constraints: [
        "The class scope centered on research and an ordering prototype. The portfolio demo uses sample restaurants and browser state, with no payment, delivery, or merchant integration.",
        "A known dietary match and incomplete ingredient information need distinct messages. Ingredient notes alone cannot establish cross-contact conditions."
      ],
      process: [
        { title: "Frame the breakdown", body: "We planned to compare restaurant menus with delivery listings and drafted questions for customers and food-service workers. We wanted to know which choices disappeared and how staff received requests." },
        { title: "Agree on the handoffs", body: "I scaffolded the app and gave each feature a starting file and a scenario to check. We agreed on records for restaurant capabilities, menu options, dietary needs, line items, and replacement requests." },
        { title: "Make the design testable", body: "The portfolio demo uses a fictional burger order. You can see how known ingredients, missing information, and unavailable choices differ, then approve or decline a simulated staff replacement." }
      ],
      technical: [
        { eyebrow: "Menu data", title: "Represent what the restaurant allows", body: "The demo stores choices against a sample menu item. A native radio group handles the required side, and the unavailable option is labeled. I calculate prices in integer cents from the base item and selected side." },
        { eyebrow: "Accessibility", title: "Explain the two kinds of uncertainty", body: "When someone selects the dairy preference, the demo checks it against the listed ingredients. The sauce can still have missing information when that preference is off. Visible labels, keyboard controls, and a polite status region carry the feedback through the order." },
        { eyebrow: "State", title: "Keep each line item independent", body: "Each added item gets its own line ID. Editing keeps that ID, and review recalculates the total from the current lines. Two burgers can therefore have different changes and prices." },
        { eyebrow: "Handoff", title: "Change the ticket after explicit approval", body: "The sample ticket stores a proposed replacement against one line ID. Approval changes that side and recalculates the line and total. Declining keeps the original choice and records the decision." }
      ],
      solutions: [
        "Our team repo records the roles, interface contracts, and starter checks. I built the separate portfolio demo to make the customization and kitchen handoff tangible.",
        "You can add two versions of the same burger, see the ingredient warning, and compare the ticket before and after approving a replacement."
      ],
      takeaways: [
        "I started out thinking about how to expose more choices. Working through the kitchen handoff made me pay attention to what the customer had actually agreed to when a replacement came up.",
        "For another round, I’d put the same order in front of customers and restaurant staff. I’d watch for whether they notice missing information, catch the price change, and understand what declining does."
      ],
      screensTitle: "From item choices to kitchen ticket",
      screens: [
        {
          image: "assets/accessible-food-customization/customize.webp",
          alt: "Sample item screen showing a required side, a price for a side swap, and an unavailable choice.",
          eyebrow: "Portfolio demo",
          title: "Choose an allowed modification",
          body: "The controls show the default side, an allowed upgrade, and an unavailable side before the customer adds the item.",
          fit: "contain"
        },
        {
          image: "assets/accessible-food-customization/ticket.webp",
          alt: "Sample kitchen ticket showing line items and buttons to approve or decline a proposed side replacement.",
          eyebrow: "Portfolio demo",
          title: "Review a replacement before it applies",
          body: "The proposed change identifies the affected item and the price difference. The original choice stays visible while approval is pending.",
          fit: "contain"
        }
      ],
      launchNote: "Try choosing a side, adding two versions of the burger, and asking the sample kitchen for a replacement. The team repo documents our original scope and division of work.",
      cardNote: "Semantic HTML · JavaScript · accessible interaction design"
    },
    {
      slug: "photo-diary",
      title: "Photo Diary",
      category: "software",
      role: "Full-Stack Developer, Front-End Focus",
      year: "Spring 2024 / 2026 rebuild",
      type: "Full-Stack Web App",
      status: "CSCI 201 final project + portfolio refresh",
      glyph: "ᜎᜒᜏᜈᜄ",
      color: "rice",
      coverImage: "assets/photo-diary/photo-diary-rebuild-list.jpg",
      coverAlt: "Updated PHOTO DIARY xForever list view showing newest memories, filters, and seeded project posts.",
      links: [
        { label: "Updated screens", url: "#screens" },
        { label: "Before / after", url: "#gallery" },
        { label: "Technical flow", url: "#technical" }
      ],
      summary:
        "A social photo diary that connects memories to places, with map and list views and controls for who can see each entry.",
      what:
        "Photo Diary, originally branded PHOTO DIARY xForever, started as a collaborative CSCI 201 Java Servlet app. I wanted the rebuild to make the map feel like a useful way back into a memory. The current version runs with Maven, Tomcat, and MySQL in Docker Compose and includes sample posts, guest and login states, friend visibility, likes, uploads, and Leaflet maps.",
      collaboration: "I worked on the original group app with a front-end focus. For the portfolio rebuild, I carried the concept into a responsive interface and connected the local setup, seed data, and visibility states into a runnable demo.",
      goals: [
        "Preserve the original memory-map concept while making the app feel like a finished product instead of a bare class submission.",
        "Seed the experience with real project memories so list, map, entry, and creation views immediately show what the app is for.",
        "Make the technical stack presentable and runnable with Docker, Tomcat, MySQL, Java servlets, and a cleaner responsive front end."
      ],
      constraints: [
        "The original app already handled data entry and authentication. I wanted the interface to make the map and its privacy controls easier to find.",
        "Seed accounts and guest mode had to expose privacy differences without asking viewers to manually create test data first.",
        "Map, list, upload, entry-detail, likes, filters, friends, and visibility rules all had to stay readable across desktop and responsive layouts."
      ],
      process: [
        {
          title: "Reframe the original app",
          body:
            "I kept the CSCI 201 foundation and narrowed the experience around a simple choice. Save a memory to a place, then decide who can revisit it."
        },
        {
          title: "Build a runnable refresh",
          body:
            "I wrapped the Java Servlet, Tomcat, and MySQL stack in Docker Compose so the app can start with its schema, seed users, and sample posts already in place."
        },
        {
          title: "Evolve the interface system",
          body:
            "I rebuilt the front end around a persistent header, map, list, and create views, with responsive forms and richer post cards. The full-screen map gives the saved places room to breathe."
        }
      ],
      solutions: [
        "I put the Maven-built WAR on Tomcat with MySQL in Docker Compose. The database loads its schema and sample data at startup.",
        "The map uses Leaflet and OpenStreetMap, with different pins for personal, friend-visible, and public posts. The list adds search, audience filters, and likes.",
        "Guests can browse public memories. Registered users can create, edit, delete, and like entries or build friend relationships."
      ],
      technicalTitle: "Refresh architecture",
      technical: [
        {
          eyebrow: "Runtime",
          title: "Dockerized Java stack",
          body:
            "Maven builds the WAR, Tomcat serves the app, and MySQL loads the schema and seed data through Docker Compose."
        },
        {
          eyebrow: "Data model",
          title: "Memory entries with context",
          body:
            "Posts carry image blobs, captions, coordinates, owners, visibility, timestamps, likes, and relationship-aware access rules."
        },
        {
          eyebrow: "Maps",
          title: "Leaflet + OpenStreetMap",
          body:
            "Pinned entries turn the diary into a place-based archive with filters and popups for personal, friend, and public posts."
        },
        {
          eyebrow: "Access",
          title: "Seeded user paths",
          body:
            "Demo accounts can create and interact with memories while guests keep a restricted public-browsing path."
        }
      ],
      screensTitle: "Updated app screens",
      screens: [
        {
          title: "Rebuilt login and guest entry",
          eyebrow: "Entry point",
          image: "assets/photo-diary/photo-diary-rebuild-login.jpg",
          fit: "contain",
          alt: "Updated PHOTO DIARY xForever login screen with a graduation photo hero and login, sign up, and guest actions.",
          body:
            "The refresh opens with a stronger brand moment, a real memory photo, and the three core access paths: log in, sign up, or continue as a guest.",
          details: [
            "Hero image immediately communicates that the app is a personal archive.",
            "Seed credentials are surfaced for a faster demo path.",
            "Guest browsing remains available for public-only exploration."
          ]
        },
        {
          title: "Map overview",
          eyebrow: "Place browsing",
          image: "assets/photo-diary/photo-diary-rebuild-map-wide.jpg",
          fit: "contain",
          alt: "Updated PHOTO DIARY xForever map view showing visible entries across Los Angeles with filter controls and a sidebar list.",
          body:
            "The map view makes the diary spatial, showing public, friend-visible, and personal posts as a clustered memory trail around USC and Los Angeles.",
          details: [
            "Color-coded markers distinguish ownership and visibility.",
            "Sidebar cards keep nearby entries browsable while the map stays primary.",
            "Leaflet/OpenStreetMap provides the geographic canvas."
          ]
        },
        {
          title: "Selected map memory",
          eyebrow: "Map interaction",
          image: "assets/photo-diary/photo-diary-rebuild-map-selected.jpg",
          fit: "contain",
          alt: "Updated map view with a selected Glorgo post popup and an Open post action.",
          body:
            "Selecting a pin opens a photo preview, caption, owner, and direct post action so the map works as a browsing surface instead of a static visualization.",
          details: [
            "Popup previews expose the memory before leaving the map.",
            "The highlighted sidebar card mirrors the selected pin.",
            "Own, friend, and public markers stay visible together."
          ]
        },
        {
          title: "Newest memories list",
          eyebrow: "List view",
          image: "assets/photo-diary/photo-diary-rebuild-list.jpg",
          fit: "contain",
          alt: "Updated list view showing newest Photo Diary memories first with search and audience filters.",
          body:
            "The list view turns the seeded data into a chronological archive with search, audience filters, image cards, metadata, and like counts.",
          details: [
            "Newest memories appear first for fast scanning.",
            "Filters separate all, mine, friends, and public entries.",
            "Cards combine photo, owner, date, privacy, caption, location, and likes."
          ]
        },
        {
          title: "Entry detail page",
          eyebrow: "Post page",
          image: "assets/photo-diary/photo-diary-rebuild-entry.jpg",
          fit: "contain",
          alt: "Updated entry detail page for a Conquest esports memory with the photo, caption, likes, and friend action.",
          body:
            "The entry view gives each memory room to breathe, pairing a large image with caption context, visibility, likes, and relationship actions.",
          details: [
            "Large media area foregrounds the saved moment.",
            "Caption card keeps privacy and engagement visible.",
            "Back-to-list navigation keeps the diary flow simple."
          ]
        },
        {
          title: "Create memory form",
          eyebrow: "Post creation",
          image: "assets/photo-diary/photo-diary-rebuild-create.jpg",
          fit: "contain",
          alt: "Updated create post form with image upload, caption, coordinates, current location action, visibility options, and image preview.",
          body:
            "The create flow keeps the original upload, caption, coordinate, and visibility requirements while presenting them in a cleaner two-column composition.",
          details: [
            "Image preview confirms the selected photo before posting.",
            "Latitude and longitude can be entered or populated from current location.",
            "Public, friends, and private visibility choices are treated as first-class controls."
          ]
        }
      ],
      takeaways: [
        "The map gave me a clearer way to organize the experience. A place can bring someone back to a memory they might never find in a long feed.",
        "The biggest change was connecting the whole loop. With seeded accounts and posts, a visitor can log in, browse a place, open an entry, and create one without setting up their own data."
      ],
      gallery: [
        {
          image: "assets/photo-diary-login.png",
          alt: "Earlier PHOTO xFOREVER login and guest entry screen before the responsive rebuild.",
          eyebrow: "Before",
          title: "Original login direction",
          body: "The first version proved authentication and guest entry, but the product identity and memory context were still sparse.",
          position: "top center"
        },
        {
          image: "assets/photo-diary-create-entry.png",
          alt: "Earlier create-entry form with image upload, caption, longitude, latitude, and privacy controls.",
          eyebrow: "Before",
          title: "Original create form",
          body: "The original upload and privacy logic existed before the refresh, giving the rebuild a useful technical base.",
          position: "top center"
        },
        {
          image: "assets/photo-diary-list-view.png",
          alt: "Earlier PHOTO xFOREVER interface with navigation for list view, map view, create post, and edit post.",
          eyebrow: "Before",
          title: "Original app navigation",
          body: "The original interface separated the major app modes, but the browsing experience still needed richer content and hierarchy.",
          position: "top right"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-login.jpg",
          alt: "Updated login screen with a photographic hero and clearer Photo Diary branding.",
          eyebrow: "After",
          title: "Brand-led entry screen",
          body: "The rebuild uses a real memory as the first viewport signal and makes login, sign up, and guest mode feel intentional.",
          fit: "contain"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-list.jpg",
          alt: "Updated list screen showing newest memories first with cards, search, filters, and likes.",
          eyebrow: "After",
          title: "Populated chronological archive",
          body: "Seeded posts turn the list into an immediate demo of the app's privacy, metadata, and memory-card system.",
          fit: "contain"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-map-wide.jpg",
          alt: "Updated map overview with visible entries across Los Angeles.",
          eyebrow: "After",
          title: "Map as the main archive",
          body: "The map puts each memory back in the place it happened.",
          fit: "contain"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-map-selected.jpg",
          alt: "Updated map view with a selected post popup and open-post button.",
          eyebrow: "After",
          title: "Selected pin interaction",
          body: "Marker popups connect the map to full posts through image previews, captions, owners, and a direct open action.",
          fit: "contain"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-entry.jpg",
          alt: "Updated entry detail page with photo, caption, likes, and friend action.",
          eyebrow: "After",
          title: "Full entry view",
          body: "Individual memories now have a dedicated reading view instead of feeling like they only exist inside a feed.",
          fit: "contain"
        },
        {
          image: "assets/photo-diary/photo-diary-rebuild-create.jpg",
          alt: "Updated create-memory form with upload, caption, coordinates, visibility, and preview.",
          eyebrow: "After",
          title: "Refined creation flow",
          body: "The refreshed form keeps the original data requirements while making image preview, location, and visibility easier to understand.",
          fit: "contain"
        }
      ],
      launchNote:
        "The refreshed app runs locally with Maven, Tomcat, MySQL, and Docker Compose. The screenshots show the map, entry view, and creation flow with sample data.",
      cardNote: "Java · MySQL · Leaflet · Docker"
    },
    {
      slug: "playtestiq",
      title: "PlaytestIQ",
      category: "software",
      role: "Full-Stack Developer / Product Builder",
      year: "Summer 2026",
      type: "Playtest Analytics Platform",
      status: "In development",
      glyph: "ᜐᜓᜃᜆ᜔",
      color: "forest",
      coverImage: "assets/playtestiq/playtestiq-dashboard-cover.png",
      coverAlt: "PlaytestIQ dashboard screenshot showing event totals, unique players, sessions, and a top-events bar chart.",
      links: [
        { label: "GitHub repo", url: "https://github.com/suvnset/playtestiq" },
        { label: "Technical build", url: "#technical" },
        { label: "Development status", url: "#launch" }
      ],
      summary:
        "An analytics platform in development for game teams that want to understand what happened across playtest sessions.",
      what:
        "After enough playtests, I started thinking about the questions that are hard to answer from scattered notes. Where did a player get stuck? What did they try again? PlaytestIQ is my attempt to make that evidence easier to collect and read. I’ve built the Next.js and React foundation, a Prisma and PostgreSQL data model, and a Docker setup for local development.",
      collaboration: "I scoped the product, set up the web app and local database, and modeled projects, players, sessions, and events. I started with the data contract so the dashboard and ingestion API can build on the same structure.",
      goals: [
        "Build a practical analytics tool for game teams running playtests, prototypes, and usability sessions.",
        "Start with the data contract before making the dashboard pretty: projects, API keys, players, sessions, events, and flexible event properties.",
        "Support external player and session identifiers so instrumented games can send data without reshaping their own internal IDs.",
        "Use a modern full-stack web stack that can grow into authenticated project management, ingestion APIs, and data visualization.",
        "Keep the early MVP honest: send events, store them, query them, and make the results readable."
      ],
      constraints: [
        "The public product UI is still in development. The current build focuses on the data model and app foundation.",
        "Playtest data needs enough structure to be queryable while staying flexible for different game genres, engines, and event payloads.",
        "The schema has to separate projects, players, sessions, and events so multiple games can be tracked without mixing analytics contexts.",
        "Local development needs a repeatable database setup before deeper dashboard and ingestion work can be trusted.",
        "Future analytics features will need to balance useful telemetry with player privacy, consent, and data minimization."
      ],
      process: [
        {
          title: "Scope the analytics MVP",
          body:
            "I started with three questions. What happened, who experienced it, and which game project does the session belong to?"
        },
        {
          title: "Set up the web foundation",
          body:
            "I created the Next.js, React, and TypeScript scaffold for project setup, ingestion endpoints, dashboards, and account flows as the product grows."
        },
        {
          title: "Design the telemetry schema",
          body:
            "I modeled projects with API keys, players, sessions with durations, and events with flexible JSON properties for game-specific data."
        },
        {
          title: "Add local persistence",
          body:
            "I added PostgreSQL to Docker Compose and configured Prisma so I could work against a repeatable local database."
        },
        {
          title: "Prepare the dashboard layer",
          body:
            "I added charting and UI dependencies for future session, funnel, and behavior views. The public product is still in development."
        }
      ],
      technicalTitle: "Technical build",
      technical: [
        {
          eyebrow: "Frontend",
          title: "Next.js + React app shell",
          body:
            "I started with a TypeScript Next.js app and React components. The same foundation can support server-rendered pages, API routes, and dashboard views as the product grows."
        },
        {
          eyebrow: "Database",
          title: "Prisma + PostgreSQL",
          body:
            "I used Prisma to model projects, players, sessions, and event logs in PostgreSQL. Docker Compose keeps the local database setup repeatable."
        },
        {
          eyebrow: "Instrumentation",
          title: "Project-scoped API keys",
          body:
            "Each game project owns an API key. That gives ingestion and dashboard filtering a clear project boundary."
        },
        {
          eyebrow: "Identity",
          title: "External players + sessions",
          body:
            "Players and sessions can keep the IDs a game already uses. PlaytestIQ keeps those external identifiers unique within each project."
        },
        {
          eyebrow: "Events",
          title: "Flexible gameplay telemetry",
          body:
            "Events store a name, timestamp, player and session relationships, and JSON properties. That leaves room for signals such as deaths, retries, locations, and economy actions."
        },
        {
          eyebrow: "Visualization",
          title: "Dashboard-ready chart stack",
          body:
            "I included Recharts for session summaries, event counts, and behavior trends. The public product is still in development."
        }
      ],
      solutions: [
        "I modeled projects, players, sessions, and events with project-level uniqueness for external IDs. Each project has its own API key.",
        "I stored event properties as JSON so different games can report different signals. I also planned indexes for event names and timestamps to support common queries.",
        "Docker Compose runs the local PostgreSQL database while the rest of the product is in development."
      ],
      takeaways: [
        "I learned to start with the event contract. Flexible JSON helps games report different things, but each event still needs a clear project, player, and session.",
        "My next milestone is the full loop from sending an event to storing, querying, and explaining it in the dashboard."
      ],
      gallery: [
        {
          image: "assets/playtestiq/playtestiq-dashboard-cover.png",
          alt: "PlaytestIQ dashboard screenshot showing event totals, unique players, sessions, and a top-events bar chart.",
          eyebrow: "Dashboard",
          title: "First analytics dashboard",
          body: "The dashboard turns sample playtest telemetry into a quick read on total events, player count, session count, and the most common gameplay events.",
          fit: "contain"
        }
      ],
      launchNote:
        "PlaytestIQ is still in development. The repo contains the Next.js and React foundation, Prisma and PostgreSQL model, and Docker setup. My next step is connecting the event flow to the dashboard.",
      cardNote: "Next.js · Prisma · Postgres · Recharts"
    },
    {
      slug: "web-server-client",
      title: "Reliable Routing Lab",
      category: "software",
      role: "Systems + Network Programmer",
      year: "Spring 2026",
      type: "C++ Computer Networks Lab",
      status: "CSCI 353 Lab",
      glyph: "ᜐᜓᜎᜆ᜔",
      color: "terrace",
      coverImage: "assets/web-server-client/routing-lab-cover.jpg",
      coverAlt: "Reliable Routing Lab screenshot showing C++ source, build output, and three terminal nodes running netgraph and forwarding commands.",
      links: [
        { label: "Try terminal demo", url: "#demo" },
        { label: "Technical build", url: "#technical" },
        { label: "Process notes", url: "#process" },
        { label: "Course code kept private", url: "#launch" }
      ],
      summary:
        "A C++ networking lab with multiple routed nodes, link-state updates, reliable transfer, and a command replay of the protocol behavior.",
      what:
        "For CSCI 353, I built a small routed application network from separate C++ processes on localhost. Each node read a config, listened on TCP, connected to neighbors, exchanged SAYHELLO messages, flooded LSUPDATEs, and used BFS to build forwarding tables. I then layered UCASTAPP routing, UDT-style messages, acknowledgments and retransmission, TTL probes, and an echo app on top. I worked in a UTM-hosted Ubuntu environment to match the course setup.",
      collaboration: "I implemented the routing and reliable-transfer behavior in C++ and ran the nodes as separate localhost processes. I saved command transcripts so I could trace what happened at each hop and reproduce the protocol behavior.",
      goals: [
        "Build a multi-node network program where each process can act as both a TCP server and a TCP client.",
        "Track active neighbors, disconnected nodes, and topology changes without letting stale graph state pollute routing decisions.",
        "Flood link-state updates through the network while avoiding duplicate message handling and infinite propagation.",
        "Compute deterministic forwarding tables from the live adjacency graph so application packets can route beyond direct neighbors.",
        "Implement reliable application delivery over a simpler UDT-style layer using sequence numbers, ACKs, timers, and retransmission.",
        "Keep the UTM/FileZilla process clean enough that local development, VM testing, and final script records stayed reproducible."
      ],
      constraints: [
        "Socket behavior, compiler flags, and thread timing needed to match the Linux course environment, not just macOS behavior.",
        "Several node processes had to run at the same time, which made terminal discipline, port management, and repeatable scripts important.",
        "The system had shared connection state, reader/writer threads, timers, and cleanup paths, so locking mistakes could create subtle failures.",
        "Protocol formatting had to be exact: headers, content lengths, message IDs, TTL values, and body payloads all affected grading behavior.",
        "Reliable transfer had to behave correctly even when ACKs were delayed or lost, which meant retransmission could not duplicate final messages."
      ],
      process: [
        { title: "Set up the class VM", body: "I used UTM to run the Linux environment the course expected, keeping the compiler, Makefile behavior, and shell scripts close to the grading setup." },
        { title: "Move files with FileZilla", body: "I used FileZilla to move source files, configs, and output scripts between macOS and the VM while keeping the lab folder structure intact." },
        { title: "Compile and smoke test", body: "I built the targets with g++, C++11, and pthreads, then checked the localhost socket setup before bringing up the full network." },
        { title: "Bring up the topology", body: "I ran separate nodes on ports such as 12000, 12002, and 12004 to check neighbor discovery, link-state updates, and netgraph output." },
        { title: "Layer the protocols", body: "I built up from TCP sockets to 353NET messages, UCASTAPP routing, UDT payloads, reliable transfer, traceroute probes, and the echo app." },
        { title: "Capture evidence", body: "I recorded commands, logs, timeouts, ACKs, and forwarding output so I could follow delivery across direct and multi-hop routes." }
      ],
      technicalTitle: "Technical build",
      technical: [
        {
          eyebrow: "Environment",
          title: "UTM-based Linux setup",
          body: "The project was developed against the course Linux target instead of relying on macOS socket behavior. UTM gave me a contained Ubuntu-style environment for compilation, terminal scripts, and multi-process testing."
        },
        {
          eyebrow: "Transfer",
          title: "FileZilla bridge",
          body: "FileZilla handled the practical handoff between my local machine and the VM: moving edited source, config files, generated logs, and final transcripts without manually recreating folders."
        },
        {
          eyebrow: "Network layer",
          title: "SAYHELLO + LSUPDATE",
          body: "Nodes established direct neighbor relationships with SAYHELLO messages, then flooded LSUPDATE packets to share link-state information and rebuild the visible network graph."
        },
        {
          eyebrow: "Routing",
          title: "BFS forwarding tables",
          body: "The program pruned unreachable state and ran BFS from the current node to produce next-hop forwarding entries for destinations that were not direct neighbors."
        },
        {
          eyebrow: "Transport",
          title: "UDT and RDT behavior",
          body: "Application messages traveled through UCASTAPP packets, then the reliable layer split messages into byte-sized data frames with alternating sequence numbers, ACK handling, and timeout-based retransmission."
        },
        {
          eyebrow: "Debugging",
          title: "Operational command surface",
          body: "Commands like netgraph, forwarding, traceroute, rdtsend, and echoapp exposed the internal state of the network so routing and delivery bugs could be debugged from the terminal."
        }
      ],
      demo: {
        title: "Terminal demo",
        body: "A safe browser-side replay of the lab process. It uses sanitized transcript-style output, not the private course source or a live VM, so visitors can still understand the routing behavior without needing UTM running.",
        prompt: ":12000>",
        topology: [
          { node: ":12000", neighbors: [":12002"] },
          { node: ":12002", neighbors: [":12000", ":12004"] },
          { node: ":12004", neighbors: [":12002"] }
        ],
        commands: [
          {
            label: "netgraph",
            command: "netgraph",
            output: [
              ":12000: :12002",
              ":12002: :12000,:12004",
              ":12004: :12002"
            ],
            note: "Shows the live link-state graph after neighbor handshakes and LSUPDATE propagation."
          },
          {
            label: "forwarding",
            command: "forwarding",
            output: [
              ":12002: :12002",
              ":12004: :12002"
            ],
            note: "Shows the BFS next-hop table from the :12000 node. Traffic for :12004 forwards through :12002."
          },
          {
            label: "traceroute",
            command: "traceroute :12004",
            output: [
              "1 - :12002, 0.031s",
              "2 - :12004, 0.044s",
              ":12004 is reached in 2 steps"
            ],
            note: "Replays the TTL-style probe flow used to confirm hop-by-hop reachability."
          },
          {
            label: "rdtsend",
            command: "rdtsend :12004 hello",
            output: [
              "i UCASTAPP :12002 ttl=9 seq=0 body='h'",
              "r UCASTAPP :12002 ack seq=0",
              "i UCASTAPP :12002 ttl=9 seq=1 body='e'",
              "r UCASTAPP :12002 ack seq=1",
              "i UCASTAPP :12002 ttl=9 seq=0 body='l'",
              "r UCASTAPP :12002 ack seq=0",
              "i UCASTAPP :12002 ttl=9 seq=1 body='l'",
              "r UCASTAPP :12002 ack seq=1",
              "i UCASTAPP :12002 ttl=9 seq=0 body='o'",
              "r UCASTAPP :12002 ack seq=0",
              "rdtsend: 'hello' delivered and acknowledged"
            ],
            note: "Compresses the reliable-transfer evidence into the important bits: sequence numbers, ACKs, and delivery."
          },
          {
            label: "echoapp",
            command: "echoapp :12004",
            output: [
              "echoapp> hey",
              "rdt send app=98 byte='h' ack=0",
              "rdt send app=98 byte='e' ack=1",
              "rdt send app=98 byte='y' ack=0",
              "echoed 'hey' received from :12004",
              "echoapp: terminated"
            ],
            note: "Shows the application layer riding on top of the reliable transport and routed message layer."
          }
        ]
      },
      solutions: [
        "I separated connection handling into accept and connect behavior, per-connection readers and writers, and cleanup. I cached message IDs to prevent repeated link-state floods.",
        "The node prunes unreachable entries before computing BFS forwarding routes. Commands including netgraph, forwarding, and traceroute expose what the network knows.",
        "I added sequence-aware acknowledgments and timeout retries for reliable delivery. The saved transcripts show the edit, compile, run, and inspect cycle in the Linux VM."
      ],
      takeaways: [
        "A stale route or a missing lock can make a network behave in ways that are hard to explain. I relied on the command output to see what each node actually knew.",
        "The saved transcripts helped me follow timeouts, acknowledgments, sequence numbers, and retransmissions across hops."
      ],
      gallery: [
        {
          image: "assets/web-server-client/routing-lab-cover.jpg",
          alt: "Screenshot of the Reliable Routing Lab running in a Linux VM with C++ source, build output, and terminal network commands.",
          eyebrow: "Cover",
          title: "VM setup and routing output",
          body: "The cover uses the actual VM screenshot, showing source code, make output, and multiple node terminals running netgraph and forwarding commands."
        }
      ],
      launchNote:
        "The terminal replay uses sanitized output from the lab. I’ve kept the course source private under the CSCI 353 distribution rules.",
      cardNote: "C++ · TCP sockets · UTM · FileZilla"
    },
    {
      slug: "glorgos-microplastics-mine",
      title: "Glorgo’s Microplastics Mine",
      category: "game",
      role: "Quality Assurance (QA) Engineer Lead",
      year: "2025–2026",
      type: "USC Games AGP Capstone",
      status: "Released on Steam",
      glyph: "ᜄᜋ᜔",
      color: "sea",
      coverImage: "assets/glorgo/gmm-cover-landscape.jpg",
      coverAlt: "Illustrated key art for Glorgo’s Microplastics Mine showing miners, glowing microplastics, and cave creatures.",
      links: [
        { label: "Steam page", url: "https://store.steampowered.com/app/4246790/Glorgos_Microplastics_Mine/" },
        { label: "Development media", url: "#media" },
        { label: "QA tooling screenshots", url: "#screens" },
        { label: "QA records", url: "#screens" }
      ],
      summary:
        "I led QA for a nearly 80-person USC Games team, built its Discord bug bot, and helped the team prepare its Steam release.",
      what:
        "Glorgo’s Microplastics Mine is a Y2K-flavored incremental game about running an alien mining operation and surviving the plasticbeasts below the quarry. As QA lead, I organized testing and bug reports, took notes during biweekly faculty reviews, and presented with the team at USC Games Expo 2026. I worked with engineering and usability to turn player friction into fixes.",
      collaboration: "I led weekly QA and built the Discord-to-Sheets bug bot. I worked with the usability lead on playmetrics and the engineering lead on root causes and fixes. I also logged faculty feedback and helped retest resolved issues so the team could see what was ready to move forward.",
      goals: [
        "Keep a year-long AGP capstone build stable and playable across weekly tasks, milestone reviews, and public milestones.",
        "Lead a small QA crew so bugs, repro steps, assets, and fix statuses stayed current instead of disappearing into chat history.",
        "Lower bug-reporting friction by replacing a tedious Google Form flow with a Discord-native reporting system.",
        "Support engineering directly by fixing or root-causing roughly 15–25% of outstanding bugs each week.",
        "Translate faculty, industry, and playtest feedback into specific production priorities.",
        "Make QA serve both player clarity and engineering velocity instead of living as a separate checklist."
      ],
      constraints: [
        "A large multidisciplinary team meant QA had to make information readable for people with different schedules, priorities, and disciplines.",
        "Discord was the team’s primary communication space, while the original bug form added too much friction for quick reports.",
        "Bug reports needed enough context for engineers to act: build version, reproduction steps, expected behavior, actual behavior, and attached evidence.",
        "Faculty and industry feedback arrived on a bi-weekly rhythm, so notes and priorities had to become next steps quickly.",
        "Rapidly changing builds required QA to separate old issues, regressions, and new bugs without slowing production.",
        "The game had to remain stable enough for milestone reviews, Steam release preparation, and USC Games Expo presentation."
      ],
      process: [
        { title: "Set the QA rhythm", body: "I worked with engineering to define how builds moved through intake, smoke tests, regression tests, focused testing, bug reporting, and greenlight review." },
        { title: "Lead weekly QA work", body: "I assigned weekly QA tasks, helped crew members write clear reports, and kept the bug sheet current as fixes landed." },
        { title: "Build the Discord bot", body: "I built a Python bot in a virtual environment, hosted it on Google Cloud, and connected it to Google Sheets through Apps Script." },
        { title: "Partner with leads", body: "I compared playmetrics with the usability lead and worked with engineering on reproducing bugs, finding causes, and helping with fixes." },
        { title: "Track review notes", body: "I recorded feedback from USC Games faculty and visiting professionals so critiques could become follow-up tasks." },
        { title: "Validate fixes", body: "I retested fixes, watched for regressions, and helped decide when a build was stable enough to move forward." }
      ],
      solutions: [
        "I replaced the Google Form-only reporting flow with Discord commands. !bug logs an issue, !bugfix marks a fix, and !buglist shows outstanding work.",
        "The Python bot connects Discord to Google Sheets through Apps Script, so the team could search the tracker and add metadata.",
        "I reproduced issues, attached evidence, helped find and fix causes, and captured faculty and industry feedback for follow-up tasks."
      ],
      media: {
        title: "Trailer + development media",
        trailers: [
          {
            title: "Early development clip",
            eyebrow: "Development clip",
            src: "assets/glorgo/lilguys.mp4",
            poster: "assets/glorgo/gmm-cover.jpg",
            body:
              "A short development clip showing the core gameplay functionality."
          },
          {
            title: "Official USC Games Expo 2026 trailer",
            eyebrow: "Official trailer",
            src: "assets/glorgo/glorgo-official-trailer.mp4",
            poster: "assets/glorgo/gmm-cover-landscape.jpg",
            body:
              "The public trailer shows the shipped Steam build's resource loop, alien workers, cave escalation, and Y2K management-game personality."
          }
        ]
      },
      screensTitle: "Process + QA evidence",
      screens: [
        {
          image: "assets/glorgo/glorgo-expo-team.jpg",
          alt: "Glorgo’s Microplastics Mine team photo at the USC Games Expo 2026.",
          eyebrow: "USC Games Expo 2026",
          title: "Presented with the team",
          body: "The project moved through the year-long AGP process and was shown publicly at the annual USC Games Expo.",
          position: "center",
          fit: "cover",
          details: [
            "Public release moment for the capstone team.",
            "Helped communicate the project beyond internal faculty reviews."
          ]
        },
        {
          image: "assets/glorgo/bug-tracker-sheet.png",
          alt: "Google Sheets bug tracker with fixed status, bug IDs, timestamps, names, bug descriptions, reproduction steps, and assets.",
          eyebrow: "Bug tracker",
          title: "QA tracker as production memory",
          body: "The tracker held fix status, bug IDs, reports, reproduction context, and asset links so the team could keep production history visible.",
          position: "top center",
          fit: "contain",
          details: [
            "Connected to the Discord bot process through Google Sheets and Apps Script.",
            "Made bug status easier to audit across milestone pushes."
          ]
        },
        {
          image: "assets/glorgo/discord-bug-log.png",
          alt: "Discord message using the !bug command and Glorgo bot confirming the bug was logged.",
          eyebrow: "!bug",
          title: "Bug reporting inside Discord",
          body: "The team could report issues in the same channel where discussion was already happening, including screenshots or clips when needed.",
          position: "top center",
          fit: "contain",
          details: [
            "Reduced friction compared with the original full Google Form flow.",
            "Kept QA visible during normal team communication."
          ]
        },
        {
          image: "assets/glorgo/discord-buglist.png",
          alt: "Discord embed from the Glorgo bot listing outstanding bugs.",
          eyebrow: "!buglist",
          title: "Outstanding work made visible",
          body: "The bot returned a live outstanding-bugs list, which helped QA, engineering, and production see what still needed attention.",
          position: "top center",
          fit: "contain",
          details: [
            "Highlighted bug IDs, summaries, and linked assets.",
            "Helped the team prioritize fixes during milestone pushes."
          ]
        },
        {
          image: "assets/glorgo/discord-bugfix.png",
          alt: "Discord message using the !bugfix command and Glorgo bot confirming B84 was fixed.",
          eyebrow: "!bugfix",
          title: "Fixes updated from chat",
          body: "Fix status could be updated quickly from Discord, keeping the bug tracker current without adding more production overhead.",
          position: "center",
          fit: "contain",
          details: [
            "Supported fast QA and engineering feedback loops.",
            "Made the tracker easier to maintain during late-production bug fixing."
          ]
        }
      ],
      takeaways: [
        "The Discord bot made it easier for teammates to log issues where they already talked. Keeping reports and fix statuses visible helped the QA crew follow through.",
        "Working on fixes myself made my reports sharper. I had a better sense of what engineering needed to reproduce a bug and move on it quickly."
      ],
      gallery: [
        {
          image: "assets/glorgo/gmm-cover-landscape.jpg",
          alt: "Landscape key art crop for Glorgo's Microplastics Mine.",
          eyebrow: "Cover",
          title: "Steam-facing key art",
          body: "The case study cover now uses a landscape crop of the game's actual release art."
        },
        {
          image: "assets/glorgo/glorgo-expo-team.jpg",
          alt: "Glorgo's Microplastics Mine team presenting at the USC Games Expo.",
          eyebrow: "Showcase",
          title: "USC Games Expo 2026",
          body: "A public-facing production moment from the capstone's release cycle.",
          position: "center"
        },
        {
          image: "assets/glorgo/bug-tracker-sheet.png",
          alt: "Glorgo bug tracker spreadsheet with bug IDs, reports, and fix statuses.",
          eyebrow: "QA tracker",
          title: "Spring bug tracker",
          body: "The spreadsheet shows the QA structure behind the Discord bot and milestone fixes.",
          fit: "contain"
        },
        {
          image: "assets/glorgo/discord-bug-log.png",
          alt: "Discord bug-report command and confirmation from the Glorgo QA bot.",
          eyebrow: "Tooling",
          title: "Discord bug intake",
          body: "The bot let teammates log issues where project communication already happened.",
          fit: "contain"
        },
        {
          image: "assets/glorgo/discord-buglist.png",
          alt: "Discord bug list embed from the Glorgo QA bot.",
          eyebrow: "Tooling",
          title: "Outstanding bugs list",
          body: "The bug-list view made open QA work visible without leaving Discord.",
          fit: "contain",
          position: "top center"
        }
      ],
      launchNote:
        "The team released Glorgo’s Microplastics Mine on Steam and presented it at USC Games Expo 2026. The media includes the release trailer and examples of the QA workflow I helped run.",
      cardNote: "QA lead · Discord bot · Steam release"
    },
    {
      slug: "neuromancer",
      title: "Neuromancer",
      category: "game",
      role: "Gameplay Programmer",
      year: "Fall 2025",
      type: "Unity Narrative Management Game",
      status: "Open Alpha cohort project",
      glyph: "ᜋᜋᜑᜒᜃ",
      color: "clay",
      coverImage: "assets/neuromancer/neuromancer-cover.png",
      coverAlt: "Neuromancer cover art with a moonlit sky, green magic, wooden title sign, and bubbling cauldron.",
      links: [
        { label: "Watch trailer", url: "#media" },
        { label: "View systems", url: "#technical" },
        { label: "Selected media", url: "#gallery" }
      ],
      summary:
        "A Unity narrative management game where an evil wizard counsels defeated minions through dialogue, potions, and branching outcomes.",
      what:
        "In Neuromancer, the player is an evil wizard whose defeated minions need morale counseling before they’ll fight again. Each day asks you to read a client’s profile, choose a book-based response or make a potion, and live with the outcome as it feeds into XP, morale, and endings. I worked on the Unity programming side, especially modular planning and the scene flows that brought everyone’s features together.",
      collaboration: "I worked with the Open Alpha programming cohort on feature planning and pull request coordination. I helped connect the main menu, game, settings, credits, and back navigation, and tracked the UI, dialogue, audio, and ending work that had to meet in the main scene.",
      goals: [
        "Turn a funny premise into a readable management loop: intake, diagnosis, response, result, and day-end summary.",
        "Keep the Unity architecture modular enough for a large student cohort to build UI, dialogue, audio, potions, XP, and endings in parallel.",
        "Make dialogue and potion choices mechanically distinct: therapy is harder and more rewarding, while potions are easier but less effective.",
        "Use recurring characters, a timed day structure, and morale state to make repeated sessions feel like progression instead of isolated conversations.",
        "Give programmers clear onboarding, branch, pull request, and task-demo expectations so new contributors could join without breaking the build."
      ],
      constraints: [
        "Multiple teams were producing systems and assets at the same time, so integration points had to be explicit and mergeable.",
        "The main scene needed to combine UI, dialogue, profile cards, potion interactions, XP, audio, timer behavior, and cutscenes without becoming brittle.",
        "Recurring characters needed different rules from generic clients, including paused timers and disabled potion use at certain story moments.",
        "Dialogue content lived in large sheets and design docs, so implementation needed data discipline around ailments, response states, and final outcomes.",
        "The end-of-semester crunch pass had to prioritize scene integration, feature completion, bug fixing, and presentable trailer footage."
      ],
      process: [
        { title: "Set up the cohort process", body: "I helped document the Unity version, branch conventions, task demos, and pull request review process so programmers and mentors could work from the same setup." },
        { title: "Plan modular systems", body: "I mapped the systems we needed to connect, from saves and settings to dialogue, potions, XP, and endings." },
        { title: "Tie scenes together", body: "I helped connect the main menu, game, settings, credits, and back navigation. The player needed a consistent way through those scenes." },
        { title: "Coordinate integration", body: "During the final integration push, I tracked the potion UI, therapy book, dialogue, scene assets, audio, and ending logic that still needed to come together." },
        { title: "Support feature teams", body: "I broke design requirements into programming tasks for client spawning, day sequencing, profile cards, potion combinations, and end-of-day summaries." },
        { title: "Polish for presentation", body: "We used task demos, trailer footage, final art, and cutscene stills to show how the playable loop came together." }
      ],
      technicalTitle: "System design",
      technical: [
        {
          eyebrow: "Flow",
          title: "Menu-to-game shell",
          body: "Linked the title flow, play action, settings, credits, exit/back behavior, and main scene entry so the game had a coherent presentation wrapper."
        },
        {
          eyebrow: "Dialogue",
          title: "Book-based response system",
          body: "The therapy book organized response options by ailment, while dialogue outcomes could resolve as satisfied, neutral, or dissatisfied."
        },
        {
          eyebrow: "Potions",
          title: "Two-ingredient recipe logic",
          body: "Potion-making gave players a faster shortcut by combining ingredient pairs, with each recipe mapped to a specific ailment category."
        },
        {
          eyebrow: "Progression",
          title: "XP, morale, and endings",
          body: "Successful sessions fed XP and morale, driving book upgrades, day results, and three ending branches."
        },
        {
          eyebrow: "Scheduling",
          title: "Timed days + recurring clients",
          body: "The day system mixed predetermined recurring appearances with random generic clients, then paused or changed rules for important story moments."
        },
        {
          eyebrow: "Production",
          title: "Task demos",
          body: "Programmers were expected to record short demos, attach them to pull requests, and document anything later contributors needed to know."
        }
      ],
      media: {
        title: "Trailer",
        trailers: [
          {
            title: "Fall 2025 official trailer",
            eyebrow: "Official trailer",
            src: "assets/neuromancer/neuromancer-official-trailer.mp4",
            poster: "assets/neuromancer/neuromancer-trailer-poster.png",
            body:
              "The trailer shows the finished tone of the wizard-office interface, character counseling loop, potion interactions, and cohort art direction."
          }
        ]
      },
      solutions: [
        "We connected client intake, therapy and potion choices, XP, morale, and day progression into the main loop. Recurring characters could interrupt the generic timed flow for story moments.",
        "I documented setup and contribution steps, broke design needs into programming tasks, and helped prioritize scene and UI integration near the end of production."
      ],
      takeaways: [
        "I learned how much a cohort depends on shared setup and review habits. Clear branch expectations, task demos, and PR notes made integration easier for the next person.",
        "The main scene had to carry dialogue, potions, and progression together. Planning the interaction areas and feedback early helped us keep that flow readable."
      ],
      gallery: [
        {
          image: "assets/neuromancer/neuromancer-cover.png",
          alt: "Neuromancer cover art with a moonlit sky, green magic, wooden title sign, and bubbling cauldron.",
          eyebrow: "Cover",
          title: "Title screen cover",
          body: "The cover art frames the game's playful fantasy tone with the wooden title sign, moonlit backdrop, and magic cauldron."
        },
        {
          image: "assets/neuromancer/neuromancer-room.png",
          alt: "Wizard office gameplay background from Neuromancer.",
          eyebrow: "Game screen",
          title: "Single-room management interface",
          body: "The office background anchors the client, profile, book, potion, timer, and XP systems."
        },
        {
          image: "assets/neuromancer/neuromancer-good-ending.png",
          alt: "Neuromancer good ending cutscene with multiple fantasy characters in comic panels.",
          eyebrow: "Outcome",
          title: "Branching ending",
          body: "The ending still shows how XP and morale outcomes fed into visible narrative payoff.",
          fit: "contain"
        },
        {
          image: "assets/neuromancer/neuromancer-trailer-poster.png",
          alt: "Neuromancer trailer poster frame.",
          eyebrow: "Trailer",
          title: "Playable presentation build",
          body: "The trailer poster documents the public-facing presentation build and art direction."
        }
      ],
      launchNote:
        "We built Neuromancer in the Open Alpha Fall 2025 cohort. The trailer and art show the playable build, including the scenes and systems I helped integrate.",
      cardNote: "Unity · gameplay programming · narrative systems"
    },
    {
      slug: "scythe-of-sidereal",
      title: "Scythe of Sidereal",
      category: "game",
      role: "Game Developer",
      year: "Fall 2024",
      type: "Unity Action Game",
      status: "Playable release candidate",
      glyph: "ᜆᜎ",
      color: "night",
      coverImage: "assets/scythe/scythe-cover.png",
      coverAlt: "Scythe of Sidereal title screen shown as a landscape cover.",
      links: [
        { label: "Download on itch.io", url: "https://suvnset.itch.io/scythe-of-sidereal" },
        { label: "Watch trailer", url: "#media" },
        { label: "Animation set", url: "#animations" }
      ],
      summary:
        "A 2D action survival game where Scylax throws and swings a scythe through demon waves, switching to a sword while it’s away.",
      what:
        "For this CTIN 489 game, we wanted combat that kept the player moving. Scylax can swing or throw the scythe, use a faster sword while it’s away, and unlock a beam attack through kills. Each throw gives the player a decision to make in the middle of a wave.",
      collaboration: "I worked on a two-person Unity team, contributing player animation and the scythe, sword, and beam combat loop. I helped turn our audio direction into implementation notes for our Berklee collaborators and used playtest feedback to prioritize polish.",
      goals: [
        "Keep players cautious, mobile, and on their toes against enemies and the environment.",
        "Make combat simple to learn but versatile enough to reward mastery.",
        "Create a linear difficulty curve across waves so wins feel earned without becoming punishing.",
        "Use enemy variety, boss encounters, cutscenes, and audio to reinforce the supernatural fantasy."
      ],
      constraints: [
        "A two-person CS Games team had to build gameplay, art, UI, animation, and production systems while learning Unity more deeply.",
        "The original scope included ambitious progression, bosses, and finishing goals that needed to be cut or prioritized late in production.",
        "Remote audio collaboration with Berklee required clearer updates, asset tracking, and implementation notes.",
        "Playtest data showed strong combat enjoyment but weaker visual clarity, aiming controls, and sprite consistency."
      ],
      process: [
        { title: "Define the combat fantasy", body: "We started with Scylax, an exorcist fighting through haunted waves in pursuit of godhood. We wanted the combat to feel relentless and a little dangerous." },
        { title: "Build the weapon loop", body: "I helped implement the scythe’s wide swing and throw. While it’s away, the player can switch to a faster sword." },
        { title: "Respond to playtests", body: "Watching people play helped us prioritize health regeneration, clearer cues, stronger impact feedback, and interactions that were easier to read." },
        { title: "Finish the release candidate", body: "We brought the release candidate from menu to ending, including cutscenes, narrative context, and audio. The downloadable build is on itch.io." }
      ],
      solutions: [
        "I worked on idle, run, roll, and float animation states and the scythe, fallback sword, and beam combat loop.",
        "Across 16 playtest responses, gameplay enjoyment averaged 4.15/5, combat enjoyment 4.00/5, and enemy-defeat capability 4.29/5.",
        "We used the weaker feedback on aiming, visual cues, and enemy response to plan the final polish. I also helped coordinate audio direction for combat and exploration."
      ],
      technical: [
        { eyebrow: "Combat", title: "One weapon with several states", body: "The scythe moves between a wide melee swing and a thrown projectile. While it is away, the player gets a faster fallback sword. Kills progress the beam attack, giving the wave loop another tactical option." },
        { eyebrow: "Animation", title: "Readable character and weapon states", body: "Idle, run, roll, and float animations give the player separate silhouettes for movement and combat. The release candidate pairs those states with action-specific audio and impact cues." }
      ],
      media: {
        trailer: {
          title: "Release candidate trailer",
          eyebrow: "Trailer / build",
          src: "assets/scythe-trailer.mp4",
          poster: "assets/scythe-title.png",
          body:
            "The trailer shows the game as a playable release candidate: title presentation, combat moments, supernatural mood, and the final build direction."
        },
        animations: [
          {
            title: "Idle",
            src: "assets/scythe-idle.mp4",
            poster: "assets/scythe-idle-still.webp",
            alt: "Pixel animation of Scylax idling with the scythe.",
            body: "Base stance used to establish the character silhouette and weapon read."
          },
          {
            title: "Run",
            src: "assets/scythe-run.mp4",
            poster: "assets/scythe-run-still.webp",
            alt: "Pixel animation of Scylax running with cloak and scythe motion.",
            body: "Forward motion state for keeping combat mobile and readable."
          },
          {
            title: "Roll",
            src: "assets/scythe-roll.mp4",
            poster: "assets/scythe-roll-still.webp",
            alt: "Pixel animation of Scylax rolling.",
            body: "Evasive state for wave survival and repositioning."
          },
          {
            title: "Float",
            src: "assets/scythe-float.mp4",
            poster: "assets/scythe-float-still.webp",
            alt: "Pixel animation of Scylax floating.",
            body: "Atmospheric motion state that leans into the supernatural fantasy."
          }
        ]
      },
      takeaways: [
        "Watching people play made the gaps in combat feedback easier to spot. We prioritized clearer cues, impact feedback, and health regeneration.",
        "With two people on the team, I learned to keep a close eye on scope. We had to cut or prioritize some of our original progression and boss ideas to finish the release candidate."
      ],
      gallery: [
        {
          image: "assets/scythe/scythe-cover.png",
          alt: "Landscape title art for Scythe of Sidereal.",
          eyebrow: "Cover",
          title: "Release-candidate title art",
          body: "The cover uses the actual game title presentation instead of a generic title card."
        },
        {
          image: "assets/scythe/scythe-animation-sheet.png",
          alt: "Scythe of Sidereal animation sheet with idle, run, roll, float, title art, and health UI frames.",
          eyebrow: "Sprites",
          title: "Player animation set",
          body: "Original sprite frames show the animation work behind readable combat motion."
        },
        {
          image: "assets/scythe-title.png",
          alt: "Scythe of Sidereal title screen.",
          eyebrow: "Build screen",
          title: "Playable shell",
          body: "The title screen documents the release candidate wrapper from main menu onward."
        },
        {
          image: "assets/scythe-run-still.webp",
          motion: "assets/scythe-run.mp4",
          alt: "Scylax run animation from Scythe of Sidereal.",
          eyebrow: "Animation",
          title: "Run cycle in motion",
          body: "The run-cycle clip shows the character motion behind the movement readability.",
          fit: "contain"
        },
        {
          image: "assets/scythe-roll-still.webp",
          motion: "assets/scythe-roll.mp4",
          alt: "Scylax roll animation from Scythe of Sidereal.",
          eyebrow: "Animation",
          title: "Evasive roll state",
          body: "The roll state shaped wave-survival pacing and combat repositioning.",
          fit: "contain"
        }
      ],
      launchNote:
        "The release candidate is available on itch.io. The trailer and animation clips show the character movement and combat states in play.",
      cardNote: "Unity · game development · combat · playtesting"
    },
    {
      slug: "cafe-noir",
      title: "Cafe Noir",
      category: "game",
      role: "Game Developer",
      year: "Spring 2026",
      type: "Unity Mystery RPG",
      status: "TAC 382 final project",
      glyph: "ᜃᜉᜒ",
      color: "clay",
      coverImage: "assets/cafe-noir/cafe-noir-cover.png",
      coverAlt: "Pixel-art title screen for Cafe Noir with Start, How to Play, and Settings buttons.",
      links: [
        { label: "Feature notes", url: "#technical" },
        { label: "Interface screens", url: "#screens" },
        { label: "Process", url: "#process" }
      ],
      summary:
        "A solo Unity mystery RPG set in a pixel-art town, with changing dialogue, day and night cycles, and an accusation at the end.",
      what:
        "I built Cafe Noir as an individual TAC 382 project. You explore a small town, talk to its residents, and gather clues over several days before accusing a suspect. I built the tile movement, keyboard and virtual joystick controls, door transitions, time-based dialogue, audio crossfades, menus, and win and lose cutscenes.",
      collaboration: "This was an individual build. I handled the Unity implementation, from moving through the town and checking nearby doors or NPCs to carrying the player’s accusation into the ending.",
      goals: [
        "Make a cozy mystery game that feels approachable at first but slowly turns suspicious as the day/night cycle progresses.",
        "Build a playable top-down town with a cafe anchor, interior spaces, NPCs, doors, and readable pixel UI.",
        "Let dialogue change based on the current day, night phase, and selected mystery version.",
        "Support both keyboard and virtual joystick input so the game could be tested across desktop-style and mobile-style controls.",
        "Create a full loop from main menu to investigation to accusation and ending cutscene.",
        "Keep the final class-project scope finished enough to feel complete without overbuilding the mystery systems."
      ],
      constraints: [
        "The project was a solo class final, so systems, UI, dialogue, scene flow, and presentation had to stay scoped enough to finish.",
        "Dialogue had to remain organized across multiple NPCs, days, nights, win states, lose states, and mystery versions.",
        "Scene transitions needed to preserve player position, camera bounds, audio state, and interior/exterior context.",
        "The visual style depended on pixel-art readability, so UI, movement, interaction prompts, and time state had to stay clear.",
        "The culprit-version framework had to be documented clearly even while the final build locked to one mystery route.",
        "The available screenshots and system boards document the class build. I haven’t recorded a full gameplay capture."
      ],
      process: [
        {
          title: "Build the town loop",
          body: "I built a walkable pixel-art town around the cafe, with doors that take the player between outdoor and indoor spaces."
        },
        {
          title: "Write stateful dialogue",
          body: "I organized NPC dialogue by mystery version, time of day, and outcome so conversations could change as the investigation progressed."
        },
        {
          title: "Implement movement + interaction",
          body: "I added tile movement, obstacle checks, animation updates, and interaction detection for nearby doors and NPCs."
        },
        {
          title: "Add time pressure",
          body: "The clock, lighting overlays, night triggers, and next-day prompts give the investigation a pace. Music crossfades help the town change with it."
        },
        {
          title: "Connect endings",
          body: "I connected the selected suspect to the accusation flow, which leads to a jail or escape cutscene depending on the outcome."
        },
        {
          title: "Polish the shell",
          body: "I finished the menu, settings, pause, volume and quality controls, screen fades, and music transitions around the main game."
        }
      ],
      technicalTitle: "Feature map",
      technical: [
        {
          eyebrow: "Gameplay",
          title: "Town exploration",
          body: "The overworld screenshots show the cafe exterior, clock HUD, virtual joystick, and interaction button that define exploration."
        },
        {
          eyebrow: "Dialogue",
          title: "NPC interrogation",
          body: "The dialogue-system board documents how NPC lines are organized by suspect version, day/night state, and outcome state."
        },
        {
          eyebrow: "State",
          title: "Day/night investigation",
          body: "The systems board covers the morning-to-night shift, overlays, time pacing, and music crossfades that drive the investigation mood."
        },
        {
          eyebrow: "Scenes",
          title: "Door + interior transitions",
          body: "The technical notes connect doors, spawn points, fades, camera bounds, SFX, and interior/exterior music transitions."
        },
        {
          eyebrow: "Endings",
          title: "Accusation sequence",
          body: "The accusation flow is represented in the system board: selecting a suspect resolves into win or lose cutscenes."
        },
        {
          eyebrow: "UI",
          title: "Menus + settings",
          body: "The title screenshot and cover art show the completed menu shell, with settings and pause controllers described in the build notes."
        }
      ],
      screensTitle: "Current screenshots",
      screens: [
        {
          image: "assets/cafe-noir/cafe-noir-title.png",
          alt: "Cafe Noir title screen with a large pixel logo and menu buttons.",
          eyebrow: "Title screen",
          title: "Cafe facade as main menu",
          body: "The title screen frames the game as a cozy cafe mystery before the player enters the town.",
          position: "center",
          fit: "cover",
          details: [
            "Start, How to Play, and Settings are presented as large pixel UI buttons.",
            "The cafe background establishes the visual palette before gameplay begins."
          ]
        },
        {
          image: "assets/cafe-noir/cafe-noir-overworld.png",
          alt: "Cafe Noir gameplay screen showing the player in front of the cafe with day and time UI.",
          eyebrow: "Overworld",
          title: "Cafe-centered town exploration",
          body: "The main scene combines top-down movement, a clock/day HUD, virtual joystick, and interaction button.",
          position: "center",
          fit: "cover",
          details: [
            "Day 1 / morning state is visible in the HUD.",
            "Touch-style controls make the interaction model visible even in screenshots."
          ]
        }
      ],
      solutions: [
        "I used GameManager and GlobalGameState to coordinate the day, night, murderer selection, accusation, and scene transitions.",
        "I separated dialogue assets by mystery version and time state, then connected door scripts to spawn points, camera bounds, fades, sound effects, and music.",
        "The player can use keyboard or virtual joystick controls. I added music crossfades and menus for start, how-to, pause, audio, and quality settings."
      ],
      takeaways: [
        "Keeping dialogue organized early paid off once each NPC had lines for different days, nights, and outcomes.",
        "Working solo made scope part of the programming work. The fades, audio transitions, settings, and interaction prompts all had to fit around the investigation loop I could finish."
      ],
      gallery: [
        {
          image: "assets/cafe-noir/cafe-noir-cover.png",
          alt: "Landscape cover crop of the Cafe Noir title screen.",
          eyebrow: "Cover",
          title: "Cafe facade title screen",
          body: "The cover uses the actual title/menu screen from the Unity build."
        },
        {
          image: "assets/cafe-noir/cafe-noir-overworld.png",
          alt: "Cafe Noir overworld screenshot with player, cafe exterior, day/time HUD, joystick, and interact button.",
          eyebrow: "Game screen",
          title: "Town exploration",
          body: "The overworld screenshot shows movement UI, time state, and the cafe-centered map.",
          position: "center"
        }
      ],
      launchNote:
        "I built Cafe Noir as an individual TAC 382 Unity final. The screenshots and system boards show the town, dialogue, time changes, transitions, menus, and endings.",
      cardNote: "Unity · game development · mystery RPG"
    },
    {
      slug: "open-your-browser",
      title: "Open Your Browser",
      category: "game",
      role: "Gameplay Programmer",
      year: "Spring 2025",
      type: "Unity Desktop-UI Minigame Game",
      status: "Open Alpha cohort project",
      glyph: "ᜊᜓᜃᜐ᜔",
      color: "clay",
      coverImage: "assets/open-your-browser/oyb-cover-landscape.png",
      coverAlt: "Open Your Browser title screen shown on a laptop in a pixel-art desk scene.",
      links: [
        { label: "Systems demo", url: "#media" },
        { label: "RAM + rhythm systems", url: "#technical" },
        { label: "Selected media", url: "#screens" }
      ],
      summary:
        "A frantic Unity game set inside a collapsing desktop, where a student races to undo an accidental portfolio submission.",
      what:
        "Open Your Browser was an Open Alpha Spring 2025 cohort game about a college applicant who submits embarrassing fanart by accident. Before midnight, they have to fight through popups, browser windows, RAM pressure, and minigames to undo it. I worked on the main game logic and RAM behavior, especially the cookie rhythm minigame where players click to the beat.",
      collaboration: "I worked on the Open Alpha programming team, contributing to main-game state, RAM behavior, and the cookie rhythm minigame. We needed each minigame to report its result consistently so timing, RAM, and taskbar progress stayed in sync.",
      goals: [
        "Make the browser interface itself feel like the game, not just a container for separate minigames.",
        "Connect minigame outcomes to global pressure: time advances, RAM changes, and the taskbar communicates progress.",
        "Build a cookie rhythm game where notes/cookies are generated with target hit times and player clicks are scored by timing accuracy.",
        "Keep minigames modular enough that runner, mob, rhythm, CAPTCHA, and final boss scenes could plug into the same game flow.",
        "Use RAM, popups, and visual noise to make the player feel the computer getting harder to control."
      ],
      constraints: [
        "The cohort had multiple teams building minigames in parallel, so shared game-state hooks had to stay clear.",
        "RAM needed to respond to many systems at once: minigame wins/losses, popups, time pressure, and later tuning passes.",
        "The cookie rhythm game needed timing logic that stayed synced to music instead of drifting with ordinary frame time.",
        "Several minigames were built as separate scenes, which meant the main loop needed scene-loading and transition discipline.",
        "The desktop chaos had to stay stressful without making the player lose track of what they could click or fix."
      ],
      process: [
        { title: "Build the main loop", body: "I contributed to the main game logic that runs minigames inside the desktop and receives their results." },
        { title: "Wire RAM outcomes", body: "I helped connect wins and losses to RAM pressure so the meter reflected what the player was doing." },
        { title: "Implement rhythm timing", body: "For the cookie game, I worked on elapsed song time and target hit times so clicks could be scored against the beat." },
        { title: "Support minigame modularity", body: "I helped make the minigame wrappers reusable, particularly for swapping CAPTCHA puzzle content and testing scenes separately." },
        { title: "Fix late-production friction", body: "Late in production, I worked through retry-flow bugs, find-assistant feedback text, and credit-scene cleanup." }
      ],
      technicalTitle: "RAM + minigame systems",
      technical: [
        {
          eyebrow: "State",
          title: "RAM as pressure meter",
          body: "The game used RAM as the central pressure stat. Winning minigames lowered RAM, active popups could raise it, and RAM overflow created crash/fail pressure."
        },
        {
          eyebrow: "Loop",
          title: "Minigame result hooks",
          body: "Main game logic expected minigames to report win/loss outcomes back into shared systems so time, RAM, and taskbar progress could update consistently."
        },
        {
          eyebrow: "Rhythm",
          title: "Cookie target times",
          body: "The cookie rhythm game tracked elapsed song time, assigned cookies target hit times, and scored clicks by distance from the target beat."
        },
        {
          eyebrow: "Sync",
          title: "Music-safe timing",
          body: "The rhythm task called for audio-clock style timing, such as Unity’s AudioSettings.dspTime, to avoid beat drift from frame-based timers."
        },
        {
          eyebrow: "Scenes",
          title: "Additive minigame loading",
          body: "Planning shifted minigames toward separate Unity scenes loaded additively, making it easier for different feature teams to work in parallel."
        },
        {
          eyebrow: "Reusable puzzles",
          title: "Generic CAPTCHA wrappers",
          body: "The CAPTCHA work wrapped puzzle variants so text images, correct strings, sliding images, piece positions, and selection matrices could be swapped cleanly."
        }
      ],
      media: {
        title: "Trailer + systems demo",
        trailers: [
          {
            title: "Game logic + pause demo",
            eyebrow: "Programming demo",
            src: "assets/open-your-browser/oyb-systems-demo.mp4",
            poster: "assets/open-your-browser/oyb-systems-demo-poster.png",
            body:
              "A development demo showing the desktop frame, RAM bar, taskbar, popup interaction, and virtual assistant layer that connected minigames back to the main loop."
          },
          {
            title: "Official trailer",
            eyebrow: "Trailer",
            src: "assets/open-your-browser/oyb-official-trailer.mp4",
            poster: "assets/open-your-browser/oyb-cover-landscape.png",
            body:
              "The trailer captures the cohort game's desktop chaos, browser minigames, popups, and late-night portfolio panic in its public-facing form."
          }
        ]
      },
      screensTitle: "Interface + minigame art",
      screens: [
        {
          image: "assets/open-your-browser/oyb-cover.png",
          alt: "Open Your Browser title screen on a pixel-art laptop at a desk.",
          eyebrow: "Title flow",
          title: "Browser as the game world",
          body: "The opening screen frames the laptop and browser as the playable space, setting up the desktop UI language before the chaos starts.",
          position: "center",
          fit: "cover",
          details: [
            "Old-computer presentation reinforces the popup and RAM mechanics.",
            "The portfolio deadline is visible in the desk scene."
          ]
        },
        {
          image: "assets/open-your-browser/oyb-cookie-popup.png",
          alt: "A browser-style popup asking the player to accept all cookies.",
          eyebrow: "Cookie rhythm setup",
          title: "Accept cookies becomes a minigame",
          body: "The cookie prompt turns a familiar browser pattern into a rhythm challenge where timing and visual clutter become part of the joke.",
          position: "center",
          fit: "cover",
          details: [
            "The rhythm task used target hit times tied to the song.",
            "Successful cookie clicks could feed back into the RAM pressure loop."
          ]
        },
        {
          image: "assets/open-your-browser/oyb-cookie-background.png",
          alt: "Pastel cookie rhythm minigame background with splattered texture.",
          eyebrow: "Rhythm arena",
          title: "Beat-synced cookie field",
          body: "The rhythm background gave the cookie minigame a distinct palette from the darker desktop and popup UI.",
          position: "center",
          fit: "cover",
          details: [
            "Designed for cookies to move across the play area.",
            "Separated the rhythm sequence from the rest of the desktop visually."
          ]
        },
        {
          image: "assets/open-your-browser/oyb-ram-popup.png",
          alt: "A warning popup saying the computer is low on memory.",
          eyebrow: "RAM warning",
          title: "System pressure made visible",
          body: "RAM became a visible pressure meter. Warnings and failure risk gave players a reason to clear popups.",
          position: "center",
          fit: "contain",
          details: [
            "Popups could add pressure if left alone.",
            "Closing or clearing interactions helped the player manage the system."
          ]
        },
        {
          image: "assets/open-your-browser/oyb-final-boss.png",
          alt: "Final boss collage art made of submitted portfolio images, eyes, and tentacle-like shapes.",
          eyebrow: "Final boss",
          title: "Portfolio panic as boss fight",
          body: "The final sequence turns the accidental submission into a boss encounter, paying off the escalating browser minigame chain.",
          position: "center",
          fit: "contain",
          details: [
            "Final boss pressure uses the same RAM-as-health framing.",
            "Shows how the minigames report back to the main game."
          ]
        }
      ],
      solutions: [
        "I helped make RAM a shared state that responds to minigames, popups, and failure conditions.",
        "For the cookie game, I assigned target hit times and scored clicks by their distance from the beat. I also helped connect minigame results to the timer, RAM meter, and taskbar.",
        "Reusable puzzle structures made it easier for the team to swap CAPTCHA content and test minigames separately."
      ],
      takeaways: [
        "I learned to tie rhythm timing to the audio clock. Frame updates alone can drift from the beat.",
        "RAM connected a lot of small interactions. Giving minigames a consistent way to report results helped the team keep the meter, timer, and taskbar in sync."
      ],
      gallery: [
        {
          image: "assets/open-your-browser/oyb-cover-landscape.png",
          alt: "Landscape Open Your Browser title screen cover.",
          eyebrow: "Cover",
          title: "Desktop-UI title cover",
          body: "The case-study cover uses the actual title presentation from the cohort build."
        },
        {
          image: "assets/open-your-browser/oyb-cookie-popup.png",
          alt: "Open Your Browser cookie popup art.",
          eyebrow: "Cookie rhythm",
          title: "Cookie popup entry",
          body: "The cookie popup connects the browser wrapper to the rhythm minigame path.",
          fit: "contain"
        },
        {
          image: "assets/open-your-browser/oyb-cookie-background.png",
          alt: "Open Your Browser cookie rhythm game background.",
          eyebrow: "Minigame",
          title: "Rhythm minigame background",
          body: "The rhythm screen assets frame the beat-timed cookie click system.",
          fit: "contain"
        },
        {
          image: "assets/open-your-browser/oyb-ram-popup.png",
          alt: "Open Your Browser low-memory warning popup.",
          eyebrow: "RAM system",
          title: "RAM warning popup",
          body: "Memory pressure becomes visible through warnings and crash-state pressure.",
          fit: "contain"
        }
      ],
      launchNote:
        "We built Open Your Browser in the Open Alpha Spring 2025 cohort. The systems demo shows my work on RAM, minigame flow, and cookie rhythm timing.",
      cardNote: "Unity · RAM systems · rhythm minigame"
    },
    {
      slug: "earthline-protocol",
      title: "Earthline Protocol",
      category: "game",
      role: "Gameplay Programmer",
      year: "Summer 2025",
      type: "IndieCade Climate Jam Tower Defense",
      status: "Released on itch.io",
      glyph: "ᜎᜓᜉ",
      color: "forest",
      coverImage: "assets/earthline-protocol/earthline-cover.png",
      coverAlt: "Earthline Protocol title art with a green futuristic city and overgrown grass.",
      links: [
        { label: "Play on itch.io", url: "https://ibrower.itch.io/earthline-protocol" },
        { label: "Tower defense design PDF", url: "assets/earthline-protocol/tower-defense-design-document.pdf" },
        { label: "IndieCade jam PDF", url: "assets/earthline-protocol/indiecade-game-jam.pdf" },
        { label: "Selected media", url: "#screens" },
        { label: "Process", url: "#process" }
      ],
      summary:
        "A released climate-themed tower defense game I helped program for IndieCade Climate Jam 2025.",
      what:
        "Earthline Protocol turns animal-powered climate solutions into a tower defense game. Players place towers, manage disaster waves, and buy green-energy upgrades before global temperature reaches the fail state. I helped program the tower, wave, UI, and temperature behavior for the Windows jam build.",
      collaboration: "I worked with the jam team to turn the tower and wave design into playable logic. My contributions connected gameplay behavior with the UI feedback players needed to follow the climate pressure.",
      goals: [
        "Turn a serious climate premise into an approachable tower defense game with readable, playful animal defenders.",
        "Use familiar strategy-game language: towers, waves, projectiles, city health, global temperature, and scouting upcoming disasters.",
        "Program gameplay interactions that communicate tower roles quickly at small sprite scale.",
        "Support a game-jam production pace with clear design documentation and reusable gameplay/UI pieces."
      ],
      constraints: [
        "The game needed to make climate systems understandable without making the tone feel heavy or inaccessible.",
        "Tower and enemy information had to stay readable while the camera pans and zooms across the map.",
        "Jam scope meant the team needed assets, UI, design docs, and implementation hooks to converge quickly.",
        "The design needed multiple win/loss pressures: city health, incoming disaster waves, and global temperature."
      ],
      process: [
        {
          title: "Define the tower defense frame",
          body:
            "The design document laid out 30 waves, enemy health, tower stats, city health, and rising global temperature. I used it to guide the gameplay implementation."
        },
        {
          title: "Build climate-solution towers",
          body:
            "I helped build the animal tower behaviors and feedback. Each tower needed to communicate its role through movement and projectiles."
        },
        {
          title: "Create readable UI feedback",
          body:
            "I helped connect the build menus, temperature indicators, wave counters, and button states to the strategy loop."
        },
        {
          title: "Package the jam submission",
          body:
            "The team published the Windows build on itch.io with controls, the design document, and the Climate Jam context."
        }
      ],
      technicalTitle: "Gameplay + design system",
      technical: [
        {
          eyebrow: "Core loop",
          title: "Wave-based tower defense",
          body:
            "The design document planned single-wave rounds, 30 total rounds, health-based enemies, and disaster-specific tower interactions."
        },
        {
          eyebrow: "Pressure",
          title: "Global temperature fail state",
          body:
            "Temperature starts at 56 degrees, rises over time, and becomes a loss condition alongside city health."
        },
        {
          eyebrow: "Scouting",
          title: "NASA satellite preview",
          body:
            "The design included a satellite preview system so players could see upcoming disasters and adapt tower placement."
        },
        {
          eyebrow: "Towers",
          title: "Animated tower identities",
          body:
            "Each animal tower needed a distinct silhouette, movement rhythm, and projectile language so players could read its gameplay role quickly."
        }
      ],
      screensTitle: "Game art + UI",
      screens: [
        {
          image: "assets/earthline-protocol/earthline-cover.png",
          alt: "Earthline Protocol title art showing a green futuristic city rising above grass.",
          eyebrow: "Title art",
          title: "Climate tower-defense cover",
          body: "The title image introduces the game's bright eco-futurist city and overgrown environmental framing.",
          position: "center",
          fit: "cover",
          details: [
            "The landscape art introduces the game’s city and overgrown setting.",
            "Matches the public itch.io title presentation."
          ]
        },
        {
          image: "assets/earthline-protocol/build-menu-ui.png",
          alt: "Earthline Protocol build menu UI background with square slots.",
          eyebrow: "UI",
          title: "Build menu panel",
          body: "The build menu frame gives tower placement decisions a clear home during the wave-defense loop.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/temp-monitor-ui.png",
          alt: "Earthline Protocol temperature monitor UI icon.",
          eyebrow: "UI",
          title: "Temperature monitor",
          body: "The temperature monitor lets players see how close the city is to the fail state.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/wave-counter-ui.png",
          alt: "Earthline Protocol wave counter UI frame.",
          eyebrow: "UI",
          title: "Wave counter",
          body: "The wave counter anchors the round structure and helps players read progression at a glance.",
          fit: "contain"
        }
      ],
      gallery: [
        {
          image: "assets/earthline-protocol/barricading-beaver-still.webp",
          motion: "assets/earthline-protocol/barricading-beaver.mp4",
          alt: "Animated Barricading Beaver tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "Barricading Beaver",
          body: "A defensive animal tower animation built to read clearly as a protective climate-solution unit.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/carbon-capture-still.webp",
          motion: "assets/earthline-protocol/carbon-capture.mp4",
          alt: "Animated Carbon Capture tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "Carbon Capture",
          body: "The Carbon Capture tower turns an abstract climate solution into a character-like animated unit.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/flying-planter-still.webp",
          motion: "assets/earthline-protocol/flying-planter.mp4",
          alt: "Animated Flying Planter tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "Flying Planter",
          body: "The Flying Planter sprite uses motion to distinguish an aerial utility role.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/polar-air-solutions-still.webp",
          motion: "assets/earthline-protocol/polar-air-solutions.mp4",
          alt: "Animated Polar Air Solutions tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "Polar Air Solutions",
          body: "The Polar Air Solutions tower gives cooling and climate intervention a compact animated identity.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/saltwater-purifier-still.webp",
          motion: "assets/earthline-protocol/saltwater-purifier.mp4",
          alt: "Animated Saltwater Purifier tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "Saltwater Purifier",
          body: "The Saltwater Purifier animation adds another climate-solution role to the tower set.",
          fit: "contain"
        },
        {
          image: "assets/earthline-protocol/wasp-still.webp",
          motion: "assets/earthline-protocol/wasp.mp4",
          alt: "Animated W.A.S.P. tower sprite from Earthline Protocol.",
          eyebrow: "Tower animation",
          title: "W.A.S.P.",
          body: "The W.A.S.P. sprite adds a faster, sharper silhouette to the animal-tower roster.",
          fit: "contain"
        }
      ],
      solutions: [
        "I helped connect the climate theme to tower choices, disaster waves, and rising temperature.",
        "The animal towers use distinct movement and projectile feedback to communicate their roles. Build, wave, and temperature UI kept the main decisions visible.",
        "We released the Windows build on itch.io with the design document and jam materials."
      ],
      takeaways: [
        "I liked seeing the climate premise become something players could act on through tower choices, waves, and temperature pressure.",
        "The jam pace made readable feedback especially useful. Distinct tower movement and clear UI helped communicate each animal’s role."
      ],
      launchNote:
        "The Windows build is on itch.io for IndieCade Climate Jam 2025. The PDFs include our tower defense design document and jam packet.",
      cardNote: "IndieCade jam · gameplay programming · climate game"
    },
    {
      slug: "qbert-engine-final",
      title: "Q*bert Engine Final",
      category: "game",
      role: "Gameplay Programmer / Engine Programmer",
      year: "Spring 2026",
      type: "Programming Games Engine Final",
      status: "TAC 485 final project",
      glyph: "ᜎᜓᜈ᜔ᜇᜄ᜔",
      color: "night",
      coverImage: "assets/qbert-engine/qbert-cover.png",
      coverAlt: "Q*bert Engine Final gameplay still showing the cube pyramid, player character, and enemy spheres.",
      links: [
        { label: "Gameplay video", url: "#media" },
        { label: "Technical notes", url: "#technical" },
        { label: "Selected media", url: "#screens" },
        { label: "Process", url: "#process" }
      ],
      summary:
        "A Q*bert-style engine final where I coded the board, movement, hazards, collisions, and win and reset conditions using supplied assets.",
      what:
        "For my TAC 485 programming games engine final, I received the models, animations, textures, shaders, and level data. I built the playable behavior around them, including the cube pyramid, diagonal jumps, changing cube colors, enemy spawning, snake pursuit, collisions, and resets.",
      collaboration: "I implemented the game logic for this individual engine assignment. I used the supplied models and level data, then connected board generation, player movement, enemy behavior, and win checks into a complete loop.",
      goals: [
        "Turn supplied assets and models into a complete playable Q*bert-style game loop.",
        "Generate the isometric cube pyramid and per-cube completion state through code.",
        "Make movement feel like Q*bert: discrete diagonal board hops with a readable vertical jump arc.",
        "Implement enemy behavior that creates pressure without breaking the board-coordinate model.",
        "Use the engine's level, shader, mesh, texture, animation, and input systems to make the final feel integrated rather than like isolated demos."
      ],
      constraints: [
        "The project started from provided assets/models, so the challenge was implementation and integration rather than asset creation.",
        "Board movement had to work on a triangular pyramid grid, where valid neighbors change depending on row and column.",
        "Enemies needed their own timing and state rules while still colliding cleanly with the player on shared cube positions.",
        "Invalid jumps had to become readable fall/reset moments instead of silent input failures.",
        "The gameplay recording shows the implementation. The full course source stays local."
      ],
      process: [
        {
          title: "Read the supplied level and assets",
          body:
            "I started with the supplied level data, meshes, animations, textures, and shaders, then connected them to the game logic."
        },
        {
          title: "Build the board model",
          body:
            "I wrote a seven-row pyramid generator and tracked each cube’s row, column, top color, and completion state."
        },
        {
          title: "Implement player movement",
          body:
            "I mapped the direction keys to four diagonal moves. A jump timer and sine curve gave each valid move its arc."
        },
        {
          title: "Add hazards and snake AI",
          body:
            "I added red-sphere hazards, purple-sphere hatching, and snake pursuit that selects a valid neighboring cube toward the player."
        },
        {
          title: "Tie outcomes together",
          body:
            "I connected collisions, falls, resets, cube completion, and the win check so a full round could run."
        }
      ],
      technicalTitle: "Coded gameplay systems",
      technical: [
        {
          eyebrow: "Board generation",
          title: "Seven-row cube pyramid",
          body:
            "CreatePyramid builds the Q*bert board as rows of cube meshes, then tracks each cube's row, column, top color, and completion state."
        },
        {
          eyebrow: "Input",
          title: "Discrete diagonal movement",
          body:
            "UpdatePlayer maps four direction keys to triangular-grid neighbor moves and turns each valid move into a timed jump arc."
        },
        {
          eyebrow: "State",
          title: "Color-change completion",
          body:
            "HandlePlayerLandedOnBlock updates cube state when the player lands, then checks whether all cubes have been completed."
        },
        {
          eyebrow: "Hazards",
          title: "Enemy spawn and jump loops",
          body:
            "Enemy objects move through inactive, spawning, waiting, jumping, falling, hatching, and frozen states so hazards can enter, move, and reset predictably."
        },
        {
          eyebrow: "AI",
          title: "Snake pursuit",
          body:
            "The snake evaluates valid board moves and chooses the neighboring cube closest to the player's current tile."
        },
        {
          eyebrow: "Integration",
          title: "Assets into gameplay",
          body:
            "The supplied meshes, animations, textures, level file, and HLSL shaders are driven by the gameplay code rather than staying as static assets."
        }
      ],
      media: {
        title: "Gameplay capture",
        trailers: [
          {
            src: "assets/qbert-engine/qbert-gameplay.mp4",
            poster: "assets/qbert-engine/qbert-cover.png",
            eyebrow: "Gameplay",
            title: "Q*bert engine gameplay recording",
            body: "A screen recording of the playable Q*bert-style loop running with the implemented board movement, cube state, hazards, and reset behavior."
          }
        ]
      },
      screensTitle: "Engine notes",
      screens: [
        {
          image: "assets/qbert-engine/qbert-cover.png",
          alt: "Q*bert Engine Final gameplay still showing the cube pyramid, player character, and enemy spheres.",
          eyebrow: "Gameplay still",
          title: "Generated cube pyramid in play",
          body: "The still comes from the gameplay recording and shows the implemented board, cube color state, player movement space, and enemy hazards.",
          fit: "cover",
          position: "center"
        }
      ],
      gallery: [
        {
          image: "assets/qbert-engine/qbert-cover.png",
          alt: "Q*bert Engine Final gameplay still used as the project cover.",
          eyebrow: "Cover",
          title: "Gameplay-derived cover",
          body: "The project card uses a frame from the actual gameplay recording, keeping the media tied to the implementation.",
          fit: "cover"
        }
      ],
      solutions: [
        "I generated the pyramid in code and shared its row and column model across movement, enemy positions, collisions, and completion checks.",
        "Each jump uses a start, target, timer, duration, and sine-height offset. Invalid moves trigger a fall and reset.",
        "Enemy state machines run separately from player movement while using the same board positions for collisions."
      ],
      takeaways: [
        "Sharing board coordinates across movement, enemy behavior, collisions, and win checks made the game easier to reason about.",
        "The grid was discrete, but the jumps still needed to feel physical. I used a timed arc and fall behavior to make the movement readable."
      ],
      launchNote:
        "I built this locally for the TAC 485 Programming Games Engine final using supplied models and assets. The gameplay recording shows the loop I coded. The course source and build remain local.",
      cardNote: "C++ engine · supplied assets · coded gameplay loop"
    },
    {
      slug: "yokai-paradox",
      title: "Yokai Paradox",
      category: "game",
      role: "Game Designer / Playtest + Usability Lead",
      year: "2023",
      type: "Physical Board Game",
      status: "CTIN 488 prototype",
      glyph: "ᜌᜓᜃᜁ",
      color: "night",
      coverImage: "assets/board-games/yokai/yokai-cover.jpg",
      coverAlt: "Yokai Paradox title slide with warm amber glow and team credits.",
      links: [
        { label: "Presentation PDF", url: "assets/board-games/yokai/yokai-paradox-presentation.pdf" },
        { label: "Full rules PDF", url: "assets/board-games/yokai/yokai-paradox-rules.pdf" },
        { label: "Selected media", url: "#screens" },
        { label: "Process", url: "#process" }
      ],
      summary:
        "A physical board game about exorcists trapped in a supernatural museum, refined through playtests and clearer components.",
      what:
        "Yokai Paradox started as a CTIN 488 prototype about three exorcists searching for Yokai Aiko. We liked the idea of a double-sided board, but playtests showed where the rules and setup could confuse new players. I helped revise the rules, diagrams, and components around what we saw at the table.",
      collaboration: "I helped design the prototype and led playtesting and usability. I worked with the team to revise the double-sided board rules, then used player confusion to guide clearer setup instructions, diagrams, and components.",
      goals: [
        "Create a mysterious exorcist board game where players feel tension, discovery, and shifting trust.",
        "Make the double-sided board idea playable instead of only visually interesting.",
        "Use playtest observation to simplify mechanics, clarify setup, and reduce rules confusion.",
        "Give the prototype a strong supernatural identity through character cards, newspaper-style lore, and physical components."
      ],
      constraints: [
        "The initial flippable board concept created confusion because each side needed mechanics that related cleanly to the other.",
        "The team had to move from ambitious premise to a playable physical prototype within a class production schedule.",
        "Rules, setup, and player objectives needed to be clear to first-time players without a designer explaining every step.",
        "Usability feedback had to become specific revisions: clearer rulebook language, diagrams, and more readable components."
      ],
      process: [
        { title: "Prototype the premise", body: "We built early physical components around the museum premise and tried the double-sided board at the table." },
        { title: "Observe confusion", body: "In class playtests, I watched where people got stuck on board sides, rule interpretation, and the level of tension." },
        { title: "Revise for usability", body: "I helped revise the rules and setup language so new players could get started with less guidance." },
        { title: "Polish components", body: "We refined character cards, board changes, and presentation materials into a cohesive playable prototype." }
      ],
      technicalTitle: "Usability + prototype loop",
      technical: [
        {
          eyebrow: "Board",
          title: "Double-sided board problem",
          body: "The early concept depended on a flippable board, but playtests showed that each side needed stronger mechanical relationships to avoid confusion."
        },
        {
          eyebrow: "Playtest",
          title: "Rulebook as interface",
          body: "The final iteration focused on setup guidance, diagrams, and clearer language so players could start without heavy designer intervention."
        },
        {
          eyebrow: "Components",
          title: "Character and lore cards",
          body: "The card set and newspaper artifact gave the supernatural premise a tangible identity inside the revised play loop."
        }
      ],
      screensTitle: "Prototype + playtest notes",
      screens: [
        {
          image: "assets/board-games/yokai/yokai-week12-prototype.jpg",
          alt: "Early Yokai Paradox physical prototype being built and discussed at a table.",
          eyebrow: "W12 prototype",
          title: "First physical build",
          body: "The first prototype translated the supernatural museum premise into a tangible board and component set.",
          position: "center",
          fit: "cover"
        },
        {
          image: "assets/board-games/yokai/yokai-week13-playtest.jpg",
          alt: "Players testing Yokai Paradox at a table with the board prototype.",
          eyebrow: "W13 playtest",
          title: "Watching players learn the rules",
          body: "In-class playtesting exposed where players struggled with the double-sided board and rulebook language.",
          position: "center",
          fit: "cover"
        },
        {
          image: "assets/board-games/yokai/yokai-week14-cards.jpg",
          alt: "Yokai Paradox character card designs including Shori, Yuta, and Aiko.",
          eyebrow: "Component design",
          title: "Character cards and identity",
          body: "The character cards helped the final prototype feel more specific, readable, and connected to the supernatural premise.",
          position: "center",
          fit: "contain"
        },
        {
          image: "assets/board-games/yokai/yokai-final-playtest.jpg",
          alt: "Players gathered around the Yokai Paradox final iteration board.",
          eyebrow: "Final iteration",
          title: "Playable final prototype",
          body: "The later version emphasized clearer setup, revised mechanics, and a smoother path into play.",
          position: "center",
          fit: "cover"
        }
      ],
      gallery: [
        {
          image: "assets/board-games/yokai/yokai-cover.jpg",
          alt: "Yokai Paradox title slide.",
          eyebrow: "Cover",
          title: "Presentation title",
          body: "The title slide anchors the project in its final class-presentation identity."
        },
        {
          image: "assets/board-games/yokai/yokai-newspaper.png",
          alt: "Newspaper-style Yokai Paradox lore and component sheet.",
          eyebrow: "Lore artifact",
          title: "Newspaper-style lore",
          body: "The newspaper page presents the museum premise and component language as an in-world artifact.",
          fit: "contain"
        },
        {
          image: "assets/board-games/yokai/yokai-week12-brainstorm.jpg",
          alt: "Yokai Paradox whiteboard brainstorm about roles, Yokai, and board movement.",
          eyebrow: "Brainstorm",
          title: "Mechanics whiteboard",
          body: "The whiteboard shows the early rules exploration behind roles, movement, and board state.",
          fit: "contain"
        },
        {
          image: "assets/board-games/yokai/yokai-week14-components.jpg",
          alt: "Yokai Paradox physical board and component modification photos.",
          eyebrow: "Components",
          title: "Board modifications",
          body: "Physical component work helped the final version become more playable after the early board concept proved confusing."
        }
      ],
      solutions: [
        "I helped turn the double-sided board concept into rules we could teach and test after the first playtests exposed confusion.",
        "I used setup guidance and diagrams to help new players start. Character and lore cards kept the supernatural museum theme visible as we simplified the mechanics."
      ],
      takeaways: [
        "The first playtests showed me where the double-sided board confused people. We had to make the relationship between its two sides clearer before the mechanic could work.",
        "I used those observations to help revise the setup instructions, diagrams, and components for new players."
      ],
      launchNote:
        "We built Yokai Paradox as a CTIN 488 physical prototype. The PDF and process photos follow the board and rules from the early concept through the final playtest.",
      cardNote: "board game · usability · playtest lead"
    },
    {
      slug: "hansel-vs-gretel",
      title: "Hansel vs. Gretel",
      category: "game",
      role: "Game Designer / Game Artist",
      year: "2024",
      type: "Physical Card + Board Game",
      status: "Mechanics prototype",
      glyph: "ᜑᜈ᜔",
      color: "clay",
      coverImage: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-01.jpg",
      coverAlt: "Hansel vs. Gretel presentation title slide with candy illustrations and team credits.",
      links: [
        { label: "Mechanics presentation", url: "assets/board-games/hansel-vs-gretel/hansel-vs-gretel-mechanics-presentation.pdf" },
        { label: "Card PDF", url: "assets/board-games/hansel-vs-gretel/hansel-vs-gretel-cards.pdf" },
        { label: "Playtest notes", url: "#screens" },
        { label: "Card gallery", url: "#gallery" }
      ],
      summary:
        "A one-on-one physical escape game where dexterity challenges earn clues to the mythic being sealing the Witch’s house.",
      what:
        "Hansel vs. Gretel began with four class constraints. We needed one-on-one play, physical dexterity, a fairy-tale or myth premise, and a solution objective. Our team made an escape-room board game where players compete for hints and try to identify the being sealing the exit. If nobody gets it by the final room, the player who won the most challenges wins.",
      collaboration: "I contributed game design and art to the physical prototype. We used playtests to revise the challenges, visual instructions, and hint distribution so both players could stay involved.",
      goals: [
        "Make a physical game that combines fast dexterity challenges with a real deduction objective.",
        "Use the Hansel and Gretel premise to frame the escape-room structure around a Witch's house and a sealed exit.",
        "Give players clues through challenge wins so the solution layer matters instead of becoming random guessing.",
        "Make challenge rules easier to understand through clearer wording, pictures, and diagrams.",
        "Use playtest data to tune challenge difficulty, hint usefulness, dramatic engagement, and end-game balance."
      ],
      constraints: [
        "The rolled interaction pattern was one player versus one player, which made four-player testing and player switching harder to teach.",
        "The core mechanic was physical dexterity, but the objective was solution, so neither half could overpower the other.",
        "Some early challenges such as push-ups, sit-ups, planks, and arm wrestling did not fit the dexterity goal cleanly.",
        "Players did not always know challenge rules from memory, so the game could not rely on prior childhood-game knowledge.",
        "Hints needed to help players reason without making the final answer a giveaway."
      ],
      process: [
        {
          title: "Roll and interpret constraints",
          body: "We started with one-on-one play, physical dexterity, a fairy-tale or myth premise, and a solution objective. We looked for a game where all four could fit."
        },
        {
          title: "Build the escape-room premise",
          body: "We landed on the Witch’s house, with players trying to discover what mythic being had sealed the exit."
        },
        {
          title: "Prototype challenge clues",
          body: "The early idea involved finding key words to unlock a door. We shifted to earning hints through physical challenges."
        },
        {
          title: "Run the first playtest",
          body: "The first test showed that players understood the overall rules quickly. Individual challenge instructions, four-player handling, and some physical tasks still needed work."
        },
        {
          title: "Revise and test again",
          body: "We replaced problematic challenges, added pictures, rewrote the rules around the trapped characters, and adjusted hints to leave room for a comeback."
        }
      ],
      technicalTitle: "Prototype system",
      technical: [
        {
          eyebrow: "Premise",
          title: "Escape-room board structure",
          body: "Each player tries to beat the other out of the Witch's house while moving through rooms and collecting clues."
        },
        {
          eyebrow: "Challenges",
          title: "Physical dexterity prompts",
          body: "Challenge cards create short one-vs-one interactions, while later revisions remove tasks that felt like endurance or strength rather than dexterity."
        },
        {
          eyebrow: "Solution",
          title: "Mythic-being deduction",
          body: "Players use hints earned through challenges to guess the mythic being sealing the exit, giving the game a mental objective beyond winning activities."
        },
        {
          eyebrow: "Playtesting",
          title: "Two-iteration data loop",
          body: "First and second playtest sheets tracked enjoyment, challenge clarity, hint usefulness, game-rule clarity, difficulty, dramatic element, engagement, and learning speed."
        },
        {
          eyebrow: "Iteration",
          title: "Rules, diagrams, and hint tuning",
          body: "The team identified that players preferred shown instructions, clearer challenge diagrams, and an end game where the winner felt deserving."
        }
      ],
      screensTitle: "Mechanics presentation",
      screens: [
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-02.jpg",
          alt: "Hansel vs. Gretel slide explaining the escape-room board game premise and mythic-being guessing objective.",
          eyebrow: "Premise",
          title: "Escape the Witch's house",
          body: "The game asks players to compete in physical challenges, earn clues, and guess the mythic being sealing the exit.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-03.jpg",
          alt: "Hansel vs. Gretel slide listing rolled constraints: one player versus one player, physical dexterity, fairy tale or myth premise, and solution objective.",
          eyebrow: "Constraints",
          title: "The roll that shaped the design",
          body: "The project had to reconcile body-first dexterity play with a solution-based objective inside a fairy-tale premise.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-07.jpg",
          alt: "First iteration playtest data table for Hansel vs. Gretel.",
          eyebrow: "Playtest 01",
          title: "First iteration data",
          body: "The first data sheet showed the game was enjoyable and learnable, but challenge clarity and difficulty still needed work.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-08.jpg",
          alt: "Second iteration playtest data table for Hansel vs. Gretel.",
          eyebrow: "Playtest 02",
          title: "Second iteration data",
          body: "After replacing problematic challenges and revising rules, challenge clarity and hint usefulness improved across the second test.",
          fit: "contain"
        }
      ],
      gallery: [
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-01.jpg",
          alt: "Hansel vs. Gretel presentation title slide with candy illustrations.",
          eyebrow: "Presentation",
          title: "Mechanics presentation cover",
          body: "The presentation frames the prototype as a candy-colored fairy-tale escape-room game.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-04.jpg",
          alt: "Hansel vs. Gretel design process slide describing the move from key words and door unlocking toward category-based guessing.",
          eyebrow: "Design process",
          title: "From door keys to mythic guesses",
          body: "The early escape-room idea became stronger once the solution layer shifted toward categories and hints instead of simple key words.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-05.jpg",
          alt: "Hansel vs. Gretel first playtest process slide with challenge confusion notes and a playtest photo.",
          eyebrow: "Iteration",
          title: "First playtest findings",
          body: "Players understood the overall rules, but challenge instructions, four-player handling, and several challenge choices needed refinement.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-06.jpg",
          alt: "Hansel vs. Gretel second playtest process slide describing replaced challenges, pictures, rule rewording, and hint distribution changes.",
          eyebrow: "Iteration",
          title: "Second playtest revisions",
          body: "The second iteration replaced mismatched activities, added pictures, reworded the premise, and experimented with comeback-friendly hint distribution.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-09.jpg",
          alt: "Hansel vs. Gretel slide summarizing what the playtest data says.",
          eyebrow: "Data",
          title: "What the data said",
          body: "Players found the overall game understandable, enjoyed the dramatic element, and responded better after the challenge set was revised.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-10.jpg",
          alt: "Hansel vs. Gretel next steps slide with additional challenge, hint, diagram, and theme expansion ideas.",
          eyebrow: "Next steps",
          title: "Expansion plan",
          body: "Future work would add more dexterity challenges, rebalance hints, expand mythic beings, and create clearer diagrams.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-11.jpg",
          alt: "Hansel vs. Gretel game design lessons slide.",
          eyebrow: "Lessons",
          title: "Game design lessons",
          body: "The team learned to show players how to play, balance the end game, define unfamiliar terms, and start broad before cutting ideas.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/hansel-mechanics-slide-12.jpg",
          alt: "Hansel vs. Gretel communication lessons slide about specialist roles, progress updates, active listening, and feedback.",
          eyebrow: "Team lessons",
          title: "Communication lessons",
          body: "Specialist roles, frequent progress updates, active listening, and real feedback loops helped the prototype improve between tests.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/thumb-war.png",
          alt: "Thumb War card from Hansel vs. Gretel.",
          eyebrow: "Challenge",
          title: "Thumb War card",
          body: "The original card art remains available alongside the mechanics presentation.",
          fit: "contain"
        },
        {
          image: "assets/board-games/hansel-vs-gretel/dragon.png",
          alt: "Dragon mythic card from Hansel vs. Gretel.",
          eyebrow: "Mythic",
          title: "Dragon card",
          body: "Mythic cards represent the answer space that players narrow down through hints.",
          fit: "contain"
        }
      ],
      solutions: [
        "We shifted the answer from early quote and fairy-tale ideas to a mythic being, giving the challenge hints a clearer purpose.",
        "I helped replace strength and endurance tasks with dexterity challenges and added pictures to the instructions.",
        "Across two playtest rounds, we compared challenge clarity, hint usefulness, engagement, and learning speed. We adjusted hint distribution to leave room for a comeback."
      ],
      takeaways: [
        "The first tests showed that players understood the overall game quickly but needed clearer challenge instructions. Pictures and demonstrations helped.",
        "I learned to pay attention to how the final guess felt. The team adjusted hint distribution so a player could make a comeback without the answer becoming too obvious."
      ],
      launchNote:
        "The mechanics presentation and card PDF show the prototype. The presentation covers our starting constraints, two playtest rounds, the data, and what we changed.",
      cardNote: "escape-room prototype · dexterity · playtest iteration"
    },
    {
      slug: "race-against-thieves-up-the-river",
      title: "Race Against Thieves: Up the River Mod",
      category: "game",
      role: "Game Designer / Art Support",
      year: "2024",
      type: "Board Game Mod",
      status: "CTIN 488 mechanics project",
      glyph: "ᜆᜃ᜔ᜊᜓ",
      color: "sea",
      coverImage: "assets/board-games/race-against-thieves/race-against-thieves-cover.jpg",
      coverAlt: "Race Against Thieves pixel-art title slide with sword, controller, stars, and Team 4 label.",
      links: [
        { label: "Presentation PDF", url: "assets/board-games/race-against-thieves/race-against-thieves-presentation.pdf" },
        { label: "Selected media", url: "#screens" },
        { label: "Process", url: "#process" }
      ],
      summary:
        "A board-game modification about escaping a museum with a jewel, revised through internal, class, and external playtests.",
      what:
        "For Race Against Thieves: Up the River Mod, we wanted the race out of the museum to feel competitive all the way to the end. I helped design the physical prototype and test materials. Class playtests showed that the tension wasn’t coming through strongly enough, so we revised the mechanics and took them to external players.",
      collaboration: "I contributed game design, physical materials, and art. I worked with the group through internal, class, and external playtests to see whether our revisions made the competition more engaging.",
      goals: [
        "Make players feel tense competition as they race through the game.",
        "Use an Up the River-style mod structure while creating a new museum-thief experience.",
        "Draft mechanics that make movement, obstacles, and player interaction feel more suspenseful.",
        "Revise the prototype based on internal, class, and external playtest observations."
      ],
      constraints: [
        "The first version needed more tension than the team intended, so the core mechanics had to be revised.",
        "The physical board and cards needed enough visual clarity for players to understand movement and stakes quickly.",
        "Class and external playtests produced different kinds of feedback, so the team had to compare them instead of treating all feedback as identical.",
        "The mod had to preserve the race feeling while adding a stronger thief/museum theme."
      ],
      process: [
        { title: "Draft the mod", body: "I helped sketch the board path and mechanics around the race to escape with the jewel." },
        { title: "Run internal tests", body: "We played the first version ourselves to see where the competition felt strong and where it fell flat." },
        { title: "Observe class play", body: "I watched classmates play and noticed that the tension we wanted wasn’t coming through strongly enough." },
        { title: "Revise and test externally", body: "We revised the mechanics and board materials, then took the next version to external players to compare their reactions." }
      ],
      technicalTitle: "Mechanics + playtesting",
      technical: [
        {
          eyebrow: "Tension",
          title: "Race pressure",
          body: "The experience goal centered on making players feel tense competition as they tried to escape the museum with the jewel."
        },
        {
          eyebrow: "Iteration",
          title: "Mechanics revision",
          body: "After early playtests showed lower-than-intended tension, the team revised movement and interaction rules to increase pressure."
        },
        {
          eyebrow: "Art",
          title: "Prototype readability",
          body: "Board and card art carried the museum-thief theme while helping players understand spaces, obstacles, and progress."
        }
      ],
      screensTitle: "Process + playtest notes",
      screens: [
        {
          image: "assets/board-games/race-against-thieves/race-drafting-sketch.jpg",
          alt: "Hand-drawn Race Against Thieves board and mechanics sketch.",
          eyebrow: "Drafting",
          title: "Early mechanics sketch",
          body: "The first sketch framed the path, obstacles, and escape premise before the board was fully built.",
          position: "center",
          fit: "cover"
        },
        {
          image: "assets/board-games/race-against-thieves/race-internal-playtest.jpg",
          alt: "Internal Race Against Thieves playtest with cards and board pieces on a round table.",
          eyebrow: "Internal test",
          title: "Feeling the competition",
          body: "Internal playtesting helped the team experience the race dynamic and discuss improvements.",
          position: "center",
          fit: "cover"
        },
        {
          image: "assets/board-games/race-against-thieves/race-class-playtest.jpg",
          alt: "Class playtest of Race Against Thieves with players gathered around the board.",
          eyebrow: "Class playtest",
          title: "Observing the tension gap",
          body: "The class playtest showed that players understood the game but did not feel as much tension as intended.",
          position: "center",
          fit: "cover"
        },
        {
          image: "assets/board-games/race-against-thieves/race-external-playtest.jpg",
          alt: "External Race Against Thieves playtest in a hallway with board placed on a bench.",
          eyebrow: "External test",
          title: "Testing revised mechanics",
          body: "External playtesting helped compare reactions outside the class setting after mechanics revisions.",
          position: "center",
          fit: "cover"
        }
      ],
      gallery: [
        {
          image: "assets/board-games/race-against-thieves/race-against-thieves-cover.jpg",
          alt: "Race Against Thieves title slide.",
          eyebrow: "Cover",
          title: "Pixel title slide",
          body: "The cover image comes from the project presentation and frames the mod with a retro game-like visual language."
        },
        {
          image: "assets/board-games/race-against-thieves/race-revision-playtest.jpg",
          alt: "Race Against Thieves revision playtest with laptop, cards, and board on a table.",
          eyebrow: "Revision",
          title: "Mechanics editing table",
          body: "The revision pass connected board materials, written rules, and live playtest feedback in one workspace."
        },
        {
          image: "assets/board-games/race-against-thieves/race-class-playtest.jpg",
          alt: "Players testing Race Against Thieves in class.",
          eyebrow: "Class playtest",
          title: "In-class observation",
          body: "Class testing made the tension problem visible enough to revise around it."
        }
      ],
      solutions: [
        "We used the competition goal to judge revisions, then compared internal, class, and external playtests.",
        "I helped refine the board and card art so players could read spaces, obstacles, and the museum-thief premise quickly."
      ],
      takeaways: [
        "I learned that a race only feels competitive when the rules give players meaningful ways to pressure one another.",
        "The external tests let us see which explanations and mechanics held up outside the classroom. The art also had to make spaces and obstacles easy to read at the table."
      ],
      launchNote:
        "We built this for CTIN 488. The presentation and photos show the draft, class playtest, revisions, and external testing.",
      cardNote: "board game mod · playtesting · art help"
    },
    {
      slug: "pacn-pamana",
      title: "PACN — Pamana",
      category: "production",
      role: "PACE Director / Writer / Rehearsal Director",
      year: "2024-2025",
      type: "Pilipinx American Culture Events",
      status: "Produced for the 2024-2025 season",
      glyph: "ᜉᜋᜈ",
      color: "clay",
      coverImage: "assets/pacn/pamana-show-cover.jpg",
      coverAlt: "PACN Pamana public show recording thumbnail used as a landscape cover.",
      links: [
        { label: "Watch PACN: Pamana", url: "https://youtu.be/O_1Z_HDG8jw?si=DwZxqo0nEl9It2mw" },
        { label: "Watch PACF prelude", url: "https://youtu.be/WH2e4sWeCoQ?si=sHNkvURPjmc5iLdB" },
        { label: "Full PACN program PDF", url: "assets/pacn/docs/pamana-full-program.pdf" },
        { label: "Full Pamana script PDF", url: "assets/pacn/docs/pamana-full-script.pdf" },
        { label: "Skit technical doc PDF", url: "assets/pacn/docs/pamana-technical-doc.pdf" },
        { label: "Technical build", url: "#technical" },
        { label: "Process notes", url: "#process" }
      ],
      summary:
        "A 2024–2025 cultural production season where I led PACE, wrote the Pamana script, and directed skit rehearsals for the final show.",
      what:
        "Pamana was Troy Philippines’ 33rd Annual Pilipinx American Culture Night. As PACE Director, I guided the season from the PACF prelude festival to the full stage show. I wrote a 36-page final script around friendship, family, distance, and inherited memory, then directed skit rehearsals and coordinated the production with performers and technical crew.",
      collaboration: "I wrote the script and led skit rehearsals as PACE Director. I coordinated actors, performance teams, and the technical crew around a shared scene plan so lighting, sound, entrances, and dance transitions could support the story.",
      goals: [
        "Oversee the full 2024-2025 PACE production cycle, from PACF as the cultural prelude to PACN as the culminating stage show.",
        "Write a PACN script that could carry Pamana's emotional arc while leaving space for dance, music, and community performance.",
        "Direct rehearsals with enough specificity that actors understood objectives, relationships, blocking, and emotional stakes.",
        "Coordinate production systems across cast communication, rehearsal attendance, performance teams, sponsorship, headshots, technical documents, and transition materials.",
        "Preserve the cultural and emotional intent of the show while still making the logistics clear enough for a large student production to move."
      ],
      constraints: [
        "PACF and PACN had to feel connected, even though one functioned as a festival prelude and the other as the full stage production.",
        "The script needed to carry an eight-scene narrative while also making room for cultural dances, Troy Phi Voices, scene changes, and technical transitions.",
        "Rehearsal time had to balance line work, blocking, relationship-building, feedback, performer confidence, and full-production timing.",
        "Production leadership involved many different document streams: budgets, contracts, checklists, coordinator notes, sponsorship, headshots, attendance, and performer communication.",
        "I’ve kept private cast information and internal production files out of the public materials."
      ],
      process: [
        {
          title: "Lead the PACE season",
          body:
            "As PACE Director, I coordinated the season from the fall PACF culture festival through the spring PACN stage production."
        },
        {
          title: "Write the Pamana script",
          body:
            "I wrote the 36-page final draft around Carlos, AJ, their barkada, and the idea of pamana as an inheritance of memory, love, and belonging."
        },
        {
          title: "Direct skit rehearsals",
          body:
            "In rehearsals, I used character objectives, relationship dynamics, and actor feedback to shape the performances beyond line delivery."
        },
        {
          title: "Map story to stage",
          body:
            "I translated the script into a scene-by-scene plan for settings, lighting, audio, entrances, exits, and dance transitions."
        },
        {
          title: "Coordinate production teams",
          body:
            "I tracked cast materials, performance handoffs, attendance, sponsorship, headshots, and run-of-show needs through the production calendar."
        },
        {
          title: "Bring Pamana to show night",
          body:
            "For the final tech and rehearsal push, I helped align the skit, dances, vocals, and cues for the public show."
        }
      ],
      technicalTitle: "Production system",
      technical: [
        {
          eyebrow: "Season arc",
          title: "PACF as prelude",
          body:
            "PACF served as the fall culture-festival prelude to PACN, giving the 2024-2025 PACE season a first public expression before the spring stage production."
        },
        {
          eyebrow: "Main show",
          title: "PACN: Pamana",
          body:
            "The main PACN show carried the season's story into a staged production with skit, dance, vocal performance, cultural memory, and community celebration."
        },
        {
          eyebrow: "Writing",
          title: "Eight-scene script architecture",
          body:
            "The Pamana script moved through Childhood, High School, University, Missed Confession, America, Nurse(ry), Letters, and the final Pamana homecoming."
        },
        {
          eyebrow: "Technical direction",
          title: "Scene-by-scene cue map",
          body:
            "The technical document translated each scene into setting, lighting, audio, and key directions, from golden-hour childhood scenes to final sunrise hues."
        },
        {
          eyebrow: "Rehearsal direction",
          title: "Actor-centered notes",
          body:
            "Directing notes focused rehearsal around objectives, obstacles, tactics, intimacy, push-pull dynamics, physical storytelling, and specific feedback."
        },
        {
          eyebrow: "Operations",
          title: "Production documentation stack",
          body:
            "PACE materials included task lists, contracts, checklists, rehearsal attendance, budgets, sponsorships, performance supply requests, headshots, and coordinator transition documents."
        }
      ],
      solutions: [
        "I coordinated the season from the PACF prelude through the PACN stage show. The script, rehearsals, technical plan, and production documents all had to line up.",
        "I wrote transitions for dance and vocal performances and directed rehearsals around the characters’ relationships and stakes.",
        "I kept the production records and prepared transition materials for the next coordinators."
      ],
      takeaways: [
        "Leading PACE made me see how each rehearsal, cue, and handoff affected the audience’s experience.",
        "Writing for the stage meant making room for movement, songs, pauses, and transitions. In rehearsal, I gave actors specific objectives and obstacles they could play with.",
        "The production documents also left a record that another team could use when planning its own season."
      ],
      gallery: [
        {
          image: "assets/pacn/pamana-show-cover.jpg",
          alt: "PACN Pamana public show recording thumbnail.",
          eyebrow: "Show cover",
          title: "PACN: Pamana full-show video",
          body: "The cover links the case study to the public performance archive."
        },
        {
          image: "assets/pacn/pacf-prelude-cover.jpg",
          alt: "PACF 2024 prelude video thumbnail.",
          eyebrow: "Prelude",
          title: "PACF 2024 prelude video",
          body: "PACF appears as the public prelude that helped build the 2024-2025 PACE season."
        },
        {
          image: "assets/pacn/pacn-2025-flyer.png",
          alt: "PACN 2025 flyer for Troy Philippines' 33rd Annual Pilipinx American Cultural Night.",
          eyebrow: "Flyer",
          title: "PACN 2025 public flyer",
          body: "The flyer shows the public invitation, theme, date, venue, and visual identity for Pamana.",
          fit: "contain"
        },
        {
          image: "assets/pacn/pacn-2025-program-cover.png",
          alt: "Troy Philippines 33rd Annual PACN program cover.",
          eyebrow: "Program",
          title: "PACN program cover",
          body: "The program cover documents the formal show artifact distributed around the Pamana production.",
          fit: "contain"
        },
        {
          image: "assets/pacn/pacn-2025-program-theme.png",
          alt: "PACN Pamana program theme page.",
          eyebrow: "Program",
          title: "Pamana theme page",
          body: "The theme page frames the cultural and emotional premise that guided the PACN story and production.",
          fit: "contain"
        },
        {
          image: "assets/pacn/pacn-2025-program-pace-team.png",
          alt: "PACN program page listing the PACE team.",
          eyebrow: "Program",
          title: "PACE team program page",
          body: "The team page anchors the production leadership behind PACF, PACN, rehearsals, and show operations.",
          fit: "contain"
        },
        {
          image: "assets/pacn/pacf-pamana-program-cover.png",
          alt: "PACF 2024 Pamana program cover.",
          eyebrow: "PACF program",
          title: "PACF 2024 program cover",
          body: "The PACF program cover shows the fall prelude event that introduced the 2024-2025 PACE season.",
          fit: "contain"
        },
        {
          image: "assets/pacn/pacf-pamana-program-timeline.png",
          alt: "PACF 2024 Pamana program page with event background, timeline, and shoutout.",
          eyebrow: "PACF program",
          title: "PACF 2024 timeline",
          body: "The timeline page documents the performance order, cultural context, and programming behind the PACF prelude.",
          fit: "contain"
        }
      ],
      launchNote:
        "The links include the public Pamana recording, PACF prelude, PACN program, script, and technical plan. I kept cast records, budgets, attendance, and coordinator files private.",
      cardNote: "PACE director · PACN writer · rehearsals"
    },
    {
      slug: "pacn-pagkakaisa",
      title: "PACN — Pagkakaisa",
      category: "production",
      role: "Stageplay Scriptwriter / Rehearsal Support",
      year: "2025-2026",
      type: "Pilipinx American Culture Night Stageplay",
      status: "Produced for the 2025-2026 season",
      glyph: "ᜐᜓᜎᜆ᜔",
      color: "rice",
      coverImage: "assets/pacn/pagkakaisa-show-cover.jpg",
      coverAlt: "PACN Pagkakaisa public show recording thumbnail used as a landscape cover.",
      links: [
        { label: "Watch PACN: Pagkakaisa", url: "https://youtu.be/tZUCbq2vEcY?si=45LiQCp6Q_IRvOfL" },
        { label: "Full Pagkakaisa script PDF", url: "assets/pacn/docs/pagkakaisa-full-script.pdf" },
        { label: "Show-order PDF", url: "assets/pacn/docs/pagkakaisa-show-order.pdf" },
        { label: "Stageplay system", url: "#technical" },
        { label: "Rehearsal process", url: "#process" }
      ],
      summary:
        "A 2025–2026 PACN stageplay I co-wrote, with rehearsal support for the PACE directors.",
      what:
        "Pagkakaisa follows a friend group around a new Filipino Studies class and asks what it means for a university to build culture with the community in the room. I co-wrote the stageplay and supported the PACE directors during rehearsals. My work covered dialogue, scene flow, actor notes, and the timing between the play and the larger show.",
      collaboration: "I co-wrote the stageplay with Angelica Baclig and helped the PACE directors run rehearsals. I worked on scene flow, actor notes, timing, and handoffs between the stageplay and the larger program.",
      goals: [
        "Help write a stageplay that could carry Pagkakaisa's themes of unity, representation, Filipino Studies, and community accountability.",
        "Assist the PACE directors during stageplay rehearsals without overstating my role as a director.",
        "Build character arcs for JP, Krys, Ida, Raf, Baculanta, and Reyes that made cultural conflict playable for actors.",
        "Connect scenes naturally to PACN performances so the script, dances, vocal pieces, and show order felt like one production.",
        "Keep my rehearsal help practical: actor notes, scene pacing, relationship beats, transitions, and performance readiness."
      ],
      constraints: [
        "For the 2025–2026 season, my role was scriptwriter and rehearsal collaborator. The PACE directors led the production.",
        "The stageplay had to fit inside a larger PACN show with speeches, dances, Troy Phi Voices, quick changes, and production transitions.",
        "The story needed to handle representation across Luzon, Visayas, Mindanao, Metro Manila, multiracial identity, and Filipino Studies without flattening the characters.",
        "My rehearsal work had to align with the PACE directors' vision while still giving actors clear, playable notes.",
        "Internal audition notes, cast logistics, and rehearsal materials should stay private even though the public show recording can be linked."
      ],
      process: [
        {
          title: "Shape the concept",
          body:
            "I helped shape the story around a new Filipino Studies dance class, a group of friends, and the tension between institutional representation and community knowledge."
        },
        {
          title: "Write the stageplay",
          body:
            "Angelica Baclig and I co-wrote the script, working through dialogue, scene flow, character conflict, and performance handoffs."
        },
        {
          title: "Build character material",
          body:
            "I used character breakdowns, performance notes, and audition sides to give actors a clearer sense of each role’s stakes."
        },
        {
          title: "Assist rehearsals",
          body:
            "I supported the PACE directors in rehearsals with scene work, timing, relationship beats, and practical staging notes."
        },
        {
          title: "Integrate performances",
          body:
            "We aligned scenes with the dance transitions, including Traditional Tinikling, TPV, Sayaw sa Bangko, Singkil, Cariñosa, Modern Hip Hop, Lumagen, and Modern Tinik."
        },
        {
          title: "Track show flow",
          body:
            "I used the show order and costume-change plan to keep stageplay timing in sync with speeches, dances, quick changes, and blackouts."
        }
      ],
      technicalTitle: "Stageplay system",
      technical: [
        {
          eyebrow: "Role clarity",
          title: "Scriptwriter, not director",
          body:
            "I co-wrote the stageplay and supported rehearsals. The PACE directors held the formal directing roles."
        },
        {
          eyebrow: "Narrative",
          title: "Filipino Studies as the engine",
          body:
            "The story uses a new FiSt-201 course to explore what happens when an institution creates a cultural class without fully listening to the community it represents."
        },
        {
          eyebrow: "Structure",
          title: "Nine-scene arc",
          body:
            "The final script moves from enrollment and first class into library work, pop quiz conflict, professor tensions, friendship fracture, festival repair, and collective solidarity."
        },
        {
          eyebrow: "Characters",
          title: "Playable identity conflicts",
          body:
            "Character notes gave actors clear stakes: JP's belonging anxiety, Raf's Mindanao representation, Krys learning to speak up, Ida avoiding conflict, and the professors' competing relationships to Filipino Studies."
        },
        {
          eyebrow: "Rehearsal",
          title: "Actor notes + rehearsal help",
          body:
            "My rehearsal notes focused on scene objectives, emotional turns, pacing, transitions, and making feedback actionable for performers."
        },
        {
          eyebrow: "Show order",
          title: "Stageplay inside PACN",
          body:
            "A costume-change and show-order table helped place scenes among speeches, dance numbers, vocal performances, quick changes, and blackout transitions."
        }
      ],
      solutions: [
        "I co-wrote the Filipino Studies class story with Angelica Baclig and helped build dance and vocal transitions into the scenes.",
        "I prepared character material and rehearsal notes around what the actors’ characters were trying to protect.",
        "I supported the PACE directors with timing, scene work, and staging. The public show recording and script are linked here."
      ],
      takeaways: [
        "I learned a lot from contributing as a writer and rehearsal collaborator while the PACE directors led the production.",
        "The script had to work around music, dance, quick changes, and blackouts. Helping in rehearsals made those timing constraints very real.",
        "For me, the story works because the characters have to move through discomfort before their solidarity feels honest."
      ],
      gallery: [
        {
          image: "assets/pacn/pagkakaisa-show-cover.jpg",
          alt: "PACN Pagkakaisa public show recording thumbnail.",
          eyebrow: "Show cover",
          title: "PACN: Pagkakaisa show recording",
          body: "The cover anchors the page in the public 2025-2026 performance archive."
        },
        {
          image: "assets/pacn/pagkakaisa-show-cover.jpg",
          alt: "PACN Pagkakaisa video thumbnail reused as a public performance record.",
          eyebrow: "Public archive",
          title: "Final performance record",
          body: "The public recording keeps the stageplay's final production context available to watch."
        }
      ],
      launchNote:
        "The links include the full show recording, script, and available show order. I’ve kept audition notes, cast notes, and private rehearsal materials local.",
      cardNote: "scriptwriter · rehearsal help · PACN"
    }
  ]
};
