botonMarcar.addEventListener("click",marcarDesmarcar)

function marcarDesmarcar() {
    formulario.verano.checked = !formulario.verano.checked
}


function addManejador() {
    let boton = document.getElementById("botonMarcar")
    boton.addEventListener("click",marcarDesmarcar)
}

function deleteManejador() {
    let boton = document.getElementById("botonMarcar")
    boton.removeEventListener("click",marcarDesmarcar)  
}