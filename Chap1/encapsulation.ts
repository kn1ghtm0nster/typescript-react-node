class Encapsulator {
  private name: string | null = null;

  get getName(): string {
    if (!this.name) {
      throw new Error('Name is not set');
    }
    return this.name;
  }

  set setName(name: string) {
    this.name = name;
  }

  constructor(name: string) {
    this.name = name;
  }
}

const encapsulator = new Encapsulator('John');
console.log(encapsulator.getName);
