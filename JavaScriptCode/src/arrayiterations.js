let num=[10,20,30,40,50];

for(let i=0;i<=num.length-1;i++){
    console.log(num[i]);
}

console.log('-------------');
//for..of loop: iterate the values

for(let x of num){
    console.log(x);
}

console.log('-------------');
//for..in loop: iterate the index
for(let k in num)
{
 console.log(k + ":" + num[k]);
    console.log(typeof k); 
}

console.log('-------------');

let empData=['Akash','pw65656',true, 'QA',120202];
for(let e of empData)
{
if (e==='QA')
{
console.log("heath fresh");
}
}

console.log('-------------');

for(let i=empData.length-1;i>=0;i--){
    console.log(empData[i]);
}