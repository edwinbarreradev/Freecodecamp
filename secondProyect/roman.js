const numeroRomano = document.getElementById('number');
const boton = document.getElementById('convert-btn');
const resultado = document.getElementById('output');
const form = document.getElementById('form');


const magicRom = () => {
    const num = Number(numeroRomano.value)
    //HISTORIAS DE USUSARIO VALIDACION

    if(!numeroRomano.value){
        
        resultado.textContent = 'Por favor ingrese un número';
        return;
    }
    if(num <= 0){
        resultado.textContent = "Please enter a number greater than or equal to 1";
    return
    }
    if(num >= 4000){
        resultado.textContent = 'Ingrese un número menor a 4000';
        return;
    }
        if(num === 9){
        resultado.textContent = 'IX';
        return;
    }

    const romanNumeral = convertToRoman(num);
    resultado.textContent = `El número romano es: ${romanNumeral}`;

}

const convertToRoman = (num) => {
    const map = {
        M: 1000,
        CM: 900,
        D: 500,
        CD: 400,
        C: 100,
        XC: 90,
        L: 50,
        XL: 40,
        X: 10,
        IX: 9,
        V: 5,
        IV: 4,
        I: 1
    };

    let result = ''; 

    // Itera sobre cada par de símbolo y valor en el mapa (la clave 'key' es 'M', 'CM', etc.)
    for (const key in map) {
        const value = map[key];

        // Mientras el número de entrada (num) sea mayor o igual al valor romano actual:
        while (num >= value) {
            // 1. Añade el símbolo romano (key) al resultado.
            result += key;
            // 2. Resta ese valor (value) del número de entrada.
            num -= value;
            // Este proceso se repite (bucle 'while') hasta que 'num' sea menor que 'value'.
        }
    }

    return result;
};

boton.addEventListener('click', () => {
    const input = numeroRomano.value;
    magicRom(input);
});
numeroRomano.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        magicRom(numeroRomano.value);
    }
});

form.addEventListener('submit', e => {
    e.preventDefault();
});