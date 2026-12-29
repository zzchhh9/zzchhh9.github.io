const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".research-film").forEach((film) => {
  const video = film.querySelector("video");
  const play = film.querySelector(".film-play");
  const expand = film.querySelector(".film-expand");
  const chapters = film.querySelectorAll("[data-seek]");
  const label = film.getAttribute("aria-label");
  let manuallyPaused = false;

  function update() {
    const second = video.currentTime >= Number(chapters[1].dataset.seek);
    chapters[0].setAttribute("aria-pressed", !second);
    chapters[1].setAttribute("aria-pressed", second);
    play.setAttribute("aria-label", `${video.paused ? "Play" : "Pause"} ${label}`);
    play.querySelector("path").setAttribute("d", video.paused ? "M3 1L15 8 3 15Z" : "M3 2H7V14H3ZM10 2H14V14H10Z");
  }

  function start() {
    video.play().catch(update);
  }

  function toggle() {
    manuallyPaused = !video.paused;
    if (manuallyPaused) video.pause();
    else start();
  }

  chapters.forEach((button) => {
    button.addEventListener("click", () => {
      video.currentTime = Number(button.dataset.seek);
      manuallyPaused = false;
      start();
    });
  });
  play.addEventListener("click", toggle);
  video.addEventListener("click", toggle);
  ["play", "pause", "timeupdate"].forEach((event) => video.addEventListener(event, update));
  if (film.requestFullscreen && document.fullscreenEnabled) {
    expand.addEventListener("click", () => (document.fullscreenElement ? document.exitFullscreen() : film.requestFullscreen()));
    film.addEventListener("fullscreenchange", () => {
      expand.setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : `Fullscreen ${label}`);
    });
  } else if (video.webkitEnterFullscreen) {
    expand.addEventListener("click", () => video.webkitEnterFullscreen());
  } else {
    expand.hidden = true;
  }

  // Begin the first chapter when the reader reaches it, not when the page loads.
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.45) video.pause();
    else if (!reducedMotion.matches && !manuallyPaused) start();
  }, { threshold: 0.45 });
  observer.observe(video);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) video.pause();
  });
  video.controls = false;
  film.querySelector("figcaption").hidden = false;
  update();
});

// Star counts stay hidden unless GitHub answers.
document.querySelectorAll(".repo-stars[data-repo]").forEach(async (link) => {
  try {
    const response = await fetch(`https://api.github.com/repos/${link.dataset.repo}`);
    if (!response.ok) return;
    const { stargazers_count: count } = await response.json();
    if (!count) return;
    link.textContent = `★ ${count.toLocaleString("en")}`;
    link.setAttribute("aria-label", `${count} GitHub stars`);
    link.hidden = false;
  } catch {
    // Offline or blocked: leave the count hidden.
  }
});
