// shartcoin — just the vibes
(function () {
  // flicker the price digit
  const f = document.querySelector('[data-flicker]');
  if (f) setInterval(() => { f.textContent = Math.floor(Math.random()*10); }, 220);

  // wiggle the 24h pump number
  const p = document.querySelector('[data-pump]');
  if (p) setInterval(() => { p.textContent = (40 + Math.floor(Math.random()*60)); }, 900);

  // holders ticker drift
  const h = document.querySelector('[data-holders]');
  if (h) {
    let n = 13420;
    setInterval(() => {
      n += Math.floor(Math.random()*4) - 1;
      h.textContent = n.toLocaleString('en-US');
    }, 1400);
  }
})();
