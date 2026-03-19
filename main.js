const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,0.1,1000);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
document.body.appendChild(renderer.domElement);

const controls=new THREE.PointerLockControls(camera,document.body);
document.body.onclick=()=>controls.lock();

camera.position.set(0,2,5);

const light=new THREE.PointLight(0xffffff,2,15);
scene.add(light);

const floor=new THREE.Mesh(
 new THREE.PlaneGeometry(100,100),
 new THREE.MeshStandardMaterial({color:0x222222})
);
floor.rotation.x=-Math.PI/2;
scene.add(floor);

const ghost=new THREE.Mesh(
 new THREE.SphereGeometry(1),
 new THREE.MeshStandardMaterial({color:0xff0000})
);
ghost.position.set(10,2,10);
scene.add(ghost);

const ambient=new Audio("assets/ambient.wav");
ambient.loop=true;
ambient.play();

const jumpSound=new Audio("assets/jumpscare.wav");

let keys={};
document.addEventListener("keydown",e=>keys[e.key.toLowerCase()]=true);
document.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);

let ghostSpeed=0.01;

const recognition=new (window.SpeechRecognition||window.webkitSpeechRecognition)();
recognition.continuous=true;
recognition.onresult=e=>{
 let text=e.results[e.results.length-1][0].transcript.toLowerCase();
 if(text.includes("hello")) ghostSpeed=0.08;
 if(text.includes("go away")) ghostSpeed=0.01;
 if(text.includes("help")) jumpscare();
};
recognition.start();

function jumpscare(){
 document.getElementById("jumpscare").style.display="block";
 jumpSound.play();
 setTimeout(()=>location.reload(),1500);
}

function animate(){
 requestAnimationFrame(animate);

 if(keys["w"]) controls.moveForward(0.1);
 if(keys["s"]) controls.moveForward(-0.1);
 if(keys["a"]) controls.moveRight(-0.1);
 if(keys["d"]) controls.moveRight(0.1);

 light.position.copy(camera.position);

 ghost.position.x+=(camera.position.x-ghost.position.x)*ghostSpeed;
 ghost.position.z+=(camera.position.z-ghost.position.z)*ghostSpeed;

 if(camera.position.distanceTo(ghost.position)<2) jumpscare();

 document.getElementById("batteryUI").innerText="🔋100%";

 renderer.render(scene,camera);
}
animate();
