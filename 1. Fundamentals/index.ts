//Annotation
let sales: number = 123456;
//Tuples
let numbers: number[] = [1, 2, 3];
//Enums
enum Size {
  Small = 1,
  Medium,
  Large,
}

// Function
function calculateTax(income: number): number {
  return income * 0.2;
}

// Objects
let employee: {
  id: number;
  name: string;
  retire: (date: Date) => void;
} = {
  id: 1,
  name: "Abhay",
  retire: (date: Date) => {},
};

console.log(typeof employee);
//number
let a = 100;
//string
let b = "coffee";
//boolean[]
let c = [true, false, false];
//{age:number}
let d = { age: 20 };
//number[]
let e = [3];
//any
let f;
//any[]
let g = [];

//Type alias
type Employee = {
  id: number;
  name: string;
  retire: (date: Date) => void;
};

// Union Types
let weight: number | string = 1;
weight = "1kg";

//Intersection types
type UIWidget = Draggable & Droppable;

//Literal types
type Quantity = 50 | 100;

//Nullable Types
let name: string | null = null;

//Optional Chaining
customer?.birthdate?.getFullYear();
log?.("message");

//Nullish coalescing operator
someValue ?? 30;

//Type assertion
obj as Person;

//The unknown type
function render(document: unknown) {
  //We have to narrow down to a specific
  //type before we can perform any operations
  //or an unknown type.
  if (typeof document === "string") {
    //some operations
  }
}

// The never type
function processEvents(): never {
  //this function never returns because
  //it has an infinite loop;
  while (true) {}
}

type User = { name: string; age: number; occupation?: string }[];
type Days = "Monday" | "Tuesday";

// let user = getUser();
console.log(user && user?.address?.street);
let x = foo && bar();

let value: unknown = "a";
if (typeof value === "string") console.log(value.toUpperCase());
