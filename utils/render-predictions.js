// import {throttle} from "lodash";

// export const renderPredictions = (predictions, ctx) => {
//   ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

//   // Fonts
//   const font = "16px sans-serif";
//   ctx.font = font;
//   ctx.textBaseline = "top";

//   predictions.forEach((prediction) => {
//     const [x, y, width, height] = prediction["bbox"];

//     const isPerson = prediction.class === "person";

//     // bounding box
//     ctx.strokeStyle = isPerson ? "#FF0000" : "#00FFFF";
//     ctx.lineWidth = 4;
//     ctx.strokeRect(x, y, width, height);

//     // fill the color
//     ctx.fillStyle = `rgba(255, 0, 0, ${isPerson ? 0.2 : 0})`; // Set the fill color to red
//     ctx.fillRect(x, y, width, height);

//     // Draw the label background.
//     ctx.fillStyle = isPerson ? "#FF0000" : "#00FFFF";
//     const textWidth = ctx.measureText(prediction.class).width;
//     const textHeight = parseInt(font, 10); // base 10
//     ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

//     ctx.fillStyle = "#000000";
//     ctx.fillText(prediction.class, x, y);

//     if (isPerson) {
//       playAudio();
//     }
//   });
// };

// const playAudio = throttle(() => {
//   const audio = new Audio("/alarm-301729.mp3");
//   audio.play();
// }, 2000);


import { throttle } from "lodash";

// ----------------⭐ GLOBAL AUDIO CONTROL (Browser Safe) ----------------
let alarmAudio;
let isAlarmPlaying = false;

// Create audio ONLY when window exists (avoids Next.js error)
if (typeof window !== "undefined") {
  alarmAudio = new Audio("/alarm-301729.mp3");
}

// Allow external reset from UI button
export function resetAlarm() {
  if (!alarmAudio) return;
  alarmAudio.pause();
  alarmAudio.currentTime = 0;
  isAlarmPlaying = false;
}

// --------------------------------------------------------

export const renderPredictions = (predictions, ctx) => {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  const font = "16px sans-serif";
  ctx.font = font;
  ctx.textBaseline = "top";

  predictions.forEach((prediction) => {
    const [x, y, width, height] = prediction["bbox"];
    const isPerson = prediction.class === "person";

    ctx.strokeStyle = isPerson ? "#FF0000" : "#00FFFF";
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, width, height);

    ctx.fillStyle = `rgba(255, 0, 0, ${isPerson ? 0.2 : 0})`;
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = isPerson ? "#FF0000" : "#00FFFF";
    const textWidth = ctx.measureText(prediction.class).width;
    const textHeight = parseInt(font, 10);
    ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

    ctx.fillStyle = "#000000";
    ctx.fillText(prediction.class, x, y);

    if (isPerson) {
      playAlarm();
    }
  });
};

// ------------⭐ CONTROLLED ALARM PLAYBACK WITH THROTTLING ----------------
const playAlarm = throttle(() => {
  if (!alarmAudio) return;

  if (!isAlarmPlaying) {
    alarmAudio.play().catch(() => {}); // avoid autoplay errors
    isAlarmPlaying = true;
  }
}, 2000);

export { alarmAudio };
