import * as THREE from 'three';

export function createRobot() {
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x607d8b,
        roughness: 0.5,
        metalness: 0.3
    });

    const jointMaterial = new THREE.MeshStandardMaterial({
        color: 0xffa726,
        roughness: 0.4
    });

    // Base joint
    const base = new THREE.Group();

    const baseMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.6, 0.7, 0.3, 32),
        bodyMaterial
    );

    baseMesh.position.y = 0.15;
    base.add(baseMesh);

    // Shoulder joint
    const shoulder = new THREE.Group();

    shoulder.position.y = 0.55;
    base.add(shoulder);

    const support = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.25, 0.4),
        bodyMaterial
    );

    support.position.y = 0.425;
    base.add(support);

    const shoulderMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 24, 24),
        jointMaterial
    );

    shoulder.add(shoulderMesh);

    // Upper arm
    const upperArmLength = 1.5;

    const upperArm = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, upperArmLength, 0.3),
        bodyMaterial
    );

    upperArm.position.y = upperArmLength / 2;
    shoulder.add(upperArm);

    // Elbow joint
    const elbow = new THREE.Group();

    elbow.position.y = upperArmLength;
    shoulder.add(elbow);

    const elbowMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 24, 24),
        jointMaterial
    );

    elbow.add(elbowMesh);

    // Forearm
    const forearmLength = 1.2;

    const forearm = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, forearmLength, 0.25),
        bodyMaterial
    );

    forearm.position.y = forearmLength / 2;
    elbow.add(forearm);

    // Wrist joint
    const wrist = new THREE.Group();
    wrist.position.y = forearmLength;

    const tcp = new THREE.Object3D();
    tcp.position.set(0, 0.4, 0);

    wrist.add(tcp);
    elbow.add(wrist);

    const wristMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 24, 24),
        jointMaterial
    );

    wrist.add(wristMesh);

    // End effector
    const gripper = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.4, 0.2),
        bodyMaterial
    );

    gripper.position.y = 0.2;
    wrist.add(gripper);

    for (const joint of [ base, shoulder, elbow, wrist]) {
      const axesHelper = new THREE.AxesHelper(1.0);
      joint.add(axesHelper);
    }

    return {
        root: base,

        joints: {
            base,
            shoulder,
            elbow,
            wrist
        },

        tcp
    };
}
