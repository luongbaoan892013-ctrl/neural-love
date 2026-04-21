let scene, camera, renderer, particles, heartPoints = [];
const confessionMessage = "Thật ra, tớ đã thích cậu từ rất lâu rồi. Tớ không giỏi nói lời hoa mỹ, nên tớ gửi gắm vào từng dòng code này... Cậu làm 'người thương' của tớ nhé?";

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Tạo tọa độ hình trái tim
    for (let i = 0; i < 5000; i++) {
        const t = Math.random() * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const z = (Math.random() - 0.5) * 5;
        heartPoints.push(new THREE.Vector3(x / 1.5, y / 1.5, z / 1.5));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(heartPoints);
    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.01; // Trái tim quay chậm
    renderer.render(scene, camera);
}

// Hiệu ứng thú tội gõ chữ
function startConfession() {
    document.getElementById('bgMusic').play();
    document.getElementById('mainBtn').style.display = 'none';
    document.getElementById('title').innerText = "Thú tội...";
    
    let i = 0;
    const p = document.getElementById('confession-text');
    function type() {
        if (i < confessionMessage.length) {
            p.innerHTML += confessionMessage.charAt(i);
            i++;
            setTimeout(type, 80);
        }
    }
    type();
    
    // Đổi màu trái tim sang hồng rực rỡ khi thú tội
    particles.material.color.setHex(0xff2d55);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();