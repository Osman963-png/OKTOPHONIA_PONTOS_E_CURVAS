import * as THREE from "three";

const raio = 4;

const pontos = [];

for (let i = 0; i < 8; i++) {

  const angulo = (i / 8) * Math.PI * 2;

  pontos.push(
    new THREE.Vector3(
      raio * Math.cos(angulo),
      raio * Math.sin(angulo),
      0
    )
  );
}

console.log(pontos);
