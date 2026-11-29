let tarea = document.getElementById("tarea");
let prioridad = document.getElementById("prioridad");
let agregar = document.getElementById("agregar");

let listaTareas = document.getElementById("listaTareas");
let contador = document.getElementById("contador");
let mensaje = document.getElementById("mensaje");

let todas = document.getElementById("todas");
let pendientes = document.getElementById("pendientes");
let completadas = document.getElementById("completadas");


let tareas = [];


let filtroActual = "todas";


agregar.addEventListener("click", function() {

    let nombre = tarea.value.trim();
    let nivel = prioridad.value;

    if (nombre === "") {
        mensaje.textContent = "Escribe una tarea.";
        return;
    }

    
    let nuevaTarea = {
        nombre: nombre,
        prioridad: nivel,
        completada: false
    };

   
    tareas.push(nuevaTarea);

    tarea.value = "";
    mensaje.textContent = "";

    mostrarTareas();

});


function mostrarTareas() {

    listaTareas.innerHTML = "";

    
    tareas.forEach(function(elemento, indice) {

        
        if (filtroActual === "pendientes" && elemento.completada) {
            return;
        }

        if (filtroActual === "completadas" && !elemento.completada) {
            return;
        }

        let nuevaFila = document.createElement("li");

       
        if (elemento.completada) {
            nuevaFila.classList.add("completada");
        }

        
        let nombreTarea = document.createElement("span");
        nombreTarea.textContent = elemento.nombre;

        
        let nivelPrioridad = document.createElement("span");
        nivelPrioridad.textContent = elemento.prioridad;
        nivelPrioridad.classList.add("prioridad");
        nivelPrioridad.classList.add(elemento.prioridad.toLowerCase());

        
        let botonCompletar = document.createElement("button");
        botonCompletar.textContent = elemento.completada ? "Completada" : "Completar";
        botonCompletar.classList.add("btnCompletar");

        botonCompletar.addEventListener("click", function() {

            elemento.completada = true;

            mostrarTareas();

        });

        
        let botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("btnEliminar");

        botonEliminar.addEventListener("click", function() {

            tareas.splice(indice, 1);

            mostrarTareas();

        });

        
        nuevaFila.title = "Tarea: " + elemento.nombre + " | Prioridad: " + elemento.prioridad;

        
        nuevaFila.appendChild(nombreTarea);
        nuevaFila.appendChild(nivelPrioridad);
        nuevaFila.appendChild(botonCompletar);
        nuevaFila.appendChild(botonEliminar);

        listaTareas.appendChild(nuevaFila);

    });

    
    let cantidadPendientes = 0;

    tareas.forEach(function(elemento) {

        if (!elemento.completada) {
            cantidadPendientes++;
        }

    });

    contador.textContent = cantidadPendientes;

}


todas.addEventListener("click", function() {

    filtroActual = "todas";
    mostrarTareas();

});


pendientes.addEventListener("click", function() {

    filtroActual = "pendientes";
    mostrarTareas();

});


completadas.addEventListener("click", function() {

    filtroActual = "completadas";
    mostrarTareas();

});