(function initThreeScene() {
  const container = document.getElementById('hero-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.5);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const group = new THREE.Group();
  group.position.set(window.innerWidth > 900 ? 2.3 : 0, 0.2, 0);
  scene.add(group);

  // Icosaedro exterior wireframe
  const outerGeo = new THREE.IcosahedronGeometry(2.1, 1);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  group.add(outerMesh);

  // Núcleo interior octaedro
  const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xf4f4f6,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerMesh);

  // Puntos en los vértices
  const pointsGeo = new THREE.BufferGeometry();
  const posAttr = outerGeo.attributes.position;
  pointsGeo.setAttribute('position', posAttr.clone());
  const pointsMat = new THREE.PointsMaterial({
    color: 0x34d399,
    size: 0.055,
    transparent: true,
    opacity: 0.75,
  });
  const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
  group.add(pointsMesh);

  // Anillo orbital sutil
  const ringGeo = new THREE.RingGeometry(2.65, 2.67, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.08,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = Math.PI / 2.6;
  ringMesh.rotation.y = Math.PI / 6;
  group.add(ringMesh);

  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    group.position.x = window.innerWidth > 900 ? 2.3 : 0;
  });

  function animate() {
    requestAnimationFrame(animate);
    outerMesh.rotation.y += 0.0022;
    outerMesh.rotation.x += 0.001;
    pointsMesh.rotation.y = outerMesh.rotation.y;
    pointsMesh.rotation.x = outerMesh.rotation.x;

    innerMesh.rotation.y -= 0.0035;
    innerMesh.rotation.z += 0.002;
    ringMesh.rotation.z += 0.0015;

    group.rotation.y += (targetX - group.rotation.y) * 0.04;
    group.rotation.x += (targetY - group.rotation.x) * 0.04;

    renderer.render(scene, camera);
  }
  animate();
})();