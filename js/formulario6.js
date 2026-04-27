const txtNumero = document.querySelector("#txtNumero");
const btnVerificar = document.querySelector("#btnVerificar");
const divResultado = document.querySelector("#divRespuesta");

function generarTabla(e){
    e.preventDefault();
    let tablademultiplicar="";
    let numero=Number(txtNumero.value);
    for (let index = 1; index <=10; index++) {
        tablademultiplicar += numero +"x" + index + "=" + numero*index + "<br>";
            
        
    }
    
    
    divResultado.innerHTML=tablademultiplicar;

} 
btnVerificar.addEventListener("click",generarTabla);