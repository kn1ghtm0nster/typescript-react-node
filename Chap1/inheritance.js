"use strict";
class Item {
    id = '';
    description = '';
    price = 0;
    getId() {
        return this.id;
    }
}
class Bicycle extends Item {
    wheelCount = 2;
    getWheelCount() {
        return this.wheelCount;
    }
}
const bicycle = new Bicycle();
bicycle.id = '123';
bicycle.description = 'Mountain Bike';
bicycle.price = 500;
console.log('id', bicycle.getId());
console.log('wheel count', bicycle.getWheelCount());
