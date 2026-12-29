const track = document.getElementById("track");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

function update() {
  prev.disabled = track.scrollLeft < 5;
  next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 5;
}

function move(direction) {
  const gap = parseFloat(getComputedStyle(track).columnGap);
  track.scrollBy({ left: direction * (track.firstElementChild.offsetWidth + gap) });
}

prev.addEventListener("click", () => move(-1));
next.addEventListener("click", () => move(1));
track.addEventListener("scroll", update);
addEventListener("resize", update);
update();
