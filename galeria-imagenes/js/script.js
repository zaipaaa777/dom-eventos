let imagenPrincipal = document.getElementById("imagenPrincipal");
let titulo = document.getElementById("titulo");

let miniaturas = document.querySelectorAll(".miniatura");


miniaturas.forEach(function(miniatura) {

    miniatura.addEventListener("click", function() {

        
        imagenPrincipal.src = miniatura.dataset.imagen;

        
        titulo.textContent = miniatura.dataset.titulo;

       
        miniaturas.forEach(function(elemento) {
            elemento.classList.remove("activa");
        });

        
        miniatura.classList.add("activa");

    });

});