document.addEventListener("DOMContentLoaded", () => {

    const revelarBtnNormal = document.getElementById("revelarBtnNormal");
    const revelarBtnMinecraft = document.getElementById("revelarBtnMinecraft");
    const book = document.querySelector(".book");

    function envolverTexto(elemento) {
        const nodos = [...elemento.childNodes];

        nodos.forEach(nodo => {
            if (nodo.nodeType === 3) {
                const texto = nodo.textContent.trim();

                if (texto.length > 0) {
                    const fragmento = document.createDocumentFragment();

                    texto.split("").forEach(letra => {
                        const span = document.createElement("span");
                        span.textContent = letra;
                        span.classList.add("galactic");
                        fragmento.appendChild(span);
                    });

                    nodo.replaceWith(fragmento);
                }

            } else if (nodo.nodeType === 1) {
                envolverTexto(nodo);
            }
        });
    }

    envolverTexto(book);

    function animarCambio(destino) {
        const letras = document.querySelectorAll(".book span");

        letras.forEach((letra, index) => {
            setTimeout(() => {

                // 1️⃣ Desaparece
                letra.classList.add("fade-out");

                setTimeout(() => {

                    letra.classList.remove("galactic", "normal", "minecraft");

                    letra.classList.add(destino);

                    letra.classList.remove("fade-out");

                }, 350);

            }, index * 60);
        });
    }

    revelarBtnNormal.addEventListener("click", () => {
        animarCambio("normal");
    });

    revelarBtnMinecraft.addEventListener("click", () => {
        animarCambio("minecraft");
    });

});