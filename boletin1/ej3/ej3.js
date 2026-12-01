formulario.boton.addEventListener("click",consultar)

function consultar() {
  for (let opcion of formulario.provincias.options) {
    if (opcion.selected) {
      console.log("Provincia: " + opcion.text + " - Código: " + opcion.value);
    }
  }
}