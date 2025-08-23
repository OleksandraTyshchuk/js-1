
let name = "John";
let surname = "Doe";
let firstName = "Jane";   
let lastName = "Smith";
/*
let 3name = "Anna"; // неправильне ім'я
let @adress = "123 Main St"; // неправильне ім'я
let full-name = "John Doe"; // неправильне ім'я
let var = "value"; // неправильне ім'я
*/

let userName = prompt("Enter your name:");
alert("Hello " + userName); 

let birthYear = prompt("Enter your year of birth:");
const currentYear = 2025;
let age = currentYear - birthYear;
alert("Your age: " + age);

let sideLength = prompt("Enter the length of the side of the square:");
let perimeter = 4 * sideLength; 
alert("Perimeter of the square: " + perimeter);

let radius = prompt("Enter the radius of the circle:");
const pi = 3.14159;
let area = pi * radius * radius;
alert("Circle area: " + area); 


let distance = prompt("Enter the distance between two cities (in km):");
let time = prompt("How many hours do you want to arrive?"); 
let speed = distance / time;
alert("You need to move at a speed of: " + speed + "km/h");

//Реалізуй конвертор валют. Користувач вводить долари, програма переводить їх в євро. Курс валют зберігається в константі. doll

let dollars = prompt("Enter the amount in dollars:");
const dollar = 41.31;
const euro = 47.93;
const exchangeRate = dollar / euro;
let euros = dollars * exchangeRate;
alert(" euros = " + euros + " euro");