"use strict";
class Encapsulator {
    name = null;
    get getName() {
        if (!this.name) {
            throw new Error('Name is not set');
        }
        return this.name;
    }
    set setName(name) {
        this.name = name;
    }
    constructor(name) {
        this.name = name;
    }
}
const encapsulator = new Encapsulator('John');
console.log(encapsulator.getName);
