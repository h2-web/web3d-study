import * as THREE from 'three';
import Alpine from 'alpinejs';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeeeeee);

const camera = new THREE.PerspectiveCamera(
    45,
    800 / 500,
    0.1,
    100
);
camera.position.set(3, 2, 5);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#viewport'),
    antialias: true
});
renderer.setSize(800, 500);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshNormalMaterial();
const cube = new THREE.Mesh(geometry, material);

const geometry_sphere = new THREE.SphereGeometry(1, 32, 16);
const sphere = new THREE.Mesh(geometry_sphere, material);
let current_object = sphere;
scene.add(current_object);

const geometry_cylinder = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
const cylinder = new THREE.Mesh(geometry_cylinder, material);
cylinder.position.set(2,1,1);
scene.add(cylinder);

const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x888888);
gridHelper.position.set(0,0,0);
scene.add(gridHelper);

const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

function render() {
    renderer.render(scene, camera);
}

const animate = () => {
  requestAnimationFrame(animate);
  controls.update();
  render();
};
animate();

Alpine.data('viewer', () => ({
    angle_x: 0,
    angle_y: 0,
    scale: 100,
    wireframe: false,

    rotate_x(angle) {
        current_object.rotation.x = THREE.MathUtils.degToRad(angle);
        render();
    },
    rotate_y(angle) {
        current_object.rotation.y = THREE.MathUtils.degToRad(angle);
        render();
    },
    scale_cube(scale) {
        const s = scale / 100;
        current_object.scale.set(s, s, s);
        render();
    },
    toggle_wireframe() {
        current_object.material.wireframe = !current_object.material.wireframe;
        render();
    },
    show_alert() {
        alert('show_alert');
    },
    switch_object() {
        const p = current_object.parent;
        if (!p) return;

        let new_object = sphere;
        let old_object = cube;

        if (current_object === sphere) {
          new_object = cube;
          old_object = sphere;
        }
        new_object.position.copy(old_object.position);
        new_object.quaternion.copy(old_object.quaternion);
        new_object.scale.copy(old_object.scale);
        
        p.add(new_object);
        p.remove(old_object);
        current_object = new_object;

        render();
    },
}));

Alpine.start();

render();
