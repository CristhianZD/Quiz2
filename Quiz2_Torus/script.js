import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.150.1/build/three.module.js";

// Renderer
const canvas = document.querySelector("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeeeeee);

// Camera
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2, 12);

// Lights
const ambient = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambient);
const dir = new THREE.DirectionalLight(0xffffff, 1);
dir.position.set(5, 5, 5);
scene.add(dir);

// Geometry
const geometry = new THREE.TorusGeometry(2, 0.7, 32, 100);

// Material plano
const matPlain = new THREE.MeshBasicMaterial({ color: 0xff0000 });

// Cargar texturas (coloca tus imágenes reales en la carpeta /textures)
const loader = new THREE.TextureLoader();
const diffuse = loader.load("./textures/wood_diffuse.jpg");
const normal = loader.load("./textures/wood_normal.jpg");

// Material con diffuse map
const matDiffuse = new THREE.MeshStandardMaterial({
  map: diffuse,
  roughness: 0.6,
  metalness: 0.1
});

// Material con diffuse + normal map
const matNormal = new THREE.MeshStandardMaterial({
  map: diffuse,
  normalMap: normal,
  roughness: 0.7,
  metalness: 0.1
});

// Crear torus
const torus1 = new THREE.Mesh(geometry, matPlain);
torus1.position.x = -6;
scene.add(torus1);

const torus2 = new THREE.Mesh(geometry, matDiffuse);
torus2.position.x = 0;
scene.add(torus2);

const torus3 = new THREE.Mesh(geometry, matNormal);
torus3.position.x = 6;
scene.add(torus3);

// Animation
function animate() {
  requestAnimationFrame(animate);
  torus1.rotation.y += 0.01;
  torus2.rotation.y += 0.01;
  torus3.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});