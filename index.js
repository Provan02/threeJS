import * as THREE from 'three';

const w = window.innerWidth;
const h = window.innerHeight;


const renderer = new THREE.WebGLRenderer({antialias: true});

renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);


const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);


camera.position.z = 2;

const scene = new THREE.Scene();



const geometry = new THREE.IcosahedronGeometry(1, 5);
const material = new THREE.MeshStandardMaterial({color: 0xffffff, flatShading: true}); // Create a standard material with white color and flat shading


const mesh = new THREE.Mesh(geometry, material); // Create a mesh by combining the geometry and material
scene.add(mesh);



const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff, 
    wireframe: true

}); // Create a basic material with white color and wireframe enabled

const wireMesh = new THREE.Mesh(geometry, wireMaterial); // Create a mesh for the wireframe using the same geometry and wireframe material
mesh.add(wireMesh);

const hemiLight = new THREE.HemisphereLight(0xff7f7f, 0x00ff00, 1);
scene.add(hemiLight);

function animate(t = 0) {
    requestAnimationFrame(animate);
    mesh.rotation.y = t * 0.001;
    renderer.render(scene, camera);
}
animate();