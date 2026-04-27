const btnVerificar = document.querySelector("#btnVerificar");
const numV1 = document.querySelector("#numV1");
const numV2 = document.querySelector("#numV2");


function verificar(e) {
    e.preventDefault();
    console.log("verificando");
    let mayor = Math.max(Number(numV1.value), Number(numV2.value));
    let menor = Math.min(Number(numV1.value), Number(numV2.value));
    console.log("mayor:" + mayor);
    console.log("menor:" + menor);
    let residuomayor = 0;
    let residuomenor = 0;
    for (let i = menor; i >= 1; i--) {
        residuomayor = mayor % i;
        residuomenor = menor % i;
        console.log(mayor + " % " + i + " = " + residuomayor);
        console.log(menor + " % " + i + " = " + residuomenor);
        if (residuomayor == 0 && residuomenor == 0); {
            console.log("el MCD es:" + i);
            break;
        }
    }


}
