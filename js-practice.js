//Name: Henry Tang

//Question 1:

const birthYear = 2004;
let currentAge = 21;
console.log("In 2030, I will be", 2030-birthYear, "years old.");
//birthYear = 2010;
//Try to reassign the const - what happens? A TypeError occurs because one cannot update, change, or reassign to a constant variable.

//Question 2:

let str = "str";
let xValue = 77;
let booleanVar = true;
let nullVar = null;
let undef = undefined;

console.log("The datatype of", str, "is", typeof str);
console.log("The datatype of", xValue, "is", typeof xValue);
console.log("The datatype of", booleanVar, "is", typeof booleanVar );
console.log("The datatype of", nullVar, "is", typeof nullVar );
console.log("The datatype of", undef, "is", typeof undef);

//What does typeof null return? Why is this considered a bug? typeof null returns object. This is a bug because null is a primitive datatype and is supposed to absence or non-existance of any object



