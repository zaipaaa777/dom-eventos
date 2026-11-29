let nombre = document.getElementById("nombre");
let profesion = document.getElementById("profesion");
let foto = document.getElementById("foto");

let nombrePerfil = document.getElementById("nombrePerfil");
let profesionPerfil = document.getElementById("profesionPerfil");
let imagenPerfil = document.getElementById("imagenPerfil");


nombre.addEventListener("input", function() {
    nombrePerfil.textContent = nombre.value || "Tu nombre";
});


profesion.addEventListener("input", function() {
    profesionPerfil.textContent = profesion.value || "Tu profesión";
});


foto.addEventListener("input", function() {

    if (foto.value.trim() !== "") {
        imagenPerfil.src = foto.value;
    }

});