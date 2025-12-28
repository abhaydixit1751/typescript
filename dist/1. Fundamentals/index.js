"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Annotation
let sales = 123456;
//Tuples
let numbers = [1, 2, 3];
//Enums
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
// Function
function calculateTax(income) {
    return income * 0.2;
}
// Objects
let employee = {
    id: 1,
    name: "Abhay",
    retire: (date) => { },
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
// Union Types
let weight = 1;
weight = "1kg";
//Nullable Types
let name = null;
//Optional Chaining
customer?.birthdate?.getFullYear();
log?.("message");
//Nullish coalescing operator
someValue ?? 30;
//Type assertion
obj;
//The unknown type
function render(document) {
    //We have to narrow down to a specific
    //type before we can perform any operations
    //or an unknown type.
    if (typeof document === "string") {
        //some operations
    }
}
// The never type
function processEvents() {
    //this function never returns because
    //it has an infinite loop;
    while (true) { }
}
// let user = getUser();
console.log(user && user?.address?.street);
let x = foo && bar();
let value = "a";
if (typeof value === "string")
    console.log(value.toUpperCase());
//# sourceMappingURL=index.js.map