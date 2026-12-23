(function () {
  var box = document.getElementById('highlights');
  var items = box.querySelectorAll('.highlight');
  var pause = document.getElementById('highlight_pause');
  var i = 0, hover = false;
  var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(step) {
    items[i].hidden = true;
    i = (i + step + items.length) % items.length;
    items[i].hidden = false;
  }
  function label() { pause.textContent = paused ? 'play' : 'pause'; }
  document.getElementById('highlight_controls').hidden = false;
  label();
  pause.onclick = function () { paused = !paused; label(); };
  box.querySelectorAll('[data-step]').forEach(function (b) {
    b.onclick = function () { paused = true; label(); show(+b.dataset.step); };
  });
  box.onmouseenter = function () { hover = true; };
  box.onmouseleave = function () { hover = false; };
  setInterval(function () { if (!paused && !hover) show(1); }, 7000);
})();
