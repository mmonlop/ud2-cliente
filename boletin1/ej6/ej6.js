cuadrado.addEventListener("mouseenter", color)
cuadrado.addEventListener("mouseleave", colorFuera)

let salida = document.getElementById("salida")


function mostrarPosicion(even) {

    posX = even.clientX
    posY = even.clientY


    salida.innerHTML = "X: "+ posX + " Y: "+ posY
}

function color() {
    cuadrado = document.getElementById("cuadrado")

    cuadrado.classList.add('amarillo')
    
}

function colorFuera() {
    cuadrado = document.getElementById("cuadrado")
    
    cuadrado.classList.remove('amarillo')

    salida.innerHTML = " "
}

function mostrarTecla(even) {
    salida = even
}