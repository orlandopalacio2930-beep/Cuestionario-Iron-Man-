
let formulario = document.getElementById("cuestionario");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        let puntos = 0;
        

        if (document.getElementById("iro").checked) {
            puntos++;
        }

        if (document.getElementById("em").checked) {
            puntos++;
        }

        if (document.getElementById("jarvis").checked) {
            puntos++;
        }

        if (document.getElementById("cueva").checked) {
            puntos++;
        }

        if (document.getElementById("reactor").checked) {
            puntos++;
        }

        if (document.getElementById("stark").checked) {
            puntos++;
        }

        if (document.getElementById("obadiah").checked) {
            puntos++;
        }

        if (document.getElementById("pep").checked) {
            puntos++;
        }
        if (document.getElementById("avengers").checked) {
            puntos++;
        }
        if (document.getElementById("man").checked) {
            puntos++;
        }

        localStorage.setItem("resultado", puntos);

        window.location.href = "index3.html";

    });

}

let resultado = document.getElementById("resultado");

if (resultado) {

    let puntos = localStorage.getItem("resultado");

    resultado.textContent = puntos + "/10";

}
 
