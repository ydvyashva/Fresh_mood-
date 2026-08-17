# Fresh Mood 🎧

**FRESH MOOD • REFRESH YOUR VIBES**

Fresh Mood is a browser-based music player built with vanilla HTML, CSS, and JavaScript. It streams audio through YouTube's embedded player and organizes tracks into themed rotations, giving it the feel of a radio station rather than a plain playlist app.

## Features

- **Persistent player bar** — album art, song title/artist, progress slider, and volume control stay visible across every view
- **Playback controls** — play/pause, previous, next, and a seekable progress bar
- **Rotations (playlists)** — curated collections you can jump into:
  - 90's & 2000's Hits
  - Bhojpuriya Mood
  - Party Songs
  - Bollywood Romantic Moments
  - Punjabi Songs
  - All Songs
- **Multiple views** — Home, Songs, and Playlists, switchable via the top navigation
- **Live clock & online listener count** displayed in the nav bar
- **YouTube-powered audio** — no media files are hosted; playback runs through the YouTube IFrame API

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference)
- [Font Awesome](https://fontawesome.com/) for icons
- Google Fonts (Inter, Yatra One)

## Project Structure

```
Fresh_mood-/
├── index.html          # App markup and view containers
├── style.css            # Styling for player, nav, and views
├── script.js             # Player logic, view switching, playlist rendering
├── Start-Server.bat      # Convenience script to run a local server on Windows
├── bg.png                 # Background image
├── bhojpuri.jpg           # Rotation cover art
├── cricket.jpg            # Rotation cover art
├── punjabi.jpg            # Rotation cover art
└── romantic.jpg           # Rotation cover art
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/ydvyashva/Fresh_mood-.git
   cd Fresh_mood-
   ```
2. Serve the folder with a local web server (required for the YouTube IFrame API to work correctly). On Windows, you can simply run:
   ```bash
   Start-Server.bat
   ```
   Or use any static server, e.g.:
   ```bash
   npx serve .
   ```
3. Open the app in your browser at the address the server prints (typically `http://localhost:3000` or similar).

## Disclaimer

Audio is streamed entirely through YouTube's embedded player — no media files are hosted in this repository, and all rights remain with the original labels, composers, and performers. If you hold rights to any content referenced here and want it removed, contact **yadavyashvardhan62@gmail.com**.

## Contact

For questions or takedown requests: **yadavyashvardhan62@gmail.com**
