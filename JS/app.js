
// constantes para los elementos del DOM
const numeroEntrada = document.getElementById("numero");
const intentosDiv = document.getElementById("intentos");
const mensajeDiv = document.getElementById("mensaje");


// variables generador de numero mágico aleatorio entre 1 y 100
let numeroMagico = Math.floor(Math.random() * 100) + 1;

// Inicialización de intentos
let numeroIntentos = 3; 


function adivinarNumero() {
    let intento = numeroEntrada.value;   
        
    numeroIntentos = numeroIntentos - 1; 

    if (numeroIntentos >= 0) {

    if (intento == numeroMagico) {
        mensajeDiv.textContent = "¡Felicidades! Has adivinado el número mágico.";
        return;
    }

    if (numeroIntentos === 0) {
        mensajeDiv.textContent = "¡Has perdido! El número mágico era: " + numeroMagico;
        intentosDiv.textContent = "Intentos restantes: " + numeroIntentos;
        return;
    }

    if (intento < numeroMagico) {
        mensajeDiv.textContent = "El número mágico es mayor. Te quedan " + numeroIntentos + " intentos.";
    } 
    
    else {
        mensajeDiv.textContent = "El número mágico es menor. Te quedan " + numeroIntentos + " intentos.";
    }
    
    intentosDiv.textContent = "Intentos restantes: " + numeroIntentos;
    numeroEntrada.value = "";   
}
}



function reiniciarJuego() {
    numeroMagico = Math.floor(Math.random() * 100) + 1;
    numeroIntentos = 3; 
    intentosDiv.textContent = "Intentos restantes: " + numeroIntentos;
    mensajeDiv.textContent = "";
    numeroEntrada.value = "";
}

