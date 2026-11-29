let formulario = document.getElementById("formulario");

let nombre = document.getElementById("nombre");
let correo = document.getElementById("correo");
let edad = document.getElementById("edad");

let errorNombre = document.getElementById("errorNombre");
let errorCorreo = document.getElementById("errorCorreo");
let errorEdad = document.getElementById("errorEdad");

let mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorEdad.textContent = "";
    mensaje.textContent = "";

    let nombreValor = nombre.value.trim();
    let correoValor = correo.value.trim();
    let edadValor = edad.value;

    let formularioValido = true;

    
    if (nombreValor === "") {
        errorNombre.textContent = "Escribe tu nombre.";
        formularioValido = false;
    }

    
    if (correoValor === "" || !correoValor.includes("@")) {
        errorCorreo.textContent = "Escribe un correo válido.";
        formularioValido = false;
    }

    
    if (edadValor === "") {
        errorEdad.textContent = "Escribe tu edad.";
        formularioValido = false;
    } else if (Number(edadValor) < 18) {
        errorEdad.textContent = "Debes tener 18 años o más.";
        formularioValido = false;
    }

    
    if (formularioValido) {
        mensaje.textContent = "Registro completado correctamente.";

        formulario.reset();
    }

});