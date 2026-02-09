function selfInterrupt(el, lines, speed = 60, pause = 800) {
  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    let current = lines[lineIndex];

    if (!deleting) {
      el.innerText = current.slice(0, charIndex++);
      if (charIndex > current.length) {
        setTimeout(() => deleting = true, pause);
      }
    } else {
      el.innerText = current.slice(0, charIndex--);
      if (charIndex < 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        charIndex = 0;
      }
    }
  }

  setInterval(tick, speed);
}
