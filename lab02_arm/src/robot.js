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

    const gripperMaterial = new THREE.MeshStandardMaterial({
        color: 0xff2626,
        roughness: 0.4
    });

    const gripperMaterial2 = new THREE.MeshStandardMaterial({
        color: 0x26264ff,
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

    const support = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.25, 0.4),
        bodyMaterial
    );

    support.position.y = 0.425; // 0.3 + 0.25/2 = 0.425
    base.add(support);

    base.angle = 0;
    base.angleMin = -180;
    base.angleMax = 180;
    

    // Shoulder joint
    const shoulder = new THREE.Group();

    shoulder.position.y = 0.55; // 0.425 + 0.125 = 0.55
    base.add(shoulder);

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

    shoulder.angle = 0;
    shoulder.angleMin = -180;
    shoulder.angleMax = 180;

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

    elbow.angle = 0;
    elbow.angleMin = -180;
    elbow.angleMax = 180;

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
    const gripper1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.8, 0.2),
        gripperMaterial
    );
    gripper1.name = "gripper1";

    gripper1.position.y = 0.2;
    gripper1.position.x = -0.1;
    wrist.add(gripper1);

    const gripper2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.8, 0.2),
        gripperMaterial2
    );
    gripper2.name = "gripper2";

    gripper2.position.y = 0.2;
    gripper2.position.x = 0.1;
    wrist.add(gripper2);

    wrist.angle = 0;
    wrist.angleMin = -180;
    wrist.angleMax = 180;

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
