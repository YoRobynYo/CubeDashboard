class CubeRotator {
  constructor(cubeElement) {
    this.cube = cubeElement;
    this.isRotating = false;
    this.rotation = { x: -20, y: 20 }; // Initial rotation
    this.sensitivity = 0.4;
    this.lastPosition = { x: 0, y: 0 };

    // Initialize
    this.cube.style.cursor = 'grab';
    this.cube.addEventListener('mousedown', this.startRotate.bind(this));
    document.addEventListener('mousemove', this.rotate.bind(this));
    document.addEventListener('mouseup', this.stopRotate.bind(this));
    this.updateRotation();
  }

  startRotate(e) {
    if (!e.target.closest('.face')) return;
    this.isRotating = true;
    this.lastPosition = { x: e.clientX, y: e.clientY };
    this.cube.style.cursor = 'grabbing';
    this.cube.style.transition = 'none';
    e.preventDefault();
  }

  rotate(e) {
    if (!this.isRotating) return;
    
    // Calculate movement in both axes
    const deltaX = e.clientX - this.lastPosition.x;
    const deltaY = e.clientY - this.lastPosition.y;
    
    // Apply rotation with different sensitivities
    this.rotation.y += deltaX * this.sensitivity;
    this.rotation.x -= deltaY * this.sensitivity * 0.6; // Reduce vertical sensitivity
    
    this.lastPosition = { x: e.clientX, y: e.clientY };
    this.updateRotation();
  }

  stopRotate() {
    if (!this.isRotating) return;
    this.isRotating = false;
    this.cube.style.cursor = 'grab';
    this.cube.style.transition = 'transform 0.4s ease-out';
    this.snapToNearestFace();
  }

  updateRotation() {
    this.cube.style.transform = `
      rotateX(${this.rotation.x}deg)
      rotateY(${this.rotation.y}deg)
    `;
  }

  snapToNearestFace() {
    const snapAngle = 90;
    this.rotation.x = Math.round(this.rotation.x / snapAngle) * snapAngle;
    this.rotation.y = Math.round(this.rotation.y / snapAngle) * snapAngle;
    this.updateRotation();
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.cube3D').forEach(cube => {
    new CubeRotator(cube);
  });
});

// class CubeRotator {
//   constructor(cubeElement) {
//     this.cube = cubeElement;
//     this.isRotating = false;
//     this.rotation = { x: -20, y: 20 };
//     this.sensitivity = 0.5; // Adjust as needed
//     this.lastX = 0;

//     // Initialize
//     this.cube.style.cursor = 'grab';
//     this.cube.addEventListener('mousedown', this.startRotate.bind(this));
//     document.addEventListener('mousemove', this.rotate.bind(this));
//     document.addEventListener('mouseup', this.stopRotate.bind(this));
//     this.updateRotation();
//   }

//   startRotate(e) {
//     if (!e.target.closest('.face')) return;
//     this.isRotating = true;
//     this.lastX = e.clientX;
//     this.cube.style.cursor = 'grabbing';
//     this.cube.style.transition = 'none';
//     e.preventDefault(); // Prevent text selection
//   }

//   rotate(e) {
//     if (!this.isRotating) return;
    
//     // Continuous rotation (no position limits)
//     const deltaX = e.clientX - this.lastX;
//     this.rotation.y += deltaX * this.sensitivity;
//     this.lastX = e.clientX;
    
//     this.updateRotation();
//   }

//   stopRotate() {
//     this.isRotating = false;
//     this.cube.style.cursor = 'grab';
//     this.cube.style.transition = 'transform 0.4s ease-out';
//     this.snapToNearestFace();
//   }

//   updateRotation() {
//     this.cube.style.transform = `
//       rotateX(${this.rotation.x}deg)
//       rotateY(${this.rotation.y}deg)
//     `;
//   }

//   snapToNearestFace() {
//     const snapAngle = 90;
//     this.rotation.y = Math.round(this.rotation.y / snapAngle) * snapAngle;
//     this.updateRotation();
//   }
// }

// // Initialize
// document.addEventListener('DOMContentLoaded', () => {
//   document.querySelectorAll('.cube3D').forEach(cube => {
//     new CubeRotator(cube);
//   });
// });

