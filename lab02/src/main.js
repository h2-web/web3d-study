import * as THREE from 'three';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.data('viewer', () => {
  let scene, camera, renderer;
  let cube;

  return {
    init() {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeeeeee);
      camera = new THREE.PerspectiveCamera(45, 800/500, 0.1, 100);
      camera.position.set(3, 2, 5);
      camera.lookAt(0, 0, 0);
      renderer = new THREE.WebGLRenderer({
        //canvas: document.querySelector('#view3d'),
        canvas: this.$refs.v3d,
        antialias: true
      });
      renderer.setSize(800, 500);

      cube = new THREE.Mesh(
        new THREE.BoxGeometry(1,1,1), 
        new THREE.MeshNormalMaterial());
      scene.add(cube);

      const animate = () => {
        requestAnimationFrame(animate);
        cube.rotation.y += 0.01;
        renderer.render(scene, camera);
      };
      animate();
    },
  };
});

Alpine.start();
