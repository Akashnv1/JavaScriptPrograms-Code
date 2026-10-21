//1. simple function: no input and no return

function test()
{
    console.log("test function ");
}
console.log(typeof test); // function
//call function:
test();

function printInfo()
{
    console.log("Hello automation");
}

printInfo();


//2. no input but some return:
function getTrainerName()
{
        console.log('get trainer name');
        let trainerName='naveen';
          return trainerName;
}

let name=getTrainerName();
console.log(name);
console.log(getTrainerName());

//3. some input and some return:
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @returns 
 */

function add(a,b)
{
    console.log("adding two numbers");
    let c=a+b;
    return c;
}

let res=add(10,30);
console.log(res);
let res1=add(10,'naveen'); // 10naveen: string
console.log(res1);


//AC: create a function.
//which will calculate the student marks ..range : 1 to 100.
//input param: studentName (string)
//return: marks of that student (number)
//if student name is not found... print student name is not found and return -1


/**
 * 
 * @param {string} studentName 
 * @returns this function returns the student marks
 */

function getStudentMarks(studentName)
{
console.log('getting marks for student :' + studentName);
if(studentName==='ravi'){


    return 90;
}
else if(studentName==='uday')
{
    return 80;
}

else if(studentName==='ankit')
{
    return 100;
}
else
{
      console.log(`${studentName} is not found`);
      return marks;

}
}

let m1 = getStudentMarks('ravi');
console.log(m1);


function getMarks(studentName)
{
switch(studentName){


case 'ravi':
    return 90;
 case 'pooja':
    return 80;
    case 'uday':
        return 100;
          default:
            console.log(`${studentName} is not found`);
            return -1;   
}
}

let m2=getMarks('uday')
console.log(m2);
let m3=getMarks('naveen')
console.log(m3);

/**
 * 
 * @param {number} productPrice 
 * @param {number} tax 
 * @param {number} lateFee 
 * @returns this will return the total billing amount
 */

function getTotalBilling(productPrice, tax, lateFee, gst)
{
console.log("calculating the final billing amount");
return productPrice + tax + lateFee + gst;
}

let amt = getTotalBilling(1000, 10, 20, 5);
console.log(amt);

console.log(typeof getTotalBilling); // function
console.log(getTotalBilling.name); //getTotalBilling
console.log(getTotalBilling.length); // 4