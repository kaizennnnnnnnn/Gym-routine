# SET — Gym routine

A small, mobile-friendly place to share a gym routine. Built with React, TypeScript, and Vite, ready to import into Vercel.

The gym uses a cozy pixel-art design with a lilac, mint, and butter-yellow palette and self-hosted Pixelify Sans and DM Sans. Kitten Gym and Bunny Gym alternate by the selected calendar date. The banner, exercise thumbnails, previews, guides, and library share the same mascot for that date. Select an exercise thumbnail or name to change the viewer, and open **Exercise notes** for its full guide. The timetable becomes a compact day selector on phones.

**The weekly split and set counts come from the routine owner.** Monday starts with a low-incline Smith machine press for upper chest, followed by machine chest press and a pec-deck chest fly before triceps. Tuesday opens with pull-ups. Other exercise choices, rep ranges, and rest times are provisional. Every exercise has two still illustrations, one for the orange kitten and one for the cream bunny, with a little toot cloud in both.

## Current weekly split

| Day | Session | Working sets |
| --- | --- | --- |
| Monday | Chest and triceps | 3 exercises × 2 sets per muscle: 12 total |
| Tuesday | Back and biceps | 3 exercises × 2 sets per muscle: 12 total |
| Wednesday | Rest | 0 |
| Thursday | Shoulders and forearms | 4 shoulder exercises and 3 forearm exercises × 2 sets each: 14 total |
| Friday | Biceps and triceps | 3 exercises × 2 sets per muscle: 12 total |
| Saturday | Legs and calves | 5 slots × 2 sets: 10 total. Choose one thigh machine exercise and one calf raise. |
| Sunday | Rest | 0 |

Counts use each exercise's primary target muscle. Secondary involvement in compound movements is not counted twice. Workout durations are not supplied and are omitted until confirmed.

The provisional exercise list uses familiar movements from the [ACE exercise library](https://www.acefitness.org/resources/everyone/exercise-library/). The owner's split and set counts are distinct from these provisional choices.

## Run locally

Requires Node.js 22.12+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal.

```sh
npm run build   # TypeScript check and production build
npm test        # Progress isolation and wall-clock timer tests
npm run preview
```

## Add the real routine

Edit `src/data/routine.ts`. The exercise library stores exercise details. The weekly plan assigns them to days, with `type: 'rest'` for days off. Keep exercise IDs and day IDs stable so saved progress stays attached to the right exercise and day. Increase `routineMeta.progressVersion` when replacing the whole routine and wanting a clean start. This split uses `v2`, separate from the original sample plan's saved progress.

Each exercise has a name, muscle group, equipment, sets, reps, rest in seconds, notes, and optional media:

```ts
{
  id: 'your-exercise',
  name: 'Exercise name',
  muscleGroup: 'Muscle group',
  equipment: 'Equipment',
  sets: 2,
  reps: '8–10',
  restSeconds: 90,
  notes: 'Your technique cues and training notes.',
  media: { kind: 'video', src: '/demos/your-exercise.mp4' },
}
```

The numbers above are examples of the data format. For a GIF or image, use `kind: 'image'`, a `src`, and descriptive `alt` text. For YouTube, use `kind: 'youtube'` with a video URL or video ID. YouTube embeds load only after the viewer presses **Load video**. Put local media in `public/demos/`; only use demonstrations you have permission to share. Add captions to videos with speech.

When the exercise choices, reps, and rest times are confirmed, set `routineMeta.hasPlaceholderExercises` to `false`, update its description, and replace provisional notes. The draft banner and provisional labels will disappear automatically. `shortTitle` supplies a compact day label; set `durationMinutes` to `null` when duration is unconfirmed. Media can include an optional caption, used for the current still-image concepts.

## Behavior

- Select any day to view its workout or rest day.
- Check off individual sets. Completing a set starts that exercise's rest timer.
- On Saturday, switch between seated hip adduction and abduction, or between standing and seated calf raises. The app saves each week's choices and tracks two sets in each slot.
- The timer supports 60/90/120-second presets, pause, resume, and reset. It uses a wall-clock deadline, so returning from a background tab shows the correct remaining time.
- Progress saves in browser storage, separately for each calendar week, day, and exercise. It stays on that browser/device and is not synced between friends. Clearing browser data clears it. If browser storage is blocked, the routine still works with temporary progress.
- Week navigation repeats the configured schedule. Rest days link to the next workout, including the following week.
- Exercise guides support videos, images/GIFs, and YouTube, with visible missing/broken media states.
- The exercise library supports search and muscle-group filters.
- Share copies the current site URL, with a manual-copy fallback. Deploy the app before sharing a localhost link with a friend.
- Reset day asks before clearing that day's completed sets.

## Deploy to GitHub Pages

The repository's Pages source must be **GitHub Actions**. `.github/workflows/deploy-pages.yml` installs dependencies, runs tests, builds the app, and publishes only `dist` on each push to `main`.

The workflow sets `GITHUB_PAGES=true` so Vite and the public-image resolver use `/Gym-routine/`. The published URL is [the gym routine site](https://kaizennnnnnnnn.github.io/Gym-routine/). Publishing the repository's source directly will show a blank page because a browser cannot run the unbuilt TypeScript entry point.

## Deploy to Vercel

Import this GitHub repository in Vercel. Use the **Vite** framework preset, `npm run build` as the build command, and `dist` as the output directory. The repository root is the project root. No backend, account setup, API keys, or environment variables are required. Deployment is left to the repository owner.

`vercel.json` declares these settings explicitly. Vercel builds use `/` as their asset base; `GITHUB_PAGES` is set only by the Pages workflow.

## Project structure

```text
src/App.tsx                       Weekly routine and exercise library
src/data/routine.ts               Schedule, exercises, and demo media
src/components/ExerciseDialog.tsx Exercise guide and media viewer
src/components/ExerciseViewer.tsx Large inline selected-exercise viewer
src/components/RestTimer.tsx      Rest timer controls
src/lib/progress.ts               Week keys and saved set progress
src/lib/timer.ts                  Countdown helpers
src/lib/assets.ts                 Root and repository-subfolder asset URLs
src/styles.css                   Responsive styling
public/                          Favicon and two sets of pixel-art gym banners and exercise illustrations
```
