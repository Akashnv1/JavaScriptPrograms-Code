//data types: type of data: 
//number, boolean, string

//var, let, const

//1. var: used in old JS -- never use it in modern JS/tools/PW

//Declaration: Re-Declaration is allowed

var x=100;
var x=200;
var x=300;
console.log(x);

//Reassignment: 

var y=10;
y=20;
y=30;
console.log(y);

//3. Hoisting:

console.log(a);
var a=1000;
console.log(a);

//2. let:
//Declaration: Re-Declaration not allowed

let p=20;
p=30;
console.log(p);

let q;
console.log(q); //undefined

//Reassignment: 

let total=900;
total=1000;
total=1100;
console.log(total);


//3. Hoisting is allowed but with error at RT
// console.log(h);//Cannot access 'h' before initialization
// let h = 25;

//3. const:

const PI=3.14;
console.log(PI);

//const LOGIN_TITLE = 'LoginPage';
//const DAYS_IN_WEEK = 7;
//title, url, days, month, PI, logo, base URL

const days=7;
//const days=2;
console.log(days);

let salary=100*days;
console.log(salary);

//duplicate not allowed
// const tr = 100;
// const tr = 200;

//const pi;//error


console.log(pi);//Cannot access 'pi' before initialization
const pi = 3.14;
console.log(akash)
let akash=1000;