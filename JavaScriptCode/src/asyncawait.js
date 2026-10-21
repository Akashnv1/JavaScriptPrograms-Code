//async - await:

//async function: async keywork as prefix
//it always returns a promise (generally)
//inside the async funciton body: we have to write multiple await(asynchronous/promises) steps
async function hello()
{
    return 'hello world';
    
}
hello().then(result=> console.log(result));
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('user data');
        }, 3000);
    });
}

async function getData() {
    console.log('fetching the data');

    let result = await fetchData();

    console.log(result);
    console.log('data fetching done....');
}

getData();

console.log("====================");

function startMachine()
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log('Machine started');
            resolve();
            
        }, 5000);
    })
}

function grindBeans()
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log('Grinding the coffee beans');
            resolve();
            
        }, 3000);
    })
}

function boilWater()
{
    new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log('boiling the water');
            resolve();
            
        }, 2000);
    })
}

function brewCoffee()
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log('Brewing the coffee')
            resolve();
            
        }, 3000);
    })
}

function pourCoffee()
{
    return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
            console.log('poring the coffee in cup');
            resolve();
            
        }, 1000);
    })
}

async function makeCoffee()
{
    await startMachine();
    await grindBeans();
    await boilWater();
    await brewCoffee();
    await pourCoffee();
    console.log('Coffee is ready now');
};

makeCoffee();