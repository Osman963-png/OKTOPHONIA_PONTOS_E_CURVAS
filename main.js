import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.z = 12;

// Cores inspiradas em Goethe
const coresGoethe = [
  0xff0000, // vermelho
  0xff6600, // vermelho-laranja
  0xffaa00, // laranja
  0xffff00, // amarelo
  0x00ff00, // verde
  0x0099ff, // azul
  0x6600ff, // violeta
  0xff00ff  // magenta
];

const grupo = new THREE.Group();

const raio = 4;

for (let i = 0; i < 8; i++) {

  const angulo = (i / 8) * Math.PI * 2;

  const x = raio * Math.cos(angulo);
  const y = raio * Math.sin(angulo);

  const geometria = new THREE.BoxGeometry(
    1,
    3,
    1
  );

  const material = new THREE.MeshPhongMaterial({
    color: coresGoethe[i]
  });

  const prisma = new THREE.Mesh(
    geometria,
    material
  );

  prisma.position.set(x, y, 0);

  grupo.add(prisma);
}

scene.add(grupo);

// Luz principal
const luz = new THREE.DirectionalLight(
  0xffffff,
  2
);

luz.position.set(10, 10, 10);

scene.add(luz);

// Luz ambiente
scene.add(
  new THREE.AmbientLight(
    0xffffff,
    1
  )
);

function animate() {

  requestAnimationFrame(animate);

  grupo.rotation.x += 0.003;
  grupo.rotation.y += 0.005;

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});
