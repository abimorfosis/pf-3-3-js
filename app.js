//funcion para sumar
function sumar(a, b){
    return a + b;
}

//funcion para restar
function restar (a, b){
    return a - b;
}

//funcion para multiplicar
function multiplicar(a, b){
    return a * b;
}

//funcion para dividir
function dividir (a, b){
    if(b === 0){
        return "Error: No se puede divir entre cero"
    }else{
    return a / b;
    }
}

//funcion para calcular potencias
function potencias (a, b){
    return a ** b;
}

//funcion para calcular residuo
function residuo (a,b){
    if (b === 0){
        return "Error: no se puede calcular el residuo entre cero";
    }else{
        return a % b;
    }
}

//funcion principal
function iniciarCalculadora(){
    let operacion = prompt("Que operacion deseas realizar? (+, -. *, /, **, %)");

    let num1 = Number(prompt("Ingresa el primer numero:"));
    let num2 = Number(prompt("Ingresa el segundo numero"));

    let resultado;

    if(operacion === "+"){
        resultado = suma(num1, num2);
    }else if(operacion === "-"){
        resultado = restar(num1, num2);
    }else if(operacion === "*"){
        resultado = multiplicar(num1, num2);
    }else if(operacion === "/"){
        resultado = dividir(num1, num2);
    }else if(operacion === "**"){
        resultado = potencias(num1, num2);
    }else if(operacion === "%"){
        resultado = residuo(num1, num2);
    }else{
        alert("La operacion ingresada no es valida");
    }

alert(`El resultado de ${num1} ${operacion} ${num2} es: ${resultado}`);
console.log(`El resultado de ${num1} ${operacion} ${num2} es: ${resultado}`);
}

iniciarCalculadora();