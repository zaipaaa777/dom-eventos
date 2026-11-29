let numero = document.getElementById("numero");
let boton = document.getElementById("generar");
let resultado = document.getElementById("resultado");
let mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function() {

    let valor = numero.value;

    
    resultado.innerHTML = "";
    mensaje.textContent = "";

   
    if (valor === "") {
        mensaje.textContent = "Por favor, escribe un número.";
        return;
    }

    
    let tabla = document.createElement("table");

    
    tabla.innerHTML = `
        <tr>
            <th>Multiplicación</th>
            <th>Resultado</th>
        </tr>
    `;

    
    for (let i = 1; i <= 10; i++) {

        let multiplicacion = valor * i;

        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${valor} * ${i}</td>
            <td>${multiplicacion}</td>
        `;

        tabla.appendChild(fila);
    }

    
    resultado.appendChild(tabla);

});