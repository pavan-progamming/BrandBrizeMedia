declare const __STRIP__: {url:string; sizes:[string, number[]][]} | null;
const codec = 'video/mp4; codecs="avc1.64001e"';
const pack = __STRIP__;
const parts = new Map<string, Promise<Uint8Array>[]>();

// One stream shared by all cards, including recycled cards on subsequent passes.
function load() {
  if (!pack || parts.size) return;
  const bytes = new Uint8Array(pack.sizes.flatMap(([,sizes])=>sizes).reduce((a,b)=>a+b,0));
  let received = 0, offset = 0;
  let stream = fetch(pack.url, {signal: AbortSignal.timeout(20000)}).then(response => {
    if (!response.ok || !response.body) throw Error("No strip");
    return response.body.getReader();
  });
  const rounds = Math.max(...pack.sizes.map(([,sizes])=>sizes.length));
  for (let phase = 0; phase < rounds; phase++) {
    for (const [name, sizes] of pack.sizes) {
      if (phase >= sizes.length) continue;
      const start = offset;
      const end = offset += sizes[phase];
      stream = stream.then(async reader => {
        while (received < end) {
          const chunk = await reader.read();
          if (chunk.done) throw Error("Incomplete strip");
          bytes.set(chunk.value, received);
          received += chunk.value.length;
        }
        return reader;
      });
      const piece = stream.then(()=>bytes.subarray(start,end));
      piece.catch(()=>{}); // Cards not on screen may never request this part.
      if (!phase) parts.set(name, []);
      parts.get(name)!.push(piece);
    }
  }
}

export function useStrip(video: HTMLVideoElement, name:string) {
  if (!pack || !pack.sizes.some(([key])=>key===name) || !matchMedia("(min-width: 901px)").matches ||
      !window.MediaSource?.isTypeSupported(codec) || !AbortSignal.timeout) return false;
  load();
  const media = new MediaSource();
  const url = URL.createObjectURL(media);
  function fallback() {
    if (video.src === url && video.isConnected) {
      const play = !video.paused;
      video.src = video.dataset.src!;
      if (play) void video.play().catch(()=>{});
    }
  }
  media.addEventListener("sourceopen", async () => {
    URL.revokeObjectURL(url);
    try {
      const buffer = media.addSourceBuffer(codec);
      buffer.addEventListener("error", fallback, {once:true});
      for (const part of parts.get(name)!) {
        const chunk = await part;
        if (!video.isConnected) return;
        buffer.appendBuffer(chunk as Uint8Array<ArrayBuffer>);
        await new Promise(resolve=>buffer.addEventListener("updateend",resolve,{once:true}));
      }
      media.endOfStream();
    } catch { fallback(); }
  }, {once:true});
  video.src = url;
  return true;
}
