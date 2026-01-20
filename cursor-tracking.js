const grid = document.querySelector(".grid-container");

grid.addEventListener("mousemove", (e) => { const rect = grid.getBoundingClientRect(); const x = e.clientX - rect.left; const y = e.clientY - rect.top; grid.style.setProperty("--x", `${x}px`); grid.style.setProperty("--y", `${y}px`); });

