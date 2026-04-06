
const imprimir = () => {
    console.log("hola")
}
imprimir();




(
    ()=>{
        console.log("otra funcion")
    }
)();

nombre();
function nombre(){
    console.log("funcion nombrada")
}


saludo("fulanito")

function saludo(name){
    console.log(`hola ${name}`)
}



function clase(alumnoA, alumnoB, alumnoC){
    console.log(`hola ${alumnoA}`)
    console.log(`hola ${alumnoB}`)
    console.log(`hola ${alumnoC}`)
}

const std="pepito"
clase("mario", std, "carlos")

