import {
    datosJsonInicial,
    localStorageKey
} from "./datos.js"
const imga = document.getElementById("a");
const imgse = document.getElementById("se");
const imgchi = document.getElementById("chi");
const imgho = document.getElementById("ho");
const imgmu = document.getElementById("mu");
const imghe = document.getElementById("he");
const imgki = document.getElementById("ki");
const imgke = document.getElementById("ke");
const imgna = document.getElementById("na");
const imgnu = document.getElementById("nu");

let intervalo;
let mostrara = true;
let mostrarchi = true;
let mostrarho = true;
let mostrarmu = true;
let mostrarhe = true;
let mostrarki = true;
let mostrarke = true;
let mostrarna = true;
let mostrarnu = true;
ComprobarJuego.addEventListener("click", () => {

const opcion = document.querySelector('input[name="eleccion"]:checked');

    if (!opcion) {
        texto.textContent = "Repite tu respuesta que esta ha sido errónea";
        return;
    }
    ComprobarJuego.disabled = true;
        intervalo = setInterval(() => {
if (mostrara) {
imga.classList.remove("hidden") 
imgse.classList.add("hidden")
imgchi.classList.add("hidden")          
imgho.classList.add("hidden")
imgmu.classList.add("hidden")
imghe.classList.add("hidden")
imgki.classList.add("hidden")
imgke.classList.add("hidden")
imgna.classList.add("hidden")
imgnu.classList.add("hidden")
} else {
imgse.classList.remove("hidden") 
imga.classList.add("hidden")
imgchi.classList.add("hidden")          
imgho.classList.add("hidden")
imgmu.classList.add("hidden")
imghe.classList.add("hidden")
imgki.classList.add("hidden")
imgke.classList.add("hidden")
imgna.classList.add("hidden")
imgnu.classList.add("hidden")
}
mostrarse = !mostrarse;
mostrara = !mostrara;
mostrarchi = !mostrarchi;
mostrarho = !mostrarho;
mostrarmu = !mostrarmu;
mostrarhe = !mostrarhe;
mostrarki = !mostrarki;
mostrarke = !mostrarke;
mostrarna = !mostrarna;
mostrarnu = !mostrarnu;

}, 200);
const tiempo = Math.floor(Math.random() * 1000) + 1000;
if (resultado === "se") {
            imga.classList.remove("hidden");
        } else {
            imgse.classList.remove("hidden");
        }

        if (opcion.value === resultado) {
            texto.textContent = "Ha salido " + resultado + ". Has ganado";
        } else {
            texto.textContent = "Ha salido " + resultado + ". Has perdido";
        }
        btnJugar.disabled = false;
});

