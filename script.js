(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const config = window.WEDDING_CONFIG || {};
  const intro = $("#intro");
  const enterButton = $("#enterButton");

  // Set up the soundtrack once; playback is started directly by the visitor's
  // "Enter the Celebration" click so browser autoplay restrictions are respected.
  const audio = $("#weddingMusic");
  const musicButton = $("#musicButton"), muteButton = $("#muteButton");
  function setMusicUI(playing) {
    musicButton.textContent = playing ? "Ⅱ" : "♫";
    musicButton.setAttribute("aria-label", playing ? "Pause wedding music" : "Play wedding music");
    $("#musicState").textContent = playing ? "Now playing" : (config.MUSIC_URL ? "Ready to play" : "Soundtrack not added");
    $("#musicControl").classList.toggle("playing", playing);
  }

  if (config.MUSIC_URL) {
    audio.src = config.MUSIC_URL;
    musicButton.disabled = false;
    muteButton.disabled = false;
    $("#musicState").textContent = "Ready to play";
    musicButton.title = "Play or pause wedding music";
  } else {
    musicButton.disabled = true;
    muteButton.disabled = true;
  }

  enterButton.addEventListener("click", async () => {
    intro.classList.add("opened");
    document.body.classList.add("invitation-entered");
    window.setTimeout(() => intro.remove(), 1600);
    if (config.MUSIC_URL) {
      try {
        await audio.play();
        setMusicUI(true);
      } catch (error) {
        setMusicUI(false);
        $("#musicState").textContent = "Tap the music button to retry";
      }
    }
  });

  // Lightweight petals, created once and animated only with transforms/opacity.
  const petalLayer = $("#petals");
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--x", `${(i * 37) % 100}%`);
    petal.style.setProperty("--delay", `${(i % 9) * -1.7}s`);
    petal.style.setProperty("--duration", `${13 + (i % 7) * 2}s`);
    petal.style.setProperty("--drift", `${(i % 2 ? 1 : -1) * (25 + (i % 5) * 10)}px`);
    petalLayer.appendChild(petal);
  }

  // Mobile navigation.
  $("#menuToggle").addEventListener("click", () => $("#nav").classList.toggle("nav-open"));
  $("#nav").querySelectorAll("a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("nav-open")));

  // Reveal event details with keyboard-accessible buttons.
  document.querySelectorAll(".detail-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const detail = button.nextElementSibling;
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      detail.hidden = open;
      button.querySelector("span").textContent = open ? "＋" : "−";
      button.firstChild.textContent = open ? "View celebration details " : "Hide celebration details ";
    });
  });

  // Countdown target: 26 Jan 2027, 19:00 IST = 13:30 UTC.
  const target = Date.UTC(2027, 0, 26, 13, 30, 0);
  const pad = n => String(n).padStart(2, "0");
  function updateCountdown() {
    let remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000); remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000); remaining %= 60000;
    const seconds = Math.floor(remaining / 1000);
    $("#days").textContent = String(days).padStart(3, "0");
    $("#hours").textContent = pad(hours);
    $("#minutes").textContent = pad(minutes);
    $("#seconds").textContent = pad(seconds);
    if (target <= Date.now()) $(".countdown-date").textContent = "THE CELEBRATION HAS BEGUN";
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Scroll-aware header and gentle reveal.
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .person-card, .event-card, .venue-copy, .blessing-copy").forEach(el => observer.observe(el));

  // Persistent music controls remain available after entering the invitation.
  musicButton.addEventListener("click", async () => {
    if (!config.MUSIC_URL) return;
    if (audio.paused) {
      try { await audio.play(); setMusicUI(true); }
      catch { $("#musicState").textContent = "Tap to retry playback"; }
    } else {
      audio.pause();
      setMusicUI(false);
    }
  });
  muteButton.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteButton.textContent = audio.muted ? "×" : "◖";
  });
  audio.addEventListener("ended", () => setMusicUI(false));

  // Blessing interaction.
  $("#blessButton").addEventListener("click", () => {
    $("#blessMessage").textContent = "Thank you for being a part of our happiness.";
    for (let i = 0; i < 24; i++) {
      const spark = document.createElement("i");
      spark.className = "blessing-spark";
      spark.style.setProperty("--angle", `${i * 15}deg`);
      spark.style.setProperty("--distance", `${65 + (i % 4) * 25}px`);
      $("#blessButton").appendChild(spark);
      window.setTimeout(() => spark.remove(), 1500);
    }
  });
})();
