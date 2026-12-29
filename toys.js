/*
  toys.js: demos inside project pages
*/
const Toys = {
  /* open your browser cookie rhythm demo */
  cookies(el) {
    el.innerHTML = `<h2>Accept all cookies?</h2><p>A small version of the cookie game. Cookies fly up in time with the music, and you click them to eat them.</p>
      <canvas id="ck" tabindex="0" role="img" aria-label="Cookies flying up across a pastel field. Press space to eat one."></canvas>
      <div class="row"><button type="button" id="ckgo">Play</button><span id="ckout" role="status">Cookies eaten: 0</span></div>`;
    const cv = el.querySelector("#ck"),
      g = cv.getContext("2d"),
      out = el.querySelector("#ckout"),
      go = el.querySelector("#ckgo");
    // W, H, D = canvas width, height and pixel density. ac = the audio player, t0 = when the song started
    // next = next note to play, toss = next cookie to throw, cks = cookies, bits = crumbs
    let W,
      H,
      D,
      ac,
      t0,
      next = 0,
      toss = 0,
      cks = [],
      bits = [],
      eaten = 0,
      raf = 0,
      before = 0,
      on = false;
    // a beat every half second, and the tune in Hz (0 = rest)
    const BEAT = 0.5,
      NOTES = [392, 0, 494, 587, 523, 0, 440, 494];
    // how hard it is: seconds between cookies, seconds each one stays up, extra pixels around it that count as a hit
    const EVERY = 1,
      AIR = 3.2,
      EASY = 28;
    const backdrop = document.createElement("canvas");
    // fit the drawing to the screen
    const size = () => {
      D = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth;
      H = Math.round(Math.max(260, W * 0.4));
      cv.style.height = H + "px";
      cv.width = W * D;
      cv.height = H * D;
      backdrop.width = cv.width;
      backdrop.height = cv.height;
      const p = backdrop.getContext("2d");
      p.scale(D, D);
      p.fillStyle = "#f6ecf6";
      p.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) {
        p.fillStyle = ["#e7d3f3", "#fdeccb", "#f9d5e2"][i % 3];
        p.beginPath();
        p.arc(
          (Math.abs(Math.sin(i * 12.99) * 43758.5) % 1) * W,
          (Math.abs(Math.sin(i * 78.23) * 24634.6) % 1) * H,
          5 + (i % 9) * 2.4,
          0,
          7,
        );
        p.fill();
      }
      paint();
    };
    // one cookie: a circle, an outline and five chips
    const cookie = (x, y, r, a) => {
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.fillStyle = "#c98645";
      g.strokeStyle = "#0a0a0a";
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, 0, r, 0, 7);
      g.fill();
      g.stroke();
      g.fillStyle = "#4b2612";
      for (const [i, j] of [
        [-0.4, -0.3],
        [0.3, -0.45],
        [0.1, 0.15],
        [-0.35, 0.4],
        [0.5, 0.3],
      ]) {
        g.beginPath();
        g.arc(i * r, j * r, r * 0.15, 0, 7);
        g.fill();
      }
      g.restore();
    };
    // redraw everything. the dots in the background never change, so they get drawn once and reused
    const paint = () => {
      g.setTransform(D, 0, 0, D, 0, 0);
      g.drawImage(backdrop, 0, 0, W, H);
      if (!on) {
        cookie(W / 2, H / 2, Math.min(54, H * 0.22), 0.3);
      }
      cks.forEach((c) => cookie(c.x, c.y, c.r, c.a));
      g.fillStyle = "#c98645";
      bits.forEach((b) => {
        g.beginPath();
        g.arc(b.x, b.y, 4, 0, 7);
        g.fill();
      });
    };
    // one beep. the volume fades out so it doesn't click
    const tone = (f, at, d, v) => {
      if (!f) return;
      const o = ac.createOscillator(),
        e = ac.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      e.gain.setValueAtTime(v, at);
      e.gain.exponentialRampToValueAtTime(0.001, at + d);
      o.connect(e).connect(ac.destination);
      o.start(at);
      o.stop(at + d);
    };
    // runs every frame while you're playing
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const song = ac.currentTime - t0;
      // line the notes up a little early so the music never skips
      while (next * BEAT < song + 0.3) {
        const at = t0 + next * BEAT;
        tone(NOTES[next % 8], at, 0.4, 0.06);
        tone(next % 2 ? 0 : 98, at, 0.3, 0.08);
        next++;
      }
      // ask the song what time it is, so cookies always land on the beat
      if (song >= toss * EVERY) {
        const r = Math.max(36, H * 0.13),
          x = W * (0.2 + 0.6 * Math.random());
        cks.push({
          x,
          y: H + r,
          vx: (W / 2 - x) * 0.12, // drifts toward the middle
          vy: (-4 * (H * 0.66 + r)) / AIR,
          r,
          a: 0,
        });
        toss = Math.floor(song / EVERY) + 1;
      }
      const now = performance.now();
      // real time since the last frame, so it's the same speed on a 60Hz and a 120Hz screen
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      for (const c of cks) {
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vy += ((8 * (H * 0.66 + c.r)) / AIR ** 2) * dt;
        c.a += 0.8 * dt;
      }
      cks = cks.filter((c) => c.y < H + c.r + 5);
      for (const b of bits) {
        b.x += b.vx * dt * 60;
        b.y += b.vy * dt * 60;
        b.vy += 18 * dt;
      }
      bits = bits.filter((b) => b.y < H + 10);
      paint();
    };
    const say = () => (out.textContent = `Cookies eaten: ${eaten}`);
    // remove it, add one to the score, throw some crumbs
    const eat = (c) => {
      cks.splice(cks.indexOf(c), 1);
      eaten++;
      for (let i = 0; i < 9; i++)
        bits.push({ x: c.x, y: c.y, vx: Math.random() * 6 - 3, vy: Math.random() * -5 });
      say();
    };
    const stop = () => {
      on = false;
      cancelAnimationFrame(raf);
      raf = 0;
      if (ac) ac.close();
      ac = null;
      cks = [];
      bits = [];
      go.textContent = "Play";
      paint();
    };
    const start = (fromKeys) => {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      t0 = ac.currentTime + 0.1;
      next = toss = eaten = 0;
      on = true;
      before = performance.now();
      go.textContent = "Stop";
      if (fromKeys) cv.focus({ preventScroll: true }); // so space works right away
      say();
      loop();
    };
    go.onclick = (e) => (on ? stop() : start(!e.detail)); // detail is 0 when it was a key press
    cv.addEventListener("pointerdown", (e) => {
      if (!on) return start(); // clicking the big cookie works too
      const box = cv.getBoundingClientRect(),
        away = (c) => Math.hypot(c.x - (e.clientX - box.left), c.y - (e.clientY - box.top)),
        c = cks.sort((a, b) => away(a) - away(b))[0];
      if (c && away(c) < c.r + EASY) eat(c);
    });
    cv.addEventListener("keydown", (e) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      if (!on) return start();
      const c = [...cks].sort((a, b) => a.y - b.y)[0];
      if (c) eat(c);
    });
    const ro = new ResizeObserver(size);
    ro.observe(el);
    size();
    return () => {
      ro.disconnect();
      if (on) stop();
    };
  },

  /* parcel guard delivery demo */
  lockbox(el) {
    el.innerHTML = `<h2>Try to fool it</h2><p>Put the parcel in, close the door, then jam the bolt. A basic app trusts the door. Ours waits for everything.</p>
      <svg class="bx" viewBox="0 0 420 230" role="img" aria-label="Drawing of the lockbox in its current state"><rect x="70" y="20" width="220" height="180" fill="#d8d8d6" stroke="#0a0a0a" stroke-width="5"/><g id="pc"><rect x="135" y="112" width="92" height="82" fill="#fff" stroke="#0a0a0a" stroke-width="4"/><path d="M181 112v82" stroke="#0a0a0a" stroke-width="10"/></g><g id="dr"></g><path d="M80 203v18M280 203v18" stroke="#0a0a0a" stroke-width="12"/></svg>
      <div class="row"><label><input type="checkbox" id="lp"> Parcel inside</label><label><input type="checkbox" id="ld"> Door closed</label><label><input type="checkbox" id="lj"> Jam the bolt</label></div>
      <div class="two" role="status"><div>A basic app says<output id="l1"></output></div><div class="us">Parcel Guard says<output id="l2"></output></div></div>`;
    // p = parcel in, d = door closed, j = bolt jammed, b = bolt actually locked
    const q = (i) => el.querySelector(i),
      up = () => {
        const p = q("#lp").checked,
          d = q("#ld").checked,
          j = q("#lj").checked,
          b = d && !j;
        q("#pc").style.display = p ? "" : "none";
        q("#dr").innerHTML = d
          ? `<rect x="70" y="20" width="220" height="180" fill="#0a0a0a"/><rect x="100" y="60" width="44" height="56" fill="#ebebe9"/><path d="M110 74h24M110 88h24M110 102h24" stroke="#0a0a0a" stroke-width="5" stroke-dasharray="5 4"/><rect x="${b ? 258 : 226}" y="104" width="56" height="16" fill="#fff" stroke="#0a0a0a" stroke-width="3"/>${j ? `<path d="M296 92l22 40M318 92l-22 40" stroke="#0a0a0a" stroke-width="6"/>` : ""}`
          : `<path d="M290 20l92 26v176l-92-22z" fill="#0a0a0a"/>`;
        q("#l1").textContent = d ? "Delivered!" : "Waiting";
        q("#l2").textContent = !d
          ? "Not secured. The door is open."
          : j
            ? "Not secured. The bolt never reached its target."
            : p
              ? "Parcel inside. Box secured."
              : "Empty. Box secured.";
      };
    el.onchange = up;
    up();
    return () => {};
  },

  /* reliable routing terminal demo */
  terminal(el) {
    // what each command prints
    const L = {
      help: "Commands: netgraph, forwarding, traceroute, rdtsend, clear",
      netgraph: ":12000: :12002\n:12002: :12000,:12004\n:12004: :12002",
      forwarding: ":12002: :12002\n:12004: :12002",
      traceroute: "1 - :12002, 0.031s\n2 - :12004, 0.044s\n:12004 is reached in 2 steps",
    };
    const N = {
      netgraph: "Who’s connected to whom, as far as this node knows.",
      forwarding: "To reach :12004, hand it to :12002 first.",
      traceroute: "Two hops.",
      rdtsend: "One byte at a time. Each waits for its ACK before the next one leaves.",
    };
    el.innerHTML = `<h2>Sit at node :12000</h2><p>The course source has to stay private, so this replays cleaned-up output from my runs. Type a command, or use the buttons.</p><div class="term" id="tm" tabindex="0" role="log" aria-label="Terminal output"></div><form><label class="vh" for="ti">Command</label><input type="text" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="netgraph"><button>Run</button></form><div class="row">${["netgraph", "forwarding", "traceroute", "rdtsend :12004 hi"].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join("")}</div>`;
    const tm = el.querySelector("#tm"),
      ti = el.querySelector("#ti"),
      put = (s) => {
        tm.append(s + "\n");
        tm.scrollTop = 1e6;
      };
    // figures out what you typed. rdtsend is the only one that isn't canned
    const run = (c) => {
      c = c.trim();
      if (!c) return;
      put(":12000> " + c);
      const [k, , ...m] = c.split(/\s+/);
      if (k === "clear") {
        tm.textContent = "";
        return;
      }
      if (k === "rdtsend") {
        const w = (m.join(" ") || "hi").slice(0, 12);
        [...w].forEach((b, i) =>
          put(`i UCASTAPP :12002 ttl=9 seq=${i % 2} body='${b}'\nr UCASTAPP :12002 ack seq=${i % 2}`),
        );
        put(`rdtsend: '${w}' delivered and acknowledged`);
      } else put(L[k] || `unknown command: ${k}. Try help.`);
      if (N[k]) put("# " + N[k]);
    };
    el.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      run(ti.value);
      ti.value = "";
    };
    el.querySelector(".row").onclick = (e) => {
      const b = e.target.closest("button");
      if (b) run(b.dataset.c);
    };
    run("netgraph");
    return () => {};
  },

  /* picknic ticket demo */
  ticket(el) {
    el.innerHTML = `<h2>The kitchen has a question</h2><p>You ordered a garden burger with a side salad. They’re out of salad.</p><div class="tick"><div><b>Garden burger</b><span>$11.50</span></div><div><span id="ks">Side salad</span><span id="kp">+$1.25</span></div><hr><div><b>Total</b><b id="kt">$12.75</b></div></div><p class="row" id="kq" role="status" tabindex="-1"></p><div class="row" id="kb"></div>`;
    const q = (i) => el.querySelector(i),
      btn = (l, f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l;
        b.onclick = f;
        q("#kb").append(b);
      };
    // s is the step: 0 = being asked, 1 = said yes, 2 = said no
    const st = (s, focus) => {
      q("#kb").innerHTML = "";
      const y = s === 1;
      q("#ks").textContent = y ? "Fries" : "Side salad";
      q("#kp").textContent = y ? "included" : "+$1.25";
      q("#kt").textContent = y ? "$11.50" : "$12.75";
      q("#kq").textContent = [
        "The kitchen would like to swap your side salad for fries. Your total would go down by $1.25.",
        "Swapped. The ticket and the total changed together, because you said yes.",
        "Nothing changed. The kitchen can see you said no.",
      ][s];
      if (!s) {
        btn("Approve the swap", () => st(1, 1));
        btn("Keep my order", () => st(2, 1));
      } else btn("Ask me again", () => st(0, 1));
      if (focus) q("#kq").focus();
    };
    st(0);
    return () => {};
  },

  /* glorgo's bug bot demo */
  bugbot(el) {
    el.innerHTML = `<h2>File a bug with Glorgo</h2><p>A pretend version of the Discord bot. Try <b>!bug</b> and a description, <b>!buglist</b>, or <b>!bugfix B84</b>.</p><div class="chat" id="ch" tabindex="0" role="log" aria-label="Chat"></div><form><label class="vh" for="ci">Message</label><input type="text" id="ci" autocomplete="off" maxlength="120" placeholder="!bug the website is too fun"><button>Send</button></form><div class="row"><button type="button" data-c="!buglist">!buglist</button><button type="button" data-c="!bugfix B84">!bugfix B84</button></div>`;
    const ch = el.querySelector("#ch"),
      ci = el.querySelector("#ci"),
      bugs = new Map([
        ["B84", "volume sliders default to 50%"],
        ["B86", "in the ending cutscene, skeleton limbs render behind the fog"],
      ]);
    let n = 87;
    const put = (w, t) => {
      const d = document.createElement("div"),
        b = document.createElement("b"),
        p = document.createElement("p");
      b.textContent = w;
      p.textContent = t;
      d.append(b, p);
      ch.append(d);
      ch.scrollTop = 1e6;
    };
    // split the command from the rest, then answer it
    const say = (t) => {
      t = t.trim();
      if (!t) return;
      put("You", t);
      const [, c, r] = t.match(/^(!\w+)?\s*(.*)$/),
        k = (c || "").toLowerCase();
      let a;
      if (k === "!bug")
        a = r
          ? (bugs.set("B" + n, r), `Bug logged: Logged B${n++}`)
          : "What’s the bug? Try !bug and then what happened.";
      else if (k === "!buglist")
        a = bugs.size
          ? "Outstanding bugs\n" + [...bugs].map(([i, x]) => `${i}: ${x}`).join("\n")
          : "No outstanding bugs.";
      else if (k === "!bugfix") {
        const i = r.toUpperCase().replace(/^(\d)/, "B$1");
        a = bugs.delete(i) ? `Fixed ${i}` : `I don’t have a ${i || "bug with no number"}. Try !buglist.`;
      } else a = "I only know !bug, !bugfix and !buglist.";
      put("Glorgo", a);
    };
    el.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      say(ci.value);
      ci.value = "";
    };
    el.querySelector(".row").onclick = (e) => {
      const b = e.target.closest("button");
      if (b) say(b.dataset.c);
    };
    put("Glorgo", "Hello! Report a bug with !bug and a description.");
    return () => {};
  },
};
