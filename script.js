// Colors & emojis
const colors = ["#FF6B6B","#6BCB77","#4D96FF","#FFD93D","#845EC2","#FF9671","#2C73D2","#FF5D8F","#00C9A7","#FFB400"];
const emojis = ["✨","💡","🔥","🌟","💖","🌈","🎉","🚀","🌸","🌙","⚡","🍀","🌺","⭐","💎","🎶","🌞","🌻","🌴","🍎","🍉","🍇","🍓","🥑","🥕","🍩","🍪","🥂","🍹","☕","🍕","🌮","🍔","🥪","🍟","🌭","🥗","🍿","🍜","🥘","🍱","🎂","🍰","🍦","🎊","🎈","🎵","🎷","🎸","🎹","🎺","🎻","🥁"];

// DOM Elements
let quotes = [];
let currentQuote = {};
const quoteText = document.getElementById("quote");
const generateBtn = document.getElementById("generate-btn");
const tweetBtn = document.getElementById("tweet-btn");
const quoteCard = document.querySelector(".quote-card");
const emojiContainer = document.getElementById("emoji-container");

// Canvas setup
const confettiCanvas = document.getElementById("confetti");
const sparkleCanvas = document.getElementById("sparkle");
const confettiCtx = confettiCanvas.getContext("2d");
const sparkleCtx = sparkleCanvas.getContext("2d");

function resizeCanvas(){
  confettiCanvas.width = sparkleCanvas.width = window.innerWidth;
  confettiCanvas.height = sparkleCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Classes
class Confetti{
  constructor(){
    this.x = Math.random() * confettiCanvas.width;
    this.y = Math.random() * confettiCanvas.height - confettiCanvas.height;
    this.size = Math.random()*8 + 4;
    this.speedY = Math.random()*3 + 2;
    this.speedX = (Math.random()-0.5)*2;
    this.color = colors[Math.floor(Math.random()*colors.length)];
    this.angle = Math.random()*360;
    this.spin = Math.random()*5;
  }
  update(){
    this.y += this.speedY; 
    this.x += this.speedX; 
    this.angle += this.spin; 
    if(this.y > confettiCanvas.height) this.y = -this.size; 
  }
  draw(){
    confettiCtx.save();
    confettiCtx.translate(this.x,this.y);
    confettiCtx.rotate(this.angle*Math.PI/180);
    confettiCtx.fillStyle = this.color;
    confettiCtx.fillRect(-this.size/2,-this.size/2,this.size,this.size);
    confettiCtx.restore();
  }
}

class Sparkle{
  constructor(){
    this.x = Math.random()*sparkleCanvas.width;
    this.y = Math.random()*sparkleCanvas.height;
    this.radius = Math.random()*3 + 1;
    this.alpha = 1;
    this.fade = Math.random()*0.02 + 0.01;
  }
  update(){
    this.alpha -= this.fade;
    if(this.alpha <= 0){
      this.alpha = 1;
      this.x = Math.random()*sparkleCanvas.width;
      this.y = Math.random()*sparkleCanvas.height;
      this.radius = Math.random()*3 + 1;
      this.fade = Math.random()*0.02 + 0.01;
    }
  }
  draw(){
    sparkleCtx.beginPath();
    sparkleCtx.arc(this.x,this.y,this.radius,0,Math.PI*2);
    sparkleCtx.fillStyle = `rgba(255,255,255,${this.alpha})`;
    sparkleCtx.fill();
  }
}

let confettiParticles = [];
let sparkleParticles = [];
for(let i=0;i<100;i++) sparkleParticles.push(new Sparkle());

function animate(){
  confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confettiParticles.forEach(p=>{p.update();p.draw();});
  sparkleCtx.clearRect(0,0,sparkleCanvas.width,sparkleCanvas.height);
  sparkleParticles.forEach(p=>{p.update();p.draw();});
  requestAnimationFrame(animate);
}
animate();

// Fetch quotes
fetch('quotes.json')
  .then(res=>res.json())
  .then(data=>{quotes = data; displayQuote();});

// Functions
function displayQuote(){
  const idx = Math.floor(Math.random()*quotes.length);
  currentQuote = quotes[idx];
  quoteCard.classList.remove("show");
  setTimeout(()=>{
    quoteText.textContent = `"${currentQuote.quote}" — ${currentQuote.author}`;
    quoteCard.classList.add("show");
  },200);

  const randomColor = colors[Math.floor(Math.random()*colors.length)];
  generateBtn.style.background = randomColor;
  tweetBtn.style.background = randomColor;
}

function createEmojiRain(){
  const count = 25; // optimized for smoothness
  for(let i=0;i<count;i++){
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    emoji.style.left = Math.random()*100+"vw";
    emoji.style.fontSize = (Math.random()*32 + 20)+"px";
    emoji.style.animationDuration = (Math.random()*3 + 2)+"s";
    emojiContainer.appendChild(emoji);
    setTimeout(()=>emoji.remove(),5000);
  }
}

function createConfetti(){
  for(let i=0;i<40;i++) confettiParticles.push(new Confetti());
}

// Event listeners
generateBtn.addEventListener("click", ()=>{
  displayQuote();
  createEmojiRain();
  createConfetti();
});

tweetBtn.addEventListener("click", ()=>{
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(currentQuote.quote)} — ${encodeURIComponent(currentQuote.author)}`;
  window.open(tweetUrl,"_blank");
});