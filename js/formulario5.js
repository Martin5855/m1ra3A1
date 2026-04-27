
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3= document.getElementById("num3");
const btnNumero = document.getElementById("btnNumero");

function compararNumeros() {
   let n1 = parseFloat(num1.value);
   let n2 = parseFloat(num2.value);
   let n3 = parseFloat(num3.value);

        if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
            alert("Por favor ingrese los tres números");
            return;
        }

        // Lógica de comparación
        let mayor, medio, menor;

        if (n1 >= n2 && n1 >= n3) {
            mayor = n1;
            if (n2 >= n3) { medio = n2; menor = n3; } 
            else { medio = n3; menor = n2; }
        } else if (n2 >= n1 && n2 >= n3) {
            mayor = n2;
            if (n1 >= n3) { medio = n1; menor = n3; } 
            else { medio = n3; menor = n1; }
        } else {
            mayor = n3;
            if (n1 >= n2) { medio = n1; menor = n2; } 
            else { medio = n2; menor = n1; }
        }

        // Mostrar resultados
        document.getElementById('mayor').innerText = mayor;
        document.getElementById('medio').innerText = medio;
        document.getElementById('menor').innerText = menor;
        document.getElementById('resultado').style.display = 'block';
}
btnNumero.addEventListener("click",compararNumeros);
