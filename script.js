/* =====================================================
   NAVEGACIÓN PRINCIPAL
===================================================== */

const pages =
    document.querySelectorAll(".page");

const navButtons =
    document.querySelectorAll(".nav-button");


function mostrarPagina(nombre) {

    pages.forEach(function(page) {

        page.classList.remove("page-active");

    });


    const pagina =
        document.getElementById(nombre);


    if (!pagina) {
        return;
    }


    pagina.classList.add("page-active");


    navButtons.forEach(function(button) {

        button.classList.remove("active");

    });


    const boton =
        document.querySelector(
            `.nav-button[data-page="${nombre}"]`
        );


    if (boton) {

        boton.classList.add("active");

    }


    window.scrollTo({
    top: 0,
    behavior: "auto"
});
}


/* =====================================================
   NAVBAR
===================================================== */

navButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            mostrarPagina(
                button.dataset.page
            );

        }
    );

});


/* =====================================================
   BOTONES INTERNOS
===================================================== */

const navigationButtons =
    document.querySelectorAll(
        "[data-go-to]"
    );


navigationButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            mostrarPagina(
                button.dataset.goTo
            );

        }
    );

});


/* =====================================================
   LOVE SECTION
===================================================== */

const loveSection =
    document.getElementById(
        "love-section"
    );


if (loveSection) {

    const loveObserver =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        loveSection.classList.add(
                            "visible"
                        );

                    }

                });

            },
            {
                threshold: .18
            }
        );


    loveObserver.observe(
        loveSection
    );

}


/* =====================================================
   REGALO
===================================================== */

const giftSection =
    document.getElementById(
        "gift-section"
    );


if (giftSection) {

    const giftObserver =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        giftSection.classList.add(
                            "visible"
                        );

                    }

                });

            },
            {
                threshold: .12
            }
        );


    giftObserver.observe(
        giftSection
    );

}


/* =====================================================
   BOTÓN REGALO
===================================================== */

const giftButton =
    document.getElementById(
        "gift-button"
    );


if (giftButton) {

    giftButton.addEventListener(
        "click",
        function() {

            window.location.href = "kitty-runner/index.html";

        }
    );

}


/* =====================================================
   RAZONES — FLIP CARDS
===================================================== */

const flipCards =
    document.querySelectorAll(
        ".flip-card"
    );


flipCards.forEach(function(card) {

    card.addEventListener(
        "click",
        function() {

            card.classList.toggle(
                "flipped"
            );

        }
    );

});


/* =====================================================
   MINI JUEGO SI / NO
===================================================== */

const noButton =
    document.getElementById(
        "no-button"
    );

const yesButton =
    document.getElementById(
        "yes-button"
    );

const yesMessage =
    document.getElementById(
        "yes-message"
    );

const answerArea =
    document.getElementById(
        "answer-area"
    );


/* =====================================================
   FUNCIÓN PARA ESCAPAR
===================================================== */

function escaparNo() {

    if (!noButton || !answerArea) {
        return;
    }

    noButton.style.position = "absolute";

    const areaWidth = answerArea.clientWidth;
    const areaHeight = answerArea.clientHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    /*
       El SI queda en el centro.
       El NO puede escapar MUCHO más lejos.
    */

    const escapeX = 350;
    const escapeY = 180;

    const centerX =
        (areaWidth - buttonWidth) / 2;

    const centerY =
        (areaHeight - buttonHeight) / 2;

    /*
       Elegimos una dirección aleatoria
       y una distancia grande.
    */

    const angle =
        Math.random() * Math.PI * 2;

    const distance =
        180 + Math.random() * 170;

    let x =
        centerX +
        Math.cos(angle) * distance;

    let y =
        centerY +
        Math.sin(angle) * distance;


    /*
       Limitamos la posición para que
       no desaparezca de la zona visible.
    */

    x = Math.max(
        -escapeX,
        Math.min(
            escapeX,
            x - centerX
        )
    ) + centerX;


    y = Math.max(
        -escapeY,
        Math.min(
            escapeY,
            y - centerY
        )
    ) + centerY;


    noButton.style.left =
        x + "px";

    noButton.style.top =
        y + "px";

    noButton.style.transform =
        "rotate(" +
        ((Math.random() * 30) - 15) +
        "deg)";
}


/* =====================================================
   ESCAPA CUANDO TE ACERCÁS
===================================================== */

if (noButton) {

    noButton.addEventListener(
        "mouseenter",
        escaparNo
    );


    noButton.addEventListener(
        "mouseover",
        escaparNo
    );


    /*
       También funciona en celular.
    */

    noButton.addEventListener(
        "touchstart",
        function(event) {

            event.preventDefault();

            escaparNo();

        }
    );

}


/* =====================================================
   SI, MUCHO
===================================================== */

if (yesButton) {

    yesButton.addEventListener(
        "click",
        function() {

            if (yesMessage) {

                yesMessage.classList.add(
                    "visible"
                );

            }


            /*
               El NO deja de escapar después
               de elegir correctamente.
            */

            if (noButton) {

                noButton.style.position =
                    "relative";

                noButton.style.left =
                    "";

                noButton.style.top =
                    "";

                noButton.style.transform =
                    "";

                noButton.style.opacity =
                    ".45";

                noButton.style.pointerEvents =
                    "none";

            }


            yesButton.innerHTML =
                "TE AMO ♡";

        }
    );

}


/* =====================================================
   RECUERDOS
===================================================== */

const memorySlides =
    document.querySelectorAll(
        ".memory-slide"
    );


let currentMemory =
    0;


let memoryTransitioning =
    false;


function cambiarRecuerdo(
    nuevoRecuerdo,
    direccionMovimiento
) {

    if (
        memoryTransitioning ||
        nuevoRecuerdo === currentMemory ||
        nuevoRecuerdo < 0 ||
        nuevoRecuerdo >= memorySlides.length
    ) {

        return;

    }


    memoryTransitioning =
        true;


    const actual =
        memorySlides[currentMemory];


    const siguiente =
        memorySlides[nuevoRecuerdo];


    actual.classList.remove(
        "active-memory"
    );


    if (
        direccionMovimiento === "next"
    ) {

        actual.classList.add(
            "slide-out-left"
        );

        siguiente.classList.add(
            "slide-in-right"
        );

    } else {

        actual.classList.add(
            "slide-out-right"
        );

        siguiente.classList.add(
            "slide-in-left"
        );

    }


    siguiente.classList.add(
        "active-memory"
    );


    setTimeout(function() {

        actual.classList.remove(
            "slide-out-left",
            "slide-out-right"
        );


        siguiente.classList.remove(
            "slide-in-left",
            "slide-in-right"
        );


        currentMemory =
            nuevoRecuerdo;


        memoryTransitioning =
            false;

    }, 700);

}


/* =====================================================
   SIGUIENTE RECUERDO
===================================================== */

const memoryNextButtons =
    document.querySelectorAll(
        "[data-memory-next]"
    );


memoryNextButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            cambiarRecuerdo(
                Number(
                    button.dataset.memoryNext
                ),
                "next"
            );

        }
    );

});


/* =====================================================
   RECUERDO ANTERIOR
===================================================== */

const memoryPrevButtons =
    document.querySelectorAll(
        "[data-memory-prev]"
    );


memoryPrevButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            cambiarRecuerdo(
                Number(
                    button.dataset.memoryPrev
                ),
                "prev"
            );

        }
    );

});


/* =====================================================
   TIMELINE
===================================================== */

const timelineItems =
    document.querySelectorAll(
        ".timeline-item"
    );


if (timelineItems.length > 0) {

    const timelineObserver =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "timeline-visible"
                        );

                    }

                });

            },
            {
                threshold: .2
            }
        );


    timelineItems.forEach(function(item) {

        timelineObserver.observe(
            item
        );

    });

}


/* =====================================================
   CONTADOR
===================================================== */

/*
   FECHA REAL:

   11 DE SEPTIEMBRE DE 2022
   00:00:00

   Si algún día querés agregar
   una hora específica, solamente
   cambiamos esta línea.
*/

const fechaInicio =
    new Date(
        "2022-09-11T00:00:00"
    );


function actualizarContador() {

    const ahora =
        new Date();


    let diferencia =
        ahora - fechaInicio;


    if (diferencia < 0) {

        diferencia = 0;

    }


    const segundo =
        1000;

    const minuto =
        segundo * 60;

    const hora =
        minuto * 60;

    const dia =
        hora * 24;


    const dias =
        Math.floor(
            diferencia / dia
        );


    const horas =
        Math.floor(
            (diferencia % dia) /
            hora
        );


    const minutos =
        Math.floor(
            (diferencia % hora) /
            minuto
        );


    const segundos =
        Math.floor(
            (diferencia % minuto) /
            segundo
        );


    const daysElement =
        document.getElementById(
            "counter-days"
        );


    const hoursElement =
        document.getElementById(
            "counter-hours"
        );


    const minutesElement =
        document.getElementById(
            "counter-minutes"
        );


    const secondsElement =
        document.getElementById(
            "counter-seconds"
        );


    if (daysElement) {

        daysElement.textContent =
            dias;

    }


    if (hoursElement) {

        hoursElement.textContent =
            String(horas).padStart(
                2,
                "0"
            );

    }


    if (minutesElement) {

        minutesElement.textContent =
            String(minutos).padStart(
                2,
                "0"
            );

    }


    if (secondsElement) {

        secondsElement.textContent =
            String(segundos).padStart(
                2,
                "0"
            );

    }

}


actualizarContador();


setInterval(
    actualizarContador,
    1000
);


/* =====================================================
   JUEGO
===================================================== */

const gameBack =
    document.getElementById(
        "game-back"
    );


if (gameBack) {

    gameBack.addEventListener(
        "click",
        function() {

            mostrarPagina(
                "inicio"
            );

        }
    );

}


/* =====================================================
   INICIO
===================================================== */

mostrarPagina("inicio");

window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});

/* =====================================================
   REPRODUCTOR DE MÚSICA
===================================================== */

const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicToggle =
    document.getElementById("musicToggle");

const musicPlayer =
    document.querySelector(".music-player");


if (
    backgroundMusic &&
    musicToggle &&
    musicPlayer
) {

    musicToggle.addEventListener(
        "click",
        () => {

            if (backgroundMusic.paused) {

                backgroundMusic
                    .play()
                    .then(() => {

                        musicToggle.textContent = "♥";

                        musicToggle.setAttribute(
                            "aria-label",
                            "Pausar música"
                        );

                        musicPlayer.classList.add(
                            "playing"
                        );

                    })
                    .catch(() => {

                        console.log(
                            "No se pudo reproducir la música."
                        );

                    });

            } else {

                backgroundMusic.pause();

                musicToggle.textContent = "▶";

                musicToggle.setAttribute(
                    "aria-label",
                    "Reproducir música"
                );

                musicPlayer.classList.remove(
                    "playing"
                );
            }

        }
    );


    backgroundMusic.volume = 0.35;


    backgroundMusic.addEventListener(
        "ended",
        () => {

            musicToggle.textContent = "▶";

            musicPlayer.classList.remove(
                "playing"
            );

        }
    );

}