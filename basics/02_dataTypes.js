"use strict"; // treat all JS code as newer version

// alert(3+3)  // we are using nodejs, not browser

console.log(3 + 3);  // code readability should be high

console.log("Hello");

let name = "User"
let age = 22
let isLoggedIn = false
let state;

// ------primitive datatype------

// number => up to 2^53
// bigint for large numbers

// string => ""
// boolean => true/false
// null => standalone value (means empty)
// undefined => value not assigned yet
// symbol => unique value

// ------object------

console.log(typeof "Hello");
console.log(typeof age);
console.log(typeof null);        // object (JS quirk)
console.log(typeof undefined);   // undefined
