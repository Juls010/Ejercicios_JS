import Rectangle from './objetosMetodosClases.js';

class Square extends Rectangle {
    constructor(sideLength){
        super(sideLength, sideLength)
    }
}

export default Square;

const square = new Square(7);
console.log('Area de un cuadrado: ', square.calculateArea());