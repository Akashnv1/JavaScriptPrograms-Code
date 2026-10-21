let num = [10, 20, 30, 40];
console.log(num[0]);
console.log(num.length);//4
console.log(num);

num.push(50);//will be added after the hi, at the end
console.log(num);

num.unshift(5); //will be added at the li, at the 0th index
console.log(num);
num.unshift(22,33);
console.log(num);

let i = num.pop();//remove the last element
console.log(num);

console.log(i);//50

num.shift();//remove the first element
console.log(num);

//splice: splice(start, deleteCount, item1, item2, ...)
let fruits = ['apple', 'grapes', 'banana', 'cherry'];
console.log(fruits);
// // //fruits.splice(2, 2);
// // //console.log(fruits);
// // fruits.splice(3,1);
// // console.log(fruits);

// fruits.splice(2,0,'kiwi'); // adding kiwi at 2nd index
// console.log(fruits);
fruits.splice(3,0,'mango','papaya'); // adding mango and papaya at 3rd index
console.log(fruits);


let marks = [1, 2, 3, 4, 1, 5, 6, 1];
// console.log(marks.indexOf(5));//5
// console.log(marks.indexOf(4));//3
// console.log(marks.indexOf(50));//-1



