// Ejercicio: Recorrer arrays con for y forEach en JavaScript

// 1. Crea un array de números con varios valores

const numeros = [1, 2, 3, 4, 5];

// 2. Recorre el array con un bucle for e imprime cada elemento
for(let i = 0; i < numeros.length; i++){
    console.log(numeros[i]);
}
// 3. Recorre el array con forEach e imprime cada elemento
console.log('forEach');
numeros.forEach(num => {
    console.log(num);
})

// 4. Calcula la suma de los números usando un bucle for
let suma = 0;
for(let i = 0; i < numeros.length; i++){
    suma = suma + numeros[i]
    console.log(suma);
}

// 5. Calcula la suma de los números usando forEach
let sum = 0;
console.log('forEach');
numeros.forEach(num => {
    sum = sum + num;
    console.log(sum);
})


// 6. Crea un nuevo array con los números pares usando un bucle for

const pares = [];
for(let i = 0; i < numeros.length; i++){
    if(numeros[i] % 2 === 0){
        pares.push(numeros[i]);
    }
    
}
console.log(pares)

// 7. Crea un nuevo array con los números pares usando forEach
const par = [];
console.log('forEach');
numeros.forEach(num => {
    if(num % 2 === 0){
        par.push(num)
    }
})
console.log(par);