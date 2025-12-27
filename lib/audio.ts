const sounds: any = {};

export function playMood(mood: string) {
  stopAll();
  const audio = new Audio(`/audio/${mood}.mp3`);
  audio.loop = true;
  audio.volume = currentVolume;
  audio.play();
  sounds[mood] = audio;
}

export function stopAll() {
  Object.values(sounds).forEach((a: any) => {
    a.pause();
    a.currentTime = 0;
  });
}

let currentVolume = 0.65;
export function setVolume(v: number) {
  currentVolume = v;
  Object.values(sounds).forEach((a: any) => (a.volume = v));
}
