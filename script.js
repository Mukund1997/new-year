const intro = document.querySelector("#intro");
const experience = document.querySelector("#experience");
const backgroundMusic = document.querySelector("#background-music");
const soundToggle = document.querySelector(".sound-toggle");
const songNote = document.querySelector(".song-note");
const midnightCard = document.querySelector("[data-new-year-countdown]");
const countdownClock = document.querySelector(".countdown-clock");
const countdownCaption = document.querySelector(".countdown-caption");
const midnightWishButton = document.querySelector(".midnight-wish-button");
const countdownValues = new Map(
  [...document.querySelectorAll("[data-countdown-part]")].map((element) => [
    element.dataset.countdownPart,
    element,
  ]),
);
const modal = document.querySelector("#note-modal");
const modalTitle = document.querySelector("#modal-title");
const modalMessage = document.querySelector("#modal-message");
const modalEyebrow = document.querySelector("#modal-eyebrow");
const toast = document.querySelector(".toast");
const modalCard = document.querySelector(".modal-card");
const modalMemoryPhoto = document.querySelector(".modal-memory-photo");
const modalMemoryImage = document.querySelector(".modal-memory-image");
const modalMemoryCaption = document.querySelector(".modal-memory-caption");
const storyNavigation = document.querySelector(".story-modal-navigation");
const storyModalCount = document.querySelector(".story-modal-count");
const storyModalProgress = document.querySelector(".story-modal-progress-fill");
const storyNextButton = document.querySelector(".next-chapter-button");
const modalDoneButton = document.querySelector(".modal-done");
const storyProgressFill = document.querySelector(".story-progress-fill");
const storyProgressCount = document.querySelector(".story-progress-count");
const readingProgressFill = document.querySelector(".reading-progress-fill");
const secretCard = document.querySelector(".secret-card");
const secretRevealButton = document.querySelector(".secret-reveal-button");
const secretButtonLabel = document.querySelector(".secret-button-label");
const secretConfession = document.querySelector("#secret-confession");

const notes = {
  letter: {
    eyebrow: "A little note from Mukund",
    title: "To my Teju Paapa",
    message:
      "Teju Paapa,\n\nI still remember waiting upstairs when you first came to my home. I was so excited and nervous that I went downstairs for water, just hoping for one little glance. Then came your Instagram request, your first message, our all-night conversations, your welcome hug at Lalith's wedding, and our two beautiful December days.\n\nI know I hurt you during some of our on-and-off times, and I'm truly sorry. Your patience and the strength you gave me mean so much. I'll never take your heart or your forgiveness for granted.\n\nHolding your hand in my palm makes everything feel calm. You cared for me like an amma, and I want to care for you with that same tenderness. I love you forever and ever, till we die. I dream of marrying you and spending my life by your side.\n\nYours, always,\nMukund ♡",
  },
  memories: [
    {
      title: "The first-meet selfie",
      message: "One of the first little frames from our two days together. I wish I could step back into this moment with you. ♡",
      photo: { src: "assets/memories/1000326678.jpg", alt: "Teju Paapa and Mukund smiling together in a selfie", caption: "Our first two days, in one frame ♡" },
    },
    {
      title: "A little closer",
      message: "After all the waiting, getting to be right beside you felt like the easiest thing in the world. ♡",
      photo: { src: "assets/memories/1000327680.jpg", alt: "A close, happy selfie of Teju Paapa and Mukund together", caption: "A little closer ♡" },
    },
    {
      title: "Just us, up close",
      message: "A tiny keepsake from the days I finally got to see you, smile with you, and be close to you. ✿",
      photo: { src: "assets/memories/1000327681.jpg", alt: "A playful close-up selfie of Teju Paapa and Mukund", caption: "A tiny keepsake ✿" },
    },
    {
      title: "A moment in our own little world",
      message: "Even with the whole day moving around us, I remember how lovely it felt to have a little world with just us in it. ♡",
      photo: { src: "assets/memories/1000327682.jpg", alt: "Teju Paapa and Mukund sharing a close, affectionate moment", caption: "Just our little moment ♡" },
    },
    {
      title: "Our first-day picture",
      message: "A picture from the first two days I keep wishing I could relive from the beginning. ✨",
      photo: { src: "assets/memories/1000327683.jpg", alt: "Teju Paapa and Mukund standing together during their first two days", caption: "Side by side ✨" },
    },
    {
      title: "My favorite smile",
      message: "I looked for you in every room then; now I get to keep this smile close in a picture. ♡",
      photo: { src: "assets/memories/1000327684.jpg", alt: "A tender close-up of Teju Paapa and Mukund together", caption: "My favorite smile ♡" },
    },
    {
      title: "A little bit of magic",
      message: "Auto rides, car rides, your laughter, your hand in mine. Every little part of those days became a favorite. ♡",
      photo: { src: "assets/memories/1000327685.jpg", alt: "A cozy, playful car selfie of Teju Paapa and Mukund", caption: "One more little moment ♡" },
    },
  ],
};

const chapters = [
  {
    kicker: "Our tiny prologue",
    title: "Before we could say hello",
    message: "The day I was born, you were still safe and cozy in your mama's tummy. Your mama held newborn me in her arms. You hadn't arrived yet, but somehow our stories were already close. Maybe this was our first little connection. ♡",
  },
  {
    kicker: "The first glimpse",
    title: "The water I didn't need",
    message: "The first time you came to my home, you were sitting on the ground floor while I waited upstairs, so eager to see you that my heart was full and my hands were shaking. I didn't know what to do, so I went downstairs to drink water, hoping for just a glimpse. Then I saw you from the side. You were the most beautiful girl I had ever seen. It was one of the best days of my life. After that, we didn't see each other again for a while—but I never forgot that glance.",
  },
  {
    kicker: "The little notification",
    title: "Your Instagram request",
    message: "Soon after, your Instagram request appeared and I remember thinking, “Whaaat?”—and feeling so happy all at once. I accepted, followed you back, and started liking your stories, secretly hoping you'd notice me. After what felt like ages, you messaged me. I was the happiest person ever. Then we texted through the day and stayed up talking all night.",
  },
  {
    kicker: "Finding our way back",
    title: "Three years of almosts",
    message: "We had our quiet spells and our on-and-off seasons, and then somehow we'd find our way back to talking again. I know there were times I hurt you, and I'm truly sorry. You kept choosing to come back to the conversation, and I treasure that—but I never want to take your patience for granted or make you carry the hard parts alone. Over those three years, our bond grew closer and stronger. Thank you for still letting us find each other.",
  },
  {
    kicker: "Lalith's wedding",
    title: "The welcome hug",
    message: "At Lalith's wedding, we saw each other properly for the first time and finally spoke. That welcome hug is still one of my favorite memories. You stayed close behind me through the function, and I couldn't stop looking at you—even with so many people around. You had put so much care into your outfit, and to me you were the prettiest girl there. My eyes kept finding you.",
  },
  {
    kicker: "The words between us",
    title: "Love, before we named it",
    message: "After the wedding, we kept talking and began opening up to each other in those deep conversations. We were falling in love before either of us quite realized it. I was afraid of responsibility and the future, but you made me feel safe and comfortable. You gave me the strength to face what scared me. You made a future feel possible.",
  },
  {
    kicker: "24 December 2026",
    title: "The green dress at the gate",
    message: "You came to pick me up and waited by the apartment gate. I was searching for you—then I saw you on my right, in that green dress. Even at dawn you were bright as a star. My mind went completely blank; I had never seen anyone so beautiful. We spent such a lovely day together. You fed me with your hands and cared for me like my amma. Then at the Forum parking, with you in my arms, I felt so calm and so lucky. I love holding your hand in my palm; everything in me settles. That day is one of the best memories of my life.",
  },
  {
    kicker: "25 December 2026",
    title: "The outfit you picked",
    message: "The next day I had nothing to wear, so we went to Zudio. You chose an outfit for me and gifted it, and I remember thinking, “Wow, this is so good”—and feeling so surprised and cared for. Then came the auto rides, the car rides, and all that time together. The whole day felt like a little adventure with my favorite person.",
  },
  {
    kicker: "Every tomorrow",
    title: "My Kandhamma, forever",
    message: "After those two days, we started missing each other so much—and our love only grew stronger. Teju Paapa, I want you beside me for all of my life. I love you forever and ever, till we die. I dream of the day we get married, and I want to take care of you with all the tenderness you deserve, my Kandhamma. Whatever life brings, I want to keep choosing you.",
  },
];

const openedChapters = new Set();
let toastTimeout;
let countdownTimer;
let audioContext;
let musicInterval;
let activeChapter = null;
let lastModalTrigger = null;
let musicHasBeenStarted = false;
let readingProgressFrame = false;
let scrollRevealsInitialized = false;
const isLocalFile = window.location.protocol === "file:";
const heartColors = ["#e87991", "#d879a6", "#a68aca", "#f0b76b"];

backgroundMusic.volume = 0.45;

if (isLocalFile) {
  songNote.textContent = "Use VS Code's Go Live to hear our song ♡";
}

function syncSoundToggle() {
  const isPlaying = !backgroundMusic.paused && !backgroundMusic.ended && backgroundMusic.readyState >= 2;
  let label = "A little music?";
  if (isLocalFile) {
    label = "Go Live for music";
  } else if (isPlaying) {
    label = "Music on · tap to pause";
  } else if (!backgroundMusic.paused) {
    label = "Starting our song…";
  } else if (musicHasBeenStarted) {
    label = "Music paused · tap to play";
  }
  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundToggle.setAttribute("aria-label", label);
  soundToggle.classList.toggle("is-playing", isPlaying);
  soundToggle.querySelector(".sound-label").textContent = label;
}

function updateReadingProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
  readingProgressFill.style.transform = `scaleX(${progress})`;
  readingProgressFrame = false;
}

function requestReadingProgressUpdate() {
  if (readingProgressFrame) return;
  readingProgressFrame = true;
  window.requestAnimationFrame(updateReadingProgress);
}

function initScrollReveals() {
  if (
    scrollRevealsInitialized ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  scrollRevealsInitialized = true;
  const revealTargets = document.querySelectorAll(
    ".origin-art-card, .origin-copy, .story-heading, .story-progress, .story-chapter, " +
    ".note-section .section-heading, .letter-card, .memories-section .section-heading, " +
    ".memory-card, .secret-card, .wish-card",
  );
  document.querySelectorAll(".story-chapter").forEach((element, index) => {
    element.dataset.revealDelay = String(Math.min(index * 65, 390));
  });
  document.querySelectorAll(".memory-card").forEach((element, index) => {
    element.dataset.revealDelay = String(Math.min(index * 55, 330));
  });
  document.documentElement.classList.add("motion-ready");

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      currentObserver.unobserve(entry.target);
      const delay = Number(entry.target.dataset.revealDelay) || 0;
      window.setTimeout(() => entry.target.classList.add("is-visible"), delay);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
}

window.addEventListener("scroll", requestReadingProgressUpdate, { passive: true });
window.addEventListener("resize", requestReadingProgressUpdate);

function playBackgroundMusic() {
  if (isLocalFile) {
    syncSoundToggle();
    showToast("Open this page with VS Code's Go Live to play our song ♡");
    return;
  }

  musicHasBeenStarted = true;
  const playback = backgroundMusic.play();
  if (playback && typeof playback.then === "function") {
    playback.then(syncSoundToggle).catch((error) => {
      if (error.name === "AbortError" && backgroundMusic.paused) {
        syncSoundToggle();
        return;
      }
      console.error("Background music could not start.", error);
      syncSoundToggle();
      showToast("Tap the music button to start our song ♡");
    });
  }
}

backgroundMusic.addEventListener("play", syncSoundToggle);
backgroundMusic.addEventListener("pause", syncSoundToggle);
backgroundMusic.addEventListener("ended", syncSoundToggle);
backgroundMusic.addEventListener("error", () => {
  console.error("The background song could not be loaded.", backgroundMusic.error);
  showToast("Our song couldn't load. Check the file in assets/song.");
});

function openModal({ eyebrow, title, message, photo = null }) {
  lastModalTrigger = document.activeElement;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalMemoryPhoto.hidden = !photo;
  modalCard.classList.toggle("has-memory-photo", Boolean(photo));
  if (photo) {
    modalMemoryImage.src = photo.src;
    modalMemoryImage.alt = photo.alt;
    modalMemoryCaption.textContent = photo.caption;
  } else {
    modalMemoryImage.removeAttribute("src");
    modalMemoryImage.alt = "";
    modalMemoryCaption.textContent = "";
  }
  storyNavigation.hidden = activeChapter === null;
  modalDoneButton.hidden = activeChapter !== null;
  modalCard.classList.toggle("is-story", activeChapter !== null);
  if (activeChapter !== null) updateStoryModal();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  activeChapter = null;
  storyNavigation.hidden = true;
  modalDoneButton.hidden = false;
  modalCard.classList.remove("is-story");
  modalCard.classList.remove("is-turning");
  modalCard.classList.remove("has-memory-photo");
  modalMemoryPhoto.hidden = true;
  modalMemoryImage.removeAttribute("src");
  if (lastModalTrigger && lastModalTrigger.isConnected) lastModalTrigger.focus();
}

function updateStoryModal() {
  const chapterNumber = activeChapter + 1;
  storyModalCount.textContent = `Chapter ${chapterNumber} of ${chapters.length}`;
  storyModalProgress.style.width = `${(openedChapters.size / chapters.length) * 100}%`;
  storyNextButton.innerHTML = chapterNumber === chapters.length
    ? 'Finish our story <span aria-hidden="true">♡</span>'
    : 'Turn the page <span aria-hidden="true">→</span>';
}

function openChapter(index) {
  activeChapter = index;
  openedChapters.add(index);
  document.querySelectorAll(".story-chapter").forEach((chapterButton) => {
    const isCurrent = Number(chapterButton.dataset.chapter) === index;
    chapterButton.classList.toggle("is-opened", openedChapters.has(Number(chapterButton.dataset.chapter)));
    chapterButton.setAttribute("aria-expanded", String(isCurrent));
  });
  storyProgressCount.textContent = `${openedChapters.size} of ${chapters.length} pages opened`;
  storyProgressFill.style.width = `${(openedChapters.size / chapters.length) * 100}%`;
  const chapter = chapters[index];
  openModal({
    eyebrow: `${chapter.kicker} · Chapter 0${index + 1}`,
    title: chapter.title,
    message: chapter.message,
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function popHeart(x, y, { drift = (Math.random() - 0.5) * 28, delay = 0, color } = {}) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.setProperty("--heart-drift", `${drift}px`);
  heart.style.animationDelay = `${delay}ms`;
  heart.style.color = color || heartColors[Math.floor(Math.random() * heartColors.length)];
  document.body.append(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}

function popHeartBurst(x, y) {
  [-30, -10, 12, 30].forEach((drift, index) => {
    popHeart(x + drift * 0.2, y + (index % 2) * 5, {
      drift,
      delay: index * 35,
      color: heartColors[index],
    });
  });
}

function celebrate() {
  const colors = ["#f08ca0", "#f3c76e", "#c5a5df", "#fff4ed", "#93c8b7"];
  for (let index = 0; index < 70; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    piece.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    document.body.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
  showToast("A little sparkle for my favorite person ✨");
}

function updateNewYearCountdown() {
  const now = new Date();
  const year = now.getFullYear();

  if (now.getMonth() === 0) {
    countdownClock.hidden = true;
    midnightCard.classList.add("is-new-year");
    countdownCaption.textContent = `${year} is here, my Teju Paapa. Our first New Year together ♡`;
    window.clearInterval(countdownTimer);
    return;
  }

  const target = new Date(year + 1, 0, 1);
  const millisecondsLeft = target.getTime() - now.getTime();
  if (millisecondsLeft <= 0) {
    countdownClock.hidden = true;
    midnightCard.classList.add("is-new-year");
    countdownCaption.textContent = `${target.getFullYear()} is here, my Teju Paapa. Our first New Year together ♡`;
    window.clearInterval(countdownTimer);
    return;
  }

  const totalSeconds = Math.floor(millisecondsLeft / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const timeParts = { days, hours, minutes, seconds };

  Object.entries(timeParts).forEach(([part, value]) => {
    const element = countdownValues.get(part);
    const displayValue = String(value).padStart(2, "0");
    if (element.textContent === displayValue) return;
    element.textContent = displayValue;
    element.classList.remove("is-ticking");
    void element.offsetWidth;
    element.classList.add("is-ticking");
  });

  countdownClock.setAttribute(
    "aria-label",
    `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds until New Year ${target.getFullYear()}`,
  );
  countdownCaption.textContent = `Counting down to our first midnight of ${target.getFullYear()} ♡`;
}

function launchFireworks() {
  const colors = ["#e87991", "#f0b76b", "#a68aca", "#93c8b7", "#fff4ed"];
  const bursts = [
    [0.18, 0.28],
    [0.5, 0.2],
    [0.82, 0.3],
  ];

  bursts.forEach(([horizontal, vertical], burstIndex) => {
    const burst = document.createElement("span");
    burst.className = "firework-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = `${window.innerWidth * horizontal}px`;
    burst.style.top = `${window.innerHeight * vertical}px`;

    for (let index = 0; index < 14; index += 1) {
      const spark = document.createElement("span");
      spark.className = "firework-spark";
      spark.style.setProperty("--spark-angle", `${(360 / 14) * index}deg`);
      spark.style.setProperty("--spark-distance", `-${56 + Math.random() * 48}px`);
      spark.style.setProperty("--spark-color", colors[(index + burstIndex) % colors.length]);
      burst.append(spark);
    }

    document.body.append(burst);
    window.setTimeout(() => burst.remove(), 1100);
  });
}

updateNewYearCountdown();
if (new Date().getMonth() !== 0) {
  countdownTimer = window.setInterval(updateNewYearCountdown, 1000);
}

midnightWishButton.addEventListener("click", () => {
  launchFireworks();
  showToast("A little wish for our first year together, sent with love ✨");
});

document.querySelector(".open-surprise").addEventListener("click", () => {
  window.clearInterval(countdownTimer);
  playBackgroundMusic();
  intro.classList.add("is-leaving");
  const exitDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420;
  window.setTimeout(() => {
    intro.hidden = true;
    experience.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.requestAnimationFrame(() => {
      initScrollReveals();
      requestReadingProgressUpdate();
    });
    document.querySelector("#home h1").setAttribute("tabindex", "-1");
    document.querySelector("#home h1").focus({ preventScroll: true });
  }, exitDelay);
});

document.querySelector(".start-story-button").addEventListener("click", () => {
  document.querySelector("#our-beginning").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => document.querySelector(".origin-reveal-button").focus({ preventScroll: true }), 450);
});

document.querySelector(".origin-reveal-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const reveal = document.querySelector("#origin-reveal");
  const prompt = document.querySelector(".origin-prompt");
  const artCard = document.querySelector("#origin-art-card");
  const status = document.querySelector(".origin-status");

  if (reveal.hidden) {
    reveal.hidden = false;
    window.requestAnimationFrame(() => reveal.classList.add("is-visible"));
    prompt.hidden = true;
    button.setAttribute("aria-expanded", "true");
    button.innerHTML = 'Our story began before hello <span aria-hidden="true">♡</span>';
    artCard.classList.add("is-connected");
    status.textContent = "Two little beginnings. One story, already connected. ♡";
  } else {
    status.textContent = "A little love sent back to the very beginning. ♡";
  }

  const bounds = artCard.getBoundingClientRect();
  for (let index = 0; index < 7; index += 1) {
    window.setTimeout(() => {
      popHeart(
        bounds.left + bounds.width * (0.36 + index * 0.045),
        bounds.top + bounds.height * (0.57 + index * 0.025),
      );
    }, index * 65);
  }
});

document.querySelector(".origin-continue-button").addEventListener("click", () => {
  document.querySelector("#our-story").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => document.querySelector('[data-chapter="0"]').focus({ preventScroll: true }), 450);
});

document.querySelectorAll(".story-chapter").forEach((chapterButton) => {
  chapterButton.addEventListener("click", () => openChapter(Number(chapterButton.dataset.chapter)));
});

storyNextButton.addEventListener("click", () => {
  if (activeChapter < chapters.length - 1) {
    openChapter(activeChapter + 1);
    modalCard.classList.remove("is-turning");
    window.requestAnimationFrame(() => modalCard.classList.add("is-turning"));
    return;
  }
  closeModal();
  document.querySelector(".wish-section").scrollIntoView({ behavior: "smooth" });
  celebrate();
});

document.querySelector(".letter-card").addEventListener("click", () => openModal(notes.letter));

document.querySelectorAll(".memory-card").forEach((card) => {
  const index = Number(card.dataset.memory);
  const image = card.querySelector("img");
  const photoFrame = card.querySelector(".photo-frame");
  image.addEventListener("load", () => photoFrame.classList.add("has-photo"));
  image.addEventListener("error", () => photoFrame.classList.remove("has-photo"));
  if (image.complete && image.naturalWidth > 0) photoFrame.classList.add("has-photo");
  card.addEventListener("click", () => openModal({
    eyebrow: `Our first meet · Photo 0${index + 1}`,
    ...notes.memories[index],
  }));
});

document.querySelectorAll("[data-close-modal], .modal-close, .modal-done").forEach((element) => {
  element.addEventListener("click", closeModal);
});

modalCard.addEventListener("animationend", (event) => {
  if (event.animationName === "chapter-turn") modalCard.classList.remove("is-turning");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

document.querySelector(".story-surprise-button").addEventListener("click", celebrate);

secretRevealButton.addEventListener("click", (event) => {
  const isOpening = secretConfession.hidden;
  secretConfession.hidden = !isOpening;
  secretRevealButton.setAttribute("aria-expanded", String(isOpening));
  secretButtonLabel.textContent = isOpening ? "Reseal my secret" : "Break the seal";
  secretCard.classList.toggle("is-unsealed", isOpening);

  if (isOpening) {
    const bounds = event.currentTarget.getBoundingClientRect();
    for (let index = 0; index < 7; index += 1) {
      window.setTimeout(() => {
        popHeart(
          bounds.left + bounds.width * (0.25 + index * 0.08),
          bounds.top + bounds.height * 0.5,
        );
      }, index * 65);
    }
    showToast("One shy secret, finally told ♡");
  } else {
    showToast("Tucked away again, just between us ♡");
  }
});

document.querySelector(".wish-button").addEventListener("click", (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  for (let index = 0; index < 8; index += 1) {
    window.setTimeout(() => {
      popHeart(
        bounds.left + Math.random() * bounds.width,
        bounds.top + Math.random() * bounds.height,
      );
    }, index * 75);
  }
  showToast("Wish made: a whole year of us, and many more ♡");
});

document.querySelector(".back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

soundToggle.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    playBackgroundMusic();
  } else {
    backgroundMusic.pause();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button, a")) {
    popHeartBurst(event.clientX, event.clientY);
  }
});
