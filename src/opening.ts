import "./reels";
const opening = import.meta.glob<string>("./intro/reel.{mp4,webm,jpg,webp}", {
  eager: true, query: "?url", import: "default",
});
const intro = document.querySelector<HTMLVideoElement>("#intro")!;
const source = opening["./intro/reel.mp4"] || opening["./intro/reel.webm"];
const cover = opening["./intro/reel.webp"] || opening["./intro/reel.jpg"];
intro.muted = true;
intro.src = source || import.meta.env.BASE_URL + "demo-0.webm";
if (!source || cover) intro.poster = source ? cover : import.meta.env.BASE_URL + "demo-0.jpg";
else intro.preload = "metadata";
if (!source) intro.ariaLabel = "Orbit — studio motion study";
const play = document.querySelector<HTMLButtonElement>(".play")!;
play.onclick = () => { void intro.play().catch(() => { play.hidden = true; }); };
intro.onplaying = () => { play.hidden = true; };
intro.onpause = () => { play.hidden = false; };
const sound = document.querySelector<HTMLButtonElement>(".sound")!;
function updateSound() {
  const silent = intro.muted || intro.volume === 0;
  sound.classList.toggle("enabled", !silent);
  sound.title = silent ? "Turn sound on" : "Mute sound";
  sound.setAttribute("aria-label", sound.title);
}
intro.onvolumechange = updateSound;
sound.onclick = () => {
  const silent = intro.muted || intro.volume === 0;
  if (intro.volume === 0) intro.volume = 1;
  intro.muted = !silent;
  updateSound();
  if (silent && intro.paused) play.click();
};

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const network = navigator as Navigator & {connection?: {saveData?: boolean}};
let firstView = true;
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) {
    intro.pause();
  } else if (firstView) {
    firstView = false;
    if (!motion.matches && !network.connection?.saveData && intro.paused) {
      play.hidden = true;
      void intro.play().catch(() => { play.hidden = false; });
    }
  }
}).observe(intro);

