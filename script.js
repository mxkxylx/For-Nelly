const messages = [
  "I really miss you and I wish you would come back to me",
  "I miss your smile and how your hair smells and I loved laughing with you",
  "I miss your cuddles",
  "I miss that pretty ah voice of yours",
  "I miss your goofyness I miss sleeping with you I miss holding you while you slept so peacefully I miss kissing you I miss when you would randomly lick and bite my face I miss breathing in the same air as you I miss you wrapping yourself around my arms legs and body because you said i felt so warm I miss you sniffing my armpits when I put on a deoderant you liked"
];

let i = 0;
const btn = document.getElementById("btn");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  msg.textContent = messages[i];
  i = (i + 1) % messages.length;
});

// Floating hearts
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 400);
