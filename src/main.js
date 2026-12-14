import * as THREE from 'three';
import Alpine from 'alpinejs';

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

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshNormalMaterial();
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

function render() {
    renderer.render(scene, camera);
}

Alpine.data('viewer', () => ({
    angle_x: 0,
    angle_y: 0,
    scale: 100,
    wireframe: false,

    rotate_x(angle) {
        cube.rotation.x = THREE.MathUtils.degToRad(angle);
        render();
    },
    rotate_y(angle) {
        cube.rotation.y = THREE.MathUtils.degToRad(angle);
        render();
    },
    scale_cube(scale) {
        const s = scale / 100;
        cube.scale.set(s, s, s);
        render();
    },
    toggle_wireframe() {
        cube.material.wireframe = !cube.material.wireframe;
        render();
    }
}));

Alpine.start();

render();