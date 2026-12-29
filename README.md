# Guico Portfolio

A static portfolio for my software engineering, game development, design, and production work. It is built with plain HTML, CSS, and JavaScript, with project content driven from `data.js`.

The editorial cover leads into a keyboard-navigable reader for selected work. The full work index supports search and discipline filters. The project archives offer contact-sheet and list views. Case studies share the same contents menu and structure, and the design gallery keeps each collage series together in an image viewer with navigation and zoom.

## What It Showcases

- Full-stack, accessible interaction, systems, and simulation work: Parcel Guard, Deer Population Monitoring, Picknic, Photo Diary, PlaytestIQ, and Reliable Routing Lab.
- Game projects: Glorgo's Microplastics Mine, Open Your Browser, Neuromancer, Scythe of Sidereal, Earthline Protocol, Q*bert, and physical prototypes.
- Production work from PACN/PACF, including scripts, programs, show media, and rehearsal systems.
- Design and photography work across posters, esports graphics, portraits, collage series, and motion pieces.

## Project Structure

```text
index.html          Home page
software.html       Software archive
games.html          Games archive
design.html         Design gallery
production.html     Production archive
project.html        Shared case-study renderer
food-demo.html      Picknic sample ordering prototype
food-demo.js        Sample ordering and replacement state
data.js             Project and gallery content
script.js           Rendering, media viewers, and demos
styles.css          Visual system and responsive layout
assets/             Images, videos, PDFs, and project media
```

## Run Locally

```bash
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

No build step is required.

## Editing

Most content lives in `data.js`. Add new project media under `assets/`, then reference it with a site-relative path such as:

```js
coverImage: "assets/photo-diary/photo-diary-rebuild-list.jpg"
```

When `styles.css`, `data.js`, or `script.js` changes, bump the query string in the HTML files so browsers pull the fresh version.

### Software previews

The software cards use individually choreographed, silent MP4 trailers. They combine project captures, recorded simulations, and animated illustrations. The routing and telemetry diagrams are illustrative. Visitors can turn motion previews off, and reduced-motion preferences are respected by default.

To regenerate the trailers and poster images, install Pillow, NumPy, and ffmpeg with libx264, then run `python3 scripts/build-software-previews.py`. Set the `FFMPEG` environment variable if the executable is not on your PATH. Use `--project picknic` to render one trailer. The generated files live in `assets/software-previews/`. The scene designs and titles are in the script. Local recordings used for the renders are in `assets/software-previews/captures/`. The routing lab uses an illustrative topology and the existing project screenshot because its course source was unavailable. The deer simulation capture uses the visual-shape fallback and a scripted flight.

## Deploy

This is a static site. Deploy the repository root to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host.

Before publishing, I usually check:

- Home page cards open the right project pages.
- Project media loads without empty image slots.
- Lightboxes, videos, and the routing-lab command replay work.
- The layout holds on mobile and desktop.
