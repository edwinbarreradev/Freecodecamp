// Referencias a los elementos del DOM
const valorInput = document.getElementById('text-input');
const boton = document.getElementById('check-btn');
const resultado = document.getElementById('result');
const resultadoContenedor = document.getElementById('result-container'); // Para mostrar/ocultar el contenedor

// Función principal que verifica si una cadena es palíndroma
const checkPalindrome = input => {
    
    // 1. Manejo de entrada vacía
    if (input === '') {
        alert('Please input a value');
        // Oculta el resultado si antes había uno
        resultadoContenedor.classList.add('hidden'); 
        resultado.classList.add('hidden');
        return; 
    }

    // 2. Limpiar y procesar la cadena
    // Convertir a minúsculas y eliminar caracteres no alfanuméricos
    const cadenaLimpia = input.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Invertir la cadena limpia
    const cadenaInvertida = cadenaLimpia.split('').reverse().join('');

    // 3. Comparar y mostrar el resultado
    let mensaje = '';
    let claseCSS = '';

    if (cadenaLimpia === cadenaInvertida) {
        mensaje = `"${input}" es un palíndromo.`;
        claseCSS = "es-palindromo";
    } else {
        mensaje = `"${input}" no es un palíndromo.`;
        claseCSS = "no-es-palindromo";
    }

    // Mostrar el resultado en el elemento 'result'
    resultado.textContent = mensaje;
    // Aplicar la clase de estilo (rojo o verde)
    resultado.className = claseCSS; 
    
    // Mostrar el contenedor y el span de resultado (eliminando la clase 'hidden')
    resultadoContenedor.classList.remove('hidden');
    resultado.classList.remove('hidden');

    // 4. Limpiar el input después de mostrar el resultado (opcional, como en tu código original)
    valorInput.value = ''; 
};

// Evento del botón 'Verificar'
boton.addEventListener('click', () => {
    // Obtenemos el valor actual del input
    const input = valorInput.value; 
    checkPalindrome(input); 
});

// Evento de la tecla 'Enter' en el campo de texto
valorInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        checkPalindrome(valorInput.value);
    }
});