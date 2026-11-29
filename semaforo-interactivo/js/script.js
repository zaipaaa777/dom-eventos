let rojo = document.getElementById("rojo");
let amarillo = document.getElementById("amarillo");
let verde = document.getElementById("verde");

let mensaje = document.getElementById("mensaje");

let btnRojo = document.getElementById("btnRojo");
let btnAmarillo = document.getElementById("btnAmarillo");
let btnVerde = document.getElementById("btnVerde");


btnRojo.addEventListener("click", function() {

    rojo.classList.add("encendido");

    amarillo.classList.remove("encendido");
    verde.classList.remove("encendido");

    mensaje.textContent = "Detente";

});


btnAmarillo.addEventListener("click", function() {

    amarillo.classList.add("encendido");

    rojo.classList.remove("encendido");
    verde.classList.remove("encendido");

    mensaje.textContent = "Precaución";

});


btnVerde.addEventListener("click", function() {

    verde.classList.add("encendido");

    rojo.classList.remove("encendido");
    amarillo.classList.remove("encendido");

    mensaje.textContent = "Puedes avanzar";

});