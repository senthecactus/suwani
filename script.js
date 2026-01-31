console.clear();


/* SETUP & RESPONSIVE CAMERA */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  5000
);

// Function to set camera distance based on screen width
function updateCameraPosition() {
  if (window.innerWidth < 600) {
    camera.position.z = 850; // Move camera further back on mobile
  } else {
    camera.position.z = 500; // Original distance for desktop
  }
}
updateCameraPosition(); // Call immediately

const renderer = new THREE.WebGLRenderer({ alpha: true }); // Alpha true helps with mobile backgrounds sometimes
renderer.setPixelRatio(window.devicePixelRatio > 1 ? 2 : 1);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

/* CONTROLS */
const controlsWebGL = new THREE.OrbitControls(camera, renderer.domElement);
controlsWebGL.enableZoom = false; // Disable zoom on mobile to prevent messing up the view
controlsWebGL.enablePan = false;

/* PARTICLES */
// Create a global gsap timeline that contains all tweens
const tl = gsap.timeline({
  repeat: 0, // changed from -1 to 0 so it plays once and stops
  yoyo: true
});

const path = document.querySelector("path");
const length = path.getTotalLength();
const vertices = [];
for (let i = 0; i < length; i += 0.1) {
  const point = path.getPointAtLength(i);
  const vector = new THREE.Vector3(point.x, -point.y, 0);
  vector.x += (Math.random() - 0.5) * 30;
  vector.y += (Math.random() - 0.5) * 30;
  vector.z += (Math.random() - 0.5) * 70;
  vertices.push(vector);
  // Create a tween for that vector
  tl.from(vector, {
      x: 600 / 2, // Center X of the heart
      y: -552 / 2, // Center Y of the heart
      z: 0, // Center of the scene
      ease: "power2.inOut",
      duration: "random(2, 5)" // Random duration
    },
    i * 0.002 // Delay calculated from the distance along the path
  );
}
const geometry = new THREE.BufferGeometry().setFromPoints(vertices);
const material = new THREE.PointsMaterial( { color: 0xee5282, blending: THREE.AdditiveBlending, size: 3 } );
const particles = new THREE.Points(geometry, material);
// Offset the particles in the scene based on the viewbox values
particles.position.x -= 600 / 2;
particles.position.y += 552 / 2;
scene.add(particles);

gsap.fromTo(scene.rotation, {
  y: -0.2
}, {
  y: 0.2,
  repeat: -1,
  yoyo: true,
  ease: 'power2.inOut',
  duration: 3
});

/* RENDERING */
function render() {
  requestAnimationFrame(render);
  // Update the geometry from the animated vertices
  geometry.setFromPoints(vertices);
  renderer.render(scene, camera);
}

/* EVENTS */
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  updateCameraPosition(); // Recalculate zoom on rotate/resize
}
window.addEventListener("resize", onWindowResize, false);

requestAnimationFrame(render);

gsap.to(".heart-text", {
  opacity: 1,
  scale: 1,
  duration: 2.5,
  ease: "power2.out",
  delay: 1.5 // syncs with particles gathering
});

gsap.to(".heart-button", {
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  delay: 4
});

// Add click event to the button to open card.html
document.querySelector('.heart-button').addEventListener('click', function() {
  window.location.href = 'card.html';
});

// Play music on first click anywhere on the page
let musicPlayed = false;
document.addEventListener('click', function() {
  if (!musicPlayed) {
    const audio = document.getElementById('background-music');
    audio.play().catch(e => console.log('Audio play failed:', e));
    musicPlayed = true;
  }
});
