import * as THREE from 'three';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.data('viewer', () => {
  let scene, camera, renderer;
  let arm, arm2, arm3, joint;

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

      const gridHelper = new THREE.GridHelper(10, 10, 0x555555, 0x999999);
      gridHelper.position.set(0,0,0);
      scene.add(gridHelper);

      arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 2, 0.3),
        new THREE.MeshNormalMaterial());
      arm.position.y = 1;

      joint = new THREE.Group();
      joint.add(arm)

      scene.add(joint);

      arm2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 2, 0.3),
        new THREE.MeshNormalMaterial());
      arm2.position.y = 1;
      arm2.position.x = 1;
      scene.add(arm2);

      arm3 = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 2, 0.3),
        new THREE.MeshNormalMaterial());
      arm3.position.x = -1;
      scene.add(arm3);

      joint.rotation.z = Math.PI / 4;
      arm2.rotation.z = Math.PI / 4;
      arm3.rotation.z = Math.PI / 4;

      //scene.add(new THREE.AxesHelper(5));
      //arm.add(new THREE.AxesHelper(2));

      const animate = () => {
        requestAnimationFrame(animate);
        //parent.rotation.z += 0.01;
        renderer.render(scene, camera);
      };
      animate();
    },
  };
});

Alpine.start();
