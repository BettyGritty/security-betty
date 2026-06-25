class ShoppingCart {
    constructor() {
        this.items = [];
    }

    calculateTotal() {
        if(!this.items || this.items.length === 0){
            console.log("SHOPPING CART IS EMPTY!");
            return 0;
        }
        return 1;
    }
}
module.exports = ShoppingCart;