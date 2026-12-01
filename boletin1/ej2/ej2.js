formulario.boton.addEventListener("click",consultar)

function consultar() {
    let texto = formulario.provincias.options[formulario.provincias.selectedIndex].text;
    let valor = formulario.provincias.options[formulario.provincias.selectedIndex].value;
    
    console.log("Provincia: "+ texto + " "+ valor);
    
}