let u1 = {
    name: 'ravi',
    age: 30,
    city: 'LA'
};

let u2 = {
    name: 'ankita',
    age: 20,
    city: 'pune',
    country: 'India'
};
console.log(u1.country); // undefined
console.log(u2.country); // undefined

u1 = u2;

console.log(u1.name); // ankita
console.log(u2.name); // ankita
console.log(typeof u1); // object

let u3 = {};
u1 = u3;
console.log(u1); // {}

u3=u1;

console.log(u3);  // {}
