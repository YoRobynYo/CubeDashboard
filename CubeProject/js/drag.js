console.log("🔥 DRAG.JS IS LOADED AND RUNNING!");
// Main drag function (works for both cubes and buttons)
function makeDraggable(element, options = {}) {
    let handle = options.handle || element; // Changed from const to let
    let isDragging = false;
    let startX, startY, elementX, elementY;

    // Set initial position if not set
    if (!element.style.left) element.style.left = '0px';
    if (!element.style.top) element.style.top = '0px';
    element.style.position = 'absolute';
    element.style.userSelect = 'none'; // Added this from working code

    // Create drag handle if specified
    if (options.createHandle) {
        const dragHandle = document.createElement('div');
        dragHandle.className = 'drag-handle';
        dragHandle.innerHTML = options.handleContent || '⋮⋮⋮';
        
        // Use EXACT same styling as cubes for ALL elements
        dragHandle.style.cssText = `
            position: absolute;
            top: -35px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 25px;
            background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
            border: 1px solid rgba(255,255,255,0.2);
            border-radius: 12px 12px 4px 4px;
            color: rgba(255,255,255,0.7);
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: grab;
            backdrop-filter: blur(5px);
            z-index: 1000;
            transition: all 0.2s ease;
        `;

        // Add hover effects like your working code
        dragHandle.addEventListener('mouseenter', () => {
            dragHandle.style.background = 'linear-gradient(145deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))';
            dragHandle.style.borderColor = 'rgba(255,255,255,0.3)';
        });

        dragHandle.addEventListener('mouseleave', () => {
            dragHandle.style.background = 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))';
            dragHandle.style.borderColor = 'rgba(255,255,255,0.2)';
        });

        element.appendChild(dragHandle);
        handle = dragHandle; // Now this works since handle is let, not const
    }

    // Mouse events
    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        elementX = parseInt(element.style.left);
        elementY = parseInt(element.style.top);
        element.style.zIndex = '1001'; // Changed to string like working code
        handle.style.cursor = 'grabbing';
        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        let newX = elementX + deltaX;
        let newY = elementY + deltaY;

        // Apply constraints if specified
        if (options.containment) {
            const container = document.querySelector(options.containment);
            if (container) {
                const maxX = container.offsetWidth - element.offsetWidth;
                const maxY = container.offsetHeight - element.offsetHeight;
                newX = Math.max(0, Math.min(newX, maxX));
                newY = Math.max(0, Math.min(newY, maxY));
            }
        } else {
            // Default window bounds like your working code
            const maxX = window.innerWidth - element.offsetWidth;
            const maxY = window.innerHeight - element.offsetHeight;
            newX = Math.max(0, Math.min(newX, maxX));
            newY = Math.max(0, Math.min(newY, maxY));
        }

        element.style.left = `${newX}px`;
        element.style.top = `${newY}px`;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        handle.style.cursor = 'grab';
        element.style.zIndex = 'auto';
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    // Set up cubes with initial positions first
    document.querySelectorAll('.cubeContainer').forEach((container, index) => {
        // Set initial positions BEFORE making draggable
        const positions = [{x:200,y:200},{x:600,y:300}];
        container.style.left = `${positions[index]?.x || 100 + (index*300)}px`;
        container.style.top = `${positions[index]?.y || 100 + (index*200)}px`;
        
        // Then make draggable
        makeDraggable(container, {
            createHandle: true,
            containment: null // No bounds
        });
    });

    // Make the glass container draggable (contains the entire control panel)
    document.querySelectorAll('.glass-container').forEach((container, index) => {
        // Set initial position for the container
        container.style.position = 'absolute';
        container.style.left = `${50 + (index * 400)}px`;
        container.style.top = `${50}px`;
        container.style.margin = '0'; // Remove the CSS margin since we're positioning it
        
        makeDraggable(container, {
            createHandle: true,
            containment: null // No bounds - same as cubes
        });
    });
});

//

// document.addEventListener("DOMContentLoaded", () => {
//     // Find all cube containers
//     const cubeContainers = document.querySelectorAll(".cubeContainer");
    
//     cubeContainers.forEach((container, index) => {
//         makeCubeDraggable(container, index);
//     });
// });

// function makeCubeDraggable(container, index) {
//     let isDragging = false;
//     let startX = 0;
//     let startY = 0;
//     let containerX = 0;
//     let containerY = 0;
    
//     // Set initial positioning
//     container.style.position = 'absolute';
//     container.style.userSelect = 'none';
    
//     // Create drag handle
//     const dragHandle = document.createElement('div');
//     dragHandle.className = 'drag-handle';
//     dragHandle.innerHTML = '⋮⋮⋮';
//     dragHandle.style.cssText = `
//         position: absolute;
//         top: -35px;
//         left: 50%;
//         transform: translateX(-50%);
//         width: 60px;
//         height: 25px;
//         background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
//         border: 1px solid rgba(255,255,255,0.2);
//         border-radius: 12px 12px 4px 4px;
//         color: rgba(255,255,255,0.7);
//         font-size: 14px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         cursor: grab;
//         backdrop-filter: blur(5px);
//         z-index: 1000;
//         transition: all 0.2s ease;
//     `;
    
//     // Add hover effects to drag handle
//     dragHandle.addEventListener('mouseenter', () => {
//         dragHandle.style.background = 'linear-gradient(145deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))';
//         dragHandle.style.borderColor = 'rgba(255,255,255,0.3)';
//     });
    
//     dragHandle.addEventListener('mouseleave', () => {
//         dragHandle.style.background = 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))';
//         dragHandle.style.borderColor = 'rgba(255,255,255,0.2)';
//     });
    
//     container.appendChild(dragHandle);
    
//     // Set different starting positions for each cube
//     const startingPositions = [
//         { x: 200, y: 200 },  // First cube
//         { x: 600, y: 300 }   // Second cube
//     ];
    
//     containerX = startingPositions[index]?.x || 100 + (index * 300);
//     containerY = startingPositions[index]?.y || 100 + (index * 200);
    
//     container.style.left = containerX + 'px';
//     container.style.top = containerY + 'px';
    
//     // Mouse down on drag handle - start drag
//     dragHandle.addEventListener('mousedown', (e) => {
//         isDragging = true;
//         startX = e.clientX;
//         startY = e.clientY;
        
//         dragHandle.style.cursor = 'grabbing';
//         container.style.zIndex = '1001';
        
//         e.preventDefault();
//     });
    
//     // Mouse move - drag
//     document.addEventListener('mousemove', (e) => {
//         if (!isDragging) return;
        
//         const deltaX = e.clientX - startX;
//         const deltaY = e.clientY - startY;
        
//         let newX = containerX + deltaX;
//         let newY = containerY + deltaY;
        
//         // Keep within window bounds
//         const maxX = window.innerWidth - container.offsetWidth;
//         const maxY = window.innerHeight - container.offsetHeight;
        
//         newX = Math.max(0, Math.min(newX, maxX));
//         newY = Math.max(0, Math.min(newY, maxY));
        
//         container.style.left = newX + 'px';
//         container.style.top = newY + 'px';
//     });
    
//     // Mouse up - stop drag
//     document.addEventListener('mouseup', () => {
//         if (!isDragging) return;
        
//         isDragging = false;
//         dragHandle.style.cursor = 'grab';
//         container.style.zIndex = 'auto';
        
//         // Update stored position
//         containerX = parseInt(container.style.left);
//         containerY = parseInt(container.style.top);
//     });
// }

// // Make buttons draggable (add this to your existing drag.js)
// function initButtonDrag() {
//   document.querySelectorAll('.control-panel .glassy-btn').forEach(btn => {
//     // Create handle
//     const dragHandle = document.createElement('div');
//     dragHandle.className = 'drag-handle';
//     dragHandle.innerHTML = '··';
//     btn.appendChild(dragHandle);
    
//     // Make draggable (reuse your cube's drag logic)
//     makeDraggable(btn, {
//       handle: dragHandle,
//       containment: '.control-panel' // Keeps buttons within panel
//     });
//   });
// }

// // Initialize when ready
// document.addEventListener('DOMContentLoaded', () => {
//   initButtonDrag();
// });