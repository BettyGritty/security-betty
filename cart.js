class ShoppingCart {
    constructor() {
        this.items = [];
    }
    calculateTotal() {
        if(!this.items || this.items.length === 0) {
            console.log("Shopping cart is empty");
            return 0;
        }
        return 1;
    }
}
module.exports = ShoppingCart;