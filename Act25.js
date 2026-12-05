class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  start() {
    return `${this.brand} engine started.`;
  }
  stop() {
    return `${this.brand} engine stopped.`;
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }
  drive() {
    return `Driving ${this.brand} ${this.model}.`;
  }
  park() {
    return `Parking ${this.brand} ${this.model}.`;
  }
}

const myCar = new Car("Toyota", "Corolla");
console.log(myCar.start());
console.log(myCar.drive());
console.log(myCar.park());
console.log(myCar.stop());

// Requirement 1: Object literal 1
const obj1 = { a: 1 };
// Requirement 1: Object literal 2
const obj2 = { b: 2 };
// Requirement 1: Object literal 3
const obj3 = { c: 3 };

// Requirement 2: Spread operator on objects
const merged = { ...obj1, ...obj2, ...obj3 };

// Requirement 3: Destructured object 1
const { a } = obj1;
// Requirement 3: Destructured object 2
const { b, c } = merged;

console.log(a, b, c);
