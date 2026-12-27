import * as THREE from 'three';

import {
    OrbitControls
} from 'three/addons/controls/OrbitControls.js';

export function createScene(canvas) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xecefff);

    const camera = new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        100
    );
    camera.position.set(5, 4, 6);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    const controls = new OrbitControls(
        camera,
        renderer.domElement
    );

    controls.target.set(0, 1.8, 0);
    controls.update();

    // Lighting
    scene.add(
        new THREE.HemisphereLight(
            0xffffff,
            0x666666,
            2
        )
    );

    const light = new THREE.DirectionalLight(
        0xffffff,
        3
    );

    light.position.set(5, 8, 4);
    scene.add(light);

    // Visual reference
    scene.add(new THREE.GridHelper(10, 20));
    scene.add(new THREE.AxesHelper(2));

    function render() {
        renderer.render(scene, camera);
    }

    function resize() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (width === 0 || height === 0) {
            return;
        }

        renderer.setSize(width, height, false);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        render();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    controls.addEventListener('change', render);

    resize();

    return {
        scene,
        camera,
        renderer,
        controls,
        render
    };
}
