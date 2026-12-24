// A camera build can opt in via F8. No per-frame history in normal gameplay.
export function cameraSample(phase, ms) {
  if (document.documentElement.dataset.amaCameraRecording === '1')
    document.dispatchEvent(new CustomEvent('ama-camera-sample',{detail:{phase,ms}}));
}
