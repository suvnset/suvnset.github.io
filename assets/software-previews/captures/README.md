# Trailer capture notes

These silent recordings were made locally for the portfolio trailers.

- **Parcel Guard** uses the Webots workflow recording from the public project source. It shows the door and parcel placement sequence.
- **Deer Monitoring** uses a scripted Webots flight with the visual-shape detector fallback. The thermal insert comes from that run. The RGB herd frame in the trailer is an existing portfolio image. The capture does not demonstrate YOLO inference.
- **Picknic** uses a local browser run through restaurant selection, customization, and order review.
- **Photo Diary** uses a local guest session through the archive and map views.
- **PlaytestIQ** uses a local dashboard backed by a seeded database. The animated chart in the trailer uses the recorded run's six event counts: 38, 37, 37, 32, 30, and 26.
- **Reliable Routing Lab** uses the existing portfolio screenshot and an illustrative network animation. No fresh course-source recording was available.

The render script is `scripts/build-software-previews.py`. It composites the captures with original graphics and writes the MP4 trailers and WebP posters one directory above this one.
