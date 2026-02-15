  const aceptar = document.querySelector(".aceptar");
    const rechazar = document.querySelector(".rechazar");

    aceptar.addEventListener("click", () => {
        window.location.href = "advertencia.html";
    });

    let escala = 1; // tamaño inicial

    function moverBoton() {

        // Se mueve
        rechazar.style.position = "absolute";
        rechazar.style.top = Math.random() * (window.innerHeight - 60) + "px";
        rechazar.style.left = Math.random() * (window.innerWidth - 160) + "px";

        // Disminuye progresivamente
        escala -= 0.1;  // cada intento reduce 10%

        if (escala < 0.2) {
            escala = 0.2; // límite mínimo para que no desaparezca totalmente
        }

        rechazar.style.transform = `scale(${escala})`;
    }

    // PC
    rechazar.addEventListener("mouseover", moverBoton);

    // Android
    rechazar.addEventListener("touchstart", moverBoton);