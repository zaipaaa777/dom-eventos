let presupuesto = document.getElementById("presupuesto");
let iniciar = document.getElementById("iniciar");

let nombreGasto = document.getElementById("nombreGasto");
let valorGasto = document.getElementById("valorGasto");
let agregar = document.getElementById("agregar");

let listaGastos = document.getElementById("listaGastos");
let mensaje = document.getElementById("mensaje");

let presupuestoInicial = document.getElementById("presupuestoInicial");
let totalGastado = document.getElementById("totalGastado");
let restante = document.getElementById("restante");
let alerta = document.getElementById("alerta");


let presupuestoTotal = 0;
let gastos = 0;


iniciar.addEventListener("click", function() {

    if (presupuesto.value === "" || Number(presupuesto.value) <= 0) {
        mensaje.textContent = "Escribe un presupuesto válido.";
        return;
    }

    presupuestoTotal = Number(presupuesto.value);

    presupuestoInicial.textContent = presupuestoTotal;

    mensaje.textContent = "Presupuesto establecido correctamente.";

    actualizarResumen();

});


agregar.addEventListener("click", function() {

    let nombre = nombreGasto.value.trim();
    let valor = Number(valorGasto.value);

    if (presupuestoTotal <= 0) {
        mensaje.textContent = "Primero establece tu presupuesto.";
        return;
    }

    if (nombre === "" || valorGasto.value === "" || valor <= 0) {
        mensaje.textContent = "Completa correctamente los datos del gasto.";
        return;
    }

   
    let nuevoGasto = document.createElement("li");

    nuevoGasto.textContent = nombre + ": $" + valor;

    listaGastos.appendChild(nuevoGasto);

    
    gastos = gastos + valor;

   
    nombreGasto.value = "";
    valorGasto.value = "";

    mensaje.textContent = "";

   
    actualizarResumen();

});


function actualizarResumen() {

    let dineroRestante = presupuestoTotal - gastos;

    totalGastado.textContent = gastos;

    restante.textContent = dineroRestante;

   
    if (dineroRestante < 0) {

        restante.classList.add("negativo");

        alerta.textContent = "Has superado tu presupuesto.";

    } else {

        restante.classList.remove("negativo");

        alerta.textContent = "";

    }

}