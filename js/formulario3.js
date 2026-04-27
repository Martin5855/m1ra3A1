//definir un elemento de JS por cada elemento que utilizaremos de HTML
const nombre = document.querySelector("#baseNombre");
const curso = document.querySelector("#nombreCurso");
const nota1 = document.querySelector("#notaPromedio1");
const nota2 = document.querySelector("#notaPromedio2");
const nota3 = document.querySelector("#notaPromedio3");
const nota4 = document.querySelector("#notaPromedio4");
const nota5 = document.querySelector("#notaPromedio5");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
const btnPromedio = document.querySelector("#btnPromedio");
//crear funciones
function ejecutar(e) {
    e.preventDefault();
   
    let promedio = (Number(nota1.value) + Number(nota2.value)+ Number(nota3.value) + Number(nota4.value) + Number(nota5.value))/5;
    console.log(promedio);
}
btnPromedio.addEventListener("click",ejecutar);




