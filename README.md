# Thief Detection Alarm (object-detection)

A small Next.js app that uses the browser camera and a TensorFlow.js COCO-SSD model to detect objects in real time and trigger an alarm when a person is detected.

## Project motive
The project demonstrates a simple, real-time object-detection prototype that can detect a person in front of the webcam and raise an audible alarm. It is intended as a learning / prototyping tool to:

- Explore browser-based ML (TensorFlow.js + coco-ssd) without any server-side inference.
- Show how to overlay detection results on a live video stream using a canvas.
- Demonstrate a simple alarm flow (play audio, auto-stop, manual controls) when a target class (person) is found.

This can be extended into a theft-detection alarm, room-occupancy monitor, or used as a starting point for custom object detectors.

## Tech stack
- Next.js (App Router)
- React
- react-webcam
- @tensorflow/tfjs and @tensorflow-models/coco-ssd
- Lodash (throttle)
- Tailwind CSS (project includes a small inline CSS shim for a couple of utilities)

## Files of interest
- `app/layout.js` — root layout. Contains a small inline `<style>` section (helper classes: `.gradient`, `.gradient-title`, `.text-balance`) to avoid issues with some Tailwind setups.
- `app/page.js` — page that mounts the ObjectDetection component.
- `components/object-detection.js` — main UI component: webcam, canvas overlay, detection loop, and the on-screen alarm controls.
- `utils/render-predictions.js` — canvas rendering logic and alarm audio helpers (`startAlarm`, `stopAlarm`, `setAlarmDuration`, `renderPredictions`).
- `public/pols-aagyi-pols.mp3` (or another audio file path) — alarm sound used by the app (ensure file exists in `public/`).

> Note: The repository structure included in this workspace may be a simplified view. See the project tree in your editor for the exact files.

## Quick start (development)
1. Install dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm run dev
```

3. Open the app in your browser (usually http://localhost:3000). Allow camera permissions when prompted.

## How to use
- The app shows your webcam feed with a transparent canvas overlay where detections are drawn.
- When the model detects a `person` (class label returned by coco-ssd), the alarm is triggered.
- There is a small control panel in the top-right of the video overlay with:
  - Start — immediately plays the alarm (useful to confirm audio and bypass autoplay restrictions)
  - Stop — stops the alarm immediately
  - Duration (ms) — change how many milliseconds the alarm will play before auto-stopping (default 5000)

## Tuning detection and debugging
- The detector may mislabel objects or return low-confidence results. The code filters or shows predictions based on confidence. To inspect raw model outputs, open the browser devtools console and look for `detectedObjects` logs emitted by the component.
- Confidence / minScore: change the threshold in `utils/render-predictions.js` or via the renderer call in `components/object-detection.js` (renderPredictions receives a `minScore` option in some versions of the code present in this workspace).
- Improve detection:
  - Increase camera resolution or bring objects closer to the camera.
  - Improve lighting and reduce motion blur.
  - For production accuracy, consider training a custom model on your specific classes or use a heavier, more accurate architecture.

## Audio & autoplay notes
- Browsers commonly block autoplay audio until the user interacts with the page. The `Start` button is a user gesture that should permit playback. The detection-triggered playback may be blocked until the user interacts once.
- The app uses a single persisted `Audio` instance so we can pause/stop and reset playback reliably. The default auto-stop duration is 5000 ms (5 seconds). You can modify this via the UI or by calling `setAlarmDuration(ms)` from code.

## Troubleshooting
- No detections / wrong labels:
  - Check the browser console for `detectedObjects` entries; they show `{ class, score, bbox }` for each detection.
  - If `score` is low (e.g., < 0.5), treat the label as unreliable and increase the `minScore` threshold.
- Alarm doesn't play:
  - Make sure you clicked the page once (user gesture) or press Start to allow playback.
  - Confirm the audio file exists in `public/` and the path in `utils/render-predictions.js` is correct.
- Performance issues:
  - The code runs a detection loop in the browser (coco-ssd is relatively lightweight, but still CPU/GPU intensive). Reduce detection frequency or resize the video feed to improve performance.

## Further improvements (ideas)
- Add a visual confidence history and require a stable detection for N frames before triggering alarm.
- Use Web Audio API for finer control (volume, fade-out, looping) and visual progress.
- Replace coco-ssd with a custom-trained model for higher accuracy on your domain.
- Add server-side logging or notifications when an alarm triggers.

## Contributing
Small patches, bug reports, and improvements are welcome. If you change the audio file or the alarm behavior, update the README accordingly.

## License
This project is provided as-is for learning and prototyping. Add a license note here if you plan to publish or distribute the project (e.g., MIT).

---
If you want, I can also:
- Add a short visual countdown/progress bar for the current alarm duration.
- Add a checkbox to require N consecutive frames of `person` detection before alarm triggers.
- Move the inline CSS from `app/layout.js` into `globals.css` with a purge-safe approach.

Which of these would you like me to implement next?
