//Name: Henry Tang

//Question 1:
console.log("=================================[1]=================================");

const birthYear = 2004;
let currentAge = 21;
console.log("In 2030, I will be", 2030-birthYear, "years old.");
//birthYear = 2010;
//Try to reassign the const - what happens? A TypeError occurs because one cannot update, change, or reassign to a constant variable.


//Question 2:
console.log("\n=================================[2]=================================");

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


//Question 3
console.log("\n=================================[3]=================================");

//array of 5 favorite food 
let arrOfFood = ["Chicken", "Beef", "Spinich", "Watermelon", "Banana"];
//add new food
arrOfFood.push("Mushroom");
//remove first food
arrOfFood.shift();

console.log("After pushing and shifting:", arrOfFood);

//Searching for food
console.log("Index of Spinich:", arrOfFood.indexOf("Spinich"));

//all food to UPPERCASE
const uppercaseFoodArray = arrOfFood.map(n => n.toUpperCase());
console.log("Array of Food in Uppercase:", uppercaseFoodArray);


//Question 4:
console.log("\n=================================[4]=================================");

const student = {
    name: "Jane Doe",
    age: 23,
    courses: ["CISC1010", "ANTH1105", "MATH1012"],
    isEnrolled: true,
}

//add GPA property
student.gpa = 3.7;
//Access 2nd course in courses array
console.log("2nd course: ", student["courses"][1]);

//Object Deconstructing name and age
let {name, age} = student;
console.log("Name:", name, "and Age:", age);


//Question 5:
console.log("\n=================================[5]=================================");

const num1 = 10;
const num2 = 30;
const arrOfNum = [100, 10000, 20, 32, 475, 2938412, 6234];

//basic function
function sum(x, y) {
    return x + y;
}
console.log(num1, "+", num2, "=", sum(num1, num2));

//arrow function
const sumArrowFunc = (x, y) => x + y;
console.log(num1, "+", num2, "=", sumArrowFunc(num1, num2));

//find largest number in array
const largestInArray = function(array) {
    let largestNum = array[0];
    for (const num of array) {
        if (num > largestNum) {
            largestNum = num;
        }
    }
    return largestNum;
}
console.log("Number Array:", arrOfNum);
console.log("largest number in array:", largestInArray(arrOfNum));

//reverse string
let str2 = "abcdefghijklmnopqrstuvwxyz"
const stringReverser = function(str) {
    return str.split("").toReversed().join("");
}
console.log("String:", str2, "\nReversed:", stringReverser(str2));


//Question 6
console.log("\n=================================[6]=================================");
console.log("check comments under 'Question 6' in js-practice.js file");
//3 differences:
//Running JavaScript in Browser: window and document objects, limitations to file system access, and security sandbox.
//Running Javascript in Node.js: global and process objects, full file system access, and ability to run servers.

//What is the window object:
//is object that represents a window containing a DOM document which represents and interacts with HTML or XML based markup language. The Window Object is not available in Node.js

//What is global object in Node.js:
//it is an object with a global scope, being contained and visible in all other scopes, like local scopes. var statements exists on on global objects, whereas let and const do not.




