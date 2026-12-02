
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// =====================================
// MIRROR LAB - 3D WORLD
// =====================================

export function initWorld() {

    const container = document.getElementById("world-canvas");

    if (!container) return;

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#DDEBFA");

    // CAMERA
    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );

    camera.position.set(15, 13, 19);
    camera.lookAt(0, 0, 0);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(renderer.domElement);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        2
    );

    scene.add(ambientLight);

    const sunlight = new THREE.DirectionalLight(
        0xffffff,
        2
    );

    sunlight.position.set(10, 20, 10);
    scene.add(sunlight);

    // MATERIALS
    const materials = {
        grass: new THREE.MeshLambertMaterial({
            color: "#CDE9D9"
        }),

        road: new THREE.MeshLambertMaterial({
            color: "#E9E5F0"
        }),

        lavender: new THREE.MeshLambertMaterial({
            color: "#B9A9F4"
        }),

        mint: new THREE.MeshLambertMaterial({
            color: "#A9DDC8"
        }),

        peach: new THREE.MeshLambertMaterial({
            color: "#FFD2B8"
        }),

        blue: new THREE.MeshLambertMaterial({
            color: "#A9D5F2"
        }),

        white: new THREE.MeshLambertMaterial({
            color: "#FFFDF8"
        }),

        window: new THREE.MeshLambertMaterial({
            color: "#B9E6F5"
        }),

        roof: new THREE.MeshLambertMaterial({
            color: "#8C79C9"
        })
    };

    // GROUND
    function createBox(x, y, z, w, h, d, material) {

        const geometry = new THREE.BoxGeometry(w, h, d);

        const object = new THREE.Mesh(
            geometry,
            material
        );

        object.position.set(x, y, z);

        scene.add(object);

        return object;
    }

    createBox(
        0, -0.4, 0,
        40, 0.5, 40,
        materials.grass
    );

    // MAIN ROADS
    createBox(
        0, -0.12, 0,
        5, 0.1, 40,
        materials.road
    );

    createBox(
        0, -0.1, 0,
        40, 0.1, 5,
        materials.road
    );

    // CENTRAL PLAZA
    const plaza = new THREE.Mesh(
        new THREE.CylinderGeometry(4, 4, 0.15, 32),
        materials.white
    );

    plaza.position.set(0, 0, 0);
    scene.add(plaza);

    // BUILDINGS
    function createBuilding(x, z, color, name) {

        const bodyMaterial = new THREE.MeshLambertMaterial({
            color: color
        });

        // Main building
        createBox(
            x, 1.7, z,
            5, 3.4, 4,
            bodyMaterial
        );

        // Roof
        createBox(
            x, 3.55, z,
            5.5, 0.35, 4.5,
            materials.roof
        );

        // Entrance
        createBox(
            x, 1, z + 2.04,
            1.2, 2, 0.12,
            materials.white
        );

        // Windows
        createBox(
            x - 1.5, 2, z + 2.08,
            0.9, 0.9, 0.1,
            materials.window
        );

        createBox(
            x + 1.5, 2, z + 2.08,
            0.9, 0.9, 0.1,
            materials.window
        );

        // Building sign
        createBox(
            x, 2.9, z + 2.12,
            1.5, 0.35, 0.12,
            materials.white
        );

        console.log("Building created:", name);
    }

    createBuilding(
        -10, -9,
        "#B9A9F4",
        "Learning Center"
    );

    createBuilding(
        10, -9,
        "#A9DDC8",
        "Mirror Simulator"
    );

    createBuilding(
        -10, 9,
        "#FFD2B8",
        "Experiment Lab"
    );

    createBuilding(
        10, 9,
        "#A9D5F2",
        "Discovery Hall"
    );

    // TREES
    function createTree(x, z) {

        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.15, 0.2, 1, 8
            ),
            new THREE.MeshLambertMaterial({
                color: "#A77A5B"
            })
        );

        trunk.position.set(x, 0.5, z);
        scene.add(trunk);

        const leaves = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 8, 8),
            new THREE.MeshLambertMaterial({
                color: "#78BFA0"
            })
        );

        leaves.position.set(x, 1.5, z);
        scene.add(leaves);
    }

    const treePositions = [
        [-16, -15],
        [-16, 0],
        [-16, 15],
        [16, -15],
        [16, 0],
        [16, 15],
        [-5, -17],
        [5, 17]
    ];

    treePositions.forEach(position => {
        createTree(position[0], position[1]);
    });

    // ANIMATION LOOP
    function animate() {

        requestAnimationFrame(animate);

        renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE
    window.addEventListener("resize", () => {

        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });

}
