class Product {
    constructor(name, price, quantity){
        this.name = name,
        this.price = price,
        this.quantity = quantity
    }
    
    get quantity() {
        return this._quantity; // ._ Es como decir que es privada.
    }

    set quantity(newQuantity) {
        if (newQuantity < 0){
            throw new Error("La cantidad no puede ser negativa");
        }
        this._quantity = newQuantity;
    }

    get totalPrice() {
        return this.price * this._quantity;
    }
}

const producto1 = new Product('Movil', 300, 2);
const producto2 = new Product('Camiseta', 4, 10);

console.log('Total price: ', producto1.totalPrice);

producto2.quantity = 5;
console.log('Total price: ', producto2.totalPrice)