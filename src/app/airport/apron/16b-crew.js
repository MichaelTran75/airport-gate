    (function addHumanWorkers() {
      const texLoader = new THREE.TextureLoader();
      texLoader.load('https://static.wixstatic.com/media/1ded0e_9cf5b8a0b940487ba5a322e3bb1171a3~mv2.png', (texture) => {
        texture.anisotropy = 4;
        const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, alphaTest: 0.1 });
        const human = new THREE.Sprite(mat);
        human.scale.set(0.692, 1.029, 1.0);
        human.position.set(-1.10, VY + 1.029 * (0.5 - 0.056), 12.45);
        scene.add(human); CREW.h1 = human;
      });

      texLoader.load('https://static.wixstatic.com/media/1ded0e_94e5922df4d44258bf16d9fe244c0795~mv2.png', (texture2) => {
        texture2.anisotropy = 4;
        const mat2 = new THREE.SpriteMaterial({ map: texture2, transparent: true, alphaTest: 0.1 });
        const human2 = new THREE.Sprite(mat2);
        human2.scale.set(0.673, 1.0, 1.0);
        human2.position.set(-12.94, VY + 0.497, -11.08);
        scene.add(human2); CREW.h2 = human2;
      });

      texLoader.load('https://static.wixstatic.com/media/1ded0e_c00966bf2ab74cf28c2634968f604028~mv2.png', (texture3) => {
        texture3.anisotropy = 4;
        const mat3 = new THREE.SpriteMaterial({ map: texture3, transparent: true, alphaTest: 0.1 });
        const human3 = new THREE.Sprite(mat3);
        human3.scale.set(0.547, 0.813, 1.0);
        human3.position.set(-18.89, VY + 0.407, -2.40);
        scene.add(human3); CREW.h3 = human3;
      });
    })();
