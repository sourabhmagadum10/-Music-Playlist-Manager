# Echo — Music Playlist Manager

A responsive React playlist manager built with Vite, Tailwind CSS, Axios and localStorage.

## Features
- Loads 12 songs from `public/songs.json` with Axios.
- Search by title, artist or genre; filter by genre.
- Create, rename and delete playlists (delete confirmation).
- Required, case-insensitive unique playlist names.
- Add/remove songs; duplicate tracks are prevented.
- Reorder tracks with up/down buttons.
- Playlist song count and total duration.
- Simulated Now Playing: play/pause, next and previous; no audio.
- Persists playlist data in localStorage.
- Loading, empty-playlist, no-results and load-error states.
- Responsive layout for phone, tablet and desktop.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```
Open the Vite URL (usually http://localhost:5173).

```bash
npm run build
npm run preview
```

## Structure
```text
public/songs.json
src/App.jsx
src/index.css
src/main.jsx
src/components/{Button,Input,Modal,SongRow,PlaylistCard,PlayerBar}.jsx
```

## Assumptions
- Song data is static mock data; no backend or authentication.
- Player controls are simulated; no audio is streamed.
- Playlists are stored per browser in localStorage, not synced.
- Names are unique case-insensitively.
- Song duration is stored in seconds and displayed as mm:ss.
- Playlist total duration is rounded to the nearest whole minute.
- Starter playlists are used only when no saved data exists.

## Improvements
- Add drag-and-drop ordering and keyboard-accessible alternatives.
- Add toast feedback, tests, artwork and real audio playback.
- Add authentication and cloud sync for cross-device persistence.
- Add pagination/virtual scrolling for larger song libraries.

## GitHub commits
Make incremental commits rather than one large commit:

```bash
git init
git add package.json index.html vite.config.js tailwind.config.js postcss.config.js
git commit -m "chore: scaffold Vite React app"
git add public/songs.json src/components
git commit -m "feat: add mock library and reusable components"
git add src/App.jsx
git commit -m "feat: implement playlist manager and player controls"
git add src/index.css README.md
git commit -m "style: add responsive dashboard and documentation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/music-playlist-manager.git
git push -u origin main
```

## Deploy on Vercel
1. Push the repository to GitHub and import it in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy.
