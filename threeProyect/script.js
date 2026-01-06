const inputValor = document.getElementById('user-input');
const resultContainer = document.getElementById('results-div');
const resultado = document.getElementById('output')
const clear = document.getElementById('clear-btn');
const check = document.getElementById('check-btn');

const validacion = (input) =>{
    if(inputValor.value === "" ){
        alert("Please provide a phone number")
    }
const countryCode = '^(1\\s?)?';
    const areaCode = '(\\([0-9]{3}\\)|[0-9]{3})';
    const spacesDashes = '[\\s\\-]?';
    const phoneNumber = '[0-9]{3}[\\s\\-]?[0-9]{4}$';
    const phoneRegex = new RegExp(
    `${countryCode}${areaCode}${spacesDashes}${phoneNumber}`
);
const isValid = phoneRegex.test(input);

    // 3. Mostrar el resultado
    if (isValid) {
        // Si es válido, muestra un mensaje de éxito
        resultContainer.textContent = `Valid US number: ${input}`;
    } else {
        // Si no es válido, muestra un mensaje de error
        resultContainer.textContent = `Invalid US number: ${input}`;
    }
}



check.addEventListener('click', () => {
    const input = inputValor.value;
    validacion(input)
    ;
});

clear.addEventListener('click', () => {
    resultContainer.textContent = '';
});