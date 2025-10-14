// Ejercicio: Uso del método map en JavaScript

// 1. Crea un array de números

const numeros = [1, 2, 3, 4, 5];

// 2. Utiliza map para duplicar cada número del array
const numerosDuplicados = numeros.map(num => num * 2);
console.log(numerosDuplicados);
// 3. Crea un array de objetos que representen productos (con propiedades nombre y precio)
const productos = [
    {nombre: "camiseta", precio: 20},
    {nombre: "movil", precio: 300},
    {nombre: "lapiz", precio: 1},
];

const nombreProductos = productos.map(producto => producto.nombre)
console.log(nombreProductos);

// 4. Utiliza map para crear un array solo con los nombres de los productos

// 1º forma posible
const productosConDescuento = productos.map(producto => {
    return {
        nombre: producto.nombre,
        precio: producto.precio,
        descuento: producto.precio * 0.9
    };
});

// 2º forma posible
const productosConDescuentos = productos.map(producto => ({
    ...producto,   //spread operator
    descuento: producto.descuento * 0.9
}));
console.log(productosConDescuentos);

// 5. Utiliza map para aplicar un descuento del 10% a todos los productos y crear un nuevo array con el precio original y el precio con descuento





// 6. Crea un array de strings con nombres
const nombres = ["ana","pepe","julia"];
// 7. Utiliza map para capitalizar la primera letra de cada nombre

const nombreCapitalizados = nombres.map(nombre => nombre[0].toUpperCase() + nombre.slice(1))
console.log(nombreCapitalizados);

// 8. Crea una función que formatee un número como moneda

function formatearConMoneda(numero){
    return numero.toFixed(2) + ' euros'; //convierte un numero en un string indicando cuantos digitos queremos
}

let num = 3.14;
console.log(formatearConMoneda(num));


// 9. Utiliza map junto con la función de formateo para formatear un array de precios

const precios = [20, 30, 50];
const preciosFormateados = precios.map(precio => formatearConMoneda(precio));
console.log(preciosFormateados);


// 10. Utiliza map tomando también el índice de cada elemento para mostrar un mensaje que incluya el número y su índice

const numerosConIndice = precios.map((num, indice) => {
    return 'Número: ' + num + ", índice: " + indice;
});
console.log(numerosConIndice);