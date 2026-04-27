//crear elementos necesarios
const numCatetoA = document.querySelector("#numCatetoA");
const numCatetoB = document.querySelector("#numCatetoB")
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function ejecutar(e) {
    e.preventDefault();
    //sqrt = raiz cuadrado
    let hipo = Math.sqrt(Math.pow(numCatetoA.value,2)+Math.pow(numCatetoB.value,2));
    
    parrafoInformacion.innerHTML = "Hipotenusa:" + hipo.toFixed(2);
        


}

//establecer eventos y funciones
btnVerificar.addEventListener("click", ejecutar);