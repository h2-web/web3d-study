import * as THREE from 'three';
import Alpine from 'alpinejs';

import { createScene } from './scene.js';
import { createRobot } from './robot.js';

import './style.css';

const viewport = createScene(document.querySelector('#viewport'));
const robot = createRobot();

viewport.scene.add(robot.root);

function updateJoint(name, degrees) {
    const joint = robot.joints[name];

    const radians = THREE.MathUtils.degToRad(degrees);

    if (name === 'base') {
        joint.rotation.y = radians;
    } else {
        joint.rotation.z = radians;
    }

    const position = getEndEffectorPosition();
    console.log(
      position.x.toFixed(3),
      position.y.toFixed(3),
      position.z.toFixed(3)
    );

    viewport.render();
}

function updateGripper(degrees) {
    const g1 = robot.joints.wrist.getObjectByName('gripper1');
    const g2 = robot.joints.wrist.getObjectByName('gripper2');

    const radians = THREE.MathUtils.degToRad(degrees);
    g1.rotation.z = radians;
    g2.rotation.z = Math.PI - radians;

    viewport.render();
}

function toggleAxesHelper() {
    const axes = robot.joints["base"].getObjectsByProperty('type', 'AxesHelper');
    for (const a of axes) {
      a.visible = !a.visible;
    }
    viewport.render();
}

function getEndEffectorPosition() {
  const position = new THREE.Vector3();
  robot.tcp.getWorldPosition(position);

  return position;
}

function getTCPPosition() {
  const p = getEndEffectorPosition();

  return { x: p.x.toFixed(3), y: p.y.toFixed(3), z: p.z.toFixed(3) };
}

Alpine.data('robotViewer', () => ({
    init () {
        this.tcpPosition = getTCPPosition();
    },

    angles: {
        base: 0,
        shoulder: 0,
        elbow: 0,
        wrist: 0,
    },
    gripper_angle: 0,

    tcpPosition: { x:'0.0', y:'0.0', z:'0.0' },

    setJoint(name, degrees) {
        this.angles[name] = Number(degrees);

        updateJoint(name, this.angles[name]);
        this.tcpPosition = getTCPPosition();
    },

    setGripper(degrees) {
      this.gripper_angle = Number(degrees);
      updateGripper(this.gripper_angle);
    },

    toggleAxes() {
      toggleAxesHelper();
    },

    reset() {
        for (const name of Object.keys(this.angles)) {
            this.setJoint(name, 0);
        }
    }
}));

Alpine.start();

viewport.render();
