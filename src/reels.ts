import { useStrip } from "./strip";
import { hasEdits, items } from "./films";

const work = document.querySelector("#work");
if (hasEdits) {
  if (work) document.querySelector("#gallery-title")!.textContent = "Founder’s edits";
  document.querySelector("#work-note")!.textContent =
    "Selected edits by our founder before BrandBrizeMedia launched.";
}

const showcase = document.querySelector<HTMLElement>(".showcase")!;
const track = showcase.querySelector<HTMLElement>(".track")!;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const network = navigator as Navigator & {connection?: {saveData?: boolean}};
const saveData = !!network.connection?.saveData;
let visible = false;
const target = work ? Number(location.hash.match(/^#film-(\d+)$/)?.[1]) : 0;
let active = target >= 1 && target <= items.length ? target - 1 : 0;
let movement: Animation | undefined;
const wrap = (n: number) => (n + items.length) % items.length;

// Short stream copies keep the homepage light. New edits fall back to their usual preview.
const loops = import.meta.glob<string>("./loops/*.m4v", { eager: true, query: "?url", import: "default" });
let warm = !work && matchMedia("(min-width: 901px)").matches;
function prime() {
  warm = true;
  sync();
}
if (!work) {
  document.querySelector("#intro")?.addEventListener("playing", prime, {once: true});
  window.setTimeout(prime, 1000);
}
const nearby = new Set<HTMLVideoElement>();
const edges = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const video = entry.target as HTMLVideoElement;
    if (entry.isIntersecting && video.isConnected) nearby.add(video);
    else {
      nearby.delete(video);
      video.pause();
    }
  }
  sync();
}, {root: showcase, rootMargin: work ? "0px 5%" : "0px 35%"});

const screening = document.querySelector<HTMLDialogElement>("#screening");
screening?.addEventListener("close", () => {
  const player = screening.querySelector("video")!;
  player.pause();
  player.removeAttribute("src");
  player.load();
  sync();
});

function slide(offset: number) {
  const index = wrap(active + offset);
  const item = items[index];
  const link = work ? document.createElement("button") : document.createElement("a");
  if (link instanceof HTMLAnchorElement) {
    link.href = import.meta.env.BASE_URL + "work/#film-" + (index + 1);
  } else if (screening) {
    link.setAttribute("aria-haspopup", "dialog");
    link.onclick = () => {
      const player = screening.querySelector("video")!;
      player.src = item.preview;
      player.ariaLabel = item.title;
      screening.showModal();
      sync();
      void player.play().catch(() => {});
    };
  }
  link.dataset.slot = String(offset);
  const video = document.createElement("video");
  video.muted = video.defaultMuted = video.playsInline = video.loop = true;
  video.preload = "none";
  if (item.poster) video.poster = item.poster;
  const clip = loops["./loops/" + item.name + ".m4v"];
  video.dataset.src = work ? item.preview : clip || item.preview;
  if (!work && clip) {
    video.dataset.loop = item.name;
    video.preload = "auto";
    video.addEventListener("error", () => { video.src = item.preview; sync(); }, {once: true});
  }
  edges.observe(video);
  const label = document.createElement("span");
  label.textContent = item.title;
  link.append(video, label);
  return link;
}

function sync() {
  const running = visible && !screening?.open && !motion.matches && !saveData && !document.hidden;
  for (const video of nearby) {
    const early = warm && !motion.matches && !saveData && !document.hidden && video.preload === "auto";
    if ((visible || early) && !video.hasAttribute("src")) {
      if (!early && video.preload === "none") video.preload = "metadata";
      if (!early || !video.dataset.loop || !useStrip(video, video.dataset.loop)) video.src = video.dataset.src!;
    }
    if (!running) video.pause();
    else if (video.paused) void video.play().catch(() => { /* Browser autoplay preference */ });
  }
  if (!running || track.matches(":focus-within")) movement?.pause();
  else movement?.play();
}

// Only remove the card that has moved completely outside the strip.
function advance(direction: number) {
  if (items.length < 2) return;
  const outgoing = direction > 0 ? track.firstElementChild : track.lastElementChild;
  const video = outgoing!.querySelector("video")!;
  edges.unobserve(video);
  nearby.delete(video);
  video.pause();
  active = wrap(active + direction);
  if (direction > 0) {
    track.firstElementChild!.remove();
    track.append(slide(3));
  } else {
    track.lastElementChild!.remove();
    track.prepend(slide(-3));
  }
  Array.from(track.children).forEach((card, i) => card.setAttribute("data-slot", String(i - 3)));
  if (movement) {
    movement.pause();
    movement.currentTime = motion.matches || saveData || direction < 0 ? 4000 : 0;
  }
  sync();
}

if (items.length === 1) track.append(slide(0));
else {
  for (let i = -3; i <= 3; i++) track.append(slide(i));
  // The centre card travels from half a card right to half a card left.
  movement = track.animate([
    {transform: "translateX(calc(50% - 3 * var(--step)))"},
    {transform: "translateX(calc(50% - 4 * var(--step)))"}
  ], {duration: 8000, fill: "both"});
  movement.pause();
  movement.currentTime = 4000;
  movement.onfinish = () => advance(1);
}
let start = 0;
track.addEventListener("touchstart", e => { start = e.touches[0].clientX; }, {passive:true});
track.addEventListener("touchend", e => {
  const delta = start - e.changedTouches[0].clientX;
  if (Math.abs(delta) > 48) advance(Math.sign(delta));
});
track.addEventListener("focusin", () => movement?.pause());
track.addEventListener("focusout", () => queueMicrotask(sync));
document.addEventListener("visibilitychange", sync);
motion.onchange = sync;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}, {threshold: 0}).observe(showcase);

if (target >= 1 && target <= items.length) {
  showcase.scrollIntoView({block: "center", behavior: "instant"});
}
