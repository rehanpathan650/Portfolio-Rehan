/*
  Camera stops. Each HTML section / résumé entry carries data-shot="<name>";
  App.jsx writes the active one into `rig.shot`, and CameraRig glides there.

  pos    – camera position
  target – where the camera looks (offset to the right of the object on
           desktop, so the object sits in the left half beside the text panel)
  focus  – the point depth-of-field keeps sharp (the object itself)
*/
export const SHOTS = {
  hero: { pos: [0, 2.5, 7.6], target: [0, 0.2, 0], focus: [0, 0.6, -0.4] },
  // used instead of `hero` when public/models/me.glb is present
  heroAvatar: { pos: [0, 3.0, 9.4], target: [0, 1.3, -0.6], focus: [0, 2.6, -1.75] },
  // close-ups: aim ~0.25 × distance to the right of the object so it sits in
  // the left half of the frame (fov 35°), clear of the text panel
  books: { pos: [-2.15, 1.75, 1.85], target: [-1.95, 0.4, -0.55], focus: [-2.6, 0.45, -0.55] },
  monitor: { pos: [0.85, 1.45, 2.6], target: [1.4, 0.95, -0.75], focus: [0.2, 1.1, -0.75] },
  trophy: { pos: [2.35, 1.6, 1.5], target: [2.7, 0.5, -0.6], focus: [2.15, 0.55, -0.6] },
  laptop: { pos: [-1.35, 1.2, 1.5], target: [-1.25, 0.4, -0.3], focus: [-1.75, 0.45, -0.3] },
  duck: { pos: [1.0, 1.0, 2.6], target: [2.2, 0.4, 0.35], focus: [1.45, 0.45, 0.35] },
  works: { pos: [0, 6.4, 5.2], target: [0, 0, -0.35], focus: [0, 0.3, -0.3] },
  contact: { pos: [0, 1.55, 5.4], target: [0, 0.95, -0.5], focus: [0.2, 1.0, -0.75] },
};

// Mutable state shared between the DOM (scroll) and the render loop.
// The camera sits between two stops: `from` → `to`, at progress t (0..1).
export const rig = { from: "hero", to: "hero", t: 0, avatar: false };

// smootherstep: zero velocity and acceleration at both ends
export const ease = (x) => x * x * x * (x * (x * 6 - 15) + 10);
