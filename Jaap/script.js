const malaEl = document.getElementById('mala');
const counterEl = document.getElementById('counter');
const tapBtn = document.getElementById('tapBtn');
const resetBtn = document.getElementById('reset');

const TOTAL = 21;
let current = 1;             // display starts at 1 of 21
let beads = [];

/* Build a tidy U-shaped arc of 21 beads */
function buildMala() {
  const W = malaEl.clientWidth || 520;
  const H = malaEl.clientHeight || 360;

  const cx = W * 0.5;
  const cy = H * 0.62;       // a little lower for a nice “U”
  const r  = Math.min(W, H) * 0.42;

  // angles from ~200° to ~-20° (a wide U arc)
  const start = (200 * Math.PI) / 180;
  const end   = (-20 * Math.PI) / 180;

  for (let i = 0; i < TOTAL; i++) {
    const t = i / (TOTAL - 1);
    const ang = start + (end - start) * t;
    const x = cx + r * Math.cos(ang);
    const y = cy + r * Math.sin(ang);

    const bead = document.createElement('div');
    bead.className = 'bead';
    bead.style.left = `${x - 19}px`;
    bead.style.top  = `${y - 19}px`;

    malaEl.appendChild(bead);
    beads.push(bead);
  }

  // highlight first bead initially
  beads[0].classList.add('active');
}

/* Update the pill text */
function updateCounter() {
  counterEl.textContent = `${current} of ${TOTAL}`;
}

/* Handle tap to count (stop at 21) */
function handleTap() {
  if (current >= TOTAL) return;

  // Remove previous active
  beads[current - 1].classList.remove('active');

  // Increment and set new active
  current += 1;
  beads[current - 1].classList.add('active');

  updateCounter();
}

/* Reset */
function handleReset() {
  beads.forEach(b => b.classList.remove('active'));
  current = 1;
  beads[0].classList.add('active');
  updateCounter();
}

/* Init */
buildMala();
updateCounter();

/* Events */
tapBtn.addEventListener('click', handleTap);
resetBtn.addEventListener('click', handleReset);

/* (Optional) Sound button placeholder */
document.getElementById('sound').addEventListener('click', () => {
  // hook your chant audio here if you want
  // new Audio('om-hanumate.mp3').play();
  alert('Sound placeholder — plug in your chant audio here.');
});
