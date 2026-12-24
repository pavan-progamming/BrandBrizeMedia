(() => {
  const loader = document.getElementById('bbm-loading')!;
  const show = setTimeout(() => {
    if (document.readyState !== 'complete') loader.hidden = false;
  }, 450);
  function finish() {
    clearTimeout(show);
    loader.remove();
  }
  window.addEventListener('load', finish, { once:true });
  window.addEventListener('pagehide', finish, { once:true });
  setTimeout(finish, 3500);
})();

// Discourage casual saving without blocking text selection or normal link menus.
for (const event of ["contextmenu", "dragstart"]) {
  document.addEventListener(event, e => {
    if (e.target instanceof Element && e.target.closest("img, video, .track > *, .brand")) {
      e.preventDefault();
    }
  });
}
