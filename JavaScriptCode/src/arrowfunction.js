//Arrow Function: =>
//has no name: Annonymous function
//used in callback function
//no need to add function keyword

//1. no param arrow function:
let print=()=> console.log("arrow function with out arguments");
print();

//2. 1 param arrow function:
let printName=(name)=>console.log(name);
printName("Akash");

let test=(a)=>console.log(a+10);
test(10);

let printNum=(num)=>console.log(num+100);

printNum(40);
let printTotal = total => console.log(total + 90);
printTotal(1000);

let printBill=(billing)=>{
    console.log(billing+90);
    console.log('billing is done');
    console.log('bye');
}

printBill(200);

console.log('----------');

let pro=(a)=>a+4;
let r1=pro(10);
console.log(r1);

/**
 * 
 * @param {string} name 
 * @returns 
 */
let doLowerCase = (name) => name.toLowerCase();
let lower = doLowerCase('TESTING');
console.log(lower); 

let printDetails=(...details)=>{
    console.log(details)
    console.log(details.length);
        return 0;    

};
   let s1=printDetails('pawan','Pooja','sridevi')
   console.log(s1);

   function printData(userData) {
    console.log(userData.name);
}
