{
  /* helpers */

  // $ grabs one thing off the page, $$ grabs all of them as a list
  const $ = (selector, from = document) => from.querySelector(selector);
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];

  // makes text safe to drop into HTML, so a stray < or " can't break the page
  const SAFE = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => SAFE[c]);

  // look a project up by its id, like byId["glorgo"]
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  const isMySite = /github\.io$|^localhost$|^127\.|^$/.test(location.hostname);
  const docLink = (url) => (/^assets\//.test(url) && !isMySite ? "https://suvnset.github.io/" + url : url);

  // reduce motion: if the user has asked for it, don't animate anything
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let canMove = !reduceMotion.matches;

  /* silent looping videos */
  const HAS_SMALL = ["deer", "photodiary", "parcel", "picknic", "scythe", "pamana", "neuromancer"];
  const slowNet = navigator.connection && navigator.connection.saveData;
  const smallScreen = innerWidth * devicePixelRatio < 1300 || slowNet;

  // writes the <video> tag. data-src (not src) means "don't download this yet"
  function loopTag(name, extra = "", preferSmall = false) {
    const small = (smallScreen || preferSmall) && HAS_SMALL.includes(name);
    return `<video data-src="v/${name}${small ? "-m" : ""}.mp4" muted loop playsinline preload="none"
      aria-hidden="true" tabindex="-1" ${extra}></video>`;
  }

  const onScreen = new Set(); // videos you can see right now

  const videoWatcher = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
        playOrPause(target);
      }
    },
    { rootMargin: "80px" }, // start loading a tiny bit before it scrolls in
  );

  function playOrPause(video) {
    if (!canMove || !onScreen.has(video)) return video.pause();
    if (!video.src) video.src = video.dataset.src; // ok now you can download
    // the still image sits underneath. "go" fades the video in once it's really playing
    video
      .play()
      .then(() => video.classList.add("go"))
      .catch(() => {});
  }

  // start keeping an eye on every loop inside some part of the page
  function watch(part) {
    for (const video of $$("video[data-src]", part)) {
      video.muted = true;
      videoWatcher.observe(video);
    }
  }

  // stop caring about a video AND cancel its download
  function forget(video) {
    video.pause();
    onScreen.delete(video);
    videoWatcher.unobserve(video);
    video.removeAttribute("src");
    video.load();
  }

  // someone flipped "reduce motion" while the site was open
  reduceMotion.addEventListener("change", () => {
    canMove = !reduceMotion.matches;
    $$("video[data-src]").forEach(playOrPause);
    strips.forEach((strip) => strip.drift());
  });

  /* home page header */
  const hero = $("#hero");
  const lens = $("#lens");
  const lensPhoto = $("img", lens);
  let radius = 0;
  let lensX = 0,
    lensY = 0; // where the lens is
  let goalX = 0,
    goalY = 0; // where it wants to be
  let lensFrame = 0; // 0 = nothing is animating

  function moveLens() {
    // go 9% of the way there each frame, that's what makes it feel floaty
    lensX += (goalX - lensX) * 0.09;
    lensY += (goalY - lensY) * 0.09;
    const x = lensX - radius;
    const y = lensY - radius;
    lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    lensPhoto.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    // close enough? then stop, so we're not burning battery for no reason
    const stillGoing = Math.abs(goalX - lensX) + Math.abs(goalY - lensY) > 0.4;
    lensFrame = stillGoing ? requestAnimationFrame(moveLens) : 0;
  }

  function lookAt(x, y) {
    goalX = x;
    goalY = y;
    if (!lens.classList.contains("on")) {
      // first time in: jump straight there instead of flying across the screen
      radius = lens.offsetWidth / 2;
      lensX = x;
      lensY = y;
      lens.classList.add("on");
    }
    if (!canMove) {
      lensX = x;
      lensY = y;
    }
    if (!lensFrame) lensFrame = requestAnimationFrame(moveLens);
  }

  if (matchMedia("(hover: hover)").matches) {
    // the header is at the very top of the page, so pageX/pageY is already the right spot
    hero.addEventListener("pointermove", (e) => lookAt(e.pageX, e.pageY));
    hero.addEventListener("pointerleave", () => lens.classList.remove("on"));
  } else {
    // phones don't have a mouse, so the lens wanders between two people instead
    const stops = [
      [0.12, 0.5],
      [0.9, 0.52],
    ];
    let turn = 0;
    let headerVisible = true;
    new IntersectionObserver((e) => (headerVisible = e[0].isIntersecting)).observe(hero);
    setInterval(() => {
      if (!canMove || !headerVisible || document.hidden) return;
      const [x, y] = stops[turn++ % stops.length];
      lookAt(hero.clientWidth * x, hero.clientHeight * y);
    }, 5200);
  }

  const bar = $("#bar");
  new IntersectionObserver((e) => bar.classList.toggle("over", e[0].isIntersecting)).observe($("#topzone"));

  /* home page projects */
  const FEATURED = ["glorgo", "parcel-guard", "pamana", "photo-diary"];

  // a project's picture, plus its silent loop on top if it has one
  const stillOf = (p) => (p.vid ? `v/${p.vid}.webp` : p.img);
  const picture = (p, preferSmall) =>
    `<img src="${stillOf(p)}" alt="" loading="lazy" decoding="async">${p.vid ? loopTag(p.vid, "", preferSmall) : ""}`;
  // on a regular (not retina) screen these show at under 1280px, so the lighter video looks identical
  const regularScreen = devicePixelRatio < 1.3;

  $("#pieces").innerHTML = FEATURED.map((id) => {
    const p = byId[id];
    return `<a class="piece" href="#${id}">
      <span class="shot">${picture(p, regularScreen)}</span>
      <span class="cap">
        <b>${esc(p.title)}</b><span>${esc(p.line)}</span><i>${esc(p.role)}, ${p.year}</i>
      </span>
    </a>`;
  }).join("");

  // the three kinds of projects. "cat" in data.js has to match the first word
  const KINDS = [
    ["game", "Games"],
    ["software", "Software"],
    ["production", "Stage"],
  ];
  const howMany = (kind) => PROJECTS.filter((p) => p.cat === kind).length;

  // the links under "All projects". they count themselves, so nothing to update by hand
  $("#kindlinks").innerHTML = KINDS.map(
    ([kind, label]) =>
      `<li><a href="#work" data-kind="${kind}">${label} <span>${howMany(kind)}</span></a></li>`,
  ).join("");
  $("#kindlinks").onclick = (e) => {
    const link = e.target.closest("a");
    if (link) openWorkOn = link.dataset.kind; // the work page picks this up when it opens
  };

  /* work page */
  let openWorkOn = ""; // which filter to start on, if any

  // the row of text buttons you filter with
  const filterButtons = (list) =>
    list
      .map(
        ([key, label], i) => `<button type="button" data-k="${key}" aria-pressed="${!i}">${label}</button>`,
      )
      .join("");
  const markPressed = (box, button) =>
    $$("button", box).forEach((b) => b.setAttribute("aria-pressed", String(b === button)));

  const peek = $("#peek"); // the big picture on the right
  const isWide = matchMedia("(min-width: 901px)"); // no room for it on phones
  let peeking = "";
  let peekTimer = 0;

  function peekAt(id) {
    if (!isWide.matches || peeking === id) return;
    peeking = id;
    const p = byId[id];
    clearTimeout(peekTimer);
    $$("video", peek).forEach(forget);
    peek.classList.toggle("whole", !!(p.tall || p.whole)); // show all of it instead of cropping
    peek.innerHTML = `<img src="${stillOf(p)}" alt="" decoding="async">`;
    if (!p.vid || !canMove) return;
    // Only grab the video if the mouse actually stays on this one. Without the wait,
    // sliding down the list would start downloading every trailer on the site.
    peekTimer = setTimeout(() => {
      peek.insertAdjacentHTML("beforeend", loopTag(p.vid, "", true));
      watch(peek);
    }, 350);
  }

  function filterWork(kind) {
    markPressed($("#filters"), $(`#filters [data-k="${kind}"]`));
    const rows = $$("#rows li");
    rows.forEach((row) => (row.hidden = kind !== "all" && row.dataset.k !== kind));
    const showing = rows.filter((row) => !row.hidden);
    $("#count").textContent = `${showing.length} projects shown`; // screen readers read this out
    peekAt($("a", showing[0]).hash.slice(1));
  }

  function buildWork() {
    $("#filters").innerHTML = filterButtons([["all", "All"], ...KINDS]);
    $("#filters").onclick = (e) => {
      const button = e.target.closest("button");
      if (button) filterWork(button.dataset.k);
    };

    const rows = $("#rows");
    rows.innerHTML = PROJECTS.map(
      (p) => `<li data-k="${p.cat}"><a href="#${p.id}"><b>${esc(p.title)}</b><span>${p.year}</span></a></li>`,
    ).join("");
    // hovering and tabbing both change the picture
    for (const kind of ["pointerover", "focusin"]) {
      rows.addEventListener(kind, (e) => {
        const link = e.target.closest("a");
        if (link) peekAt(link.hash.slice(1));
      });
    }

    $("#labs").innerHTML = LABS.map(([title, text]) => `<li><b>${title}</b><p>${text}</p></li>`).join("");
    buildCommits();
  }

  const GITHUB_NAME = "suvnset";

  function buildCommits() {
    const DAY = 864e5; // one day in milliseconds
    const toTime = (day) => Date.parse(day + "T00:00:00Z");

    const perDay = new Map(
      COMMITS.split(" ")
        .map((x) => x.split(":"))
        .map(([day, n]) => [toTime(day), +n]),
    );

    const canvas = $("#cal");
    const shade = (n) => (!n ? "#ececea" : n < 3 ? "#9d9d99" : n < 7 ? "#595956" : "#0c0c0c");
    let start = 0;
    let end = 0;
    let drawnAt = 0;

    // work out which year we're showing, then draw it
    function refresh() {
      const now = new Date();
      end = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()); // today
      const thisSunday = end - now.getDay() * DAY; // each column is a week, Sunday on top
      start = thisSunday - 52 * 7 * DAY;

      let total = 0;
      let days = 0;
      for (const [time, n] of perDay) {
        if (time < start || time > end || !n) continue;
        total += n;
        days++;
      }
      canvas.setAttribute(
        "aria-label",
        `Calendar grid: ${total} commits across ${days} days in the past year.`,
      );
      drawnAt = 0; // forces a redraw
      draw();
    }

    async function askGitHub() {
      try {
        const answer = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_NAME}?y=last`, {
          credentials: "omit",
          referrerPolicy: "no-referrer",
        });
        if (!answer.ok) return;
        const { contributions } = await answer.json();
        for (const { date, count } of contributions) {
          const time = toTime(date);
          // a day can be in both places, so keep the bigger number instead of adding them up
          perDay.set(time, Math.max(perDay.get(time) || 0, count));
        }
        refresh();
      } catch {
        // no internet or the service is down. the laptop numbers are already on screen
      }
    }

    function draw() {
      const width = canvas.clientWidth;
      if (!width || width === drawnAt) return; // same size as last time, nothing to do
      drawnAt = width;
      const sharp = Math.min(3, devicePixelRatio || 1); // extra pixels for nice screens
      const columns = width < 700 ? 27 : 53; // phones get two half years stacked up
      const halves = Math.ceil(53 / columns);
      const size = width / columns;
      const space = size * 1.4; // between the two halves
      const height = halves * size * 7 + (halves - 1) * space;
      const gap = Math.max(2, size * 0.16); // between the squares
      canvas.style.height = height + "px";
      canvas.width = Math.round(width * sharp);
      canvas.height = Math.round(height * sharp);
      const pen = canvas.getContext("2d");
      pen.scale(sharp, sharp);
      for (let i = 0; start + i * DAY <= end; i++) {
        const week = Math.floor(i / 7);
        const half = Math.floor(week / columns);
        pen.fillStyle = shade(perDay.get(start + i * DAY) || 0);
        pen.fillRect(
          (week % columns) * size,
          half * (size * 7 + space) + (i % 7) * size,
          size - gap,
          size - gap,
        );
      }
    }
    new ResizeObserver(draw).observe(canvas); // redraw if the window changes size
    refresh();
    askGitHub();

    // tab left open overnight? move the calendar to the new day when they come back
    let lastCheck = new Date().toDateString();
    document.addEventListener("visibilitychange", () => {
      const today = new Date().toDateString();
      if (document.hidden || today === lastCheck) return;
      lastCheck = today;
      refresh();
      askGitHub();
    });
  }

  /* design page */
  let strips = []; // empty until you open the design page
  const SECONDS_PER_HEIGHT = 11; // bigger number = slower drift

  function makeStrip(el) {
    const track = $(".track", el);
    const loopTime = +el.dataset.long * SECONDS_PER_HEIGHT * 1000;
    const slide = track.animate(
      [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(-50%, 0, 0)" }],
      { duration: loopTime, iterations: Infinity },
    );
    slide.pause();

    let visible = false,
      hovering = false,
      holding = false;
    let lastX = 0,
      lastTime = 0,
      travelled = 0;
    let loopWidth = 1; // one copy, in pixels
    let speed = 0; // pixels per second, only used right after you let go
    let coasting = 0;

    // move by some pixels. the % stuff wraps it around so there's never an end
    function push(pixels) {
      const time = slide.currentTime + (pixels / loopWidth) * loopTime;
      slide.currentTime = ((time % loopTime) + loopTime) % loopTime;
    }
    const measure = () => (loopWidth = track.offsetWidth / 2);

    // drift only if you can see it and you're not busy with it
    function drift() {
      const busy = hovering || holding || coasting || el.matches(":focus-visible");
      if (canMove && visible && !busy) slide.play();
      else slide.pause();
    }

    // keep gliding a bit after a flick, then slow down
    function coast(before) {
      coasting = requestAnimationFrame((now) => {
        const seconds = Math.min(0.05, (now - before) / 1000);
        speed *= Math.exp(-3.2 * seconds);
        push(speed * seconds);
        if (Math.abs(speed) > 8 && !holding) return coast(now);
        coasting = 0;
        drift();
      });
    }
    function flick(pixelsPerSecond) {
      cancelAnimationFrame(coasting);
      coasting = 0;
      speed = pixelsPerSecond;
      if (canMove && Math.abs(speed) > 8) coast(performance.now());
      drift();
    }

    // pictures only download once the strip is almost on screen
    new IntersectionObserver(
      (e) => {
        visible = e[0].isIntersecting;
        if (visible) $$("img:not([src])", el).forEach((img) => (img.src = img.dataset.src));
        drift();
      },
      { rootMargin: "200px" },
    ).observe(el);

    /* --- mouse and touch --- */
    el.addEventListener("pointerdown", (e) => {
      if (e.button) return; // left click only
      holding = true;
      travelled = 0;
      lastX = e.clientX;
      lastTime = e.timeStamp;
      measure();
      flick(0);
      el.setPointerCapture(e.pointerId); // keep the drag even if the mouse slips off
      el.classList.add("drag");
    });
    el.addEventListener("pointermove", (e) => {
      if (!holding) return;
      const moved = lastX - e.clientX;
      const ms = Math.max(1, e.timeStamp - lastTime);
      push(moved);
      travelled += Math.abs(moved);
      speed = speed * 0.6 + (moved / ms) * 400; // smoothed out, so one jerky move doesn't launch it
      lastX = e.clientX;
      lastTime = e.timeStamp;
    });
    function letGo(e) {
      if (!holding) return;
      holding = false;
      el.classList.remove("drag");
      flick(e.timeStamp - lastTime > 90 ? 0 : speed); // held still before letting go = no flick
    }
    el.addEventListener("pointerup", letGo);
    el.addEventListener("pointercancel", letGo);
    // barely moved? then it wasn't a drag, so open the picture big.
    // (this has to be "click". on phones, doing it any earlier opens it and closes it in the same tap)
    el.addEventListener("click", (e) => travelled < 6 && openPictureAt(e.clientX, e.clientY));
    el.addEventListener("pointerenter", (e) => {
      hovering = e.pointerType === "mouse";
      drift();
    });
    el.addEventListener("pointerleave", () => {
      hovering = false;
      drift();
    });

    /* --- trackpads: sideways moves the strip, up and down still scrolls the page --- */
    el.addEventListener(
      "wheel",
      (e) => {
        const sideways = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
        if (!e.shiftKey && Math.abs(sideways) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        measure();
        flick(0);
        push(sideways);
      },
      { passive: false },
    );

    /* --- keyboard: arrows to move, enter to open --- */
    el.addEventListener("keydown", (e) => {
      const way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (way) {
        e.preventDefault();
        measure();
        if (canMove) flick(way * 1100);
        else push(way * 240);
      } else if (e.key === "Enter") {
        const box = el.getBoundingClientRect();
        openPictureAt(innerWidth / 2, box.top + box.height / 2);
      }
    });
    el.addEventListener("focus", drift);
    el.addEventListener("blur", drift);

    function openPictureAt(x, y) {
      const img = document.elementsFromPoint(x, y).find((hit) => hit.tagName === "IMG" && el.contains(hit));
      if (!img) return;
      const pictures = $$(".track > div:first-child img", el); // skip the second copy
      openViewer(
        pictures.map((i) => ({ src: i.dataset.full, alt: i.alt })),
        pictures.findIndex((i) => i.dataset.full === img.dataset.full),
        el,
      );
    }

    return { drift };
  }

  function buildCollages() {
    $("#strips").innerHTML = SPREADS.map((spread) => {
      const pictures = spread.items
        .map(
          ([name, w, h, alt]) =>
            `<img data-src="a/${name}-m.webp" data-full="a/${name}.webp" width="${w}" height="${h}"
              alt="${esc(alt)}" draggable="false" decoding="async">`,
        )
        .join("");
      // how long one copy is compared to how tall it is, so they all drift at the same speed
      const long = spread.items.reduce((sum, [, w, h]) => sum + w / h, 0);
      return `<div class="strip" tabindex="0" role="group" data-long="${long}"
        aria-label="${spread.label} collage. Loops sideways. Arrow keys move it, Enter opens a page.">
        <div class="track">
          <div>${pictures}</div>
          <div aria-hidden="true">${pictures.replace(/alt="[^"]*"/g, 'alt=""')}</div>
        </div>
      </div>`;
    }).join("");
    strips = $$(".strip").map(makeStrip);
  }

  /* --- the photo wall --- */
  const wall = $("#grid");
  let wallKind = "all";
  let wallColumns = 0;
  const columnsNow = () => (innerWidth < 560 ? 1 : innerWidth < 1000 ? 2 : 3);

  function tile([name, w, h, alt]) {
    if (name.startsWith("video:")) {
      const video = name.slice(6);
      return `<button type="button" data-vid="v/${video}.mp4" data-alt="${esc(alt)}" aria-label="Open: ${esc(alt)}">
        ${loopTag(video, `poster="v/${video}.webp" width="${w}" height="${h}"`)}</button>`;
    }
    // the wall uses small copies from a/t/. clicking opens the big one
    return `<button type="button" data-full="a/${name}.webp">
      <img src="a/t/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async"></button>`;
  }

  function buildWall() {
    $$("video", wall).forEach(forget);
    wallColumns = columnsNow();

    // take one from each group in turn, so it's not all posters then all photos
    const groups = DESIGN.filter((g) => wallKind === "all" || g.key === wallKind).map((g) => [...g.items]);
    const mixed = [];
    while (groups.some((g) => g.length)) for (const g of groups) if (g.length) mixed.push(g.shift());

    // always add to the shortest column, that keeps the bottom roughly even
    const columns = Array.from({ length: wallColumns }, () => ({ height: 0, html: "" }));
    for (const item of mixed) {
      const shortest = columns.reduce((a, b) => (b.height < a.height - 0.01 ? b : a));
      shortest.height += item[2] / item[1] + 0.05;
      shortest.html += tile(item);
    }
    wall.innerHTML = columns.map((c) => `<div>${c.html}</div>`).join("");
    watch(wall);
  }

  function buildDesign() {
    buildCollages();

    // montages have sound and are big, so nothing downloads until you press play
    $("#montages").innerHTML = MONTAGES.map(
      ([name, alt]) =>
        `<video class="vid" controls preload="none" playsinline width="1920" height="1080"
          data-poster="v/${name}.webp" src="v/full/${name}.mp4" aria-label="${esc(alt)}"></video>`,
    ).join("");
    // even the still frame waits until you're close
    const posters = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.poster = target.dataset.poster;
          posters.unobserve(target);
        }
      },
      { rootMargin: "400px" },
    );
    $$("#montages video").forEach((v) => posters.observe(v));

    $("#kinds").innerHTML = filterButtons([["all", "All"], ...DESIGN.map((g) => [g.key, g.label])]);
    $("#kinds").onclick = (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      markPressed($("#kinds"), button);
      wallKind = button.dataset.k;
      buildWall();
    };
    buildWall();
    // only rebuild when the number of columns changes, not on every pixel of a resize
    addEventListener("resize", () => columnsNow() !== wallColumns && buildWall());

    // the "Collages / Montages / Graphics and photos" shortcuts
    for (const button of $$("[data-to]")) {
      button.onclick = () => {
        const heading = $("#" + button.dataset.to);
        heading.scrollIntoView({ behavior: canMove ? "smooth" : "auto" });
        heading.focus({ preventScroll: true });
      };
    }
  }

  // press play on one video and the others shut up
  document.addEventListener(
    "play",
    (e) => {
      if (e.target.controls) $$("video[controls]").forEach((v) => v !== e.target && v.pause());
    },
    true,
  );

  /* about page */

  function buildAbout() {
    $("#jobs").innerHTML = EXPERIENCE.map(
      ([when, role, place, text]) =>
        `<li><span>${when}</span><div><b>${role}</b><p>${place}</p><p>${text}</p></div></li>`,
    ).join("");
    $("#orgs").innerHTML = LEADERSHIP.map(
      ([org, role, text]) => `<li><span>${role}</span><div><b>${org}</b><p>${text}</p></div></li>`,
    ).join("");
    $("#skills").innerHTML = SKILLS.map(([kind, list]) => `<dt>${kind}</dt><dd>${list}</dd>`).join("");
    $$("[data-doc]").forEach((a) => (a.href = docLink(a.getAttribute("href"))));
  }

  /* full screen viewer */
  const viewer = $("#box");
  const stage = $("#boximg");
  let pictures = [];
  let current = 0;
  let cameFrom = null;

  function openViewer(list, index, from) {
    pictures = list;
    cameFrom = from;
    showPicture(index);
    viewer.showModal();
  }

  function showPicture(index) {
    current = (index + pictures.length) % pictures.length; // wraps around both ends
    const { src, alt = "", caption = "", video } = pictures[current];
    const media = document.createElement(video ? "video" : "img");
    stage.classList.remove("pan");
    if (video) {
      media.controls = media.loop = media.muted = media.playsInline = true;
      media.autoplay = canMove;
      media.setAttribute("aria-label", alt);
    } else {
      media.alt = alt;
      // super wide collage pages fill the height and you scroll sideways through them
      media.onload = () => stage.classList.toggle("pan", media.naturalWidth > media.naturalHeight * 2.2);
    }
    media.src = src;
    stage.replaceChildren(media);
    stage.scrollLeft = 0;
    $("#boxcap").textContent = caption;
    $("#boxprev").hidden = $("#boxnext").hidden = pictures.length < 2;
  }

  // one listener for the whole page. anything with data-full or data-vid opens the viewer
  document.addEventListener("click", (e) => {
    const clicked = e.target.closest("button[data-full], button[data-vid]");
    if (!clicked) return;
    const group = $$(
      "button[data-full], button[data-vid]",
      clicked.closest(".steps, .shots, .grid") || document,
    );
    openViewer(
      group.map((b) => ({
        src: b.dataset.vid || b.dataset.full,
        video: !!b.dataset.vid,
        alt: b.dataset.alt || $("img", b)?.alt,
        caption: b.dataset.cap,
      })),
      group.indexOf(clicked),
      clicked,
    );
  });

  $("#boxprev").onclick = () => showPicture(current - 1);
  $("#boxnext").onclick = () => showPicture(current + 1);
  $("#boxclose").onclick = () => viewer.close();
  stage.onclick = (e) => e.target === stage && viewer.close(); // clicking the empty part closes it
  viewer.addEventListener("keydown", (e) => {
    if (e.target.tagName === "VIDEO") return; // arrows already mean skip inside a video
    if (e.key === "ArrowLeft") showPicture(current - 1);
    if (e.key === "ArrowRight") showPicture(current + 1);
  });
  viewer.addEventListener("close", () => {
    stage.replaceChildren();
    if (cameFrom?.isConnected) cameFrom.focus(); // put keyboard people back where they were
  });

  /* project pages */
  const blurryTitle = (text) =>
    `<span class="in">${esc(text)}</span><span class="out" aria-hidden="true" data-t="${esc(text)}"></span>`;
  $$("[data-focus]").forEach((h) => (h.innerHTML = blurryTitle(h.textContent)));

  // sprite sheets: every frame sits in one long image and the CSS steps through it
  const SPRITE_SHAPE = {
    "a/tw-beaver.png": "384/512",
    "a/tw-carbon.png": "320/470",
    "a/tw-purifier.png": "320/480",
    "a/tw-wasp.png": "470/320",
  };
  const sprite = ([sheet, name, frames]) => `<figure>
    <div class="sp"><div style="--n:${frames};background-image:url(${sheet});background-size:${frames}00% 100%;aspect-ratio:${SPRITE_SHAPE[sheet] || 1}"></div></div>
    <figcaption>${esc(name)}</figcaption>
  </figure>`;

  // small building blocks for the template below
  const bullets = (list, cls = "") =>
    `<ul class="${cls}">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
  const foldOut = (title, body) =>
    body ? `<details class="fold"><summary>${title}</summary>${body}</details>` : "";
  const zoomable = (src, alt, caption) =>
    `<button class="im" type="button" data-full="${src}" data-cap="${esc(caption)}">
      <img src="${src}" alt="${esc(alt || "")}" loading="lazy" decoding="async"></button>`;

  function projectPage(p) {
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const only720 = /^(glorgo|oyb)$/.test(p.vid) || p.id === "pagkakaisa"; // don't stretch these
    const facts = [
      ["Role", p.role],
      ["Team", p.team],
      ["Made with", p.tools],
      ["When", p.year],
      ["Now", p.status],
    ];

    const buttons = p.links
      .map(([label, url]) => `<a class="btn" href="${esc(docLink(url))}">${esc(label)}</a>`)
      .join("");

    const steps = p.steps
      .map(
        ([title, text, image, alt]) => `<li class="${image ? "pic" : ""}">
          <div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>
          ${image ? zoomable(image, alt, title) : ""}
        </li>`,
      )
      .join("");

    const trailers = (p.full || [])
      .map(
        ([src, poster, label]) =>
          `<video class="vid" controls preload="none" playsinline poster="${poster}" src="${src}" aria-label="${esc(label)}"></video>`,
      )
      .join("");

    const numbers = (p.nums || [])
      .map(([value, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
      .join("");

    const extras = (p.shots || [])
      .map(
        ([src, alt, cap]) =>
          `<figure>${zoomable(src, alt, cap)}<figcaption>${esc(cap)}</figcaption></figure>`,
      )
      .join("");

    return `<article class="case page">
      <h1 class="focus long" tabindex="-1">${blurryTitle(p.title)}</h1>
      <div class="shot ${only720 ? "hd720" : ""} ${p.tall ? "tall" : ""}">
        ${p.tall ? `<img src="${p.img}" alt="">` : picture(p)}
      </div>

      <div class="top">
        <div>
          <p class="lead">${esc(p.line)}</p>
          <p>${esc(p.what)}</p>
          ${buttons ? `<p class="btns">${buttons}</p>` : ""}
        </div>
        <dl class="facts">${facts
          .filter(([, value]) => value)
          .map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)
          .join("")}</dl>
      </div>

      <section class="own ${p.crew.length ? "" : "solo"}">
        <div><h2>What I did</h2>${bullets(p.mine)}</div>
        ${p.crew.length ? `<div class="crew"><h2>What the team did</h2>${bullets(p.crew)}</div>` : ""}
      </section>

      ${steps ? section("How it came together", `<ol class="steps">${steps}</ol>`) : ""}
      ${p.toy ? `<section class="toy" id="toy"></section>` : ""}
      ${p.sprites ? section(p.id === "earthline-protocol" ? "The towers" : "Sprites I animated", `<div class="sprites">${p.sprites.map(sprite).join("")}</div>`) : ""}
      ${trailers ? section("Watch it", trailers) : ""}
      ${p.learned.length ? section("What I learned", bullets(p.learned, "learned")) : ""}

      <div class="folds">
        ${foldOut("Under the hood", p.nuts.map(([title, text]) => `<h3>${esc(title)}</h3><p>${esc(text)}</p>`).join(""))}
        ${foldOut("The numbers", numbers && `<dl class="nums">${numbers}</dl>${p.numNote ? `<p>${esc(p.numNote)}</p>` : ""}`)}
        ${foldOut("More from this one", extras && `<div class="shots">${extras}</div>`)}
      </div>

      <a class="nextp" href="#${next.id}"><span>Next</span><b>${esc(next.title)}</b></a>
    </article>`;
  }

  /* the router */
  const PAGE_TITLES = { home: "Joshua Guico", work: "Work", design: "Design", about: "About" };
  const builders = { work: buildWork, design: buildDesign, about: buildAbout }; // each one runs once, then gets deleted

  const projectSpot = $("#view"); // project pages get drawn in here
  const scrollSpots = {}; // how far down you were, so "back" puts you in the same place
  let here = ""; // the page you're on
  let stopToy = null; // turns off the demo when you leave a project

  function goTo(name) {
    const project = byId[name];
    const page = project ? "view" : name;
    const cameFromProject = byId[here];

    // clean up the page we're leaving
    if (here) scrollSpots[here] = scrollY;
    $$("video[controls]").forEach((v) => v.pause());
    if (stopToy) stopToy();
    stopToy = null;
    $$("video", projectSpot).forEach(forget);
    projectSpot.innerHTML = "";

    // show the new one
    $$("[data-page]").forEach((el) => (el.hidden = el.id !== page));
    const title = project ? project.title : PAGE_TITLES[page];
    document.title = page === "home" ? title : title + " | Joshua Guico";
    for (const link of $$("nav a", bar)) {
      const active = link.hash === "#" + (project ? "work" : page);
      if (active) link.setAttribute("aria-current", project ? "true" : "page");
      else link.removeAttribute("aria-current");
    }

    if (builders[page]) {
      builders[page]();
      delete builders[page];
    }
    if (project) {
      projectSpot.innerHTML = projectPage(project);
      watch(projectSpot);
      if (project.toy) stopToy = Toys[project.toy]($("#toy", projectSpot));
    }
    if (page === "work") {
      if (openWorkOn) filterWork(openWorkOn);
      else if (!peeking) peekAt(PROJECTS[0].id);
      openWorkOn = "";
    }

    // coming back from a project puts you where you left off. everything else starts at the top
    const goBackDown = cameFromProject && (page === "work" || page === "home");
    scrollTo(0, goBackDown ? scrollSpots[page] || 0 : 0);

    // move the keyboard to the new title so screen readers know the page changed
    if (here && page !== "home") $("h1", $("#" + page))?.focus({ preventScroll: true });
    here = name;
  }

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (viewer.open) viewer.close();
    if (id === "main") return; // that's just the "skip to content" link

    // contact is the footer, so it's on every page. just scroll to it
    if (id === "contact") {
      const firstVisit = !here;
      if (firstVisit) goTo("home");
      $("#contact").scrollIntoView({ behavior: canMove && !firstVisit ? "smooth" : "auto", block: "end" });
      return;
    }

    const name = byId[id] || PAGE_TITLES[id] ? id : "home"; // typo in the link? you get home

    // quick crossfade between pages, if the browser can do it
    if (document.startViewTransition && canMove && here && name !== here) {
      const fade = document.startViewTransition(() => goTo(name));
      fade.ready.catch(() => {}); // clicking fast cancels the fade, which is fine
      fade.finished.catch(() => {});
    } else goTo(name);
  }

  addEventListener("hashchange", route);

  // clicking a link to the page you're already on takes you back to the top
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.hash !== location.hash || e.defaultPrevented) return;
    e.preventDefault();
    if (link.hash === "#contact") route();
    else scrollTo({ top: 0, behavior: canMove ? "smooth" : "auto" });
  });

  // ok go
  watch($("#home"));
  route();
}