const files = import.meta.glob<string>("./reels/*.{mp4,webm,jpg,webp}", {
  eager: true, query: "?url", import: "default",
});
const previews = import.meta.glob<string>("./preview/*.mp4", { eager: true, query: "?url", import: "default" });
const edits = Object.keys(files).filter(path => /\.(mp4|webm)$/.test(path)).sort().reverse();
const titles: Record<string, string> = {
  Svada_Farms_Honey_Ungraded: "Svada Farms Honey",
  "softwell edit-4": "Softwell",
  "shd edit-1": "SHD",
  braintocode: "BrainToCode",
  codtech: "CodTech",
  nexa: "Nexa",
};
export const hasEdits = edits.length > 0;
export const items = edits.length ? edits.map(path => {
  const base = path.slice(0, path.lastIndexOf("."));
  const name = base.split("/").pop()!;
  return {
    name, title: titles[name] ?? name.replace(/^\d+-/, "").replace(/[-_]+/g, " "),
    src: files[path], preview: previews[path.replace("./reels/", "./preview/")] || files[path], poster: files[base + ".webp"] || files[base + ".jpg"],
  };
}) : ["Orbit", "Forma", "Tide"].map((title, i) =>
  ({ name: title, title, preview: `${import.meta.env.BASE_URL}demo-${i}.webm`, src: `${import.meta.env.BASE_URL}demo-${i}.webm`, poster: `${import.meta.env.BASE_URL}demo-${i}.jpg` }));

