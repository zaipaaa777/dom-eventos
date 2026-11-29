let producto = document.getElementById("producto");
let boton = document.getElementById("agregar");
let lista = document.getElementById("lista");
let mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {

    let nombre = producto.value.trim();

    if (nombre === "") {
        mensaje.textContent = "Por favor, escribe un producto.";
    } else {

        let nuevoProducto = document.createElement("li");

        nuevoProducto.textContent = nombre;

        lista.appendChild(nuevoProducto);

        producto.value = "";

        mensaje.textContent = "";
    }

});