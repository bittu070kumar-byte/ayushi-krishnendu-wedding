# Ayushi & Krishnendu — Wedding Invitation

A lightweight, responsive static HTML/CSS/JavaScript wedding invitation. No database, Supabase, RSVP form, server-side API, or build step is required.

## Deploy on Render (Static Site)
1. Push this folder to a GitHub repository.
2. In Render, create a **Static Site** and connect the repository.
3. Set the publish directory to `.` and leave the build command empty.
4. Deploy.

## Optional background music
Add a royalty-free or properly licensed MP3 at `assets/wedding-music.mp3`, then set `MUSIC_URL: "assets/wedding-music.mp3"` in `config.js`. Playback starts only after a guest clicks **Enter the celebration**.

## Images
The bride and groom portraits are the family-provided photographs stored in `assets/`. Event panels use original inline vector illustrations. The remaining decorative hero/background images and Ganesha artwork are remote assets; verify their licence/permission before public use.

## Files
- `index.html` — page structure and invitation details
- `styles.css` — responsive styling
- `script.js` — opening animation, mobile navigation, countdown, music and blessing interaction
- `config.js` — optional music URL only
- `render.yaml` — Render static-site configuration


### Event illustration image sources
The event panels use remotely hosted artwork discovered online:
- Mehendi: Dribbble henna line-art image.
- Haldi: arunavivek.online haldi illustration.
- Wedding: Bloom & Boom watercolor mandap illustration.

These images are hotlinked from their source hosts. Check the relevant creator/site licence and obtain permission where required before commercial use or public redistribution. For long-term reliability, download properly licensed copies and store them in `assets/`.


### Add your wedding MP3
1. Copy your MP3 into the `assets` folder.
2. Rename it exactly `wedding-music.mp3`.
3. The `config.js` file is already set to `assets/wedding-music.mp3`.
4. Commit/push the file and redeploy the static site.
5. Test the music button on the live website; playback begins after the visitor taps it.

Keep the MP3 reasonably compressed (for example, 5–10 MB if possible) so the website loads quickly on mobile connections. Make sure you have permission to use the recording.


### Approved event artwork
All three event illustrations are crops from the same wedding-events watercolor banner approved by the user. The crops contain illustration artwork only; the website's original event names, dates, timings, and venue details remain in the HTML. This avoids importing any unrelated names or event details from third-party images.

### Music
Add the user's MP3 as `assets/wedding-music.mp3`; `config.js` already points to this relative path. Then redeploy the static site.


### Exact event artwork reference
The three event-card illustrations are now cropped directly from the exact narrow reference screenshot supplied by the user: the left panel is used for Mehendi & Sangeet, the middle panel for Haldi, and the right panel for Wedding Ceremony. The website's own text, dates, timings, and venue remain separate HTML content.


### Music starts when guests enter
The `Enter the Celebration` button now starts the background soundtrack directly from that user click, while keeping the floating music controls available afterward. Add your actual MP3 file at `assets/wedding-music.mp3` (the file is not included because it has not been supplied yet), then redeploy. If the MP3 is missing, the player will show a retry/status message rather than pretending music is playing.
