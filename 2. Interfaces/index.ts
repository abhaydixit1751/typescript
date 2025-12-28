// class Account {
//   id: number;
//   constructor(id: number) {
//     this.id = id;
//   }
// }

// let account = new Account(1);

// console.log(account);

// account.id = 1;
// account.deposit(10);

// class Account {
//   readonly id: number;
//   nickname?: string;
// }

class Account {
  private _balance: number;
  //protected member are inherited
  //private member are not
  protected _taxRate: number;
}

class Account {
  //With parameter properties we can
  //create and initialize properties in one place.
  constructor(public id: number, private _balance: number) {}
}

class Account {
  private _balance = 0;
  get balance(): number {
    return this._balance;
  }
  set balance(value: number) {
    if (value < 0) throw new Error();
    this._balance = value;
  }
}

class SeatAssignment {
  //with index signature properties we can add
  //properties to an object dynamically
  //without losing type safety
  [seatNumber: string]: string;
}

let seats = new SeatAssignment();
seats.A1 = "Mosh";
seats.A2 = "John";
class Ride {
  static activeRides = 0;
}
Ride.activeRides++;

class Student extends Person {}

class Student extends Person {
  override speak() {
    console.log("Student speaking");
  }
}

abstract class Shape {
  // Abstract methods don't have a body
  abstract render();
  //concrete method
  rerender() {
    console.log("hello");
  }
}
class Circle extends Shape {
  override render() {
    console.log("Rendering a circle");
  }
}

interface calendar {
  name: string;
  addEvent(): void;
}

class Person {
  constructor(public firstName: string, public lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
}
class Employee extends Person {
  constructor(firstName: string, lastName: string, public salary: number) {
    super(firstName, lastName);
  }
}

class KeyValuePair<K, V> {
  constructor(public key: K, public value: V) {}
}
let pair = new KeyValuePair<number, string>(1, "a");

//The typescript compiler can sometimes infer
//generic type arguments so we don't need to specitythem.

let other = new KeyValuePair(1, "a");

function wrapInArray<T>(value: T) {
  return [value];
}

let numbers = wrapInArray(1);

interface Result<T> {
  data: T | null;
}
const result: Result<IUser> = { name: "Abhay" };

function echo<T extends number | string>(value: T) {}

// Restrict using a shape object
function echo<T extends { name: string }>(value: T) {}
// Restrict using an interface or a class
function echo<T extends Person>(value: T) {}

// Passing on generic type parameters
class CompressibleStore<T> extends Store<T> {}
// Constraining generic type parameters
class SearchableStore<T extends { name: string }> extends Store<T> {}
// Fixing generic type parameters
class ProductStore extends Store<Product> {}

interface Product {
  name: string;
  price: number;
}
let property: keyof Product;
// Same as
let property: "name" | "price";
property = "name";
property = "price";
property = "otherValue"; // Invalid

type ReadOnly<T> = {
  readonly [K in keyof T]: T[K];
};
type Optional<T> = {
  [K in keyof T]?: T[K];
};
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface Product {
  id: number;
  name: string;
  price: number;
}
// A Product where all properties are optional
let product: Partial<Product>;
// A Product where all properties are required
let product: Required<Product>;
// A Product where all properties are read-only
let product: Readonly<Product>;
// A Product with two properties only (id and price)
let product: Pick<Product, "id" | "price">;
// A Product without a name
let product: Omit<Product, "name">;

function echo<T>(arg: T) {
  return arg;
}

function printName<T extends { name: string }>(obj: T) {}

function Logger(target: Function) {
  console.log("logging");
}
@Logger
class User {
  name: string = "John";
  age: number = 28;
  constructor() {
    console.log("user class constructor called");
  }
}

function Component(constructor: Function) {
  // Here we have a chance to modify members of
  // the target class.
  constructor.prototype.uniqueId = Date.now();
}
@Component
class ProfileComponent {}

function Component(value: number) {
  return (constructor: Function) => {
    // Here we have a chance to modify members of
    // the target class.
    constructor.prototype.uniqueId = Date.now();
  };
}
@Component(1)
class ProfileComponent {}

// Multiple decorators are applied in reverse order.
// Pipe followed by Component.
@Component
@Pipe
class ProfileComponent {}

function Log(target: any, methodName: string, descriptor: PropertyDescriptor) {
  // We get a reference to the original method
  const original = descriptor.value as Function;
  // Then, we redefine the method
  descriptor.value = function (...args: any) {
    // We have a chance to do something first
    console.log("Before");
    // Then, we call the original method
    original.call(this, ...args);
    // And we have a chance to do something after
    console.log("After");
  };
}
class Person {
  @Log
  say(message: string) {}
}

function Capitalize(
  target: any,
  methodName: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.get;
  descriptor.get = function () {
    const result = original.call(this);
    return "newResult";
  };
}
class Person {
  @Capitalize
  get fullName() {}
}

function MinLength(length: number) {
  return (target: any, propertyName: string) => {
    // We use this variable to hold the value behind the
    // target property.
    let value: string;
    // We create a descriptor for the target property.
    const descriptor: PropertyDescriptor = {
      // We're defining the setter for the target property.
      set(newValue: string) {
        if (newValue.length < length) throw new Error();
        value = newValue;
      },
    };
    // And finally, we redefine the property.
    Object.defineProperty(target, propertyName, descriptor);
  };
}
class User {
  @MinLength(4)
  password: string;
}
