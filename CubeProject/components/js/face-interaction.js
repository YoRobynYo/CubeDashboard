// Controlled Drag Rotation (add after your existing code)
let isDragging = false;
let startX, startY;

document.addEventListener("mousedown", (e) => {
  const highlightedFace = document.querySelector('.face.highlighted');
  if (!highlightedFace) return; // Only rotate if a face is selected
  
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  e.preventDefault(); // Prevent text selection
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  
  const cube = document.querySelector('.cube3D');
  const deltaX = e.clientX - startX;
  
  // Rotate only on X-axis drag (left/right)
  cube.style.transform = `rotateX(-20deg) rotateY(${20 + deltaX * 0.5}deg)`;
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});


// Nuclear option: Stop all cube rotations
// document.querySelectorAll('.cube3D').forEach(cube => {
//   cube.style.transform = 'rotateX(-20deg) rotateY(20deg)';
//   cube.onmousemove = null;
//   cube.onmouseover = null;
// });

// // Optional: Lock transform transitions
// document.styleSheets[0].insertRule(`
//   .cube3D {
//     transition: none !important;
//   }
// `, 0);

// // Isolated face interaction system
// document.addEventListener("DOMContentLoaded", () => {
//   const faces = document.querySelectorAll('.face[data-face]');
  
//   faces.forEach(face => {
//     face.addEventListener('click', (e) => {
//       e.stopPropagation(); // Prevent conflicts with other click handlers
      
//       // Remove highlights from all faces
//       faces.forEach(f => f.classList.remove('highlighted'));
      
//       // Highlight clicked face
//       face.classList.add('highlighted');
//       console.log(`Selected ${face.dataset.face} face`);
      
//       // Optional: Reveal hidden faces temporarily
//       faces.forEach(f => {
//         f.style.opacity = '1';
//         f.style.pointerEvents = 'auto';
//       });
//     });
//   });
// });