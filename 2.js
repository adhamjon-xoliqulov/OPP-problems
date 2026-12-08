class Vehicle{
    constructor(brand, model, pricePerDay, type){
        this.brand = brand
        this.model = model
        this.pricePerDay = pricePerDay
        this.type = type
    }

    rent(days){
        if(this.type == 'c'){
            return this.pricePerDay * days
        }else if(this.type == 'm'){
            return (this.pricePerDay * days) - ((this.pricePerDay * days) * 0.1)
        }else if(this.type == 't'){
            return (this.pricePerDay * days) + (this.pricePerDay * days) * 0.2
        }
    }
}


class Car extends Vehicle{}
class Motorcycle extends Vehicle{}
class Truck extends Vehicle{}


let car = new Car('BMW', "M5", 800, 'c')
let moto = new Motorcycle('Suzuki', '800', 500, 'm')
let truck = new Truck('Man', 'EXtreme', 1000, 't')

let arr = [car, moto, truck]
for (const el of arr){
    console.log(el.rent(2))
}