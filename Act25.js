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

// Requirement 4: Arrow function 1
const isEven = (n) => n % 2 === 0;
// Requirement 4: Arrow function 2
const isPositive = (n) => n > 0;

const arr1 = [-2, 1, 2, 3];
const arr2 = [4, -5, 6, 7];

// Requirement 1: Array using .filter() (Array 1)
const filtered1 = arr1.filter((n) => isEven(n));
// Requirement 1: Array using .filter() (Array 2)
const filtered2 = arr2.filter((n) => isPositive(n));

// Requirement 3: Spread operator on arrays
const combinedFiltered = [...filtered1, ...filtered2];
console.log(combinedFiltered);

