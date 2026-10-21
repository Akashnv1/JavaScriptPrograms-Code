let cart=function addToCart(productName)
{
    console.log('add to cart', productName);
        return true;
};
 
console.log(cart);

//function expression name: cart
//actual function name: addToCart


//addToCart(); error
let n1=cart('Macbook pro');
console.log(n1);
console.log(cart.name) // function name: addToCart

let waitFor=function waitForElementPresenceWithExplicitWaitOnThePage(productName)
{
 console.log('add to cart', productName);
    return true
};

console.log(waitFor('sim card'));
console.log(waitFor('sim'));