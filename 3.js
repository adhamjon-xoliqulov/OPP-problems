class Product {
    constructor(id, name, price, stock) {
        this.id = id
        this.name = name
        this.price = price
        this.stock = stock
    }
}


class Cart {
    constructor() {
        let items = []
        this.items = items
    }

    addProduct(product, quantity){
        for(const el of this.items){
            if(el.id != product.id){
                if(product.stock >= quantity){
                    let obj = {}
                    obj['product'] = product
                    obj['quantity'] = quantity

                    this.items.push(obj)
                    return this.items
                }else{return "Omborborda buncha maxsulot yo'q!"}
            }else{}
        }
    }
}


let product = new Product(1, 'Iphone', 1200, 5)
let product2 = new Product(2, 'Acer', 800, 4)
let cart = new Cart()


console.log(cart.addProduct(product, 5))
console.log(cart.addProduct(product, 2))