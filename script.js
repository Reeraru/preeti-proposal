const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === current));
  dots.forEach((d, i) => d.classList.toggle("active", i === current));
  if (current === 5) launchFireworks();
}

document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", () => showSlide(current + 1));
});

document.querySelector(".restart").addEventListener("click", () => showSlide(0));

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === " ") showSlide(current + 1);
  if (e.key === "ArrowLeft") showSlide(current - 1);
});

// Reasons / balloons
const reasonCard = document.getElementById("reasonCard");
document.querySelectorAll(".balloon").forEach(balloon => {
  balloon.addEventListener("click", () => {
    reasonCard.textContent = balloon.dataset.message;
    balloon.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
      { duration: 500 }
    );
  });
});

// Gifts
const giftMessage = document.getElementById("giftMessage");
document.querySelectorAll(".gift").forEach(gift => {
  gift.addEventListener("click", () => {
    giftMessage.textContent = gift.dataset.gift;
    gift.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-18px) rotate(3deg)" }, { transform: "translateY(0)" }],
      { duration: 550 }
    );
  });
});

// Letter typing
const letterText = `To my Mommy, my dearest, my kuchu puchu, my jaanu ❤️🫣

My Mommy, Preeti,

I don't know if words will ever be enough to explain just how special you are to me, but today I want to try. 🥹❤️

Somehow, you became more than just a person I love. You became the one whose presence makes my heart feel lighter, whose smile makes my day better, and whose little ways have become some of my favourite things in the world.

My kuchu puchu, whenever I think about you, I can't help but smile. 🫣 You have this beautiful way of making even the simplest moments feel precious. And honestly, I don't just want beautiful moments with you—I want to keep making them, one by one, together.

I want to be there for your happy days and your difficult ones. I want to listen to your silly stories, laugh at the stupidest things with you, cheer for your dreams, and remind you how precious you are whenever you forget.

I don't promise that everything will always be perfect. But I can promise that whatever comes, I'll always try to treat your heart with kindness, honesty, care, and respect. ❤️

So, my Mommy… 🫣👉👈

I have one little question that has been sitting in my heart for a while.

Preeti, will you be mine, and let me be yours? ❤️

Will you choose me to make more memories with, to laugh with, to annoy a little bit 😭😂, to care for, and to love in all the sweetest ways?

Preeti, my dearest, my kuchu puchu, my jaanu…

I choose you. ❤️

And today, I'm hoping with all my heart that you choose me too. 🥹🫣❤️`;

const letterPanel = document.getElementById("letterPanel");
const typedLetter = document.getElementById("typedLetter");
const envelope = document.getElementById("letterEnvelope");
const closeLetter = document.getElementById("closeLetter");
let typingTimer;

function typeLetter() {
  clearInterval(typingTimer);
  typedLetter.innerHTML = "";
  let i = 0;

  // Paragraph breaks are revealed naturally while typing.
  typingTimer = setInterval(() => {
    typedLetter.textContent = letterText.slice(0, i++);
    if (i > letterText.length) clearInterval(typingTimer);
  }, 18);
}

envelope.addEventListener("click", () => {
  letterPanel.classList.add("open");
  letterPanel.setAttribute("aria-hidden", "false");
  typeLetter();
});

closeLetter.addEventListener("click", () => {
  letterPanel.classList.remove("open");
  letterPanel.setAttribute("aria-hidden", "true");
});

// Proposal response
const answer = document.getElementById("answer");
document.getElementById("yesBtn").addEventListener("click", () => {
  answer.textContent = "Then this little garden has one very happy ending. ♥";
  launchFireworks(true);
  createCelebrationHearts();
});

document.getElementById("noBtn").addEventListener("click", () => {
  answer.textContent = "That's completely okay. Your choice matters most. 💚";
});

// Music: browsers generally require a user gesture before sound can play.
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
let musicOn = false;

function startMusic() {
  if (!music.querySelector("source") || !music.querySelector("source").getAttribute("src")) return;
  music.play().then(() => {
    musicOn = true;
    musicBtn.textContent = "♫";
  }).catch(() => {});
}
document.addEventListener("click", () => {
  if (!musicOn) startMusic();
}, { once: true });

musicBtn.addEventListener("click", e => {
  e.stopPropagation();
  if (musicOn) {
    music.pause();
    musicOn = false;
    musicBtn.textContent = "♪";
  } else {
    music.play().then(() => {
      musicOn = true;
      musicBtn.textContent = "♫";
    }).catch(() => {});
  }
});

// Canvas fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let fireworksRunning = false;

function resizeCanvas() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchFireworks(big=false) {
  fireworksRunning = true;
  const count = big ? 10 : 4;
  for (let i=0;i<count;i++) {
    setTimeout(() => explode(
      Math.random()*innerWidth,
      innerHeight*.15 + Math.random()*innerHeight*.45
    ), i*260);
  }
  setTimeout(() => fireworksRunning=false, big ? 5000 : 2500);
}

function explode(x,y) {
  for(let i=0;i<55;i++){
    const a = Math.random()*Math.PI*2;
    const speed = 1.5 + Math.random()*4.5;
    particles.push({
      x,y,
      vx:Math.cos(a)*speed,
      vy:Math.sin(a)*speed,
      life:1,
      size:1+Math.random()*2.5
    });
  }
}

function animateFireworks(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  particles = particles.filter(p => p.life > 0);
  for(const p of particles){
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .035;
    p.vx *= .99;
    p.life -= .012;
    ctx.globalAlpha = Math.max(0,p.life);
    ctx.fillStyle = "rgba(190,255,215,1)";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "rgba(103,217,158,1)";
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;
  ctx.shadowBlur=0;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();

function createCelebrationHearts(){
  for(let i=0;i<35;i++){
    const h=document.createElement("span");
    h.textContent="♥";
    h.style.position="fixed";
    h.style.zIndex="30";
    h.style.left=Math.random()*100+"vw";
    h.style.top="105vh";
    h.style.fontSize=(14+Math.random()*28)+"px";
    h.style.color="#baffd4";
    h.style.pointerEvents="none";
    document.body.appendChild(h);
    h.animate(
      [
        {transform:"translateY(0) rotate(0)",opacity:0},
        {transform:`translateY(-${50+Math.random()*80}vh) rotate(${Math.random()*180-90}deg)`,opacity:1},
        {transform:`translateY(-${100+Math.random()*40}vh) rotate(${Math.random()*360}deg)`,opacity:0}
      ],
      {duration:3500+Math.random()*2500,easing:"ease-out"}
    ).finished.then(()=>h.remove());
  }
}

// Mobile swipe navigation.
let touchStartX = null;
document.addEventListener("touchstart", e => {
  touchStartX = e.changedTouches[0].clientX;
}, {passive:true});
document.addEventListener("touchend", e => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(dx) < 55) return;
  showSlide(current + (dx < 0 ? 1 : -1));
}, {passive:true});
