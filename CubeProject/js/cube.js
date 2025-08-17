// Face click handler
document.addEventListener("DOMContentLoaded", () => {
    const faces = document.querySelectorAll(".face");
    faces.forEach(face => {
        face.addEventListener("click", () => {
            console.log(`Clicked ${face.dataset.face} face`);
        });
    });
});

// Disable mouse-hover rotation (if present)
document.querySelectorAll('.cubeContainer').forEach(cube => {
  cube.style.pointerEvents = 'auto'; // Ensures clicks work
  cube.onmousemove = null; // Remove hover triggers
});