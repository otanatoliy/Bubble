const container = document.getElementById("bubbles-container");

function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

 
  const size = Math.floor(Math.random() * 20) + 5; 
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";

  
  const x = Math.random() * container.clientWidth;
  bubble.style.left = x + "px";

 
  let speed;
  if (size <= 8) speed = 3000;      
  else if (size <= 14) speed = 5000; 
  else speed = 7000;               

  
  bubble.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(-420px)", opacity: 0 }
    ],
    {
      duration: speed,
      easing: "linear"
    }
  );

  
  setTimeout(() => {
    bubble.remove();
    createBubble();
  }, speed);

  container.appendChild(bubble);
}


for (let i = 0; i < 20; i++) {
  createBubble();
}
