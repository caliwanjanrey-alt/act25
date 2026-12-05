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

// Requirement 1: Class 1
class Item {
  constructor(name) {
    this.name = name;
  }
}

// Requirement 1: Class 2 & Requirement 2: Inheritance
class Book extends Item {
  constructor(name, pages) {
    super(name);
    this.pages = pages;
  }
}

// Requirement 3: Array
const library = [
  new Book("JS Guide", 300),
  new Book("React Essentials", 250)
];

// Requirement 4: Loop
for (let i = 0; i < library.length; i++) {
  console.log(library[i].name, library[i].pages);
}
