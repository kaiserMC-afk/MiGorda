/* =========================================================
   KITTY RUNNER
   ========================================================= */

/* ---------------------------------------------------------
   IMÁGENES
   --------------------------------------------------------- */

// PONÉ ACÁ LOS NOMBRES REALES DE TUS PNG
const OBSTACLES = [
  {
    image: "images4/obstaculo1.gif",
    width: 110,
    height: 110,
    offsetY: 10,
    hitboxWidth: 85,
    hitboxHeight: 90
  },

{
  image: "images4/obstaculo2.png",

  // Tamaño visual
  width: 70,
  height: 70,

  // Ajuste vertical de la imagen
  offsetY: 15,

  // HITBOX
  hitboxWidth: 35,
  hitboxHeight: 55,

  // Posición de la hitbox
  hitboxOffsetX: 17,
  hitboxOffsetY: 15
},

  {
    image: "images4/obstaculo3.png",
    width: 150,
    height: 170,
    offsetY: 15,
    hitboxWidth: 110,
    hitboxHeight: 150
  },

  {
    image: "images4/obstaculo4.png",
    width: 150,
    height: 170,
    offsetY: 15,
    hitboxWidth: 110,
    hitboxHeight: 150
  }
  
];
const CINNAMOROLL_IMAGES = [
  "images4/cinnamo1.gif",
  "images4/cinnamo2.gif",
  "images4/cinnamo3.gif"
];
const CLOUD_IMAGES = [
  "images4/cloud1.gif",
  "images4/cloud2.gif",
];

let lastCloudImage = -1;


/* ---------------------------------------------------------
   CONFIGURACIÓN
   --------------------------------------------------------- */

const CONFIG = {
  targetScore: 5000,

  startSpeed: 360,
  maxSpeed: 600,
  acceleration: 16,

  gravity: 2100,

// Fuerza inicial del salto
jumpVelocity: -600,

// Altura máxima que puede alcanzar manteniendo apretado
maxJumpVelocity: -1050,

// Fuerza adicional mientras mantenemos apretado
jumpHoldForce: -1500,

  groundHeight: 115,

  playerWidth: 150,
  playerHeight: 150,

  obstacleMinGap: 600,
  obstacleMaxGap: 950,

  cinnamonrollCount: 8,

  cloudMinGap: 1200,
  cloudMaxGap: 2200
};


/* ---------------------------------------------------------
   ELEMENTOS
   --------------------------------------------------------- */

const giftButton = document.getElementById("giftButton");
const welcome = document.getElementById("welcome");
const startButton = document.getElementById("startButton");
const returnHomeButton =
    document.getElementById("returnHomeButton");

const backgroundMusic =
  document.getElementById("backgroundMusic");

const count3Sound =
  document.getElementById("count3Sound");

const count2Sound =
  document.getElementById("count2Sound");

const count1Sound =
  document.getElementById("count1Sound");

const goSound =
  document.getElementById("goSound");

const jumpSound =
  document.getElementById("jumpSound");

const deathSound =
  document.getElementById("deathSound");

const winSound =
  document.getElementById("winSound");

const game = document.getElementById("game");
const world = document.getElementById("world");

const countdown = document.getElementById("countdown");

const player = document.getElementById("player");
const playerRun = document.getElementById("playerRun");
const playerJump = document.getElementById("playerJump");

const objects = document.getElementById("objects");
const cloudLayer = document.getElementById("cloudLayer");

const scoreEl = document.getElementById("score");

const finish = document.getElementById("finish");

const gameMessage = document.getElementById("gameMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const restartButton = document.getElementById("restartButton");


/* ---------------------------------------------------------
   RUTAS DE KITTY
   --------------------------------------------------------- */

playerRun.src = "images4/kittyrun.png";
playerJump.src = "images4/kittyjump.png";


/* ---------------------------------------------------------
   ESTADO
   --------------------------------------------------------- */

let state = "idle";

let animationId = null;
let lastTime = 0;

let speed = CONFIG.startSpeed;

let distance = 0;
let score = 0;


/* ---------------------------------------------------------
   KITTY
   --------------------------------------------------------- */

let playerY = 0;
let playerVelocity = 0;
let jumping = false;
let jumpHeld = false;


/* ---------------------------------------------------------
   OBJETOS
   --------------------------------------------------------- */

let objectsState = [];

let nextObstacleDistance = 0;
let finishX = 0;

let cinnamonrollsSpawned = 0;


/* ---------------------------------------------------------
   NUBES
   --------------------------------------------------------- */

let cloudsState = [];

let nextCloudDistance = 0;


/* =========================================================
   UTILIDADES
   ========================================================= */

function random(min, max) {
  return Math.random() * (max - min) + min;
}


function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function playSound(sound) {

  sound.currentTime = 0;

  sound.play().catch(() => {});
}


/* =========================================================
   REGALO
   ========================================================= */

giftButton.addEventListener("click", () => {

  giftButton.classList.add("hidden");

  welcome.classList.remove("hidden");


  // 🎵 Iniciar música
  backgroundMusic.currentTime = 0;

  backgroundMusic.volume = 0.4;

  backgroundMusic.play().catch(() => {
    console.log("No se pudo reproducir la música.");
  });

});


/* =========================================================
   COMENZAR
   ========================================================= */

startButton.addEventListener("click", async () => {

  welcome.classList.add("hidden");
  game.classList.remove("hidden");

  await countdownStart();

  startGame();
});


/* =========================================================
   REINICIAR
   ========================================================= */

restartButton.addEventListener("click", async () => {

  gameMessage.classList.add("hidden");

  await countdownStart();

  startGame();
});


/* =========================================================
   CUENTA REGRESIVA
   ========================================================= */

async function countdownStart() {

  state = "countdown";

  countdown.classList.remove("hidden");


  // 3
  countdown.textContent = "3";

  count3Sound.currentTime = 0;
  count3Sound.play().catch(() => {});

  await wait(800);


  // 2
  countdown.textContent = "2";

  count2Sound.currentTime = 0;
  count2Sound.play().catch(() => {});

  await wait(800);


  // 1
  countdown.textContent = "1";

  count1Sound.currentTime = 0;
  count1Sound.play().catch(() => {});

  await wait(800);


  // GO
  countdown.textContent = "♡";

  goSound.currentTime = 0;
  goSound.play().catch(() => {});

  await wait(500);


  countdown.classList.add("hidden");
}


/* =========================================================
   LIMPIAR TODO
   ========================================================= */

function clearGame() {

  // Eliminar obstáculos
  for (const obj of objectsState) {
    if (obj.el) {
      obj.el.remove();
    }
  }

  objectsState = [];

  // Eliminar nubes
  for (const cloud of cloudsState) {
    if (cloud.el) {
      cloud.el.remove();
    }
  }

  cloudsState = [];

  // Limpiar HTML por las dudas
  objects.innerHTML = "";
  cloudLayer.innerHTML = "";

  // Reset Kitty
  playerY = 0;
  playerVelocity = 0;
  jumping = false;

  player.classList.remove("jumping");
  player.style.transform = "translateY(0px)";
}


/* =========================================================
   INICIAR JUEGO
   ========================================================= */

function startGame() {

  // Cancelar cualquier animación anterior
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  // Limpiar partida anterior
  clearGame();

  // Estado
  state = "playing";

  // Tiempo
  lastTime = performance.now();

  // Velocidad
  speed = CONFIG.startSpeed;

  // Distancia
  distance = 0;

  // Score
  score = 0;
  scoreEl.textContent = "0000";

  // Cinnamoroll
  cinnamonrollsSpawned = 0;

  // Próximo obstáculo
  nextObstacleDistance = random(
    CONFIG.obstacleMinGap,
    CONFIG.obstacleMaxGap
  );

// Posición inicial de la meta
finishX =
  world.clientWidth +
  CONFIG.targetScore * 10;

finish.style.left =
  `${finishX}px`;

finish.style.right =
  "auto";

finish.classList.remove("hidden");

// Comenzar loop
animationId = requestAnimationFrame(gameLoop);

}


/* =========================================================
   LOOP PRINCIPAL
   ========================================================= */

function gameLoop(now) {

  // SI NO ESTÁ JUGANDO, NO HACEMOS ABSOLUTAMENTE NADA
  if (state !== "playing") {
    animationId = null;
    return;
  }

  let dt = (now - lastTime) / 1000;

  // Evitar saltos enormes si se pausa el navegador
  dt = Math.min(dt, 0.033);

  lastTime = now;

  update(dt);
  render();

  // Solo crear otro frame si seguimos jugando
  if (state === "playing") {
    animationId = requestAnimationFrame(gameLoop);
  } else {
    animationId = null;
  }
}


/* =========================================================
   UPDATE GENERAL
   ========================================================= */

function update(dt) {

  speed += CONFIG.acceleration * dt;

  speed = Math.min(
    speed,
    CONFIG.maxSpeed
  );

  distance += speed * dt;

  score = Math.floor(distance / 10);

  score = Math.min(
    score,
    CONFIG.targetScore
  );

  scoreEl.textContent =
    String(score).padStart(4, "0");

  updatePlayer(dt);

  updateAllObjects(dt);

  updateCinnamorolls(dt);

  updateClouds(dt);

  updateFinish(dt);
}


/* =========================================================
   KITTY - FÍSICA
   ========================================================= */

function updatePlayer(dt) {

  // Kitty está en el suelo
  if (!jumping) {

    playerY = 0;
    playerVelocity = 0;

    return;
  }


  // ==========================================
  // SALTO VARIABLE
  // ==========================================

  // Mientras mantenés apretado,
  // Kitty recibe impulso extra hacia arriba.
  if (
    jumpHeld &&
    playerVelocity > CONFIG.maxJumpVelocity
  ) {

    playerVelocity +=
      CONFIG.jumpHoldForce * dt;
  }


  // ==========================================
  // GRAVEDAD
  // ==========================================

  playerVelocity +=
    CONFIG.gravity * dt;


  // ==========================================
  // MOVIMIENTO VERTICAL
  // ==========================================

  playerY +=
    playerVelocity * dt;


  // ==========================================
  // ATERRIZAJE
  // ==========================================

  if (playerY >= 0) {

    playerY = 0;

    playerVelocity = 0;

    jumping = false;

    jumpHeld = false;

    player.classList.remove("jumping");
  }
}



/* =========================================================
   KITTY - RENDER
   ========================================================= */

function render() {

  player.style.transform =
    `translateY(${playerY}px)`;
}


/* =========================================================
   SALTO
   ========================================================= */

function jump() {

  if (state !== "playing") {
    return;
  }

  if (jumping) {
    return;
  }


  jumping = true;

  playSound(jumpSound);


  playerVelocity =
    CONFIG.jumpVelocity;

  player.classList.add("jumping");
}


/* =========================================================
   TECLADO
   ========================================================= */

window.addEventListener("keydown", event => {

  // Solo Space y flecha arriba
  if (
    event.code !== "Space" &&
    event.code !== "ArrowUp"
  ) {
    return;
  }


  event.preventDefault();


  /*
    Si recién apretamos la tecla,
    iniciar el salto.

    event.repeat evita que el navegador
    intente hacer varios saltos.
  */

  if (!event.repeat) {
    jump();
  }


  /*
    Mientras la tecla siga apretada,
    jumpHeld permanece true.
  */

  jumpHeld = true;
});


window.addEventListener("keyup", event => {

  if (
    event.code !== "Space" &&
    event.code !== "ArrowUp"
  ) {
    return;
  }


  event.preventDefault();


  /*
    Soltamos la tecla:
    deja de recibir impulso adicional.
  */

  jumpHeld = false;
});


/* =========================================================
   CLICK / TOUCH
   ========================================================= */

game.addEventListener("pointerdown", event => {

  // No saltar al tocar botones
  if (event.target.closest("button")) {
    return;
  }


  // Estamos manteniendo click/touch
  jumpHeld = true;


  // Iniciar salto
  jump();
});


game.addEventListener("pointerup", () => {

  // Soltamos click/touch
  jumpHeld = false;
});


game.addEventListener("pointercancel", () => {

  jumpHeld = false;
});


game.addEventListener("pointerleave", () => {

  jumpHeld = false;
});


/* =========================================================
   OBSTÁCULOS
   ========================================================= */

function updateObstacles(dt) {

  nextObstacleDistance -= speed * dt;


  // Crear nuevo obstáculo
if (
  nextObstacleDistance <= 0 &&
  finishX > world.clientWidth + 600
) {

    spawnObstacle();

    nextObstacleDistance = random(
      CONFIG.obstacleMinGap,
      CONFIG.obstacleMaxGap
    );
  }


  // Mover obstáculos
  for (
    let i = objectsState.length - 1;
    i >= 0;
    i--
  ) {

    const obj = objectsState[i];

    obj.x -= speed * dt;


    // Posición visual
    obj.el.style.transform =
      `translateX(${obj.x}px)`;


    // Salió de pantalla
    if (obj.x < -200) {

      obj.el.remove();

      objectsState.splice(i, 1);

      continue;
    }


    // Colisión
    if (checkCollision(obj)) {

      crash();

      return;
    }
  }
}


/* =========================================================
   CREAR OBSTÁCULO
   ========================================================= */

function spawnObstacle() {

  // Elegir un obstáculo al azar
  const config =
    OBSTACLES[
      Math.floor(
        Math.random() * OBSTACLES.length
      )
    ];


  // Crear elemento
  const el =
    document.createElement("div");


  el.className =
    "obstacle";


  // Tamaño individual
  el.style.width =
    `${config.width}px`;

  el.style.height =
    `${config.height}px`;


  // Posición en el suelo
  el.style.left =
    "0px";

  el.style.bottom =
    `${CONFIG.groundHeight}px`;


  // Imagen
  el.innerHTML = `
    <img
      src="${config.image}"
      alt=""
      style="
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
        transform: translateY(${config.offsetY}px);
      "
    >
  `;


  // Posición inicial fuera de pantalla
  const x =
    world.clientWidth + 80;


  // Agregar al juego
  objects.appendChild(el);


  // Guardar información del obstáculo
  objectsState.push({

    type: "obstacle",

    el: el,

    x: x,

    y: 0,

    // Tamaño visual
    width: config.width,
    height: config.height,

    // Tamaño de la hitbox
    hitboxWidth:
      config.hitboxWidth,

    hitboxHeight:
      config.hitboxHeight

  });
}


/* =========================================================
   CINNAMOROLL
   ========================================================= */

function updateCinnamorolls(dt) {

  if (
    cinnamonrollsSpawned >=
    CONFIG.cinnamonrollCount
  ) {
    return;
  }

  const cinnamoSpacing =
    CONFIG.targetScore /
    (CONFIG.cinnamonrollCount + 1);

  const nextCinnamoScore =
    cinnamoSpacing *
    (cinnamonrollsSpawned + 1);

  if (
    score >= nextCinnamoScore
  ) {

    spawnCinnamoroll();

    cinnamonrollsSpawned++;
  }
}


/* =========================================================
   CREAR CINNAMOROLL
   ========================================================= */

function spawnCinnamoroll() {

  const el = document.createElement("div");

  el.className = "cinnamonroll";


  // Elegir una imagen aleatoria
  const image =
    CINNAMOROLL_IMAGES[
      Math.floor(
        Math.random() * CINNAMOROLL_IMAGES.length
      )
    ];


  el.innerHTML = `
    <img
      src="${image}"
      alt=""
    >
  `;


  // ==========================================
  // POSICIÓN INICIAL
  // ==========================================

  const x =
    world.clientWidth + 100;

  const y =
    random(220, 340);


  // ==========================================
  // TAMAÑO
  // ==========================================

  const width = 150;
  const height = 150;


  // ==========================================
  // POSICIÓN CSS
  // ==========================================

  el.style.position = "absolute";

  el.style.left = "0px";
  el.style.top = "0px";

  el.style.width =
    `${width}px`;

  el.style.height =
    `${height}px`;


  // Agregar al mundo
  objects.appendChild(el);


  // ==========================================
  // ESTADO
  // ==========================================

  objectsState.push({

    type: "cinnamonroll",

    el: el,

    x: x,

    y: y,

    baseY: y,

    width: width,

    height: height,

    time: Math.random() * 10

  });


  // Aplicar inmediatamente la posición
  el.style.transform =
    `translate(${x}px, ${y}px)`;
}


/* =========================================================
   MOVER CINNAMOROLL
   ========================================================= */

function updateCinnamorollObject(obj, dt) {

  obj.time += dt;

  // Mantener siempre la altura inicial
  // y hacer una pequeña oscilación vertical.
  const floatingY =
    obj.baseY +
    Math.sin(obj.time * 3) * 15;

  obj.y = floatingY;

  obj.x -= speed * dt;

  obj.el.style.transform =
    `translate(${obj.x}px, ${obj.y}px)`;
}


/* =========================================================
   NUBES
   ========================================================= */

function updateClouds(dt) {

  nextCloudDistance -= speed * dt;


  // Crear nube
  if (nextCloudDistance <= 0) {

    spawnCloud();

    nextCloudDistance = random(
      CONFIG.cloudMinGap,
      CONFIG.cloudMaxGap
    );
  }


  // Mover nubes
  for (
    let i = cloudsState.length - 1;
    i >= 0;
    i--
  ) {

    const cloud =
      cloudsState[i];


    cloud.x -=
      speed * 0.45 * dt;


    cloud.el.style.transform =
      `translateX(${cloud.x}px)`;


    if (cloud.x < -300) {

      cloud.el.remove();

      cloudsState.splice(i, 1);
    }
  }
}

function updateFinish(dt) {

  finishX -= speed * dt;

  finish.style.left =
    `${finishX}px`;

  const playerX =
    world.clientWidth * 0.12;

  if (
    finishX <=
    playerX + CONFIG.playerWidth
  ) {

    finishGame();

  }
}


/* =========================================================
   CREAR NUBE
   ========================================================= */

/* =========================================================
   CREAR NUBE
   ========================================================= */

function spawnCloud() {

  const el =
    document.createElement("div");

  el.className = "cloud";


  // ==========================================
  // ELEGIR NUBE
  // ==========================================

  let imageIndex;

  do {

    imageIndex =
      Math.floor(
        Math.random() *
        CLOUD_IMAGES.length
      );

  } while (
    CLOUD_IMAGES.length > 1 &&
    imageIndex === lastCloudImage
  );


  lastCloudImage =
    imageIndex;


  const image =
    CLOUD_IMAGES[imageIndex];


  // ==========================================
  // IMAGEN
  // ==========================================

  el.innerHTML = `
    <img
      src="${image}"
      alt=""
      onerror="this.style.display='none'"
    >
  `;


  // ==========================================
  // POSICIÓN
  // ==========================================

  const x =
    world.clientWidth + 150;

  const y =
    random(70, 280);


  el.style.left =
    "0px";

  el.style.top =
    `${y}px`;


  // ==========================================
  // AGREGAR
  // ==========================================

  cloudLayer.appendChild(el);


  cloudsState.push({

    el: el,

    x: x

  });
}


/* =========================================================
   COLISIONES
   ========================================================= */

function checkCollision(obj) {

  // Posición REAL de Kitty en pantalla
  const playerRect =
    player.getBoundingClientRect();


  // Posición REAL del obstáculo
  const objectRect =
    obj.el.getBoundingClientRect();


  // =====================================================
  // HITBOX DE KITTY
  // =====================================================

  const playerLeft =
    playerRect.left + 15;

  const playerRight =
    playerRect.right - 15;

  const playerTop =
    playerRect.top + 12;

  const playerBottom =
    playerRect.bottom - 8;


  // =====================================================
  // OBSTÁCULO
  // =====================================================

  if (obj.type === "obstacle") {

    /*
      Cada obstáculo puede tener
      una hitbox diferente.
    */

    const hitboxWidth =
      obj.hitboxWidth ||
      obj.width * 0.75;

    const hitboxHeight =
      obj.hitboxHeight ||
      obj.height * 0.75;


    /*
      Centrar la hitbox dentro
      de la imagen.
    */

    const obstacleLeft =
      objectRect.left +
      (objectRect.width - hitboxWidth) / 2;

    const obstacleRight =
      obstacleLeft +
      hitboxWidth;


    /*
      La parte inferior de la hitbox
      coincide con la base del obstáculo.
    */

    const obstacleBottom =
      objectRect.bottom;


    const obstacleTop =
      obstacleBottom -
      hitboxHeight;


    // =================================================
    // COLISIÓN
    // =================================================

    return (

      playerLeft <
      obstacleRight &&

      playerRight >
      obstacleLeft &&

      playerTop <
      obstacleBottom &&

      playerBottom >
      obstacleTop

    );
  }



  /* -------------------------------------------------------
     CINNAMOROLL
  ------------------------------------------------------- */

 if (obj.type === "cinnamonroll") {

    const objectLeft =
      objectRect.left + 7;

    const objectRight =
      objectRect.right - 7;

    const objectTop =
      objectRect.top + 7;

    const objectBottom =
      objectRect.bottom - 7;


    return (

      playerLeft <
      objectRight &&

      playerRight >
      objectLeft &&

      playerTop <
      objectBottom &&

      playerBottom >
      objectTop

    );
  }


  return false;
}


/* =========================================================
   ACTUALIZAR OBJETOS ESPECIALES
   ========================================================= */

/*
   Esta función hace que Cinnamoroll
   tenga su movimiento vertical.
*/

function updateSpecialObjects(dt) {

  for (const obj of objectsState) {

    if (
      obj.type === "cinnamonroll"
    ) {

      obj.x -= speed * dt;

      updateCinnamorollObject(
        obj,
        dt
      );
    }
  }
}


/* =========================================================
   CORRECCIÓN:
   UPDATE GENERAL DE OBJETOS
   ========================================================= */

const originalUpdateObstacles =
  updateObstacles;


function updateAllObjects(dt) {

  // ==========================================
  // CREAR OBSTÁCULOS
  // ==========================================

  nextObstacleDistance -=
    speed * dt;

  if (
    nextObstacleDistance <= 0 &&
    finishX > world.clientWidth + 600
  ) {

    spawnObstacle();

    nextObstacleDistance =
      random(
        CONFIG.obstacleMinGap,
        CONFIG.obstacleMaxGap
      );
  }


  // ==========================================
  // MOVER OBJETOS
  // ==========================================

  for (
    let i = objectsState.length - 1;
    i >= 0;
    i--
  ) {

    const obj =
      objectsState[i];


    // Movimiento horizontal
    obj.x -=
      speed * dt;


    // ========================================
    // CINNAMOROLL
    // ========================================

    if (
      obj.type === "cinnamonroll"
    ) {

      obj.time += dt;

      obj.y =
        obj.baseY +
        Math.sin(
          obj.time * 3
        ) * 15;


      obj.el.style.transform =
        `translate(${obj.x}px, ${obj.y}px)`;

    }

    // ========================================
    // OBSTÁCULO
    // ========================================

    else {

      obj.el.style.transform =
        `translateX(${obj.x}px)`;
    }


    // ========================================
    // ELIMINAR
    // ========================================

    if (
      obj.x < -250
    ) {

      obj.el.remove();

      objectsState.splice(
        i,
        1
      );

      continue;
    }


    // ========================================
    // COLISIÓN
    // ========================================

    if (
      checkCollision(obj)
    ) {

      crash();

      return;
    }
  }
}


/* =========================================================
   USAR SISTEMA ÚNICO DE OBJETOS
   ========================================================= */

function updateObjects(dt) {

  updateAllObjects(dt);
}


/* =========================================================
   MORIR
========================================================= */

function crash() {

  /*
    MUY IMPORTANTE:
    cambiamos el estado primero.
  */

  if (
    state !== "playing"
  ) {
    return;
  }


  state = "crashed";

  playSound(deathSound);


  /*
    Cancelar loop.
  */

  if (
    animationId !== null
  ) {

    cancelAnimationFrame(
      animationId
    );

    animationId = null;
  }


  /*
    Congelar física.
  */

  jumping = false;

  playerVelocity = 0;


  /*
    Mantener a Kitty exactamente
    donde murió.
  */

  player.style.transform =
    `translateY(${playerY}px)`;


  /*
    Mostrar cartel.
  */

  messageTitle.textContent =
    "¡Cuidado! 💗";


  messageText.textContent =
    `Kitty llegó a ${score} puntos. ¡Intentémoslo otra vez!`;


  gameMessage.classList.remove(
    "hidden"
  );
}


/* =========================================================
   GANAR
========================================================= */

function finishGame() {

  if (
    state !== "playing"
  ) {
    return;
  }


  /*
    Detener inmediatamente.
  */

  state = "finished";

  playSound(winSound);


  if (
    animationId !== null
  ) {

    cancelAnimationFrame(
      animationId
    );

    animationId = null;
  }


  /*
    Score final.
  */

  score =
    CONFIG.targetScore;

  scoreEl.textContent =
    "1000";


  /*
    Mostrar meta.
  */

  finish.classList.remove(
    "hidden"
  );


  /*
    Mensaje.
  */

  messageTitle.textContent =
    "¡Llegaste! 🎀";


  messageText.textContent =
    "Kitty llegó hasta el final. Sabía que lo ibas a conseguir 💗✨";


  gameMessage.classList.remove(
    "hidden"
  );

  
}

/* =========================================================
   ESCAPE - VOLVER AL INICIO
   ========================================================= */

window.addEventListener("keydown", function(event) {

  if (event.key !== "Escape") {
    return;
  }

  event.preventDefault();

  // Cancelar el loop del juego
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  // Detener completamente la partida
  state = "idle";

  // Limpiar obstáculos, nubes y Kitty
  clearGame();

  // Resetear variables
  distance = 0;
  score = 0;
  speed = CONFIG.startSpeed;

  cinnamonrollsSpawned = 0;
  nextObstacleDistance = 0;
  nextCloudDistance = 0;

  scoreEl.textContent = "0000";

  // Ocultar todo lo relacionado al juego
  gameMessage.classList.add("hidden");
  countdown.classList.add("hidden");
  game.classList.add("hidden");

  // Mostrar nuevamente la pantalla inicial
  welcome.classList.remove("hidden");

});

/* =========================================================
   VOLVER A LA PÁGINA PRINCIPAL
========================================================= */

if (returnHomeButton) {

    returnHomeButton.addEventListener("click", () => {

        window.location.href = "../index.html";

    });

}