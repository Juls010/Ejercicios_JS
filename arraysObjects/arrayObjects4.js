// Ejercicio: Uso del método find en JavaScript

// 1. Crea un array de objetos que representen libros. Cada libro debe tener propiedades como título, autor, año y género

const libros = [
    {
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        año: 1967,
        genero: "Realismo mágico"
    },
    {
        titulo: "1984",
        autor: "George Orwell",
        año: 1949,
        genero: "Distopía"
    },
    {
        titulo: "El Principito",
        autor: "Antoine de Saint-Exupéry",
        año: 1943,
        genero: "Fábula"
    },
    {
        titulo: "Orgullo y prejuicio",
        autor: "Jane Austen",
        año: 1813,
        genero: "Romance"
    },
    {
        titulo: "Crónica de una muerte anunciada",
        autor: "Gabriel García Márquez",
        año: 1981,
        genero: "Novela"
    }
]; 

// 2. Crea una función para encontrar un libro por su título (ignorando mayúsculas/minúsculas)
function encontrarTitulo (titulo){
    return libros.find(libro => libro.titulo.toLowerCase() === titulo.toLowerCase())
}
const libro = encontrarTitulo("1984");
console.log(libro)
// 3. Crea una función para encontrar el primer libro de un autor específico

function encontrarTituloPorAutor (autor){
    return libros.find(libro => libro.autor === autor)
}
const libro1 = encontrarTituloPorAutor("Gabriel García Márquez");
console.log(libro1)
// 4. Crea una función para encontrar un libro que cumpla múltiples criterios (por ejemplo, autor y año)

function encontrarPorCriterio(criterios) {
    return libros.find(libro => {
        return Object.keys(criterios).every(key => libro[key] === criterios[key]);
    })
}
const libro2 = encontrarPorCriterio({autor: "Jane boh", año: 1998})
// 5. Intenta buscar un libro que no exista y muestra el resultado

const libroInexistente = encontrarTitulo("El jorobado");
console.log(libroInexistente);