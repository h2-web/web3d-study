import * as THREE from 'three';
import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.data('viewer', () => {
  let scene, camera, renderer;
  let parent, child;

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

      parent = new THREE.Mesh(
        new THREE.BoxGeometry(1,1,1),
        new THREE.MeshNormalMaterial());
      parent.position.set(3,0,0);

      child = new THREE.Mesh(
        new THREE.SphereGeometry(0.2,24,24),
        new THREE.MeshNormalMaterial());
      child.position.set(2,0,0);

      parent.add(child);
      //parent.scale.set(1.2,1,0.5);
      scene.add(parent);

      scene.add(new THREE.AxesHelper(5));
      parent.add(new THREE.AxesHelper(2));

      const worldPosition = new THREE.Vector3();
      console.log("Local:", child.position);
      child.getWorldPosition(worldPosition);
      console.log("World:", worldPosition);

      parent.rotation.y = Math.PI / 2;
      child.getWorldPosition(worldPosition);
      console.log("Local:", child.position);
      console.log("World:", worldPosition);

      const animate = () => {
        requestAnimationFrame(animate);
        //parent.rotation.x += 0.01;
        //parent.rotation.y += 0.01;
        parent.rotation.z += 0.01;
        renderer.render(scene, camera);
      };
      animate();
    },
  };
});

Alpine.start();
