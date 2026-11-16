document.addEventListener("DOMContentLoaded", () => {
  const container = document.createElement("div");
  container.className = "star-container";
  container.innerHTML = '<div id="stars"></div><div id="stars2"></div><div id="stars3"></div>';
  document.body.prepend(container);

  function generateStars(id, count) {
    const el = document.getElementById(id);
    const w = Math.max(window.innerWidth, 2560);
    const h = 2000;
    let shadows = [];

    for (let i = 0; i < count; i++) {
      const x = Math.floor(Math.random() * w);
      const y = Math.floor(Math.random() * h);
      shadows.push(`${x}px ${y}px #FFF`, `${x}px ${y + h}px #FFF`);
    }
    el.style.boxShadow = shadows.join(', ');
  }

  // generateStars('stars', 700);
  // generateStars('stars2', 200);
  generateStars('stars3', 100);
});
