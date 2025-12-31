// ================= BASIC SAFE FIREWORKS =================

// elements
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const btn = document.getElementById("magicBtn");
const popup = document.getElementById("popup");
const music = document.getElementById("bgMusic");
const closeBtn = document.getElementById("closePopup");

// resize canvas
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// particles
let particles = [];
let running = false;

// create burst
function createBurst(x, y) {
  for (let i = 0; i < 50; i++) {
    particles.push({
  x: x,
  y: y,
  angle: Math.random() * Math.PI * 2,
  speed: Math.random() * 4 + 2,
  alpha: 1,
  color: `hsl(${Math.random() * 360}, 100%, 70%)`
});

  }
}
// ❤️ HEART SHAPED FIREWORK
function heartBurst(x, y) {
  for (let t = 0; t < Math.PI * 2; t += 0.2) {

    // heart shape formula
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    particles.push({
  x: x,
  y: y,
  angle: Math.atan2(-hy, hx),
  speed: 0.6,
  alpha: 1,
  offsetX: hx,
  offsetY: hy,
  color: `hsl(${Math.random() * 360}, 100%, 70%)`
});

  }
}

// create random firework burst (MULTIPLE FIREWORKS)
function randomBurst() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.5;
  createBurst(x, y);
}

function animate() {
  if (!running) return;

  ctx.fillStyle = "rgba(18, 0, 22, 0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // launch new fireworks randomly
  if (Math.random() < 0.04) {
  if (Math.random() > 0.5) {
    heartBurst(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.4
    );
  } else {
    randomBurst();
  }
}


  particles.forEach((p, i) => {
    if (p.offsetX !== undefined) {
  p.x += p.offsetX * 0.02;
  p.y -= p.offsetY * 0.02;
} else {
  p.x += Math.cos(p.angle) * p.speed;
  p.y += Math.sin(p.angle) * p.speed;
}

p.alpha -= 0.02;


    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = "#dcb3ff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.alpha <= 0) particles.splice(i, 1);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}


// click
btn.addEventListener("click", () => {
  createBurst(
    Math.random() * canvas.width,
    Math.random() * canvas.height / 2
  );

  popup.style.display = "flex";

  if (!running) {
    running = true;
    animate();
  }

  if (music) {
    music.muted = false;
    music.play().catch(() => {});
  }
});
// close popup
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// click outside popup to close
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// ESC key closes popup
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    popup.style.display = "none";
  }
});
