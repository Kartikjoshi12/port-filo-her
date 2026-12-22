// Global Pet Popup (Gora & Gillu) — defined at top so it never fails
window.openPetPopup = function (pet) {
  const modal = document.getElementById("petModal");
  const avatar = document.getElementById("petAvatar");
  const title = document.getElementById("petModalTitle");
  const quoteEl = document.getElementById("petModalQuote");
  const feedMenu = document.getElementById("petFeedMenu");
  const feedStatus = document.getElementById("petFeedStatus");
  if (!modal) return;

  window._activePet = pet;
  window._petOpenedAt = Date.now();
  const quotes = {
    gora: [
      "Gora loves fresh carrots and afternoon naps in the sun.",
      "Gora says Ritika has the gentlest hands in the world.",
      "Fluffy white fur, brown ears, and a very happy wiggle.",
      "Gora’s favorite thing? Watching Studio Ghibli movies with Dino.",
      "Hop, hop, hop—just checking in to make sure you smiled today!",
      "Gora thinks you deserve an extra cup of warmth today."
    ],
    gillu: [
      "Gillu is tiny, speedy, and always looking for crunchy acorns.",
      "Gillu says hello to Ritu from the treetops!",
      "Fluffy tail, bright eyes, and endless curiosity.",
      "Gillu’s favorite snack is a sweet strawberry or sunflower seed.",
      "Scurrying by to remind you how kind and caring you are!",
      "Gillu & Gora are officially Ritika’s biggest fans."
    ]
  };
  const list = quotes[pet] || quotes.gora;
  if (avatar) avatar.textContent = pet === "gora" ? "🐇" : "🐿️";
  if (title) title.textContent = pet === "gora" ? "Hi, I am Gora, how are you?" : "Hi, I am Gillu, how are you?";
  if (quoteEl) quoteEl.textContent = list[Math.floor(Math.random() * list.length)];
  if (feedMenu) feedMenu.hidden = true;
  if (feedStatus) feedStatus.textContent = "";
  modal.hidden = false;
  modal.style.display = "flex";
};

// Editorial Scroll Choreography (GSAP + ScrollTrigger)
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Masked text reveal on hero
  gsap.from(".hero .mask-reveal > span", {
    yPercent: 110,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
  });

  // 2. Scroll-linked parallax on background illustration layers
  gsap.utils.toArray(".bg-layer").forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed || "0.15");
    gsap.to(layer, {
      yPercent: speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: layer.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  // 3. Clean fade-up reveals
  gsap.utils.toArray(".fade-up").forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    });
  });

  // 4. Magnetic button micro-interaction
  document.querySelectorAll(".btn-magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      gsap.to(btn, { x, y, duration: 0.25, ease: "power2.out" });
    });
    btn.addEventListener("pointerleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: "elastic.out(1, 0.5)" });
    });
  });
}

// Smooth Full-Screen Hopping Gora Rabbit & Scurrying Squirrel
const gora = document.getElementById("goraRabbit");
const squirrel = document.getElementById("squirrelBuddy");

if (typeof gsap !== "undefined") {
  const travel = () => Math.max(180, window.innerWidth - 90);

  if (gora) {
    // Smooth continuous hop across screen (left <-> right)
    gsap.to(gora, {
      x: () => travel(),
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      onRepeat: () => {
        const flipped = gora.dataset.dir === "left";
        gora.dataset.dir = flipped ? "right" : "left";
        gsap.set(gora.querySelector("svg"), { scaleX: flipped ? 1 : -1 });
      },
    });
    gsap.to(gora, {
      y: -14,
      duration: 0.42,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const greetGora = () => {
      gora.classList.add("is-active");
      gsap.fromTo(gora, { scale: 1 }, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" });
      setTimeout(() => gora.classList.remove("is-active"), 1800);
    };
    gora.addEventListener("pointerenter", greetGora);
    gora.addEventListener("click", greetGora);
  }

  if (squirrel) {
    // Smooth scurry from right -> left and back
    gsap.to(squirrel, {
      x: () => -travel(),
      duration: 7.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      onRepeat: () => {
        const flipped = squirrel.dataset.dir === "right";
        squirrel.dataset.dir = flipped ? "left" : "right";
        gsap.set(squirrel.querySelector("svg"), { scaleX: flipped ? 1 : -1 });
      },
    });
    gsap.to(squirrel, {
      y: -10,
      duration: 0.34,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const greetSquirrel = () => {
      squirrel.classList.add("is-active");
      gsap.fromTo(squirrel, { scale: 1 }, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" });
      setTimeout(() => squirrel.classList.remove("is-active"), 1800);
    };
    squirrel.addEventListener("pointerenter", greetSquirrel);
    squirrel.addEventListener("click", greetSquirrel);
  }

  // Feed Gora & Gillu with smooth nibbling animation
  const goraTag = document.getElementById("goraTag");
  const gilluTag = document.getElementById("gilluTag");

  document.querySelectorAll(".treat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const treat = btn.dataset.treat || "🥕";
      const msg = btn.dataset.msg || "Yum!";

      if (gora && goraTag) {
        goraTag.textContent = `Hi! My name is Gora. ${treat} ${msg}`;
        gora.classList.add("is-active");
        gsap.fromTo(
          gora.querySelector("svg"),
          { scaleY: 1, rotate: 0 },
          { scaleY: 0.88, rotate: -6, duration: 0.16, yoyo: true, repeat: 5, ease: "sine.inOut" }
        );
        setTimeout(() => {
          gora.classList.remove("is-active");
          goraTag.textContent = "Hi! My name is Gora.";
        }, 2400);
      }

      if (squirrel && gilluTag) {
        gilluTag.textContent = `Hi! My name is Gillu. ${treat} ${msg}`;
        squirrel.classList.add("is-active");
        gsap.fromTo(
          squirrel.querySelector("svg"),
          { scaleY: 1, rotate: 0 },
          { scaleY: 0.88, rotate: 6, duration: 0.15, yoyo: true, repeat: 5, ease: "sine.inOut" }
        );
        setTimeout(() => {
          squirrel.classList.remove("is-active");
          gilluTag.textContent = "Hi! My name is Gillu.";
        }, 2400);
      }
    });
  });
}

// Gora & Gillu Interactive Popup (Tap / Double-tap)
const petModal = document.getElementById("petModal");
const petModalClose = document.getElementById("petModalClose");
const petAvatar = document.getElementById("petAvatar");
const petModalTitle = document.getElementById("petModalTitle");
const petModalQuote = document.getElementById("petModalQuote");
const openFeedBtn = document.getElementById("openFeedBtn");
const petFeedMenu = document.getElementById("petFeedMenu");
const petFeedStatus = document.getElementById("petFeedStatus");

const petQuotes = {
  gora: [
    "Gora loves fresh carrots and afternoon naps in the sun.",
    "Gora says Ritika has the gentlest hands in the world.",
    "Fluffy white fur, brown ears, and a very happy wiggle.",
    "Gora’s favorite thing? Watching Studio Ghibli movies with Dino.",
    "Hop, hop, hop—just checking in to make sure you smiled today!",
    "Gora thinks you deserve an extra cup of warmth today."
  ],
  gillu: [
    "Gillu is tiny, speedy, and always looking for crunchy acorns.",
    "Gillu says hello to Ritu from the treetops!",
    "Fluffy tail, bright eyes, and endless curiosity.",
    "Gillu’s favorite snack is a sweet strawberry or sunflower seed.",
    "Scurrying by to remind you how kind and caring you are!",
    "Gillu & Gora are officially Ritika’s biggest fans."
  ]
};

let activePet = "gora";

window.openPetPopup = function openPetPopup(pet) {
  if (!petModal) return;
  activePet = pet;
  const list = petQuotes[pet];
  const quote = list[Math.floor(Math.random() * list.length)];
  petAvatar.textContent = pet === "gora" ? "🐇" : "🐿️";
  petModalTitle.textContent = pet === "gora" ? "Hi, I am Gora, how are you?" : "Hi, I am Gillu, how are you?";
  petModalQuote.textContent = quote;
  petFeedMenu.hidden = true;
  petFeedStatus.textContent = "";
  petModal.hidden = false;
  petModal.style.display = "flex";
};

function closePetPopup() {
  if (!petModal) return;
  petModal.hidden = true;
  petModal.style.display = "none";
}

if (gora) {
  gora.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openPetPopup("gora");
  });
}
if (squirrel) {
  squirrel.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openPetPopup("gillu");
  });
}
if (petModalClose) {
  petModalClose.addEventListener("click", closePetPopup);
}
if (petModal) {
  petModal.addEventListener("click", (e) => {
    if (Date.now() - (window._petOpenedAt || 0) < 350) return;
    if (e.target === petModal) closePetPopup();
  });
}
if (openFeedBtn && petFeedMenu) {
  openFeedBtn.addEventListener("click", () => {
    petFeedMenu.hidden = !petFeedMenu.hidden;
  });
}
document.querySelectorAll(".feed-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const food = chip.dataset.food || "🥕 Carrot";
    const emoji = food.split(" ")[0];
    const name = window._activePet === "gora" ? "Gora" : "Gillu";
    const statusEl = document.getElementById("petFeedStatus");
    const avatarEl = document.getElementById("petAvatar");
    if (statusEl) statusEl.textContent = `${name} is happily eating ${food}! 💛`;

    if (typeof gsap !== "undefined" && avatarEl) {
      // Spawn floating treat that flies into the pet's mouth
      const treatEl = document.createElement("span");
      treatEl.textContent = emoji;
      treatEl.style.cssText = "position:absolute;left:50%;top:55%;font-size:1.8rem;pointer-events:none;transform:translate(-50%,0);z-index:5;";
      avatarEl.parentElement.appendChild(treatEl);

      gsap.to(treatEl, {
        y: -46,
        scale: 0.4,
        opacity: 0,
        duration: 0.55,
        ease: "power2.in",
        onComplete: () => treatEl.remove(),
      });

      // Expressive munching / chewing animation
      gsap.fromTo(
        avatarEl,
        { scaleX: 1, scaleY: 1, y: 0, rotate: 0 },
        {
          scaleX: 1.14,
          scaleY: 0.82,
          y: 4,
          rotate: window._activePet === "gora" ? -10 : 10,
          duration: 0.13,
          yoyo: true,
          repeat: 7,
          ease: "sine.inOut",
        }
      );
    }
  });
});
const cursor = document.getElementById("customCursor");
if (cursor && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });
}

// Kigo-inspired Drifting Sakura Petals Canvas
const canvas = document.getElementById("sakuraCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 3 + Math.random() * 4,
    vx: -0.4 + Math.random() * 0.8,
    vy: 0.5 + Math.random() * 0.9,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.03,
  }));

  function drawPetals() {
    ctx.clearRect(0, 0, w, h);
    petals.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
      if (p.x > w + 10) p.x = -10;
      if (p.x < -10) p.x = w + 10;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "rgba(219, 91, 127, 0.35)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(drawPetals);
  }
  drawPetals();
}

// Memory Modal
const modal = document.getElementById("memoryModal");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".moment-line").forEach((line) => {
  line.addEventListener("click", () => {
    modalTitle.textContent = line.dataset.title || "Memory";
    modalCaption.textContent = line.dataset.caption || "";
    modal.hidden = false;
  });
});

if (modalClose) {
  modalClose.addEventListener("click", () => {
    modal.hidden = true;
  });
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    modal.hidden = true;
  }
});

// Quiet Note Surprise
const compliments = [
  "You’re my favorite Dino, Ritu—never forget how special you are.",
  "Even Gora knows you have the kindest heart in the world.",
  "You’re shy, gentle, and literally straight out of a Studio Ghibli movie.",
  "You always put everyone else first—this little corner is just for you.",
  "The world is softer and brighter with you in it, Ritika."
];

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseToast = document.getElementById("surpriseToast");
const surpriseText = document.getElementById("surpriseText");

if (surpriseBtn && surpriseToast && surpriseText) {
  surpriseBtn.addEventListener("click", () => {
    surpriseText.textContent = compliments[Math.floor(Math.random() * compliments.length)];
    surpriseToast.hidden = false;
    if (typeof gsap !== "undefined") {
      gsap.fromTo(surpriseToast, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
    }
  });
}

// Secret Note Unlock ('dino' or 'ritu' or 'gora')
const secretInput = document.getElementById("secretInput");
const secretRevealed = document.getElementById("secretRevealed");
if (secretInput && secretRevealed) {
  secretInput.addEventListener("input", (e) => {
    const val = e.target.value.trim().toLowerCase();
    if (val === "dino" || val === "ritu" || val === "gora") {
      secretRevealed.hidden = false;
      secretInput.style.borderColor = "#D62828";
    }
  });
}
const vinylToggle = document.getElementById("vinylToggle");
let audioCtx = null;
let oscNodes = [];
let isPlaying = false;

if (vinylToggle) {
  vinylToggle.addEventListener("click", () => {
    if (!isPlaying) {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const freqs = [261.63, 329.63, 392.0, 493.88];
      oscNodes = freqs.map((f) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        gain.gain.value = 0.025;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        return { osc, gain };
      });
      isPlaying = true;
      vinylToggle.classList.add("is-playing");
    } else {
      oscNodes.forEach(({ osc }) => osc.stop());
      oscNodes = [];
      isPlaying = false;
      vinylToggle.classList.remove("is-playing");
    }
  });
}

// Neon-backed Guestbook
const noteForm = document.getElementById("noteForm");
const notesWall = document.getElementById("notesWall");

async function loadNotes() {
  if (!notesWall) return;
  try {
    const res = await fetch("/api/notes");
    if (!res.ok) return;
    const data = await res.json();
    notesWall.innerHTML = "";
    (data.notes || []).forEach((item) => {
      const div = document.createElement("div");
      div.className = "wall-note";
      const authorEl = document.createElement("div");
      authorEl.className = "wall-note-author";
      authorEl.textContent = item.author;
      const msgEl = document.createElement("p");
      msgEl.textContent = item.message;
      div.appendChild(authorEl);
      div.appendChild(msgEl);
      notesWall.appendChild(div);
    });
  } catch {
    // Offline or local static preview
  }
}

if (noteForm) {
  noteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const authorInput = document.getElementById("noteAuthor");
    const messageInput = document.getElementById("noteMessage");
    const author = authorInput.value.trim();
    const message = messageInput.value.trim();
    if (!author || !message) return;

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, message }),
      });
      if (res.ok) {
        authorInput.value = "";
        messageInput.value = "";
        await loadNotes();
      }
    } catch {
      // Ignore if API unavailable
    }
  });
  loadNotes();
}
