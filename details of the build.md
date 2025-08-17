    #### open the build ####

cd /Users/robynmai/DeskumentProjects/CubeDashboard
sass --watch style/cube.scss:style/cube.css

in a new terminal 
npm start 


## New Prompt {
    # Complete 3D Cubes x2 with Glassmorphism Interface - Build Prompt
}

# Complete 3D Cubes x2 with Glassmorphism Interface - Build Prompt

## Project Overview
Create a sophisticated interface combining two 3D CSS cubes separately and glassmorphism control panels over a scenic landscape background. The interface must be built using **HTML, CSS, and vanilla JavaScript only** - NO React or frameworks.

## File Structure & Setup
```
project/
├── index.html (main implementation)
├── css/
│   ├── main.css (background, layout, 3D cubes)
│   └── buttons.css (glassmorphism button system)
├── js/
│   └── cubes.js (3D cube interactions and animations)
└── assets/
    └── background-landscape.jpg
```

## Background & Scene Setup

### Background Requirements
- **Primary Background**: Beautiful scenic landscape (rolling hills, large tree, blue sky with clouds, wildflowers)
- **Fallback**: Gradient backup if image fails to load
- **Coverage**: Full viewport coverage, fixed attachment
- **Quality**: High resolution, optimized for web

### Scene Container
- Full viewport container with perspective for 3D elements
- CSS: `perspective: 1200px` on main container
- Overflow management for floating elements
- Z-index layering system established

## 3D Cubes System (HTML/CSS/JS ONLY)

### Critical Requirements
- **Technology Stack**: HTML divs + CSS 3D transforms + vanilla JavaScript
- **NO React**: React consistently fails for complex 3D cube rendering
- **Cube Quantity**: Exactly 2 cubes positioned in scene
- **Performance**: Smooth 60fps animations using CSS transforms

### 3D Cube Architecture
Each cube constructed with 6 face divs:

```html
<div class="cube-container">
  <div class="cube" id="cube1">
    <div class="face front"></div>
    <div class="face back"></div>
    <div class="face right"></div>
    <div class="face left"></div>
    <div class="face top"></div>
    <div class="face bottom"></div>
  </div>
</div>
```

### CSS 3D Transform System
```css
.cube-container {
  perspective: 1000px;
  transform-style: preserve-3d;
}

.cube {
  position: relative;
  width: 120px;
  height: 120px;
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.face {
  position: absolute;
  width: 120px;
  height: 120px;
  border: 2px solid rgba(255,255,255,0.3);
}

/* Face Positioning */
.front  { transform: rotateY(0deg) translateZ(60px); }
.back   { transform: rotateY(180deg) translateZ(60px); }
.right  { transform: rotateY(90deg) translateZ(60px); }
.left   { transform: rotateY(-90deg) translateZ(60px); }
.top    { transform: rotateX(90deg) translateZ(60px); }
.bottom { transform: rotateX(-90deg) translateZ(60px); }
```

### Cube Material System
- **Face Colors**: 
  - Purple faces: `background: linear-gradient(135deg, #9d4edd, #7b2cbf)`
  - Green faces: `background: linear-gradient(135deg, #52b788, #2d6a4f)` 
  - Cyan faces: `background: linear-gradient(135deg, #00b4d8, #0077b6)`
- **Typography**: "F1" labels centered on specific faces
- **Surface Effects**: Subtle gradients, not flat colors
- **Border Treatment**: Semi-transparent white borders

### Cube Positioning & Layout
- **Cube 1**: Positioned upper-left of viewport
- **Cube 2**: Positioned lower-left of viewport  
- **Float Effect**: Positioned over background landscape
- **Responsive**: Maintain proportions on different screen sizes
- **Layering**: Behind glass panels (lower z-index)

### JavaScript Cube Controls
```javascript
// Rotation control system
function rotateCube(cubeId, axis, degrees) {
  const cube = document.getElementById(cubeId);
  const currentTransform = cube.style.transform || '';
  // Apply rotation logic
}

// Control integration with glass buttons
function initCubeControls() {
  // Link glass buttons to cube rotations
  // Handle Left/Right/Up/Down button clicks
}
```

### Animation Requirements
- **Smooth Transitions**: 0.6s ease for all rotations
- **Hardware Acceleration**: Use `transform3d()` for performance
- **No Jank**: Consistent 60fps during animations
- **State Persistence**: Remember cube positions between interactions

## Glassmorphism Button Management System

### Glass Container Architecture
- **Outer Container** (`.glass-container`):
  - Background: `linear-gradient(135deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01))`
  - Backdrop filter: `blur(1px)`
  - Border radius: `24px`
  - Multi-layered shadow system
  - Positioned to right side of viewport

- **Inner Control Panel** (`.control-panel`):
  - Enhanced glass: `linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03))`
  - Strong blur: `backdrop-filter: blur(15px)`
  - Size: `min-width: 320px, max-width: 380px`
  - Generous padding: `28px`

### Button System Architecture
**CRITICAL**: Each button type must have complete glassmorphism properties duplicated (not inherited)

#### Base Glass Properties (for ALL buttons):
```css
background: linear-gradient(145deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08));
border-radius: 12px;
border: 1px solid rgba(255, 255, 255, 0.35);
color: #e8f0f0;
backdrop-filter: blur(8px);
-webkit-backdrop-filter: blur(8px);
box-shadow: 
    6px 6px 12px rgba(0, 0, 0, 0.25),
    -6px -6px 12px rgba(255, 255, 255, 0.05),
    inset 1px 1px 2px rgba(255, 255, 255, 0.1);
transition: all 0.2s ease;
```

#### Button Categories:

1. **Cube Selection Buttons** (`.screen-btn`):
   - Purpose: Select Cube1 or Cube2 for control
   - Layout: "Cube" label above, buttons below
   - Only 2 buttons needed: "1" and "2"
   - Active state: Cyan glow effect
   - Size: `padding: 8px 16px`, `min-width: 60px`

2. **Rotation Control Buttons** (`.rotate-btn`):
   - Purpose: Control selected cube rotation
   - Buttons: "← Left", "Right →", "↑ Up", "Down ↓"
   - JavaScript integration for cube control
   - Standard glassmorphism sizing

3. **Action Buttons** (`.action-btn`):
   - "Apply" and "Reset" buttons
   - Enhanced visual weight: `padding: 10px 20px`
   - Apply: Green theme, Reset: Red theme

### Control Panel Layout Structure:
1. Panel title: "Button Controls"
2. Cube selector section (Cube label + 2 buttons)
3. Rotation controls (4-button directional pad)
4. Action controls (Apply/Reset)
5. AI input row (text input + Send button)

## Integration Requirements

### JavaScript Control System
- Link cube selection buttons to active cube
- Connect rotation buttons to cube transform functions
- Apply/Reset functionality for cube positions
- Smooth animation coordination between UI and cubes

### Performance Considerations
- Hardware acceleration for all 3D transforms
- Efficient event handling for button interactions
- Optimized CSS for glass effects (avoid repaints)
- Responsive design without performance loss

### Cross-Browser Compatibility
- `-webkit-` prefixes for backdrop-filter
- Transform3d support detection
- Fallback strategies for older browsers

## Quality Standards
- **3D Realism**: Cubes must look genuinely 3-dimensional
- **Glass Perfection**: Every button maintains translucent effect
- **Smooth Interactions**: All animations at consistent 60fps
- **Visual Hierarchy**: Clear relationship between cubes and controls
- **Professional Polish**: Premium software interface quality

## Critical Success Factors
1. **HTML/CSS/JS Only**: Absolutely no React or frameworks
2. **Working 3D Cubes**: Full 6-face cubes with proper 3D transforms
3. **Control Integration**: Buttons actually control cube rotations
4. **Glass Effect Quality**: Translucent panels that enhance the landscape
5. **Performance**: Smooth animations without jank
6. **Layout Harmony**: Cubes and controls feel like unified interface

## Expected Outcome
A floating glass control panel on the right side controlling two 3D CSS cubes positioned on the left, all over a beautiful landscape background. Users can select cubes and rotate them with glass buttons, creating a premium 3D interface experience that works flawlessly in vanilla HTML/CSS/JS.