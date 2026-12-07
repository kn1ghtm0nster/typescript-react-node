class Item {
  id: string = '';
  description: string = '';
  price: number = 0;

  getId(): string {
    return this.id;
  }
}

class Bicycle extends Item {
  wheelCount: number = 2;

  getWheelCount(): number {
    return this.wheelCount;
  }
}

const bicycle = new Bicycle();
bicycle.id = '123';
bicycle.description = 'Mountain Bike';
bicycle.price = 500;

console.log('id', bicycle.getId());
console.log('wheel count', bicycle.getWheelCount());
