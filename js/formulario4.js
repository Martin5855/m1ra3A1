 function verificarNumero() {
        // Obtener el valor ingresado
        const num = parseFloat(document.getElementById('numValor').value);
        const resultadoDiv = document.getElementById('resultado');
        
        // Limpiar clases previas
        resultadoDiv.className = 'mt-3 text-center fw-bold';
        
        // Validar si es un número
        if (isNaN(num)) {
            resultadoDiv.innerText = "Por favor, ingrese un número válido.";
            resultadoDiv.classList.add('text-danger');
            return;
        }

        // Lógica de evaluación 
        if (num > 0) {
            resultadoDiv.innerText = `El número ${num} es Positivo`;
            resultadoDiv.classList.add('text-success');
        } else if (num < 0) {
            resultadoDiv.innerText = `El número ${num} es Negativo`;
            resultadoDiv.classList.add('text-danger');
        } else {
            resultadoDiv.innerText = "El número es Neutro (Cero)";
            resultadoDiv.classList.add('text-warning');
        }
    }