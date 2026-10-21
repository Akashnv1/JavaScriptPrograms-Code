//collection of different or similar data in JS
//Array : []
//dynmaic arrays

//number array: 1D Array
let num = [10, 20, 30, 40]; //0-3; length=4

console.log(num);

console.log(num[0]); // 10
console.log(num[3]); // 40
console.log(num[40]); // undefined
console.log(num[-1]); // undefined

console.log(num.length); //4

num[10] = 100; //add new element at index 10
console.log(num); // [10, 20, 30, 40, <6 empty items>, 100]


console.log('-----------');

let names = ['john', 'peter', 'james', 'mike'];
console.log(names);

names[1]='Akash';
console.log(names);

console.log('-----------');
//hetrogenous array

let empData = ['john', 100, true, 10.5];
console.log(empData);
console.log(typeof empData); //object
console.log(typeof empData[0]); //string

console.log('-----------');

const p = [10, 20, 30];//3
console.log(p);
p[3] = 40;
console.log(p);


console.log('-----------');
//string array or homogeneous array
let fruits = ['apple', 'banana', 'mango', 'grapes'];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[3]);
console.log(fruits.length);

let nm = Array.of(1, 2, 3, 'naveen', true);
console.log(nm);//[1,2,3]

console.log('-----------');

let pro = Array.from('playwright');
console.log(pro);

let pr = Array.from('12345');
console.log(pr);
let ss= Array.from('I am from sahpau');



