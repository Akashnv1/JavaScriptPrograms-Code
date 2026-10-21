//1. map: transform every element of the given array
//return: returns a new array


let number=[1,2,3,4,5];
let num=number.map(e=>e*2);
console.log(num);

let sqrt =number.map(e=>e*e);
console.log(num);


let empNames = ['UDay', 'AnkiTa', 'navya', 'senthil'];
let namesLower=empNames.map(n=>n.toLowerCase());
console.log(namesLower);


//2. filter: remove the elements on the basis of given condition

let numbers = [10, 25, 30, 45, 50, 60];
let great30=numbers.filter(e=>e>30);
console.log(great30);

 let evenNumbers=numbers.filter(e=>e%2===0);
 console.log(evenNumbers);

 let names = ['Naveen', 'Ankita', 'Priyatosh', 'jay', 'om', 'peter'];
 let longNames=names.filter(e=>e.length>3);
 console.log(longNames);

let productData = ['apple macbook', 'apple iph', 'samsung galaxy', 'canon', 'apple air'];
let appleProducts =productData.filter(e=>e.startsWith('apple'))
             .filter(e=>e.includes('iph'))
                .map(e=>e.replace('iph','iphone'));

                 console.log(appleProducts );
//3. reduce: combine everything into ONE value
//it will return a single value

let numData = [10, 20, 30, 40, 50];
 let total=numData.reduce((sum,n)=>sum+n,0); // sum , n is callback function n is current array values and 0 is initial sum
                     console.log(total);




                 
//chain all the methods:
//number array: even --> square them --> sum

let myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];//10
 let finalSum =myNumbers.filter(e=>e%2===0)
            .map(e=>e*e)
               .reduce((sum,n)=>sum+n,0);

                                    console.log(finalSum);












